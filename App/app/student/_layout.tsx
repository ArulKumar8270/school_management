import { Stack } from 'expo-router';
import React from 'react';

export default function StudentLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#9B1B4B',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="dashboard" options={{ title: 'Student Dashboard' }} />
      {/* Add more student screens here */}
    </Stack>
  );
}