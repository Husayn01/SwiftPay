import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function CableScreen() {
  const [iuc, setIuc] = useState('');
  const [provider, setProvider] = useState('');

  return (
    <ScrollView className="flex-1 bg-gray-50 px-6 pt-6">
      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Provider</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="DSTV / GOtv / Startimes"
          value={provider}
          onChangeText={setProvider}
        />
      </View>

      <View className="mb-8">
        <Text className="text-gray-700 font-semibold mb-2">Smartcard / IUC Number</Text>
        <TextInput
          className="bg-white p-4 rounded-xl border border-gray-200 text-lg"
          placeholder="Enter Smartcard/IUC"
          keyboardType="numeric"
          value={iuc}
          onChangeText={setIuc}
        />
      </View>

      <TouchableOpacity className="bg-blue-600 py-4 rounded-xl items-center">
        <Text className="text-white font-bold text-lg">Verify & Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
