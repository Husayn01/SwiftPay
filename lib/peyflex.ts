import { supabase } from './supabase';

export async function invokePeyflexAction(action: string, payload: any, amountStr?: string) {
  const { data, error } = await supabase.functions.invoke('peyflex-proxy', {
    body: { action, payload, amountStr }
  });

  if (error) {
    throw new Error(error.message || 'Error communicating with server');
  }

  if (data?.status === 'FAILED') {
    throw new Error(data.message || 'Transaction failed');
  }

  return data;
}
