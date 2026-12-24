import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { AuthProvider } from '@/context/AuthContext'; // Import AuthProvider
import { registerForPushNotificationsAsync } from '@/context/PushNotificationService';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
    registerForPushNotificationsAsync();
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider> {/* Wrap the ThemeProvider and Stack with AuthProvider */}
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{
          headerShown: false,
        }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="login/admin" options={{ title: 'Admin Login' }} />
          <Stack.Screen name="login/student" options={{ title: 'Student Login' }} />
          <Stack.Screen name="login/teacher" options={{ title: 'Teacher Login' }} />
          <Stack.Screen name="login/parent" options={{ title: 'Parent Login' }} />
          {/* Nested layouts for admin, student, teacher will be handled by their own _layout.tsx */}
        </Stack>
      </ThemeProvider>
    </AuthProvider>
  );
}
