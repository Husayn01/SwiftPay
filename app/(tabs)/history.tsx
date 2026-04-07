import React from 'react';
import { View, Text } from 'react-native';

export default function HistoryTab() {
  return (
    <View className="flex-1 pt-16 px-6 bg-gray-50">
      <Text className="text-3xl font-extrabold text-gray-800 mb-6">Transactions</Text>
      <View className="flex-1 justify-center items-center">
        <Text className="text-gray-500">No recent transactions.</Text>
      </View>
    </View>
  );
}
