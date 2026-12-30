import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AlertCircle } from 'lucide-react-native';
import { darkColors, getGlassStyle } from '@/theme/tokens';
import { useTripStore } from '@/store';

interface SOSButtonProps {
  size?: number;
}

export function SOSButton({ size = 66 }: SOSButtonProps) {
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isPressing, setIsPressing] = useState(false);
  const intervalRef = useRef<any>(null);
  const triggerSOS = useTripStore((s) => s.triggerSOS);

  const startHold = () => {
    setIsPressing(true);
    setProgress(0);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (_) {}

    const startTime = Date.now();
    const duration = 2000;

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(intervalRef.current);
        setIsPressing(false);
        setProgress(100);
        try {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        } catch (_) {}
        triggerSOS('BUTTON_HOLD_2S');
      }
    }, 40);
  };

  const cancelHold = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPressing(false);
    setProgress(0);
  };

  return (
    <View style={styles.container}>
      {isPressing && (
        <View style={[getGlassStyle(true, 'darkPill'), styles.indicatorContainer]}>
          <Text style={styles.holdText}>Keep holding for SOS...</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>
      )}

      {/* Glass outer halo ring */}
      <View
        style={[
          styles.haloRing,
          {
            width: size + 12,
            height: size + 12,
            borderRadius: (size + 12) / 2,
          },
          Platform.OS === 'web'
            ? ({
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
              } as any)
            : null,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={startHold}
          onPressOut={cancelHold}
          style={[
            styles.circleBtn,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: darkColors.danger,
              transform: [{ scale: isPressing ? 1.08 : 1 }],
            },
            Platform.OS === 'web'
              ? ({
                  backgroundImage:
                    'linear-gradient(155deg, rgba(255, 110, 102, 0.96) 0%, rgba(229, 57, 53, 0.96) 65%, rgba(190, 32, 32, 0.98) 100%)',
                  boxShadow:
                    'inset 0 1.5px 0 rgba(255, 255, 255, 0.48), 0 10px 28px rgba(229, 57, 53, 0.48)',
                } as any)
              : null,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Emergency SOS button. Hold for 2 seconds to alert trusted contacts and nearby volunteers."
        >
          <AlertCircle size={size * 0.40} color="#ffffff" strokeWidth={2.5} />
          <Text style={[styles.sosLabel, { fontSize: size * 0.17 }]}>SOS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    right: 16,
    zIndex: 999,
  },
  haloRing: {
    backgroundColor: 'rgba(255, 69, 58, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#e53935',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.42,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.65)',
  },
  sosLabel: {
    color: '#ffffff',
    fontWeight: '800',
    letterSpacing: 0.8,
    marginTop: -2,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 88,
    right: 0,
    width: 184,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  holdText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '700',
    marginBottom: 7,
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ff453a',
    borderRadius: 3,
  },
});
