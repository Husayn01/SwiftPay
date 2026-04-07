import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUpWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      Alert.alert('Registration Failed', error.message);
    } else {
      Alert.alert('Success', 'Account created! Please login.');
      router.replace('/(auth)/login');
    }
    setLoading(false);
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6 bg-white py-10">
      <Text className="text-3xl font-extrabold text-blue-600 mb-2">Create Account</Text>
      <Text className="text-gray-500 mb-10 text-base">Join SwiftPay for fast bill payments.</Text>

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
        onPress={signUpWithEmail}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-lg">Sign Up</Text>}
      </TouchableOpacity>

      <View className="flex-row mt-6 justify-center">
        <Text className="text-gray-500">Already have an account? </Text>
        <Link href="/(auth)/login" asChild>
          <TouchableOpacity>
            <Text className="text-blue-600 font-bold">Log In</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </ScrollView>
  );
}
