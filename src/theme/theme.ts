/**
 * Styled-components theme
 * Extend for dark/light variants, breakpoints, etc.
 */
export const theme = {
  colors: {
    bg: '#0f0f14',
    surface: '#16161d',
    surfaceElevated: '#1c1c26',
    border: '#2a2a36',
    text: '#e8e8ed',
    textSecondary: '#a0a0b0',
    textMuted: '#6b6b7b',
    primary: '#6c5ce7',
    primaryHover: '#5b4cdb',
    error: '#e74c3c',
    success: '#2ecc71',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  radii: {
    sm: '6px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
  },
  fontFamily: {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
} as const;

export type Theme = typeof theme;
