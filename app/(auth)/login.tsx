import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Link, router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) Alert.alert('Error', error.message);
    else router.replace('/(tabs)');
    setLoading(false);
  }

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-4xl font-extrabold text-blue-600 mb-2">SwiftPay</Text>
      <Text className="text-gray-500 mb-10 text-lg">Welcome back. Login to continue.</Text>

      <View className="mb-4">
        <Text className="text-gray-700 font-semibold mb-2">Email</Text>
        <TextInput
          className="bg-gray-100 p-4 rounded-xl text-black border border-gray-200"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Password</Text>
        <TextInput
          className="bg-gray-100 p-4 rounded-xl text-black border border-gray-200"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <TouchableOpacity
        className="bg-blue-600 py-4 rounded-xl items-center"
        onPress={signInWithEmail}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-lg">Log In</Text>}
      </TouchableOpacity>

      <View className="flex-row mt-6 justify-center">
        <Text className="text-gray-500">Don't have an account? </Text>
        <Link href="/(auth)/register" asChild>
          <TouchableOpacity>
            <Text className="text-blue-600 font-bold">Sign up</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
