import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useUserStore } from '@/store';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export function ScoreRing({ score, size = 64, strokeWidth = 5, showLabel = true }: ScoreRingProps) {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  let scoreColor = colors.safe;
  let statusText = 'Safe';
  let IconComponent = ShieldCheck;
  let tintBg = colors.safeSubtle;

  if (score < 50) {
    scoreColor = colors.danger;
    statusText = 'Unsafe';
    IconComponent = ShieldAlert;
    tintBg = colors.dangerSubtle;
  } else if (score < 75) {
    scoreColor = colors.caution;
    statusText = 'Caution';
    IconComponent = AlertTriangle;
    tintBg = colors.cautionSubtle;
  }

  const roundedScore = Math.round(score);

  return (
    <View style={styles.container}>
      <View
        style={[
          getGlassStyle(isDarkMode, 'subtle'),
          styles.ringOuter,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: scoreColor,
            backgroundColor: tintBg,
          },
        ]}
      >
        <Text style={[styles.scoreText, { color: colors.ink, fontSize: size * 0.32 }]}>
          {roundedScore}
        </Text>
      </View>
      {showLabel && (
        <View style={[styles.labelPill, { backgroundColor: tintBg }]}>
          <IconComponent size={11} color={scoreColor} />
          <Text style={[styles.labelText, { color: scoreColor }]}>{statusText}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOuter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  labelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 5,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  labelText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
});
