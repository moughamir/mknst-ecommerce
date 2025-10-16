'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { AppConfig, ConfigContextType, ThemeConfig } from './types'
import { defaultConfig, configRegistry } from './index'
import { applyTheme, generateCSSVariables } from './utils'

/**
 * Configuration context for React components
 * Provides centralized configuration management with theme switching
 */

const ConfigContext = createContext<ConfigContextType | undefined>(undefined)

interface ConfigProviderProps {
  children: ReactNode
  initialConfig?: Partial<AppConfig>
}

export function ConfigProvider({ children, initialConfig }: ConfigProviderProps) {
  const [config, setConfig] = useState<AppConfig>(() => {
    // Load from localStorage first, fallback to default config
    const savedConfig = localStorage.getItem('tagra-config')
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig)
        return { ...defaultConfig, ...initialConfig, ...parsed }
      } catch (error) {
        console.warn('Failed to parse saved config, using defaults:', error)
      }
    }
    return { ...defaultConfig, ...initialConfig }
  })

  // Save to localStorage whenever config changes
  useEffect(() => {
    localStorage.setItem('tagra-config', JSON.stringify(config))
  }, [config])

  // Apply theme CSS variables to document root
  useEffect(() => {
    const root = document.documentElement
    const cssVars = generateCSSVariables(config.theme.colors)

    Object.entries(cssVars).forEach(([property, value]) => {
      root.style.setProperty(property, value)
    })

    // Set typography variables
    root.style.setProperty('--font-sans', config.theme.typography.fontSans)
    root.style.setProperty('--font-mono', config.theme.typography.fontMono)

    // Set layout variables
    root.style.setProperty('--container-max-width', config.layout.maxWidth)

    // Set animation variables
    Object.entries(config.animation.duration).forEach(([key, value]) => {
      root.style.setProperty(`--animation-duration-${key}`, value)
    })

    Object.entries(config.animation.easing).forEach(([key, value]) => {
      root.style.setProperty(`--animation-easing-${key}`, value)
    })

    // Set responsive variables
    Object.entries(config.layout.padding).forEach(([key, value]) => {
      root.style.setProperty(`--padding-${key}`, value)
    })

    Object.entries(config.layout.gap).forEach(([key, value]) => {
      root.style.setProperty(`--gap-${key}`, value)
    })

  }, [config])

  const updateConfig = (updates: Partial<AppConfig>) => {
    setConfig(prevConfig => ({ ...prevConfig, ...updates }))
  }

  const updateTheme = (themeUpdates: Partial<ThemeConfig>) => {
    setConfig(prevConfig => ({
      ...prevConfig,
      theme: { ...prevConfig.theme, ...themeUpdates }
    }))
  }

  const switchTheme = (themeName: string) => {
    setConfig(prevConfig => applyTheme(themeName, prevConfig))
  }

  const resetConfig = () => {
    setConfig(defaultConfig)
    localStorage.removeItem('tagra-config')
  }

  const contextValue: ConfigContextType = {
    config,
    updateConfig,
    updateTheme,
    switchTheme,
    resetConfig
  }

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  )
}

/**
 * Hook to access configuration context
 * Follows React best practices for context usage
 */
export function useConfig(): ConfigContextType {
  const context = useContext(ConfigContext)

  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider')
  }

  return context
}

/**
 * Hook to access theme configuration only
 * Useful for components that only need theme data
 */
export function useTheme() {
  const { config, switchTheme, updateTheme } = useConfig()
  return {
    theme: config.theme,
    switchTheme,
    updateTheme
  }
}

export function useLayout() {
  const { config } = useConfig()
  return config.layout
}

export function useAnimation() {
  const { config } = useConfig()
  return config.animation
}
