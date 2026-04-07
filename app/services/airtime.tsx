import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { invokePeyflexAction } from '../../lib/peyflex';
import { useRouter } from 'expo-router';

export default function AirtimeScreen() {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handlePurchase() {
    if (!phone || !amount) return Alert.alert('Error', 'Please enter all fields');
    if (phone.length < 10) return Alert.alert('Error', 'Invalid phone number');
    
    // Simple network detection (MVP)
    let network = 'mtn';
    if (phone.startsWith('0805') || phone.startsWith('0705')) network = 'glo';
    else if (phone.startsWith('0802') || phone.startsWith('0708') || phone.startsWith('0902')) network = 'airtel';
    else if (phone.startsWith('0809') || phone.startsWith('0818')) network = '9mobile';

    setLoading(true);
    try {
      await invokePeyflexAction('airtime_subscribe', { network, phone, amount }, amount);
      Alert.alert('Success', 'Airtime purchase successful!', [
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
        <Text className="text-gray-700 font-semibold mb-2">Phone Number</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="080..."
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          maxLength={11}
        />
      </View>

      <View className="mb-8">
        <Text className="text-gray-700 font-semibold mb-2">Amount (₦)</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="100"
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
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-lg">Continue</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
