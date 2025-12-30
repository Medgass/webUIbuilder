// ============================================
// AI UI Builder - Default Theme
// ============================================

import type { Theme } from '../types';

export const defaultTheme: Theme = {
  colors: {
    primary: '#3b82f6',
    secondary: '#6366f1',
    accent: '#8b5cf6',
    background: '#ffffff',
    foreground: '#0f172a',
    muted: '#f1f5f9',
    mutedForeground: '#64748b',
    border: '#e2e8f0',
    destructive: '#ef4444',
    success: '#22c55e',
    warning: '#f59e0b',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    headingFontFamily: 'Inter, system-ui, sans-serif',
    baseFontSize: '16px',
    headingSizes: {
      h1: '3rem',
      h2: '2.25rem',
      h3: '1.875rem',
      h4: '1.5rem',
      h5: '1.25rem',
      h6: '1rem',
    },
  },
  spacing: {
    unit: 4,
    scale: [0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16],
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  shadows: {
    none: 'none',
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },
};

// Preset themes
export const themes: Record<string, Theme> = {
  default: defaultTheme,
  
  dark: {
    ...defaultTheme,
    colors: {
      primary: '#3b82f6',
      secondary: '#6366f1',
      accent: '#8b5cf6',
      background: '#0f172a',
      foreground: '#f8fafc',
      muted: '#1e293b',
      mutedForeground: '#94a3b8',
      border: '#334155',
      destructive: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    },
  },
  
  pastel: {
    ...defaultTheme,
    colors: {
      primary: '#f472b6',
      secondary: '#a78bfa',
      accent: '#67e8f9',
      background: '#fdf2f8',
      foreground: '#831843',
      muted: '#fce7f3',
      mutedForeground: '#9d174d',
      border: '#fbcfe8',
      destructive: '#f87171',
      success: '#86efac',
      warning: '#fcd34d',
    },
  },
  
  forest: {
    ...defaultTheme,
    colors: {
      primary: '#22c55e',
      secondary: '#14b8a6',
      accent: '#84cc16',
      background: '#f0fdf4',
      foreground: '#14532d',
      muted: '#dcfce7',
      mutedForeground: '#166534',
      border: '#bbf7d0',
      destructive: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    },
  },
  
  ocean: {
    ...defaultTheme,
    colors: {
      primary: '#0ea5e9',
      secondary: '#06b6d4',
      accent: '#6366f1',
      background: '#f0f9ff',
      foreground: '#0c4a6e',
      muted: '#e0f2fe',
      mutedForeground: '#0369a1',
      border: '#bae6fd',
      destructive: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    },
  },
};
