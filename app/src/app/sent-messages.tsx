import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, MessageSquare, RefreshCw, Send, CheckCircle2, Share2, Mail } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle, themeTokens } from '@/theme/tokens';
import { useUserStore } from '@/store';
import { api } from '@/services/api';
import { LiquidBackdrop } from '@/components/ui/LiquidGlass';

export default function SentMessagesScreen() {
  const router = useRouter();
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    setLoading(true);
    const logs = await api.fetchSentMessages();
    if (logs && logs.length > 0) {
      setMessages(logs);
    } else {
      setMessages([
        {
          id: 'msg-1',
          recipient: '+919811122233',
          channel: 'SMS',
          status: 'MOCKED',
          content:
            'SafeRoute Alert: Ananya Sharma started a trip to India Gate in Delhi. Follow live: http://localhost:8000/track/demo-trip-token-ig-safe-02',
          created_at: new Date().toISOString(),
        },
        {
          id: 'msg-2',
          recipient: '+919877788899',
          channel: 'WHATSAPP',
          status: 'MOCKED',
          content:
            'EMERGENCY ALERT: Ananya Sharma has triggered an SOS alert in Delhi! Last location: (28.6139, 77.2090). Battery: 94%. Live link: http://localhost:8000/track/demo-sos-token - Call 112 if unreachable.',
          created_at: new Date(Date.now() - 3600000).toISOString(),
        },
      ]);
    }
    setLoading(false);
  };

  const handleShareMessage = async (content: string) => {
    try {
      await Share.share({ message: content });
    } catch {}
  };

  return (
    <SafeAreaView style={styles.container}>
      <LiquidBackdrop />

      <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.header]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[getGlassStyle(isDarkMode, 'pill'), styles.iconBtn]}
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={18} color={colors.ink} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.ink }]}>Sent Emergency Alerts</Text>

        <TouchableOpacity
          onPress={loadMessages}
          style={[getGlassStyle(isDarkMode, 'pill'), styles.iconBtn]}
        >
          <RefreshCw size={16} color={colors.signal} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <View style={styles.contentMax}>
          <View style={[getGlassStyle(isDarkMode, 'subtle'), styles.banner]}>
            <Text style={[styles.bannerText, { color: colors.muted }]}>
              SafeRoute logs outgoing SMS, Email, WhatsApp, and push alerts locally and via backend.
            </Text>
          </View>

          {loading ? (
            <View style={styles.centerLoading}>
              <ActivityIndicator size="large" color={colors.signal} />
            </View>
          ) : messages.length === 0 ? (
            <View style={styles.emptyState}>
              <MessageSquare size={46} color={colors.muted} />
              <Text style={[styles.emptyTitle, { color: colors.ink }]}>No Messages Sent Yet</Text>
              <Text style={[styles.emptySub, { color: colors.muted }]}>
                Starting a trip or triggering an emergency SOS will dispatch alerts to your trusted contacts.
              </Text>
            </View>
          ) : (
            messages.map((m) => (
              <View key={m.id} style={[getGlassStyle(isDarkMode, 'card'), styles.msgCard]}>
                <View style={styles.cardHeader}>
                  <View style={styles.recipientWrap}>
                    <View style={[styles.channelIcon, { backgroundColor: colors.signalSubtle }]}>
                      {m.channel === 'EMAIL' ? (
                        <Mail size={13} color={colors.signal} />
                      ) : (
                        <Send size={13} color={colors.signal} />
                      )}
                    </View>
                    <Text style={[styles.recipientText, { color: colors.ink }]} numberOfLines={1}>
                      {m.recipient_name ? `${m.recipient_name} (${m.recipient})` : m.recipient}
                    </Text>
                  </View>
                  <View style={styles.badgeRow}>
                    <View style={[styles.channelBadge, { backgroundColor: colors.surfaceSubtle }]}>
                      <Text style={[styles.channelText, { color: colors.ink }]}>{m.channel}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: colors.safeSubtle }]}>
                      <CheckCircle2 size={11} color={colors.safe} />
                      <Text style={[styles.statusText, { color: colors.safe }]}>{m.status}</Text>
                    </View>
                  </View>
                </View>

                <Text style={[styles.messageContent, { color: colors.ink }]}>{m.content}</Text>

                <View style={[styles.cardDivider, { backgroundColor: colors.lineSubtle }]} />

                <View style={styles.cardFooter}>
                  <Text style={[styles.timeText, { color: colors.muted }]}>
                    {new Date(m.created_at).toLocaleString()}
                  </Text>
                  <TouchableOpacity
                    onPress={() => handleShareMessage(m.content)}
                    style={[getGlassStyle(isDarkMode, 'pill'), styles.shareBtn]}
                  >
                    <Share2 size={13} color={colors.signal} />
                    <Text style={[styles.shareText, { color: colors.signal }]}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 26,
    zIndex: 20,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 17.5, fontWeight: '800', letterSpacing: -0.3 },
  scrollBody: { padding: 16, paddingBottom: 48 },
  contentMax: { width: '100%', maxWidth: 680, alignSelf: 'center' },
  banner: { padding: 12, borderRadius: 16, marginBottom: 14 },
  bannerText: { fontSize: 12, lineHeight: 17 },
  centerLoading: { paddingVertical: 60, justifyContent: 'center', alignItems: 'center' },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginTop: 16 },
  emptySub: { fontSize: 13, textAlign: 'center', marginTop: 6, paddingHorizontal: 40, lineHeight: 18 },
  msgCard: { padding: 16, borderRadius: themeTokens.radii.card, marginBottom: 14 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  recipientWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  channelIcon: {
    width: 26,
    height: 26,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipientText: { fontSize: 13.5, fontWeight: '700', flex: 1 },
  badgeRow: { flexDirection: 'row', gap: 6 },
  channelBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  channelText: { fontSize: 10.5, fontWeight: '700' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: { fontSize: 10.5, fontWeight: '700' },
  messageContent: { fontSize: 13, lineHeight: 19 },
  cardDivider: { height: 1, marginVertical: 10 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeText: { fontSize: 11.5 },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  shareText: { fontSize: 12, fontWeight: '700' },
});
