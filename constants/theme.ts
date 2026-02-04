/**
 * The Park at 14th - Global Theme
 * Midnight Luxury Palette matching park14thmk web app
 */

import { Platform } from 'react-native';

// ============================================================================
// COLOR SYSTEM - HSL values converted to hex for React Native
// ============================================================================

// Helper function to convert HSL to hex (simplified - using pre-calculated values)
// HSL values from park14thmk: hsl(43 56% 52%) = #D4AF37 (champagne gold)

export const Colors = {
  // Base colors
  background: '#050505', // hsl(0 0% 2%) - obsidian
  foreground: '#FFFFFF', // hsl(0 0% 100%) - white
  
  // Card colors
  card: '#050505', // hsl(0 0% 7%)
  cardForeground: '#FFFFFF',
  
  // Primary/Champagne Gold
  primary: '#D4AF37', // hsl(43 56% 52%) - champagne gold
  primaryForeground: '#050505', // hsl(0 0% 2%) - black on gold
  
  // Secondary
  secondary: '#1C1C1C', // hsl(0 0% 11%)
  secondaryForeground: '#E6E6E6', // hsl(0 0% 90%)
  
  // Muted
  muted: '#262626', // hsl(0 0% 15%)
  mutedForeground: '#A3A3A3', // hsl(0 0% 64%)
  
  // Accent (same as primary)
  accent: '#D4AF37',
  accentForeground: '#050505',
  
  // Destructive
  destructive: '#EF4444', // hsl(0 84% 60%)
  destructiveForeground: '#FFFFFF',
  
  // Borders and inputs
  border: '#333333', // hsl(0 0% 20%)
  input: '#2626264D', // hsl(0 0% 15%)
  ring: '#D4AF37', // hsl(43 56% 52%)
  
  // Custom brand colors
  gold: '#D4AF37', // hsl(43 56% 52%)
  goldMuted: '#6B5D3F', // hsl(38 30% 35%)
  platinum: '#E6E6E6', // hsl(0 0% 90%)
  obsidian: '#050505', // hsl(0 0% 2%)
  graphiteGlass: '#1C1C1C', // hsl(0 0% 11%)
  
  // Popover
  popover: '#121212', // hsl(0 0% 7%)
  popoverForeground: '#FFFFFF',
  
  // Sidebar (if needed)
  sidebarBackground: '#0D0D0D', // hsl(0 0% 5%)
  sidebarForeground: '#E6E6E6',
  sidebarPrimary: '#D4AF37',
  sidebarPrimaryForeground: '#050505',
  sidebarAccent: '#262626',
  sidebarAccentForeground: '#E6E6E6',
  sidebarBorder: '#333333',
  sidebarRing: '#D4AF37',
  
  // Semantic colors
  text: {
    primary: '#FFFFFF',
    secondary: '#E6E6E6',
    muted: '#A3A3A3',
    gold: '#D4AF37',
    goldMuted: '#6B5D3F',
  },
  
  // Background variants
  bg: {
    primary: '#050505',
    secondary: '#121212',
    card: '#121212',
    muted: '#262626',
    glass: 'rgba(28, 28, 28, 0.8)', // graphiteGlass with opacity
  },
  
  // Border variants
  borderColor: {
    default: '#333333',
    muted: '#262626',
    gold: '#D4AF37',
    goldMuted: 'rgba(212, 175, 55, 0.3)',
  },
};

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const Fonts = {
  // Display font - Playfair Display (serif)
  display: Platform.select({
    ios: 'PlayfairDisplay_700Bold',
    android: 'serif',
    default: 'serif',
  }),
  
  displayRegular: Platform.select({
    ios: 'PlayfairDisplay_400Regular',
    android: 'serif',
    default: 'serif',
  }),
  
  // Body font - System sans-serif
  body: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'sans-serif',
  }),
  
  // Fallback fonts
  fallback: {
    display: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: 'serif',
    }),
    body: Platform.select({
      ios: 'System',
      android: 'sans-serif',
      default: 'sans-serif',
    }),
  },
};

// ============================================================================
// TYPOGRAPHY SCALE
// ============================================================================

export const Typography = {
  // Display sizes (Playfair Display)
  display: {
    xl: {
      fontSize: 36,
      lineHeight: 44,
      fontFamily: Fonts.display,
      fontWeight: '700' as const,
    },
    lg: {
      fontSize: 30,
      lineHeight: 38,
      fontFamily: Fonts.display,
      fontWeight: '700' as const,
    },
    md: {
      fontSize: 24,
      lineHeight: 32,
      fontFamily: Fonts.display,
      fontWeight: '700' as const,
    },
    sm: {
      fontSize: 20,
      lineHeight: 28,
      fontFamily: Fonts.display,
      fontWeight: '600' as const,
    },
  },
  
  // Body sizes (System font)
  body: {
    xl: {
      fontSize: 18,
      lineHeight: 28,
      fontFamily: Fonts.body,
      fontWeight: '400' as const,
      color: Colors.foreground
    },
    lg: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: Fonts.body,
      fontWeight: '400' as const,
      color: Colors.foreground
    },
    md: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: Fonts.body,
      fontWeight: '400' as const,
      color: Colors.foreground
    },
    sm: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: Fonts.body,
      fontWeight: '400' as const,
      color: Colors.foreground,
    },
  },
  
  // Semantic text styles
  heading: {
    h1: {
      fontSize: 30,
      lineHeight: 40,
      fontFamily: Fonts.display,
      fontWeight: '700' as const,
      color: Colors.foreground,
    },
    h2: {
      fontSize: 24,
      lineHeight: 32,
      fontFamily: Fonts.display,
      fontWeight: '700' as const,
      color: Colors.foreground,
    },
    h3: {
      fontSize: 20,
      lineHeight: 28,
      fontFamily: Fonts.display,
      fontWeight: '600' as const,
      color: Colors.foreground,
    },
    h4: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: Fonts.display,
      fontWeight: '600' as const,
      color: Colors.foreground
    },
    h5: {
      fontSize: 16,
      lineHeight: 20,
      fontFamily: Fonts.display,
      fontWeight: '600' as const,
      color: Colors.foreground,
    },
  },
};

// ============================================================================
// SPACING
// ============================================================================

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
  default: 16, // 1rem = 16px
};

// ============================================================================
// SHADOWS
// ============================================================================

export const Shadows = {
  // Card shadow
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  
  // Gold glow
  goldGlow: {
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 5,
  },
  
  // Button shadow
  button: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.55,
    shadowRadius: 27.5,
    elevation: 10,
  },
};

// ============================================================================
// BUTTONS
// ============================================================================

export const Buttons = {
  // Primary button (gold)
  primary: {
    width: '100%' as const,
    height: 48,
    borderRadius: BorderRadius.default,
    backgroundColor: Colors.primary,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    // Enhanced shadow with gold glow and depth
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryText: {
    ...Typography.body.lg,
    fontWeight: '600' as const,
    color: Colors.primaryForeground,
  },
  primaryDisabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
};

// ============================================================================
// GRADIENTS (for LinearGradient)
// ============================================================================

export const Gradients = {
  gold: ['#D4AF37', '#A68B2E'],
  dark: ['#121212', '#050505'],
  glass: ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)'],
};

// ============================================================================
// LEGACY COMPATIBILITY (for existing code)
// ============================================================================

export const LegacyColors = {
  light: {
    text: Colors.foreground,
    background: Colors.background,
    tint: Colors.primary,
    icon: Colors.mutedForeground,
    tabIconDefault: Colors.mutedForeground,
    tabIconSelected: Colors.primary,
  },
  dark: {
    text: Colors.foreground,
    background: Colors.background,
    tint: Colors.primary,
    icon: Colors.mutedForeground,
    tabIconDefault: Colors.mutedForeground,
    tabIconSelected: Colors.primary,
  },
};

// Export all for convenience
export default {
  Colors,
  Fonts,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Buttons,
  Gradients,
};
