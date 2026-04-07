import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { invokePeyflexAction } from '../../lib/peyflex';
import { useRouter } from 'expo-router';

export default function ElectricityScreen() {
  const [meter, setMeter] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handlePurchase() {
    if (!meter || !amount) return Alert.alert('Error', 'Please enter meter number and amount');
    
    setLoading(true);
    try {
      // MVP: Verify meter directly against ikeja-electric
      const verifyRes = await invokePeyflexAction('electricity_verify', { 
        meter, 
        plan: 'ikeja-electric', 
        type: 'prepaid' 
      });

      if (verifyRes.status !== 'SUCCESS') {
        throw new Error('Meter verification failed');
      }

      await invokePeyflexAction('electricity_subscribe', { 
        identifier: 'electricity',
        meter,
        plan: 'ikeja-electric',
        type: 'prepaid',
        phone: '08000000000', // Should be pulled from user session later
        amount
      }, amount);

      Alert.alert('Success', 'Electricity recharge successful! Token sent.', [
        { text: 'OK', onPress: () => router.push('/(tabs)') }
      ]);
    } catch (err: any) {
      Alert.alert('Transaction Failed', err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView className="flex-1 bg-gray-50 px-6 pt-6">
      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Meter Number</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="Enter 11-13 digit meter no."
          keyboardType="numeric"
          value={meter}
          onChangeText={setMeter}
        />
      </View>

      <View className="mb-8">
        <Text className="text-gray-700 font-semibold mb-2">Amount (₦)</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="Amount to pay"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      <TouchableOpacity 
        className="bg-blue-600 py-4 rounded-xl items-center"
        onPress={handlePurchase}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-lg">Verify & Pay</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
