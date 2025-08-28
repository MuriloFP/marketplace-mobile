import React, { useEffect } from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '../../src/config/theme'
import Svg, { Path, Rect } from 'react-native-svg'

const { width, height } = Dimensions.get('window')

export default function SplashScreen() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/login')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <Svg width={96} height={72} viewBox="0 0 96 72">
            <Rect 
              x={0} 
              y={5.58} 
              width={60.94} 
              height={60.76} 
              rx={4.2} 
              fill={theme.colors.orange.main}
            />
            <Path
              d="M47.07 0L95 0V72H47.07V0Z"
              fill={theme.colors.blue.main}
            />
          </Svg>
        </View>
        <Text style={styles.title}>Marketplace</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    gap: 24,
  },
  logo: {
    width: 96,
    height: 72,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.light as any,
    color: theme.colors.text.primary,
    letterSpacing: 0.5,
  },
})