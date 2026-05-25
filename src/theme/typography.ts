import { Platform } from 'react-native';

export const typography = {
  fontFamilies: {
    terminal: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    sans: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  sizes: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    h1: 28,
  },
  weights: {
    thin: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '900' as const,
  },
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    loose: 1.75,
  },
};
