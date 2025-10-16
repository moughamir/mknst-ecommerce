# Configuration System Documentation

## Overview

The Mknst e-commerce application features a comprehensive, pluggable configuration system that follows clean architecture principles (DRY, SOLID, KISS, YAGNI). This system allows for easy customization of themes, layouts, colors, and other application settings.

## Architecture

### Core Components

1. **Types** (`lib/config/types.ts`) - Core type definitions
2. **Themes** (`lib/config/themes.ts`) - Built-in theme definitions
3. **Configuration** (`lib/config/index.ts`) - Main configuration registry
4. **Context** (`lib/config/context.tsx`) - React context for configuration management
5. **Utilities** (`lib/config/utils.ts`) - Helper functions and utilities

### Key Features

- **Unified Configuration**: Single entry point for all application settings
- **Theme System**: Multiple built-in themes with easy switching
- **Pluggable Architecture**: Extensible through plugins
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Performance**: Optimized with React Context and CSS variables

## Usage

### Basic Setup

```tsx
import { ConfigProvider } from '@/lib/config/context'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider>
          {children}
        </ConfigProvider>
      </body>
    </html>
  )
}
```

### Using Configuration in Components

```tsx
import { useConfig, useTheme, useLayout } from '@/lib/config/context'

function MyComponent() {
  const { config } = useConfig()
  const theme = useTheme()
  const layout = useLayout()

  return (
    <div style={{
      padding: layout.padding.md,
      color: theme.colors.foreground
    }}>
      Current theme: {theme.name}
    </div>
  )
}
```

### Theme Switching

```tsx
import { useTheme } from '@/lib/config/context'

function ThemeSwitcher() {
  const { switchTheme } = useTheme()

  return (
    <button onClick={() => switchTheme('dark')}>
      Switch to Dark Theme
    </button>
  )
}
```

## Configuration Structure

### AppConfig Interface

```typescript
interface AppConfig {
  name: string
  version: string
  theme: ThemeConfig
  layout: LayoutConfig
  animation: AnimationConfig
  components: ComponentConfig
  breakpoints: BreakpointConfig
  features: FeatureFlags
  seo: SEOConfig
}
```

### Theme Configuration

```typescript
interface ThemeConfig {
  name: string
  label: string
  colors: ThemeColors
  typography: TypographyConfig
  radius: RadiusConfig
}
```

### Built-in Themes

- **Light** - Default light theme
- **Dark** - Dark theme for low-light environments
- **Blue** - Brand-colored theme
- **Green** - Nature-themed variant

## Customization

### Adding Custom Themes

1. Define theme colors in `lib/config/themes.ts`:

```typescript
export const customThemeColors: ThemeColors = {
  background: 'oklch(0.98 0 0)',
  foreground: 'oklch(0.15 0 0)',
  primary: 'oklch(0.6 0.2 280)',
  // ... other colors
}

export const themes: Record<string, ThemeConfig> = {
  // ... existing themes
  custom: {
    name: 'custom',
    label: 'Custom Theme',
    colors: customThemeColors,
    typography: defaultTypography,
    radius: defaultRadius
  }
}
```

2. Use the theme:

```tsx
switchTheme('custom')
```

### Custom Configuration

```typescript
import { ConfigProvider } from '@/lib/config/context'
import { defaultConfig } from '@/lib/config'

const customConfig = {
  ...defaultConfig,
  layout: {
    ...defaultConfig.layout,
    maxWidth: '1440px'
  },
  features: {
    ...defaultConfig.features,
    animations: false
  }
}

<ConfigProvider initialConfig={customConfig}>
  {children}
</ConfigProvider>
```

### Plugin System

Extend functionality with plugins:

```typescript
import { configRegistry } from '@/lib/config'

const analyticsPlugin = (config) => ({
  ...config,
  analytics: {
    enabled: true,
    trackingId: 'GA-XXXXX'
  }
})

configRegistry.registerPlugin(analyticsPlugin)
```

## CSS Variables

The system automatically generates CSS variables for all theme colors:

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  /* ... more variables */
}
```

Use in components:

```tsx
<div style={{ backgroundColor: 'var(--primary)' }}>
  Primary colored element
</div>
```

## Responsive Design

### Breakpoints

```typescript
const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
}
```

### Responsive Utilities

```tsx
import { getBreakpointValue } from '@/lib/config/utils'

const columns = getBreakpointValue('lg', {
  sm: 1,
  md: 2,
  lg: 3,
  xl: 4
})
```

## Best Practices

1. **Use TypeScript**: Always use the provided types for type safety
2. **Follow Naming Conventions**: Use kebab-case for CSS variables
3. **Theme Consistency**: Maintain color contrast ratios for accessibility
4. **Performance**: Use `useTheme()` or `useLayout()` for component-specific needs
5. **Extensibility**: Use the plugin system for feature additions

## Migration Guide

### From Static CSS

1. Replace hardcoded colors with CSS variables
2. Wrap application with `ConfigProvider`
3. Use configuration hooks in components
4. Remove theme-related CSS classes

### Example Migration

**Before:**
```tsx
<div className="bg-white text-black">
  Content
</div>
```

**After:**
```tsx
import { useTheme } from '@/lib/config/context'

function MyComponent() {
  const theme = useTheme()

  return (
    <div style={{
      backgroundColor: theme.colors.background,
      color: theme.colors.foreground
    }}>
      Content
    </div>
  )
}
```

## Troubleshooting

### Common Issues

1. **CSS Variables Not Updating**: Ensure `ConfigProvider` wraps your component tree
2. **TypeScript Errors**: Import types from `@/lib/config/types`
3. **Theme Not Switching**: Check theme name exists in themes registry

### Debug Information

```tsx
import { useConfig } from '@/lib/config/context'

function DebugPanel() {
  const { config } = useConfig()

  return (
    <pre>
      {JSON.stringify(config, null, 2)}
    </pre>
  )
}
```

## API Reference

### Hooks

- `useConfig()` - Full configuration access
- `useTheme()` - Theme configuration only
- `useLayout()` - Layout configuration only
- `useAnimation()` - Animation configuration only

### Utilities

- `cn()` - Class name utility with Tailwind merge
- `generateCSSVariables()` - Convert theme colors to CSS variables
- `applyTheme()` - Apply theme to configuration
- `deepMerge()` - Deep merge configuration objects
- `validateConfig()` - Validate configuration structure

### Components

- `ConfigProvider` - React context provider
- `ThemeToggle` - Theme switcher component

This configuration system provides a solid foundation for building maintainable, customizable applications while following clean architecture principles.
