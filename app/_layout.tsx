import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}>
      <Stack.Screen 
        name="(tabs)" 
        options={{ 
          title: 'Home',
        }} 
      />
      <Stack.Screen 
        name="details/[id]" 
        options={{ 
          title: 'Post Details',
        }} 
      />
      <Stack.Screen
        name="modal"
        options={{
          presentation: 'modal',
          title: 'Modal',
        }} 
      />
    </Stack>
  );
}
