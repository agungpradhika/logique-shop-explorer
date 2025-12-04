import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: 'gray.50',
        color: 'gray.800',
      },
    },
  },
  colors: {
    brand: {
      50: '#e0f7ff',
      100: '#b9e6ff',
      200: '#89d6ff',
      300: '#4fc2ff',
      400: '#1fb0ff',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#0b4f7a',
      900: '#0b3b57',
    },
  },
  fonts: {
    heading: 'Space Grotesk, "Segoe UI", -apple-system, system-ui, sans-serif',
    body: 'Space Grotesk, "Segoe UI", -apple-system, system-ui, sans-serif',
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: 'lg',
        fontWeight: 'semibold',
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'xl',
        },
      },
    },
  },
})

export default theme
