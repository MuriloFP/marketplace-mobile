// Tema extraído do Figma - App de Marketplace
export const theme = {
  colors: {
    // Primary Colors - Orange (cores principais do produto)
    orange: {
      main: '#f24c0c',    // Orange principal
      dark: '#c33c08',    // Orange escuro
    },
    
    // Blue Colors (cores secundárias)
    blue: {
      light: '#d7eff9',   // Azul claro
      main: '#5ec5fd',    // Azul médio
      dark: '#0094e5',    // Azul escuro
    },
    
    // Base/Background Colors
    white: '#ffffff',
    background: '#fbf4f4',    // Background principal dos cards
    backgroundAlt: '#f5eaea', // Background alternativo
    dark: '#29292e',          // Background escuro (sections)
    
    // Grayscale
    gray: {
      100: '#f5eaea',
      200: '#adadad',
      300: '#939393',
      400: '#666666',
      500: '#3d3d3d',
      600: '#1d1d1d',
      700: '#29292e',
    },
    
    // Semantic/Feedback Colors
    error: '#dc3545',
    success: '#28a745',
    warning: '#f24c0c',  // Using orange for warnings
    info: '#5ec5fd',     // Using blue for info
    
    // Text colors
    text: {
      primary: '#1d1d1d',
      secondary: '#666666',
      tertiary: '#939393',
      disabled: '#adadad',
      inverse: '#ffffff',
      light: '#09090a',  // From Figma text styles
    },
    
    // Border
    border: '#a0a0a0',
    borderLight: '#f5eaea',
    
    // Special
    transparent: 'transparent',
  },
  
  typography: {
    fontFamily: {
      regular: 'Plus Jakarta Sans',
      light: 'Plus Jakarta Sans',
      medium: 'Plus Jakarta Sans',
      semibold: 'Plus Jakarta Sans',
      bold: 'Plus Jakarta Sans',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 28,
      '4xl': 32,
      '5xl': 40,
    },
    fontWeight: {
      light: '300',
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: 1.11,    // 111.11% from Figma
      normal: 1.4,     // 140% from Figma
      relaxed: 1.75,
    },
  },
  
  spacing: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    14: 56,
    16: 64,
    18: 72,
    20: 80,
  },
  
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 10,      // From Figma color cards
    xl: 16,
    '2xl': 20,   // From Figma frames/sections
    full: 9999,
  },
  
  layout: {
    gap: {
      xs: 8,
      sm: 12,
      md: 20,
      lg: 48,
      xl: 72,
    },
    padding: {
      sm: 40,
      md: 56,
      lg: 80,
    }
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
}