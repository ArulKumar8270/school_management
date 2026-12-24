import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

export default function AdminLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#9B1B4B',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackVisible: true,
        }}
      >
        <Stack.Screen name="login/admin" options={{ title: 'Admin Dashboard' }} />
        <Stack.Screen name="create-school" options={{ title: 'Create School' }} />
        {/* Add more admin screens here */}
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}