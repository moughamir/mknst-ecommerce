import { ThemeConfig, ThemeColors, TypographyConfig, RadiusConfig } from './types'

// Default Geist typography
const defaultTypography: TypographyConfig = {
  fontSans: 'Geist, Geist Fallback',
  fontMono: 'Geist Mono, Geist Mono Fallback',
  fontFallback: 'system-ui, -apple-system, sans-serif'
}

// Default radius configuration
const defaultRadius: RadiusConfig = {
  none: '0px',
  sm: 'calc(0.125rem - 4px)',
  md: 'calc(0.375rem - 2px)',
  lg: '0.5rem',
  xl: 'calc(0.75rem + 4px)',
  full: '9999px'
}

// Light theme colors (default)
export const lightThemeColors: ThemeColors = {
  background: 'oklch(1 0 0)',
  foreground: 'oklch(0.145 0 0)',
  card: 'oklch(1 0 0)',
  'card-foreground': 'oklch(0.145 0 0)',
  popover: 'oklch(1 0 0)',
  'popover-foreground': 'oklch(0.145 0 0)',
  primary: 'oklch(0.205 0 0)',
  'primary-foreground': 'oklch(0.985 0 0)',
  secondary: 'oklch(0.97 0 0)',
  'secondary-foreground': 'oklch(0.205 0 0)',
  muted: 'oklch(0.97 0 0)',
  'muted-foreground': 'oklch(0.556 0 0)',
  accent: 'oklch(0.97 0 0)',
  'accent-foreground': 'oklch(0.205 0 0)',
  destructive: 'oklch(0.577 0.245 27.325)',
  'destructive-foreground': 'oklch(0.577 0.245 27.325)',
  border: 'oklch(0.922 0 0)',
  input: 'oklch(0.922 0 0)',
  ring: 'oklch(0.708 0 0)',
  'chart-1': 'oklch(0.646 0.222 41.116)',
  'chart-2': 'oklch(0.6 0.118 184.704)',
  'chart-3': 'oklch(0.398 0.07 227.392)',
  'chart-4': 'oklch(0.828 0.189 84.429)',
  'chart-5': 'oklch(0.769 0.188 70.08)',
  sidebar: 'oklch(0.985 0 0)',
  'sidebar-foreground': 'oklch(0.145 0 0)',
  'sidebar-primary': 'oklch(0.205 0 0)',
  'sidebar-primary-foreground': 'oklch(0.985 0 0)',
  'sidebar-accent': 'oklch(0.97 0 0)',
  'sidebar-accent-foreground': 'oklch(0.205 0 0)',
  'sidebar-border': 'oklch(0.922 0 0)',
  'sidebar-ring': 'oklch(0.708 0 0)'
}

// Dark theme colors
export const darkThemeColors: ThemeColors = {
  background: 'oklch(0.145 0 0)',
  foreground: 'oklch(0.985 0 0)',
  card: 'oklch(0.145 0 0)',
  'card-foreground': 'oklch(0.985 0 0)',
  popover: 'oklch(0.145 0 0)',
  'popover-foreground': 'oklch(0.985 0 0)',
  primary: 'oklch(0.985 0 0)',
  'primary-foreground': 'oklch(0.205 0 0)',
  secondary: 'oklch(0.269 0 0)',
  'secondary-foreground': 'oklch(0.985 0 0)',
  muted: 'oklch(0.269 0 0)',
  'muted-foreground': 'oklch(0.708 0 0)',
  accent: 'oklch(0.269 0 0)',
  'accent-foreground': 'oklch(0.985 0 0)',
  destructive: 'oklch(0.396 0.141 25.723)',
  'destructive-foreground': 'oklch(0.637 0.237 25.331)',
  border: 'oklch(0.269 0 0)',
  input: 'oklch(0.269 0 0)',
  ring: 'oklch(0.439 0 0)',
  'chart-1': 'oklch(0.488 0.243 264.376)',
  'chart-2': 'oklch(0.696 0.17 162.48)',
  'chart-3': 'oklch(0.769 0.188 70.08)',
  'chart-4': 'oklch(0.627 0.265 303.9)',
  'chart-5': 'oklch(0.645 0.246 16.439)',
  sidebar: 'oklch(0.205 0 0)',
  'sidebar-foreground': 'oklch(0.985 0 0)',
  'sidebar-primary': 'oklch(0.488 0.243 264.376)',
  'sidebar-primary-foreground': 'oklch(0.985 0 0)',
  'sidebar-accent': 'oklch(0.269 0 0)',
  'sidebar-accent-foreground': 'oklch(0.985 0 0)',
  'sidebar-border': 'oklch(0.269 0 0)',
  'sidebar-ring': 'oklch(0.439 0 0)'
}

// Blue theme colors (brand theme)
export const blueThemeColors: ThemeColors = {
  ...lightThemeColors,
  primary: 'oklch(0.5 0.15 240)',
  'primary-foreground': 'oklch(0.98 0 0)',
  secondary: 'oklch(0.95 0.02 240)',
  'secondary-foreground': 'oklch(0.2 0.1 240)',
  accent: 'oklch(0.92 0.05 240)',
  'accent-foreground': 'oklch(0.3 0.15 240)'
}

// Green theme colors (nature theme)
export const greenThemeColors: ThemeColors = {
  ...lightThemeColors,
  primary: 'oklch(0.6 0.15 140)',
  'primary-foreground': 'oklch(0.98 0 0)',
  secondary: 'oklch(0.94 0.02 140)',
  'secondary-foreground': 'oklch(0.2 0.1 140)',
  accent: 'oklch(0.92 0.05 140)',
  'accent-foreground': 'oklch(0.3 0.15 140)'
}

// Theme definitions
export const themes: Record<string, ThemeConfig> = {
  light: {
    name: 'light',
    label: 'Light',
    colors: lightThemeColors,
    typography: defaultTypography,
    radius: defaultRadius
  },
  dark: {
    name: 'dark',
    label: 'Dark',
    colors: darkThemeColors,
    typography: defaultTypography,
    radius: defaultRadius
  },
  blue: {
    name: 'blue',
    label: 'Blue',
    colors: blueThemeColors,
    typography: defaultTypography,
    radius: defaultRadius
  },
  green: {
    name: 'green',
    label: 'Green',
    colors: greenThemeColors,
    typography: defaultTypography,
    radius: defaultRadius
  }
}
