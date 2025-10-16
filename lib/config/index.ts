import { AppConfig, LayoutConfig, AnimationConfig, ComponentConfig, defaultBreakpoints } from './types'
import { themes } from './themes'

// Layout configuration
const layoutConfig: LayoutConfig = {
  maxWidth: '1280px',
  padding: {
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem'
  },
  gap: {
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  grid: {
    cols: {
      sm: 1,
      md: 2,
      lg: 3,
      xl: 4
    }
  }
}

// Animation configuration
const animationConfig: AnimationConfig = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms'
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out'
  }
}

// Component configuration (for shadcn/ui compatibility)
const componentConfig: ComponentConfig = {
  button: {
    variants: {
      default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
      destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
      outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'text-primary underline-offset-4 hover:underline'
    },
    sizes: {
      default: 'h-9 px-4 py-2',
      sm: 'h-8 rounded-md px-3 text-xs',
      lg: 'h-10 rounded-md px-8',
      icon: 'h-9 w-9'
    }
  },
  card: {
    variants: {
      default: 'rounded-lg border bg-card text-card-foreground shadow-sm'
    }
  },
  input: {
    variants: {
      default: 'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50'
    }
  }
}

// Default application configuration
export const defaultConfig: AppConfig = {
  name: 'Mknst E-commerce',
  version: '1.0.0',
  theme: themes.light,
  layout: layoutConfig,
  animation: animationConfig,
  components: componentConfig,
  breakpoints: defaultBreakpoints,
  features: {
    darkMode: true,
    sidebar: true,
    charts: true,
    animations: true
  },
  seo: {
    defaultTitle: 'Mknst - Premium Lawn Care Equipment',
    defaultDescription: 'Discover premium lawn mowers and garden equipment from Mknst. Quality products for your lawn care needs.',
    defaultKeywords: ['lawn mower', 'garden equipment', 'lawn care', 'mknst', 'premium tools'],
    defaultImage: '/og-image.jpg'
  }
}

// Configuration registry for extensibility
class ConfigRegistry {
  private plugins: Array<(config: AppConfig) => AppConfig> = []
  private currentConfig: AppConfig = defaultConfig

  registerPlugin(plugin: (config: AppConfig) => AppConfig): void {
    this.plugins.push(plugin)
  }

  async build(): Promise<AppConfig> {
    let config = { ...this.currentConfig }

    for (const plugin of this.plugins) {
      config = plugin(config)
    }

    this.currentConfig = config
    return config
  }

  getConfig(): AppConfig {
    return this.currentConfig
  }

  updateConfig(updates: Partial<AppConfig>): void {
    this.currentConfig = { ...this.currentConfig, ...updates }
  }
}

// Singleton instance
export const configRegistry = new ConfigRegistry()

// Export default configuration instance
export const appConfig = configRegistry.getConfig()
