import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const PEYFLEX_BASE_URL = 'https://client.peyflex.com.ng/api';
const PEYFLEX_TOKEN = Deno.env.get('PEYFLEX_TOKEN') ?? '';

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { 
      headers: { 
        'Access-Control-Allow-Origin': '*', 
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' 
      } 
    });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    );

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) throw new Error('Unauthorized');

    const body = await req.json();
    const { action, payload, amountStr } = body;
    const amount = parseFloat(amountStr || '0');

    let endpoint = '';
    let method = 'POST';

    switch (action) {
      case 'airtime_subscribe': endpoint = '/airtime/subscribe/'; break;
      case 'data_plans': endpoint = '/data/plans/'; method = 'GET'; break;
      case 'data_subscribe': endpoint = '/data/subscribe/'; break;
      case 'cable_verify': endpoint = '/cable/verify/'; break;
      case 'cable_subscribe': endpoint = '/cable/subscribe/'; break;
      case 'electricity_plans': endpoint = '/electricity/plans/?identifier=electricity'; method = 'GET'; break;
      case 'electricity_verify': 
        endpoint = `/electricity/verify/?identifier=electricity&meter=${payload.meter}&plan=${payload.plan}&type=${payload.type}`; 
        method = 'GET'; 
        break;
      case 'electricity_subscribe': endpoint = '/electricity/subscribe/'; break;
      default: throw new Error('Invalid action');
    }

    const isSubscription = action.endsWith('_subscribe');
    let transactionId = null;

    if (isSubscription) {
      if (amount <= 0) throw new Error('Invalid amount');
      
      const { data: wallet } = await supabaseAdmin.from('wallets').select('balance').eq('user_id', user.id).single();
      if (!wallet || wallet.balance < amount) throw new Error('Insufficient wallet balance');

      const { error: deductErr } = await supabaseAdmin.rpc('deduct_wallet', { uid: user.id, deduct_amount: amount });
      if (deductErr) throw new Error('Failed to deduct balance');

      const { data: tx, error: txErr } = await supabaseAdmin.from('transactions').insert({
        user_id: user.id,
        amount,
        type: action.split('_')[0],
        status: 'pending',
        reference: `TXT-${Date.now()}`
      }).select('id').single();

      if (txErr) throw new Error('Failed to create transaction record');
      transactionId = tx.id;
    }

    // Call Peyflex
    const response = await fetch(`${PEYFLEX_BASE_URL}${endpoint}`, {
      method,
      headers: {
        'Authorization': `Token ${PEYFLEX_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: method === 'POST' ? JSON.stringify(payload) : undefined,
    });

    const data = await response.json();

    if (isSubscription) {
      if (data.status === 'SUCCESS') {
        await supabaseAdmin.from('transactions').update({ status: 'successful', external_reference: data.reference || '' }).eq('id', transactionId);
      } else {
        // Refund and mark failed
        await supabaseAdmin.rpc('refund_wallet', { uid: user.id, refund_amount: amount });
        await supabaseAdmin.from('transactions').update({ status: 'failed', description: data.message || 'Peyflex failed' }).eq('id', transactionId);
      }
    }

    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ status: 'FAILED', message: error.message }), { 
      status: 400, 
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } 
    });
  }
});
