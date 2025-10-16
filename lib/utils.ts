import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Re-export configuration utilities for convenience
export * from './config/utils'
export * from './config/types'
export * from './config/themes'
