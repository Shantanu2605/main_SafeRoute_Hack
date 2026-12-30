import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, Navigation, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react-native';
import { RouteAlternative } from '@/services/api';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { lightColors, darkColors, getGlassStyle, themeTokens } from '@/theme/tokens';
import { useUserStore } from '@/store';

interface RouteCardProps {
  route: RouteAlternative;
  isSelected: boolean;
  onSelect: () => void;
  onOpenDetails: () => void;
}

export function RouteCard({ route, isSelected, onSelect, onOpenDetails }: RouteCardProps) {
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  const durationMin = Math.ceil(route.duration_s / 60);
  const distanceKm = (route.distance_m / 1000).toFixed(1);

  return (
    <TouchableOpacity
      activeOpacity={0.86}
      onPress={onSelect}
      style={[
        getGlassStyle(isDarkMode, isSelected ? 'signal' : 'subtle'),
        styles.card,
        {
          borderColor: isSelected ? colors.signal : colors.line,
          borderWidth: isSelected ? 1.5 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${route.title}, Safety score ${route.safety_score}, Duration ${durationMin} minutes`}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleContainer}>
          <View style={styles.titleBadgeRow}>
            <Text style={[styles.title, { color: colors.ink }]}>{route.title}</Text>
            {isSelected && (
              <View style={[styles.selectedBadge, { backgroundColor: colors.signal }]}>
                <CheckCircle2 size={11} color="#ffffff" />
                <Text style={styles.selectedBadgeText}>Active</Text>
              </View>
            )}
          </View>
          <Text style={[styles.reason, { color: colors.muted }]} numberOfLines={2}>
            {route.one_line_reason}
          </Text>
        </View>
        <ScoreRing score={route.safety_score} size={50} strokeWidth={4} />
      </View>

      <View style={[styles.metricsDivider, { backgroundColor: colors.lineSubtle }]} />

      <View style={styles.footerRow}>
        <View style={styles.metricGroup}>
          <View style={[styles.metricPill, { backgroundColor: colors.surfaceSubtle }]}>
            <Clock size={13} color={colors.muted} />
            <Text style={[styles.metricText, { color: colors.ink }]}>{durationMin} min</Text>
          </View>
          <View style={[styles.metricPill, { backgroundColor: colors.surfaceSubtle }]}>
            <Navigation size={13} color={colors.muted} />
            <Text style={[styles.metricText, { color: colors.ink }]}>{distanceKm} km</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onOpenDetails}
          style={styles.detailsBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.detailsLink, { color: colors.signal }]}>Breakdown</Text>
          <ChevronRight size={14} color={colors.signal} />
        </TouchableOpacity>
      </View>

      {route.weakest_stretch && (
        <View
          style={[
            getGlassStyle(isDarkMode, 'caution'),
            styles.weakStretchBanner,
          ]}
        >
          <AlertTriangle size={13} color={colors.caution} />
          <Text style={[styles.weakStretchText, { color: colors.ink }]} numberOfLines={1}>
            {route.weakest_stretch.reason}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: themeTokens.radii.card,
    padding: 15,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleContainer: {
    flex: 1,
  },
  titleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  selectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  selectedBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  reason: {
    fontSize: 12.5,
    lineHeight: 17,
    marginTop: 2,
  },
  metricsDivider: {
    height: 1,
    marginVertical: 10,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  metricPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  metricText: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  detailsLink: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  weakStretchBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 10,
  },
  weakStretchText: {
    fontSize: 11.5,
    fontWeight: '600',
    flex: 1,
  },
});
