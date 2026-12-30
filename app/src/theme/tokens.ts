import { Platform, ViewStyle } from 'react-native';

export const lightColors = {
  ink: '#0B1020',
  paper: '#EEF3FB',
  surface: 'rgba(255, 255, 255, 0.58)',
  surfaceStrong: 'rgba(255, 255, 255, 0.78)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.40)',
  line: 'rgba(255, 255, 255, 0.72)',
  lineSubtle: 'rgba(15, 23, 42, 0.08)',
  muted: '#5A647E',
  signal: '#007AFF',
  signalSubtle: 'rgba(0, 122, 255, 0.12)',
  safe: '#16A36A',
  safeSubtle: 'rgba(22, 163, 106, 0.13)',
  caution: '#E69500',
  cautionSubtle: 'rgba(230, 149, 0, 0.14)',
  danger: '#E53935',
  dangerSubtle: 'rgba(229, 57, 53, 0.13)',
  accentPurple: '#5E5CE6',
  accentCyan: '#32ADE6',
};

export const darkColors = {
  ink: '#F5F7FF',
  paper: '#060914',
  surface: 'rgba(22, 28, 48, 0.54)',
  surfaceStrong: 'rgba(26, 33, 56, 0.76)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.07)',
  line: 'rgba(255, 255, 255, 0.18)',
  lineSubtle: 'rgba(255, 255, 255, 0.09)',
  muted: '#A3AEC8',
  signal: '#3B9EFF',
  signalSubtle: 'rgba(59, 158, 255, 0.18)',
  safe: '#30D158',
  safeSubtle: 'rgba(48, 209, 88, 0.16)',
  caution: '#FFD60A',
  cautionSubtle: 'rgba(255, 214, 10, 0.15)',
  danger: '#FF453A',
  dangerSubtle: 'rgba(255, 69, 58, 0.17)',
  accentPurple: '#7D7AFF',
  accentCyan: '#64D2FF',
};

export type GlassVariant = 'card' | 'elevated' | 'subtle' | 'pill' | 'signal' | 'safe' | 'caution' | 'danger' | 'darkPill';

export function getGlassStyle(isDarkMode: boolean, variant: GlassVariant = 'card'): ViewStyle {
  const isWeb = Platform.OS === 'web';

  const palettes: Record<GlassVariant, { bg: string; border: string; blur: string; shadow: string; inset: string; radius?: number }> = isDarkMode
    ? {
        card: {
          bg: 'rgba(20, 26, 46, 0.52)',
          border: 'rgba(255, 255, 255, 0.16)',
          blur: 'blur(26px) saturate(190%)',
          shadow: '0 12px 36px rgba(0, 0, 0, 0.42)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(255, 255, 255, 0.04)',
        },
        elevated: {
          bg: 'rgba(22, 29, 52, 0.72)',
          border: 'rgba(255, 255, 255, 0.22)',
          blur: 'blur(36px) saturate(210%)',
          shadow: '0 20px 52px rgba(0, 0, 0, 0.55)',
          inset: 'inset 0 1.5px 0 rgba(255, 255, 255, 0.30), inset 0 -1px 0 rgba(255, 255, 255, 0.06)',
        },
        subtle: {
          bg: 'rgba(255, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.12)',
          blur: 'blur(16px) saturate(160%)',
          shadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        },
        pill: {
          bg: 'rgba(26, 33, 58, 0.62)',
          border: 'rgba(255, 255, 255, 0.22)',
          blur: 'blur(24px) saturate(200%)',
          shadow: '0 8px 24px rgba(0, 0, 0, 0.38)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.26)',
          radius: 9999,
        },
        signal: {
          bg: 'rgba(10, 132, 255, 0.20)',
          border: 'rgba(100, 180, 255, 0.40)',
          blur: 'blur(20px) saturate(180%)',
          shadow: '0 8px 24px rgba(10, 132, 255, 0.20)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.25)',
        },
        safe: {
          bg: 'rgba(48, 209, 88, 0.16)',
          border: 'rgba(48, 209, 88, 0.36)',
          blur: 'blur(20px) saturate(180%)',
          shadow: '0 8px 24px rgba(48, 209, 88, 0.14)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.20)',
        },
        caution: {
          bg: 'rgba(255, 214, 10, 0.14)',
          border: 'rgba(255, 214, 10, 0.34)',
          blur: 'blur(20px) saturate(180%)',
          shadow: '0 8px 24px rgba(255, 214, 10, 0.12)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.20)',
        },
        danger: {
          bg: 'rgba(255, 69, 58, 0.18)',
          border: 'rgba(255, 99, 90, 0.40)',
          blur: 'blur(20px) saturate(180%)',
          shadow: '0 8px 24px rgba(255, 69, 58, 0.20)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.22)',
        },
        darkPill: {
          bg: 'rgba(10, 14, 28, 0.72)',
          border: 'rgba(255, 255, 255, 0.22)',
          blur: 'blur(28px) saturate(200%)',
          shadow: '0 14px 36px rgba(0, 0, 0, 0.46)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.24)',
        },
      }
    : {
        card: {
          bg: 'rgba(255, 255, 255, 0.56)',
          border: 'rgba(255, 255, 255, 0.78)',
          blur: 'blur(26px) saturate(195%)',
          shadow: '0 10px 32px rgba(31, 49, 105, 0.10)',
          inset: 'inset 0 1.5px 0 rgba(255, 255, 255, 0.92), inset 0 -1px 0 rgba(255, 255, 255, 0.35)',
        },
        elevated: {
          bg: 'rgba(255, 255, 255, 0.74)',
          border: 'rgba(255, 255, 255, 0.90)',
          blur: 'blur(36px) saturate(210%)',
          shadow: '0 18px 48px rgba(20, 38, 88, 0.14)',
          inset: 'inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(255, 255, 255, 0.45)',
        },
        subtle: {
          bg: 'rgba(255, 255, 255, 0.38)',
          border: 'rgba(255, 255, 255, 0.62)',
          blur: 'blur(16px) saturate(165%)',
          shadow: '0 4px 14px rgba(31, 49, 105, 0.06)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.80)',
        },
        pill: {
          bg: 'rgba(255, 255, 255, 0.68)',
          border: 'rgba(255, 255, 255, 0.88)',
          blur: 'blur(24px) saturate(200%)',
          shadow: '0 8px 22px rgba(24, 42, 92, 0.12)',
          inset: 'inset 0 1.5px 0 rgba(255, 255, 255, 0.96)',
          radius: 9999,
        },
        signal: {
          bg: 'rgba(0, 122, 255, 0.12)',
          border: 'rgba(0, 122, 255, 0.30)',
          blur: 'blur(20px) saturate(185%)',
          shadow: '0 8px 22px rgba(0, 122, 255, 0.12)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.72)',
        },
        safe: {
          bg: 'rgba(22, 163, 106, 0.12)',
          border: 'rgba(22, 163, 106, 0.28)',
          blur: 'blur(20px) saturate(185%)',
          shadow: '0 8px 20px rgba(22, 163, 106, 0.10)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.68)',
        },
        caution: {
          bg: 'rgba(230, 149, 0, 0.12)',
          border: 'rgba(230, 149, 0, 0.30)',
          blur: 'blur(20px) saturate(185%)',
          shadow: '0 8px 20px rgba(230, 149, 0, 0.10)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.68)',
        },
        danger: {
          bg: 'rgba(229, 57, 53, 0.12)',
          border: 'rgba(229, 57, 53, 0.30)',
          blur: 'blur(20px) saturate(185%)',
          shadow: '0 8px 20px rgba(229, 57, 53, 0.12)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.68)',
        },
        darkPill: {
          bg: 'rgba(14, 22, 46, 0.72)',
          border: 'rgba(255, 255, 255, 0.26)',
          blur: 'blur(28px) saturate(200%)',
          shadow: '0 14px 36px rgba(10, 16, 40, 0.28)',
          inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.32)',
        },
      };

  const p = palettes[variant];

  const base: ViewStyle = {
    backgroundColor: p.bg,
    borderColor: p.border,
    borderWidth: 1,
    ...(p.radius ? { borderRadius: p.radius } : {}),
  };

  if (isWeb) {
    return {
      ...base,
      backdropFilter: p.blur,
      WebkitBackdropFilter: p.blur,
      boxShadow: `${p.inset}, ${p.shadow}`,
    } as ViewStyle;
  }

  return {
    ...base,
    shadowColor: isDarkMode ? '#000000' : '#1b2b5e',
    shadowOffset: { width: 0, height: variant === 'elevated' ? 12 : 6 },
    shadowOpacity: isDarkMode ? 0.36 : 0.1,
    shadowRadius: variant === 'elevated' ? 24 : 14,
    elevation: variant === 'elevated' ? 10 : 4,
  };
}

export const themeTokens = {
  radii: {
    sheet: 32,
    card: 24,
    button: 16,
    input: 16,
    pill: 9999,
    circle: 9999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    screen: 18,
  },
  typography: {
    headingFont:
      Platform.OS === 'web'
        ? '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif'
        : 'System',
    subheadingFont:
      Platform.OS === 'web'
        ? '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif'
        : 'System',
    bodyFont:
      Platform.OS === 'web'
        ? '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif'
        : 'System',
    bodyMedium:
      Platform.OS === 'web'
        ? '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif'
        : 'System',
    bodySemiBold:
      Platform.OS === 'web'
        ? '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif'
        : 'System',
  },
  touchTarget: {
    minHeight: 48,
    minWidth: 48,
  },
};

export type ThemeColors = typeof lightColors;
