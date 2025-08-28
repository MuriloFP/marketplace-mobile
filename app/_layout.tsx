import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { GluestackUIProvider } from '../src/config/gluestack-ui-provider'
import { AuthProvider } from '../src/contexts/AuthContext'

export default function RootLayout() {
  return (
    <GluestackUIProvider>
      <AuthProvider>
        <StatusBar style="dark" backgroundColor="#5EC57E" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </AuthProvider>
    </GluestackUIProvider>
  )
}