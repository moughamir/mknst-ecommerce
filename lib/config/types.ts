/**
 * Core configuration types for the Mknst e-commerce application
 * Following Clean Architecture principles with DRY, SOLID, KISS, YAGNI
 */

// Base theme colors using OKLCH color space for better perceptual uniformity
export interface ThemeColors {
  background: string
  foreground: string
  card: string
  'card-foreground': string
  popover: string
  'popover-foreground': string
  primary: string
  'primary-foreground': string
  secondary: string
  'secondary-foreground': string
  muted: string
  'muted-foreground': string
  accent: string
  'accent-foreground': string
  destructive: string
  'destructive-foreground': string
  border: string
  input: string
  ring: string
  // Chart colors for data visualization
  'chart-1': string
  'chart-2': string
  'chart-3': string
  'chart-4': string
  'chart-5': string
  // Sidebar colors
  sidebar: string
  'sidebar-foreground': string
  'sidebar-primary': string
  'sidebar-primary-foreground': string
  'sidebar-accent': string
  'sidebar-accent-foreground': string
  'sidebar-border': string
  'sidebar-ring': string
}

// Typography configuration
export interface TypographyConfig {
  fontSans: string
  fontMono: string
  fontFallback: string
}

// Border radius configuration
export interface RadiusConfig {
  none: string
  sm: string
  md: string
  lg: string
  xl: string
  full: string
}

// Theme configuration
export interface ThemeConfig {
  name: string
  label: string
  colors: ThemeColors
  typography: TypographyConfig
  radius: RadiusConfig
}

// Layout configuration
export interface LayoutConfig {
  maxWidth: string
  padding: {
    sm: string
    md: string
    lg: string
    xl: string
  }
  gap: {
    sm: string
    md: string
    lg: string
    xl: string
  }
  grid: {
    cols: {
      sm: number
      md: number
      lg: number
      xl: number
    }
  }
}

// Animation configuration
export interface AnimationConfig {
  duration: {
    fast: string
    normal: string
    slow: string
  }
  easing: {
    ease: string
    easeIn: string
    easeOut: string
    easeInOut: string
  }
}

// Component configuration
export interface ComponentConfig {
  button: {
    variants: Record<string, any>
    sizes: Record<string, any>
  }
  card: {
    variants: Record<string, any>
  }
  input: {
    variants: Record<string, any>
  }
}

// Breakpoint configuration
export interface BreakpointConfig {
  sm: string
  md: string
  lg: string
  xl: string
  '2xl': string
}

// Main application configuration
export interface AppConfig {
  name: string
  version: string
  theme: ThemeConfig
  layout: LayoutConfig
  animation: AnimationConfig
  components: ComponentConfig
  breakpoints: BreakpointConfig
  features: {
    darkMode: boolean
    sidebar: boolean
    charts: boolean
    animations: boolean
  }
  seo: {
    defaultTitle: string
    defaultDescription: string
    defaultKeywords: string[]
    defaultImage?: string
  }
}

// Plugin interface for extensibility
export interface ConfigPlugin {
  name: string
  version: string
  apply: (config: AppConfig) => AppConfig | Promise<AppConfig>
}

// Configuration context for React components
export interface ConfigContextType {
  config: AppConfig
  updateConfig: (updates: Partial<AppConfig>) => void
  updateTheme: (theme: Partial<ThemeConfig>) => void
  switchTheme: (themeName: string) => void
  resetConfig: () => void
}

// Default configuration values
export const defaultRadius: RadiusConfig = {
  none: '0px',
  sm: 'calc(0.125rem - 4px)',
  md: 'calc(0.375rem - 2px)',
  lg: '0.5rem',
  xl: 'calc(0.75rem + 4px)',
  full: '9999px'
}

export const defaultBreakpoints: BreakpointConfig = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
}
