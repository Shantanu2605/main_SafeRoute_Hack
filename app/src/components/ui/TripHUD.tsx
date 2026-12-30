import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { Clock, Navigation, Battery, Share2, StopCircle } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle, themeTokens } from '@/theme/tokens';
import { useTripStore, useUserStore } from '@/store';
import { ScoreRing } from '@/components/ui/ScoreRing';

export function TripHUD() {
  const selectedRoute = useTripStore((s) => s.selectedRoute);
  const origin = useTripStore((s) => s.origin);
  const destination = useTripStore((s) => s.destination);
  const batteryLevel = useTripStore((s) => s.batteryLevel);
  const trackingUrl = useTripStore((s) => s.trackingUrl);
  const endTrip = useTripStore((s) => s.endTrip);

  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  const [confirmEndOpen, setConfirmEndOpen] = useState(false);

  if (!selectedRoute) return null;

  const durationMin = Math.ceil(selectedRoute.duration_s / 60);
  const distanceKm = (selectedRoute.distance_m / 1000).toFixed(1);

  const handleShareLive = async () => {
    if (trackingUrl) {
      try {
        await Share.share({
          message: `I'm traveling safely in Delhi via SafeRoute. Follow my live journey here: ${trackingUrl}`,
          url: trackingUrl,
        });
      } catch (e) {
        console.warn('Share error', e);
      }
    }
  };

  const handleConfirmEnd = () => {
    endTrip();
    setConfirmEndOpen(false);
  };

  return (
    <View style={[getGlassStyle(isDarkMode, 'card'), styles.hudCard]}>
      {/* Top row: Destination + Safety Ring */}
      <View style={styles.topRow}>
        <View style={styles.destContainer}>
          <Text style={[styles.headingLabel, { color: colors.muted }]} numberOfLines={1}>
            From {origin.name}
          </Text>
          <Text style={[styles.destName, { color: colors.ink }]} numberOfLines={1}>
            → {destination.name}
          </Text>
          <View style={[styles.shareBadge, { backgroundColor: colors.signalSubtle }]}>
            <View style={[styles.liveDot, { backgroundColor: colors.signal }]} />
            <Text style={[styles.shareText, { color: colors.signal }]}>Live sharing active</Text>
          </View>
        </View>

        <ScoreRing score={selectedRoute.safety_score} size={50} strokeWidth={4} />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.lineSubtle }]} />

      {/* Metrics Row: ETA, Distance, Battery */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricTile, { backgroundColor: colors.surfaceSubtle }]}>
          <Clock size={14} color={colors.signal} />
          <View>
            <Text style={[styles.metricSub, { color: colors.muted }]}>ETA</Text>
            <Text style={[styles.metricVal, { color: colors.ink }]}>{durationMin} min</Text>
          </View>
        </View>

        <View style={[styles.metricTile, { backgroundColor: colors.surfaceSubtle }]}>
          <Navigation size={14} color={colors.safe} />
          <View>
            <Text style={[styles.metricSub, { color: colors.muted }]}>Distance</Text>
            <Text style={[styles.metricVal, { color: colors.ink }]}>{distanceKm} km</Text>
          </View>
        </View>

        <View style={[styles.metricTile, { backgroundColor: colors.surfaceSubtle }]}>
          <Battery size={14} color={colors.caution} />
          <View>
            <Text style={[styles.metricSub, { color: colors.muted }]}>Battery</Text>
            <Text style={[styles.metricVal, { color: colors.ink }]}>{batteryLevel}%</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons: Share & End Trip */}
      <View style={styles.btnRow}>
        <TouchableOpacity
          onPress={handleShareLive}
          style={[getGlassStyle(isDarkMode, 'subtle'), styles.shareBtn]}
          accessibilityRole="button"
          accessibilityLabel="Share live tracking link"
        >
          <Share2 size={15} color={colors.ink} />
          <Text style={[styles.btnText, { color: colors.ink }]}>Share Link</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setConfirmEndOpen(true)}
          style={[getGlassStyle(isDarkMode, 'danger'), styles.endTripBtn]}
          accessibilityRole="button"
          accessibilityLabel="End trip"
        >
          <StopCircle size={15} color={colors.danger} />
          <Text style={[styles.btnText, { color: colors.danger }]}>End Trip</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation Overlay */}
      {confirmEndOpen && (
        <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.confirmOverlay]}>
          <Text style={[styles.confirmTitle, { color: colors.ink }]}>Arrived safely?</Text>
          <Text style={[styles.confirmSub, { color: colors.muted }]}>
            Ending your trip notifies your trusted contacts that you arrived safely.
          </Text>
          <View style={styles.confirmBtnRow}>
            <TouchableOpacity
              onPress={() => setConfirmEndOpen(false)}
              style={[getGlassStyle(isDarkMode, 'subtle'), styles.confirmCancelBtn]}
            >
              <Text style={{ color: colors.ink, fontWeight: '600' }}>Keep Going</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleConfirmEnd}
              style={[styles.confirmOkBtn, { backgroundColor: colors.signal }]}
            >
              <Text style={{ color: '#ffffff', fontWeight: '700' }}>Yes, End Trip</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hudCard: {
    borderRadius: themeTokens.radii.card,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  destContainer: {
    flex: 1,
  },
  headingLabel: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  destName: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginTop: 2,
    marginBottom: 6,
  },
  shareBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  shareText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  metricTile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 14,
  },
  metricSub: {
    fontSize: 10,
    fontWeight: '600',
  },
  metricVal: {
    fontSize: 13,
    fontWeight: '700',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  shareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 999,
  },
  endTripBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 999,
  },
  btnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  confirmOverlay: {
    ...StyleSheet.absoluteFill,
    borderRadius: themeTokens.radii.card,
    padding: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  confirmTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  confirmSub: {
    fontSize: 12.5,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
  confirmBtnRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  confirmCancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  confirmOkBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
});
