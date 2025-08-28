import React from 'react'
import { config } from '@gluestack-ui/config'
import { GluestackUIProvider as Provider } from '@gluestack-ui/themed'

interface GluestackUIProviderProps {
  children: React.ReactNode
}

export function GluestackUIProvider({ children }: GluestackUIProviderProps) {
  return <Provider config={config}>{children}</Provider>
}