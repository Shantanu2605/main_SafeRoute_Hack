import React from 'react';
import { View, StyleSheet, Platform, ViewStyle, StyleProp } from 'react-native';
import { GlassVariant, getGlassStyle } from '@/theme/tokens';
import { useUserStore } from '@/store';

interface GlassSurfaceProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
}

/**
 * Apple-inspired Liquid Glass translucent container.
 * Renders real CSS backdrop-filter blur, specular top-edge rim highlights,
 * and layered depth shadows on Web, with graceful translucent frost on Native.
 */
export function GlassSurface({
  children,
  variant = 'card',
  style,
  borderRadius,
}: GlassSurfaceProps) {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const gStyle = getGlassStyle(isDarkMode, variant);

  return (
    <View
      style={[
        styles.base,
        gStyle,
        borderRadius !== undefined ? { borderRadius } : null,
        style,
      ]}
    >
      {/* Subtle top specular light sheen */}
      <View
        pointerEvents="none"
        style={[
          styles.specularEdge,
          {
            backgroundColor: isDarkMode
              ? 'rgba(255, 255, 255, 0.14)'
              : 'rgba(255, 255, 255, 0.72)',
          },
        ]}
      />
      {children}
    </View>
  );
}

/**
 * Fluid ambient mesh gradient backdrop placed behind screens so Liquid Glass
 * cards visibly refract vibrant soft tones, inspired by iOS 26 / visionOS.
 */
export function LiquidBackdrop() {
  const isDarkMode = useUserStore((s) => s.isDarkMode);

  if (Platform.OS === 'web') {
    const baseBg = isDarkMode
      ? 'radial-gradient(circle at 12% 10%, rgba(10, 132, 255, 0.28), transparent 42%), radial-gradient(circle at 88% 18%, rgba(125, 122, 255, 0.26), transparent 40%), radial-gradient(circle at 76% 85%, rgba(48, 209, 88, 0.18), transparent 44%), radial-gradient(circle at 18% 82%, rgba(100, 210, 255, 0.18), transparent 42%), linear-gradient(155deg, #060914 0%, #0b1124 52%, #070d1c 100%)'
      : 'radial-gradient(circle at 12% 8%, rgba(0, 122, 255, 0.20), transparent 44%), radial-gradient(circle at 88% 14%, rgba(94, 92, 230, 0.18), transparent 42%), radial-gradient(circle at 80% 86%, rgba(22, 163, 106, 0.16), transparent 45%), radial-gradient(circle at 16% 84%, rgba(50, 173, 230, 0.20), transparent 44%), linear-gradient(155deg, #eef4ff 0%, #f5f2ff 50%, #ebf7f3 100%)';

    const orb1Bg = isDarkMode
      ? 'radial-gradient(circle, rgba(59, 158, 255, 0.34) 0%, rgba(59, 158, 255, 0) 70%)'
      : 'radial-gradient(circle, rgba(0, 122, 255, 0.24) 0%, rgba(0, 122, 255, 0) 70%)';

    const orb2Bg = isDarkMode
      ? 'radial-gradient(circle, rgba(125, 122, 255, 0.30) 0%, rgba(125, 122, 255, 0) 70%)'
      : 'radial-gradient(circle, rgba(94, 92, 230, 0.22) 0%, rgba(94, 92, 230, 0) 70%)';

    const orb3Bg = isDarkMode
      ? 'radial-gradient(circle, rgba(48, 209, 88, 0.22) 0%, rgba(48, 209, 88, 0) 70%)'
      : 'radial-gradient(circle, rgba(22, 163, 106, 0.18) 0%, rgba(22, 163, 106, 0) 70%)';

    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            overflow: 'hidden',
            zIndex: 0,
            backgroundImage: baseBg,
          } as any,
        ]}
      >
        <div
          className="liquid-orb-a"
          style={{
            position: 'absolute',
            top: -120,
            left: -80,
            width: 440,
            height: 440,
            borderRadius: '50%',
            background: orb1Bg,
            filter: 'blur(42px)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="liquid-orb-b"
          style={{
            position: 'absolute',
            top: '18%',
            right: -120,
            width: 460,
            height: 460,
            borderRadius: '50%',
            background: orb2Bg,
            filter: 'blur(48px)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="liquid-orb-a"
          style={{
            position: 'absolute',
            bottom: -140,
            left: '26%',
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: orb3Bg,
            filter: 'blur(50px)',
            pointerEvents: 'none',
          }}
        />
      </View>
    );
  }

  // Native fallback with layered translucent aura circles
  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: isDarkMode ? '#060914' : '#EEF3FB',
          overflow: 'hidden',
          zIndex: 0,
        },
      ]}
    >
      <View
        style={{
          position: 'absolute',
          top: -90,
          left: -70,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: isDarkMode
            ? 'rgba(59, 158, 255, 0.22)'
            : 'rgba(0, 122, 255, 0.14)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 160,
          right: -90,
          width: 280,
          height: 280,
          borderRadius: 140,
          backgroundColor: isDarkMode
            ? 'rgba(125, 122, 255, 0.18)'
            : 'rgba(94, 92, 230, 0.12)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -80,
          left: 40,
          width: 260,
          height: 260,
          borderRadius: 130,
          backgroundColor: isDarkMode
            ? 'rgba(48, 209, 88, 0.14)'
            : 'rgba(22, 163, 106, 0.10)',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  specularEdge: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    height: 1,
    borderRadius: 1,
    opacity: 0.9,
  },
});
