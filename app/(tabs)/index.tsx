import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeTabBar() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="bg-blue-600 pt-16 pb-8 px-6 rounded-b-[32px]">
        <Text className="text-white/80 text-lg">Wallet Balance</Text>
        <Text className="text-white text-4xl font-extrabold mt-1">₦ 0.00</Text>
      </View>

      <View className="px-6 mt-8">
        <Text className="text-xl font-bold text-gray-800 mb-4">Services</Text>
        <View className="flex-row flex-wrap justify-between">
          <ServiceCard title="Airtime" iconName="call" onPress={() => router.push('/services/airtime')} />
          <ServiceCard title="Data" iconName="wifi" onPress={() => router.push('/services/data')} />
          <ServiceCard title="Electricity" iconName="flash" onPress={() => router.push('/services/electricity')} />
          <ServiceCard title="Cable TV" iconName="tv" onPress={() => router.push('/services/cable')} />
        </View>
      </View>
    </ScrollView>
  );
}

function ServiceCard({ title, iconName, onPress }: { title: string; iconName: keyof typeof Ionicons.glyphMap; onPress: () => void }) {
  return (
    <TouchableOpacity 
      className="w-[48%] bg-white p-6 rounded-2xl items-center mb-4 shadow-sm border border-gray-100"
      onPress={onPress}
    >
      <View className="bg-blue-50 p-4 rounded-full mb-3">
        <Ionicons name={iconName} size={32} color="#2563EB" />
      </View>
      <Text className="font-semibold text-gray-700">{title}</Text>
    </TouchableOpacity>
  );
}
