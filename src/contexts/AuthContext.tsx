import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { api } from '../services/api'
import { User } from '../types'

interface AuthContextData {
  user: User | null
  signed: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (data: SignUpData) => Promise<void>
  signOut: () => Promise<void>
  updateUser: (user: User) => void
}

interface SignUpData {
  name: string
  email: string
  phone: string
  password: string
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStoredData()
  }, [])

  async function loadStoredData() {
    try {
      const [storedUser, storedToken] = await Promise.all([
        AsyncStorage.getItem('@marketplace:user'),
        AsyncStorage.getItem('@marketplace:token'),
      ])

      if (storedUser && storedToken) {
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        setUser(JSON.parse(storedUser))
      }
    } catch (error) {
      console.error('Erro ao carregar dados armazenados:', error)
    } finally {
      setLoading(false)
    }
  }

  async function signIn(email: string, password: string) {
    try {
      const response = await api.post('/sessions', { email, password })
      const { user, token } = response.data

      await AsyncStorage.setItem('@marketplace:user', JSON.stringify(user))
      await AsyncStorage.setItem('@marketplace:token', token)

      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  async function signUp(data: SignUpData) {
    try {
      const response = await api.post('/users', data)
      const { user, token } = response.data

      await AsyncStorage.setItem('@marketplace:user', JSON.stringify(user))
      await AsyncStorage.setItem('@marketplace:token', token)

      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  async function signOut() {
    await AsyncStorage.multiRemove(['@marketplace:user', '@marketplace:token'])
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  function updateUser(updatedUser: User) {
    setUser(updatedUser)
    AsyncStorage.setItem('@marketplace:user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signed: !!user,
        loading,
        signIn,
        signUp,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}