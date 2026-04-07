import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function ProfileTab() {
  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  return (
    <View className="flex-1 pt-16 px-6 bg-gray-50">
      <Text className="text-3xl font-extrabold text-gray-800 mb-6">Profile</Text>
      
      <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
        <Text className="text-gray-500 mb-1">Account Info</Text>
        <Text className="text-lg font-semibold text-gray-800">Verified User</Text>
      </View>

      <TouchableOpacity 
        className="bg-red-50 border border-red-100 py-4 px-6 rounded-xl"
        onPress={handleSignOut}
      >
        <Text className="text-red-500 font-bold text-center text-lg">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}
