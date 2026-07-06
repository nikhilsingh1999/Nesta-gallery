import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import '../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

// Keep the splash screen visible while loading resources
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen immediately on mount since we are using system fonts
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider style={{ backgroundColor: colors.background }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="categories/index" />
        <Stack.Screen name="categories/[categoryId]" />
        <Stack.Screen name="subcategories/[subcategoryId]" />
        <Stack.Screen name="products/[productId]" />
        <Stack.Screen name="quotation/index" />
      </Stack>
    </SafeAreaProvider>
  );
}
