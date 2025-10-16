import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { AppConfig, ThemeConfig } from './types'
import { themes } from './themes'

/**
 * Utility functions for the Mknst configuration system
 * Following KISS and DRY principles
 */

// Enhanced className utility with theme support
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Theme utility functions
export function getThemeColors(themeName: string): ThemeConfig['colors'] {
  const theme = themes[themeName]
  if (!theme) {
    console.warn(`Theme "${themeName}" not found, falling back to light theme`)
    return themes.light.colors
  }
  return theme.colors
}

export function applyTheme(themeName: string, config: AppConfig): AppConfig {
  const theme = themes[themeName]
  if (!theme) {
    console.warn(`Theme "${themeName}" not found, keeping current theme`)
    return config
  }

  return {
    ...config,
    theme: {
      ...config.theme,
      ...theme
    }
  }
}

// CSS custom properties generator
export function generateCSSVariables(colors: ThemeConfig['colors']): Record<string, string> {
  const cssVars: Record<string, string> = {}

  Object.entries(colors).forEach(([key, value]) => {
    cssVars[`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`] = value
  })

  return cssVars
}

// Responsive utility functions
export function getBreakpointValue<T>(breakpoint: keyof AppConfig['breakpoints'], values: Partial<Record<keyof AppConfig['breakpoints'], T>>): T | undefined {
  const breakpoints: (keyof AppConfig['breakpoints'])[] = ['sm', 'md', 'lg', 'xl', '2xl']

  for (const bp of breakpoints) {
    if (values[bp] !== undefined) {
      return values[bp]
    }
    if (bp === breakpoint) break
  }

  return undefined
}

// Animation utility functions
export function getAnimationDuration(speed: keyof AppConfig['animation']['duration']): string {
  return `var(--animation-duration-${speed})`
}

export function getAnimationEasing(type: keyof AppConfig['animation']['easing']): string {
  return `var(--animation-easing-${type})`
}

// Layout utility functions
export function getContainerMaxWidth(): string {
  return 'var(--container-max-width, 1280px)'
}

export function getResponsivePadding(level: keyof AppConfig['layout']['padding']): string {
  return `var(--padding-${level})`
}

export function getResponsiveGap(level: keyof AppConfig['layout']['gap']): string {
  return `var(--gap-${level})`
}

// Grid utility functions
export function getGridCols(breakpoint: keyof AppConfig['layout']['grid']['cols']): number {
  return 3 // Default fallback
}

// Color manipulation utilities
export function lightenColor(color: string, amount: number = 0.1): string {
  // Simple OKLCH lightening - in a real implementation, you'd parse OKLCH
  return color // Placeholder for now
}

export function darkenColor(color: string, amount: number = 0.1): string {
  // Simple OKLCH darkening - in a real implementation, you'd parse OKLCH
  return color // Placeholder for now
}

// Configuration validation
export function validateConfig(config: Partial<AppConfig>): string[] {
  const errors: string[] = []

  if (!config.theme?.name) {
    errors.push('Theme name is required')
  }

  if (!config.name) {
    errors.push('Application name is required')
  }

  return errors
}

// Deep merge utility for configuration updates
export function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const result = { ...target }

Object.keys(source).forEach(key => {
    const sourceValue = source[key]
    const targetValue = (result as any)[key]

    if (isObject(sourceValue) && isObject(targetValue)) {
      (result as any)[key] = deepMerge(targetValue, sourceValue)
    } else {
      (result as any)[key] = sourceValue
    }
  })

  return result
}

function isObject(item: any): item is Record<string, any> {
  return item && typeof item === 'object' && !Array.isArray(item)
}

// Type guards for configuration
export function isValidThemeName(themeName: string): themeName is keyof typeof themes {
  return themeName in themes
}

export function isValidBreakpoint(breakpoint: string): breakpoint is keyof AppConfig['breakpoints'] {
  const validBreakpoints: (keyof AppConfig['breakpoints'])[] = ['sm', 'md', 'lg', 'xl', '2xl']
  return validBreakpoints.includes(breakpoint as any)
}
