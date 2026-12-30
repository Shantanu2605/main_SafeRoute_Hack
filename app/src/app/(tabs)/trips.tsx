import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Navigation, Clock, MessageSquare, CheckCircle2 } from 'lucide-react-native';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { TripHUD } from '@/components/ui/TripHUD';
import { LiquidBackdrop } from '@/components/ui/LiquidGlass';
import { lightColors, darkColors, getGlassStyle, themeTokens } from '@/theme/tokens';
import { useTripStore, useUserStore } from '@/store';

export default function TripsScreen() {
  const router = useRouter();
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;
  const status = useTripStore((s) => s.status);
  const isTripActive = status === 'ACTIVE';

  const pastTrips = [
    {
      id: 'past-1',
      date: 'Today, 6:30 PM',
      origin: 'Connaught Place, Central Delhi',
      destination: 'Hauz Khas Village, South Delhi',
      safetyScore: 89.5,
      durationMin: 32,
      distanceKm: 8.2,
      status: 'ARRIVED_SAFELY',
      summary: 'Well-lit corridor via Janpath and AIIMS emergency zone. No alerts triggered.',
    },
    {
      id: 'past-2',
      date: 'Yesterday, 8:15 PM',
      origin: 'New Delhi Railway Station (NDLS)',
      destination: 'India Gate, Rajpath',
      safetyScore: 92.0,
      durationMin: 18,
      distanceKm: 3.1,
      status: 'ARRIVED_SAFELY',
      summary: 'Monitored central corridor with high police presence. Live tracking shared with 3 contacts.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LiquidBackdrop />

      <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.header]}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.ink }]}>My Trips</Text>
          <Text style={[styles.headerSub, { color: colors.muted }]}>Safe journey history & telemetry</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/sent-messages')}
          style={[getGlassStyle(isDarkMode, 'pill'), styles.messageLogBtn]}
          accessibilityLabel="View sent alert messages log"
        >
          <MessageSquare size={15} color={colors.signal} />
          <Text style={[styles.messageLogText, { color: colors.signal }]}>Sent Alerts</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <View style={styles.contentMax}>
          {isTripActive && (
            <View style={styles.section}>
              <Text style={[styles.sectionHeading, { color: colors.signal }]}>
                Active Journey in Progress
              </Text>
              <TripHUD />
            </View>
          )}

          <View style={styles.section}>
            <Text style={[styles.sectionHeading, { color: colors.muted }]}>Completed Trips</Text>

            {pastTrips.map((trip) => (
              <View key={trip.id} style={[getGlassStyle(isDarkMode, 'card'), styles.tripCard]}>
                <View style={styles.cardHeader}>
                  <View style={styles.destMeta}>
                    <Text style={[styles.tripDate, { color: colors.muted }]}>{trip.date}</Text>
                    <Text style={[styles.tripDest, { color: colors.ink }]}>{trip.destination}</Text>
                    <Text style={[styles.tripOrigin, { color: colors.muted }]}>From {trip.origin}</Text>
                  </View>
                  <ScoreRing score={trip.safetyScore} size={48} strokeWidth={4} />
                </View>

                <View style={[styles.divider, { backgroundColor: colors.lineSubtle }]} />

                <View style={styles.cardMetrics}>
                  <View style={[styles.metricPill, { backgroundColor: colors.surfaceSubtle }]}>
                    <Clock size={13} color={colors.muted} />
                    <Text style={[styles.metricText, { color: colors.ink }]}>{trip.durationMin} min</Text>
                  </View>
                  <View style={[styles.metricPill, { backgroundColor: colors.surfaceSubtle }]}>
                    <Navigation size={13} color={colors.muted} />
                    <Text style={[styles.metricText, { color: colors.ink }]}>{trip.distanceKm} km</Text>
                  </View>
                  <View style={[styles.metricPill, { backgroundColor: colors.safeSubtle }]}>
                    <CheckCircle2 size={13} color={colors.safe} />
                    <Text style={[styles.metricText, { color: colors.safe }]}>Arrived Safely</Text>
                  </View>
                </View>

                <Text style={[styles.summaryText, { color: colors.muted }]}>{trip.summary}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
  header: {
    marginTop: 10,
    marginHorizontal: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 20,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  headerSub: { fontSize: 12, marginTop: 1 },
  messageLogBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
  },
  messageLogText: { fontSize: 12.5, fontWeight: '700' },
  scrollBody: { padding: 16, paddingBottom: 112 },
  contentMax: { width: '100%', maxWidth: 680, alignSelf: 'center' },
  section: { marginBottom: 22 },
  sectionHeading: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 10,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  tripCard: {
    borderRadius: themeTokens.radii.card,
    padding: 17,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  destMeta: { flex: 1 },
  tripDate: { fontSize: 11.5, fontWeight: '600', marginBottom: 2 },
  tripDest: { fontSize: 16.5, fontWeight: '800', letterSpacing: -0.3 },
  tripOrigin: { fontSize: 12.5, marginTop: 2 },
  divider: { height: 1, marginVertical: 12 },
  cardMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  metricPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  metricText: { fontSize: 12, fontWeight: '700' },
  summaryText: { fontSize: 12.5, lineHeight: 18 },
});
