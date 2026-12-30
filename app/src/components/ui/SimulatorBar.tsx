import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Play, Square, CornerDownRight, Hand, Zap, Activity, ChevronDown, ChevronUp } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useSimulatorStore } from '@/store/simulator';
import { useUserStore } from '@/store';

export function SimulatorBar() {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  const [isCollapsed, setIsCollapsed] = useState(true);

  const isActive = useSimulatorStore((s) => s.isActive);
  const speedMultiplier = useSimulatorStore((s) => s.speedMultiplier);
  const startSimulation = useSimulatorStore((s) => s.startSimulation);
  const stopSimulation = useSimulatorStore((s) => s.stopSimulation);
  const setSpeedMultiplier = useSimulatorStore((s) => s.setSpeedMultiplier);
  const triggerDeviate = useSimulatorStore((s) => s.triggerDeviate);
  const triggerStop3Min = useSimulatorStore((s) => s.triggerStop3Min);
  const triggerSpeedSpike = useSimulatorStore((s) => s.triggerSpeedSpike);
  const triggerShake = useSimulatorStore((s) => s.triggerShake);

  return (
    <View style={[getGlassStyle(isDarkMode, 'darkPill'), styles.container]}>
      <View style={[styles.topRow, isCollapsed && { marginBottom: 0 }]}>
        <TouchableOpacity
          onPress={() => setIsCollapsed(!isCollapsed)}
          style={styles.titleBadge}
          accessibilityRole="button"
          accessibilityLabel="Toggle simulator controls"
        >
          <View style={styles.simDot} />
          <Text style={styles.badgeText}>SIMULATOR</Text>
          {isCollapsed ? <ChevronDown size={12} color="#ffffff" /> : <ChevronUp size={12} color="#ffffff" />}
        </TouchableOpacity>

        <View style={styles.speedGroup}>
          {([1, 5, 10] as const).map((spd) => (
            <TouchableOpacity
              key={spd}
              onPress={() => setSpeedMultiplier(spd)}
              style={[
                styles.speedPill,
                {
                  backgroundColor:
                    speedMultiplier === spd ? colors.signal : 'rgba(255,255,255,0.12)',
                },
              ]}
            >
              <Text style={styles.speedText}>{spd}x</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={isActive ? stopSimulation : startSimulation}
          style={[
            styles.playBtn,
            { backgroundColor: isActive ? darkColors.danger : darkColors.safe },
          ]}
          accessibilityRole="button"
          accessibilityLabel={isActive ? 'Stop simulation' : 'Simulate walk'}
        >
          {isActive ? <Square size={12} color="#ffffff" /> : <Play size={12} color="#ffffff" />}
          <Text style={styles.playText}>{isActive ? 'Stop' : 'Simulate'}</Text>
        </TouchableOpacity>
      </View>

      {!isCollapsed && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.triggerRow}>
          <TouchableOpacity
            onPress={triggerDeviate}
            style={[styles.triggerBtn, { borderColor: 'rgba(255, 214, 10, 0.45)' }]}
            accessibilityLabel="Simulate route deviation"
          >
            <CornerDownRight size={13} color={darkColors.caution} />
            <Text style={styles.triggerBtnText}>Deviate &gt;150m</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={triggerStop3Min}
            style={[styles.triggerBtn, { borderColor: 'rgba(255, 214, 10, 0.45)' }]}
            accessibilityLabel="Simulate 3 minute unusual stop"
          >
            <Hand size={13} color={darkColors.caution} />
            <Text style={styles.triggerBtnText}>Stop 3 mins</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={triggerSpeedSpike}
            style={[styles.triggerBtn, { borderColor: 'rgba(255, 69, 58, 0.5)' }]}
            accessibilityLabel="Simulate speed jump"
          >
            <Zap size={13} color={darkColors.danger} />
            <Text style={styles.triggerBtnText}>Speed Spike</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={triggerShake}
            style={[styles.triggerBtn, { borderColor: 'rgba(255, 69, 58, 0.5)' }]}
            accessibilityLabel="Simulate shake / fall spike"
          >
            <Activity size={13} color={darkColors.danger} />
            <Text style={styles.triggerBtnText}>Shake / Fall</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 22,
    marginHorizontal: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  titleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  simDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#30D158',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  speedGroup: {
    flexDirection: 'row',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 2,
    borderRadius: 999,
  },
  speedPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  speedText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  playText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '700',
  },
  triggerRow: {
    flexDirection: 'row',
    gap: 7,
    paddingTop: 2,
  },
  triggerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  triggerBtnText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },
});
