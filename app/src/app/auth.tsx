import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  User,
  X,
  MapPin,
  ChevronRight,
} from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle, themeTokens } from '@/theme/tokens';
import { useUserStore } from '@/store';
import { LiquidBackdrop } from '@/components/ui/LiquidGlass';

export default function AuthScreen() {
  const router = useRouter();
  const user = useUserStore();
  const isDarkMode = user.isDarkMode;
  const colors = isDarkMode ? darkColors : lightColors;

  const [activeTab, setActiveTab] = useState<'google' | 'phone' | 'email'>('google');
  const [loading, setLoading] = useState(false);

  const [phoneNumber, setPhoneNumber] = useState('+91 98100 12345');
  const [otp, setOtp] = useState('123456');
  const [otpSent, setOtpSent] = useState(false);

  const [emailInput, setEmailInput] = useState('user.delhi@gmail.com');
  const [passwordInput, setPasswordInput] = useState('safedelhi2026');

  const [googleModalVisible, setGoogleModalVisible] = useState(false);
  const [customGoogleName, setCustomGoogleName] = useState('Shivam Kumar');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('shivam.safedrive@gmail.com');

  const googleAccounts = [
    {
      name: 'Shivam Kumar',
      email: 'shivam.safedrive@gmail.com',
      avatarUrl:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop&crop=faces',
    },
    {
      name: 'Ananya Sharma',
      email: 'ananya.delhi@gmail.com',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces',
    },
    {
      name: 'Priya Verma',
      email: 'priya.verma@gmail.com',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&crop=faces',
    },
  ];

  const handleGoogleLogin = async (acc: { name: string; email: string; avatarUrl: string }) => {
    setLoading(true);
    setGoogleModalVisible(false);
    try {
      await user.loginWithGoogle({
        name: acc.name,
        email: acc.email,
        avatarUrl: acc.avatarUrl,
      });
      router.replace('/(tabs)');
    } catch {
      Alert.alert('Login Error', 'Failed to complete Google Sign In. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomGoogleSubmit = async () => {
    if (!customGoogleEmail.trim() || !customGoogleName.trim()) {
      Alert.alert('Required', 'Please enter your Google name and email address.');
      return;
    }
    const avatarUrl = `https://api.dicebear.com/7.x/initials/png?seed=${encodeURIComponent(customGoogleName)}`;
    await handleGoogleLogin({
      name: customGoogleName.trim(),
      email: customGoogleEmail.trim(),
      avatarUrl,
    });
  };

  const handleSendOtp = () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Required', 'Please enter a valid phone number.');
      return;
    }
    setOtpSent(true);
    Alert.alert('OTP Sent', `A 6-digit verification code has been sent to ${phoneNumber}. Demo code: 123456`);
  };

  const handleVerifyPhoneOtp = async () => {
    setLoading(true);
    try {
      await user.loginWithPhone(phoneNumber.trim(), otp);
      router.replace('/(tabs)');
    } catch {
      Alert.alert('Error', 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    if (!emailInput.trim()) {
      Alert.alert('Required', 'Please enter your email.');
      return;
    }
    setLoading(true);
    try {
      await user.loginWithGoogle({
        name: emailInput.split('@')[0],
        email: emailInput.trim(),
        avatarUrl: `https://api.dicebear.com/7.x/initials/png?seed=${encodeURIComponent(emailInput)}`,
      });
      router.replace('/(tabs)');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    user.loginWithDemo();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LiquidBackdrop />

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <View style={styles.innerWrap}>
          {/* Brand Header */}
          <View style={styles.brandContainer}>
            <View style={[getGlassStyle(isDarkMode, 'safe'), styles.logoShield]}>
              <ShieldCheck size={44} color={colors.safe} />
            </View>
            <Text style={[styles.brandTitle, { color: colors.ink }]}>SafeRoute Delhi</Text>
            <Text style={[styles.brandTagline, { color: colors.muted }]}>
              Safety-first navigation for Delhi NCR
            </Text>
            <View style={[getGlassStyle(isDarkMode, 'signal'), styles.pillBadge]}>
              <MapPin size={12} color={colors.signal} />
              <Text style={[styles.pillBadgeText, { color: colors.signal }]}>
                Verified Safe Corridors & Real-Time SOS
              </Text>
            </View>
          </View>

          {/* Liquid Glass Auth Card */}
          <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.authCard]}>
            <Text style={[styles.authCardTitle, { color: colors.ink }]}>Welcome back</Text>
            <Text style={[styles.authCardSubtitle, { color: colors.muted }]}>
              Sign in to sync your emergency contacts, Safety Code, and live trip tracking.
            </Text>

            {/* Primary Google Button */}
            <TouchableOpacity
              onPress={() => setGoogleModalVisible(true)}
              style={[getGlassStyle(isDarkMode, 'pill'), styles.googleSignInBtn]}
              accessibilityRole="button"
              accessibilityLabel="Sign in with Google"
              disabled={loading}
            >
              <View style={styles.googleGWrapper}>
                <Text style={styles.googleGText}>G</Text>
              </View>
              <Text style={[styles.googleSignInText, { color: colors.ink }]}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            <View style={styles.orDivider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.lineSubtle }]} />
              <Text style={[styles.orText, { color: colors.muted }]}>OR CONTINUE WITH</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.lineSubtle }]} />
            </View>

            {/* Apple Segmented Liquid Glass Control */}
            <View style={[getGlassStyle(isDarkMode, 'subtle'), styles.tabBar]}>
              {(['google', 'phone', 'email'] as const).map((tab) => {
                const active = activeTab === tab;
                const label = tab === 'google' ? 'Google' : tab === 'phone' ? 'Phone OTP' : 'Email';
                return (
                  <TouchableOpacity
                    key={tab}
                    onPress={() => setActiveTab(tab)}
                    style={[
                      styles.tabBtn,
                      active && getGlassStyle(isDarkMode, 'pill'),
                    ]}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        { color: active ? colors.signal : colors.muted },
                      ]}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {activeTab === 'google' && (
              <View style={styles.tabContent}>
                <Text style={[styles.sectionHeading, { color: colors.ink }]}>Quick Google Accounts</Text>
                <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
                  Select an account to link your emergency profile instantly:
                </Text>

                {googleAccounts.map((acc, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => handleGoogleLogin(acc)}
                    style={[getGlassStyle(isDarkMode, 'subtle'), styles.accountOptionRow]}
                  >
                    <Image source={{ uri: acc.avatarUrl }} style={styles.accountAvatar} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.accountName, { color: colors.ink }]}>{acc.name}</Text>
                      <Text style={[styles.accountEmail, { color: colors.muted }]}>{acc.email}</Text>
                    </View>
                    <ChevronRight size={16} color={colors.muted} />
                  </TouchableOpacity>
                ))}

                <TouchableOpacity
                  onPress={() => setGoogleModalVisible(true)}
                  style={[styles.addAnotherGoogleBtn, { borderColor: colors.line }]}
                >
                  <User size={14} color={colors.signal} />
                  <Text style={[styles.addAnotherGoogleText, { color: colors.signal }]}>
                    Use another Google account...
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {activeTab === 'phone' && (
              <View style={styles.tabContent}>
                <Text style={[styles.inputLabel, { color: colors.ink }]}>Mobile Number</Text>
                <TextInput
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                  placeholder="+91 98100 12345"
                  placeholderTextColor={colors.muted}
                  style={[
                    getGlassStyle(isDarkMode, 'subtle'),
                    styles.input,
                    { color: colors.ink },
                  ]}
                />

                {!otpSent ? (
                  <TouchableOpacity
                    onPress={handleSendOtp}
                    style={[styles.actionSubmitBtn, { backgroundColor: colors.signal }]}
                  >
                    <Text style={styles.actionSubmitText}>Send 6-Digit OTP</Text>
                  </TouchableOpacity>
                ) : (
                  <>
                    <Text style={[styles.inputLabel, { color: colors.ink, marginTop: 6 }]}>6-Digit OTP Code</Text>
                    <TextInput
                      value={otp}
                      onChangeText={setOtp}
                      keyboardType="numeric"
                      maxLength={6}
                      style={[
                        getGlassStyle(isDarkMode, 'subtle'),
                        styles.input,
                        {
                          color: colors.ink,
                          letterSpacing: 5,
                          textAlign: 'center',
                          fontWeight: '800',
                        },
                      ]}
                    />
                    <Text style={[styles.demoOtpNotice, { color: colors.safe }]}>
                      Demo Mode: 123456 is pre-filled for instant verification.
                    </Text>
                    <TouchableOpacity
                      onPress={handleVerifyPhoneOtp}
                      style={[styles.actionSubmitBtn, { backgroundColor: colors.signal }]}
                    >
                      <Text style={styles.actionSubmitText}>Verify & Sign In</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            )}

            {activeTab === 'email' && (
              <View style={styles.tabContent}>
                <Text style={[styles.inputLabel, { color: colors.ink }]}>Email Address</Text>
                <TextInput
                  value={emailInput}
                  onChangeText={setEmailInput}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="user@example.com"
                  placeholderTextColor={colors.muted}
                  style={[
                    getGlassStyle(isDarkMode, 'subtle'),
                    styles.input,
                    { color: colors.ink },
                  ]}
                />

                <Text style={[styles.inputLabel, { color: colors.ink, marginTop: 6 }]}>Password</Text>
                <TextInput
                  value={passwordInput}
                  onChangeText={setPasswordInput}
                  secureTextEntry
                  placeholder="••••••••"
                  placeholderTextColor={colors.muted}
                  style={[
                    getGlassStyle(isDarkMode, 'subtle'),
                    styles.input,
                    { color: colors.ink },
                  ]}
                />

                <TouchableOpacity
                  onPress={handleEmailLogin}
                  style={[styles.actionSubmitBtn, { backgroundColor: colors.signal }]}
                >
                  <Text style={styles.actionSubmitText}>Sign In with Email</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Fast Demo Access Card */}
          <TouchableOpacity
            onPress={handleQuickDemo}
            style={[getGlassStyle(isDarkMode, 'card'), styles.quickDemoCard]}
          >
            <View style={[getGlassStyle(isDarkMode, 'caution'), styles.quickDemoIconCircle]}>
              <Sparkles size={19} color={colors.caution} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.quickDemoTitle, { color: colors.ink }]}>
                Fast Demo / Evaluator Access
              </Text>
              <Text style={[styles.quickDemoDesc, { color: colors.muted }]}>
                Explore as Ananya Sharma with pre-seeded Delhi emergency contacts and safe routes.
              </Text>
            </View>
            <ArrowRight size={18} color={colors.signal} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.replace('/(tabs)')}
            style={styles.skipBtn}
          >
            <Text style={[styles.skipBtnText, { color: colors.muted }]}>
              Continue as Guest →
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Interactive Google Sign-In Liquid Glass Modal */}
      <Modal visible={googleModalVisible} transparent={true} animationType="slide">
        <View
          style={[
            styles.modalBackdrop,
            Platform.OS === 'web'
              ? ({ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' } as any)
              : null,
          ]}
        >
          <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.googleModalBox]}>
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
                <View style={styles.googleGWrapperSmall}>
                  <Text style={styles.googleGTextSmall}>G</Text>
                </View>
                <Text style={[styles.googleModalBrand, { color: colors.ink }]}>Sign in with Google</Text>
              </View>
              <TouchableOpacity
                onPress={() => setGoogleModalVisible(false)}
                style={[getGlassStyle(isDarkMode, 'pill'), styles.closeModalBtn]}
              >
                <X size={16} color={colors.ink} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.googleModalInstruction, { color: colors.muted }]}>
              Choose an account to continue to{' '}
              <Text style={{ fontWeight: '700', color: colors.ink }}>SafeRoute Delhi</Text>
            </Text>

            <View style={styles.modalAccountList}>
              {googleAccounts.map((acc, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleGoogleLogin(acc)}
                  style={[getGlassStyle(isDarkMode, 'subtle'), styles.modalAccountItem]}
                >
                  <Image source={{ uri: acc.avatarUrl }} style={styles.modalAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.modalName, { color: colors.ink }]}>{acc.name}</Text>
                    <Text style={[styles.modalEmail, { color: colors.muted }]}>{acc.email}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.customGoogleForm, { borderTopColor: colors.lineSubtle }]}>
              <Text style={[styles.customFormLabel, { color: colors.ink }]}>
                Or use your own Google email:
              </Text>
              <TextInput
                value={customGoogleName}
                onChangeText={setCustomGoogleName}
                placeholder="Full Name (e.g., Shivam Kumar)"
                placeholderTextColor={colors.muted}
                style={[getGlassStyle(isDarkMode, 'subtle'), styles.googleModalInput, { color: colors.ink }]}
              />
              <TextInput
                value={customGoogleEmail}
                onChangeText={setCustomGoogleEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="you@gmail.com"
                placeholderTextColor={colors.muted}
                style={[getGlassStyle(isDarkMode, 'subtle'), styles.googleModalInput, { color: colors.ink }]}
              />
              <TouchableOpacity
                onPress={handleCustomGoogleSubmit}
                style={[styles.googleModalSubmitBtn, { backgroundColor: colors.signal }]}
              >
                <Text style={styles.googleModalSubmitText}>Sign In & Authorize</Text>
              </TouchableOpacity>
            </View>

            <Text style={[styles.googlePrivacyNotice, { color: colors.muted }]}>
              Google shares your name, email address, and profile photo with SafeRoute.
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
  scrollBody: { padding: 20, paddingBottom: 48, flexGrow: 1, justifyContent: 'center' },
  innerWrap: { width: '100%', maxWidth: 460, alignSelf: 'center' },
  brandContainer: { alignItems: 'center', marginTop: 12, marginBottom: 22 },
  logoShield: {
    width: 84,
    height: 84,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  brandTitle: { fontSize: 30, fontWeight: '800', letterSpacing: -0.8 },
  brandTagline: { fontSize: 14, marginTop: 4, fontWeight: '500' },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 12,
  },
  pillBadgeText: { fontSize: 11.5, fontWeight: '700' },
  authCard: {
    padding: 22,
    borderRadius: 28,
    marginBottom: 14,
  },
  authCardTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.4 },
  authCardSubtitle: { fontSize: 12.5, marginTop: 4, marginBottom: 18, lineHeight: 18 },
  googleSignInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  googleGWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleGText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#4285F4',
  },
  googleSignInText: {
    fontSize: 15,
    fontWeight: '700',
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
    gap: 10,
  },
  dividerLine: { flex: 1, height: 1 },
  orText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 999,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
  },
  tabText: { fontSize: 12, fontWeight: '700' },
  tabContent: { marginTop: 2 },
  sectionHeading: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  sectionSubtitle: { fontSize: 12, marginBottom: 12 },
  accountOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 18,
    marginBottom: 8,
  },
  accountAvatar: { width: 38, height: 38, borderRadius: 19 },
  accountName: { fontSize: 13.5, fontWeight: '700' },
  accountEmail: { fontSize: 11.5, marginTop: 1 },
  addAnotherGoogleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: 4,
  },
  addAnotherGoogleText: { fontSize: 12.5, fontWeight: '700' },
  inputLabel: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: themeTokens.radii.input,
    fontSize: 14,
    marginBottom: 12,
  },
  actionSubmitBtn: {
    paddingVertical: 13,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 4,
  },
  actionSubmitText: { color: '#ffffff', fontSize: 14.5, fontWeight: '700' },
  demoOtpNotice: { fontSize: 11.5, fontWeight: '600', marginBottom: 10, textAlign: 'center' },
  quickDemoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 24,
    marginBottom: 14,
  },
  quickDemoIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickDemoTitle: { fontSize: 14, fontWeight: '800' },
  quickDemoDesc: { fontSize: 11.5, marginTop: 2, lineHeight: 16 },
  skipBtn: { alignItems: 'center', paddingVertical: 10 },
  skipBtnText: { fontSize: 13, fontWeight: '600' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 9, 20, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  googleModalBox: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 30,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  closeModalBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleGWrapperSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleGTextSmall: { fontSize: 15, fontWeight: '900', color: '#4285F4' },
  googleModalBrand: { fontSize: 16.5, fontWeight: '800' },
  googleModalInstruction: { fontSize: 13, marginBottom: 14 },
  modalAccountList: { marginBottom: 14, gap: 8 },
  modalAccountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  modalAvatar: { width: 36, height: 36, borderRadius: 18 },
  modalName: { fontSize: 13.5, fontWeight: '700' },
  modalEmail: { fontSize: 11.5 },
  customGoogleForm: {
    borderTopWidth: 1,
    paddingTop: 14,
    marginBottom: 12,
  },
  customFormLabel: { fontSize: 12, fontWeight: '700', marginBottom: 8 },
  googleModalInput: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    fontSize: 13.5,
    marginBottom: 8,
  },
  googleModalSubmitBtn: {
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 4,
  },
  googleModalSubmitText: { color: '#ffffff', fontSize: 13.5, fontWeight: '700' },
  googlePrivacyNotice: { fontSize: 10.5, lineHeight: 15, textAlign: 'center' },
});
