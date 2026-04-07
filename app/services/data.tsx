import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function DataScreen() {
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState('');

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
        />
      </View>

      <View className="mb-8">
        <Text className="text-gray-700 font-semibold mb-2">Data Plan</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="Select Plan"
          value={plan}
          onChangeText={setPlan}
        />
      </View>

      <TouchableOpacity className="bg-blue-600 py-4 rounded-xl items-center">
        <Text className="text-white font-bold text-lg">Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
