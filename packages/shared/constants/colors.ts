/**
 * AYLF Community - Brand Colors
 * TypeScript color constants for use across the application
 */

export const colors = {
  // Brand Colors
  oliveGreen: '#6B7E47',
  goldenYellow: '#F4C430',
  darkGray: '#2C2C2C',
  white: '#FFFFFF',
  black: '#000000',

  // Olive Green Shades
  oliveGreenShades: {
    50: '#F2F4EF',
    100: '#E5E8DF',
    200: '#CBD1BF',
    300: '#B1BA9F',
    400: '#97A37F',
    500: '#6B7E47',
    600: '#566539',
    700: '#404C2B',
    800: '#2B331D',
    900: '#151A0F',
  },

  // Golden Yellow Shades
  goldenYellowShades: {
    50: '#FFFBF0',
    100: '#FFF7E1',
    200: '#FFEFC3',
    300: '#FFE7A5',
    400: '#FFDF87',
    500: '#F4C430',
    600: '#C39D26',
    700: '#92761C',
    800: '#614F12',
    900: '#302808',
  },

  // Semantic Colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Primary Usage
  primary: '#6B7E47', // Olive Green
  secondary: '#F4C430', // Golden Yellow
  accent: '#F4C430', // Golden Yellow

  // Backgrounds
  bgPrimary: '#FFFFFF',
  bgSecondary: '#F2F4EF',
  bgBrand: '#6B7E47',

  // Text Colors
  textPrimary: '#000000',
  textSecondary: '#2C2C2C',
  textOnBrand: '#FFFFFF',
  textOnAccent: '#000000',
} as const;

// React Native compatible export
export const RNColors = {
  oliveGreen: colors.oliveGreen,
  goldenYellow: colors.goldenYellow,
  darkGray: colors.darkGray,
  white: colors.white,
  black: colors.black,
  primary: colors.primary,
  secondary: colors.secondary,
  success: colors.success,
  error: colors.error,
  warning: colors.warning,
  info: colors.info,
};

export type ColorKey = keyof typeof colors;

