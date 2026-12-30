import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AlertTriangle, AlertCircle, ShieldAlert, Check } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useTripStore, useUserStore } from '@/store';
import { stopEmergencyVibration } from '@/services/alert';

export function CheckInModal() {
  const status = useTripStore((s) => s.status);
  const anomalyReason = useTripStore((s) => s.anomalyReason);
  const countdown = useTripStore((s) => s.checkInCountdown);
  const decrementCountdown = useTripStore((s) => s.decrementCountdown);
  const resolveCheckIn = useTripStore((s) => s.resolveCheckIn);
  const triggerSOS = useTripStore((s) => s.triggerSOS);

  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const contacts = useUserStore((s) => s.contacts);
  const normalPin = useUserStore((s) => s.normalPin);
  const colors = isDarkMode ? darkColors : lightColors;

  const [enteredPin, setEnteredPin] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const isVisible = status === 'CHECK_IN';

  useEffect(() => {
    let timer: any;
    if (isVisible) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } catch (_) {}
      timer = setInterval(() => {
        decrementCountdown();
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isVisible, decrementCountdown]);

  const handleKeyPress = (num: string) => {
    if (enteredPin.length < 4) {
      const nextPin = enteredPin + num;
      setEnteredPin(nextPin);
      if (nextPin.length === 4) {
        verifyPin(nextPin);
      }
    }
  };

  const handleBackspace = () => {
    setEnteredPin(enteredPin.slice(0, -1));
    setErrorMessage('');
  };

  const verifyPin = (pin: string) => {
    const result = resolveCheckIn(pin);
    if (result.success) {
      stopEmergencyVibration();
      if (result.isDuress) {
        setToastMessage('Check-in confirmed.');
      }
      setEnteredPin('');
      setErrorMessage('');
    } else {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } catch {}
      setErrorMessage('Incorrect Safety Code. Please re-enter.');
      setEnteredPin('');
    }
  };

  if (!isVisible && !toastMessage) return null;

  const contactNames = contacts.map((c) => c.name).slice(0, 3).join(', ');
  const moreCount = contacts.length > 3 ? ` +${contacts.length - 3} more` : '';

  return (
    <Modal visible={isVisible} animationType="fade" transparent={true}>
      <View
        style={[
          styles.backdrop,
          Platform.OS === 'web'
            ? ({ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' } as any)
            : null,
        ]}
      >
        <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.container]}>
          {/* Header Badge */}
          <View style={[getGlassStyle(isDarkMode, 'danger'), styles.headerBadge]}>
            <AlertTriangle size={18} color={colors.danger} />
            <Text style={[styles.badgeText, { color: colors.danger }]}>ANOMALY DETECTED</Text>
          </View>

          <Text style={[styles.title, { color: colors.ink }]}>Safety Check-In</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            {anomalyReason || 'Route deviation or unusual stationary stop detected.'}
          </Text>

          {/* Prominent Emergency Warning Notice */}
          <View style={[getGlassStyle(isDarkMode, 'subtle'), styles.warningNoticeBox]}>
            <ShieldAlert size={18} color={colors.danger} style={{ marginTop: 1 }} />
            <Text style={[styles.warningNoticeText, { color: colors.ink }]}>
              An SOS alert will be sent to your trusted contacts (
              <Text style={{ fontWeight: '700', color: colors.signal }}>
                {contactNames}
                {moreCount}
              </Text>
              ) via <Text style={{ fontWeight: '700' }}>Email & SMS</Text> in{' '}
              <Text style={{ fontWeight: '800', color: colors.danger }}>{countdown}s</Text> unless you enter your Safety Code.
            </Text>
          </View>

          {/* Countdown Ring */}
          <View style={styles.countdownRingContainer}>
            <View
              style={[
                styles.countdownRing,
                {
                  borderColor: countdown <= 15 ? colors.danger : colors.caution,
                  backgroundColor: countdown <= 15 ? colors.dangerSubtle : colors.cautionSubtle,
                },
              ]}
            >
              <Text
                style={[
                  styles.countdownNumber,
                  { color: countdown <= 15 ? colors.danger : colors.caution },
                ]}
              >
                {countdown}
              </Text>
              <Text style={[styles.countdownLabel, { color: colors.muted }]}>sec left</Text>
            </View>
          </View>

          {/* PIN Digits Display */}
          <View style={styles.pinDisplayRow}>
            {[0, 1, 2, 3].map((idx) => (
              <View
                key={idx}
                style={[
                  styles.pinDot,
                  {
                    backgroundColor:
                      idx < enteredPin.length ? colors.signal : 'transparent',
                    borderColor: idx < enteredPin.length ? colors.signal : colors.muted,
                  },
                ]}
              />
            ))}
          </View>

          {errorMessage ? (
            <Text style={[styles.errorText, { color: colors.danger }]}>{errorMessage}</Text>
          ) : (
            <Text style={[styles.pinInstruction, { color: colors.muted }]}>
              Enter your 4-digit Safety Code to confirm you are safe
            </Text>
          )}

          {/* Glass Numeric Keypad */}
          <View style={styles.keypad}>
            {[['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', '⌫']].map(
              (row, rowIdx) => (
                <View key={rowIdx} style={styles.keypadRow}>
                  {row.map((btn, colIdx) => {
                    if (btn === '') {
                      return <View key={colIdx} style={styles.keypadBtnPlaceholder} />;
                    }
                    if (btn === '⌫') {
                      return (
                        <TouchableOpacity
                          key={colIdx}
                          onPress={handleBackspace}
                          style={[getGlassStyle(isDarkMode, 'subtle'), styles.keypadBtn]}
                          accessibilityLabel="Delete digit"
                        >
                          <Text style={[styles.keypadBtnText, { color: colors.ink }]}>⌫</Text>
                        </TouchableOpacity>
                      );
                    }
                    return (
                      <TouchableOpacity
                        key={colIdx}
                        onPress={() => handleKeyPress(btn)}
                        style={[getGlassStyle(isDarkMode, 'pill'), styles.keypadBtn]}
                        accessibilityLabel={`Digit ${btn}`}
                      >
                        <Text style={[styles.keypadBtnText, { color: colors.ink }]}>{btn}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )
            )}
          </View>

          {/* Quick Safe Dismiss Button */}
          <TouchableOpacity
            onPress={() => verifyPin(normalPin)}
            style={[styles.safeDismissBtn, { backgroundColor: colors.safe }]}
            accessibilityRole="button"
            accessibilityLabel="I am safe. Stop countdown and resume trip."
          >
            <Check size={18} color="#ffffff" />
            <Text style={styles.safeDismissBtnText}>I Am Safe — Stop Alert (Resume Trip)</Text>
          </TouchableOpacity>

          {/* Immediate SOS Button */}
          <TouchableOpacity
            onPress={() => triggerSOS('CHECK_IN_IMMEDIATE_HELP')}
            style={[styles.emergencyHelpBtn, { backgroundColor: colors.danger }]}
            accessibilityRole="button"
            accessibilityLabel="I need help now. Triggers emergency SOS immediately."
          >
            <AlertCircle size={18} color="#ffffff" />
            <Text style={styles.emergencyHelpText}>I need help now (Send SOS)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 9, 20, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 32,
    padding: 22,
    alignItems: 'center',
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  warningNoticeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
    width: '100%',
  },
  warningNoticeText: {
    fontSize: 12,
    lineHeight: 17,
    flex: 1,
  },
  countdownRingContainer: {
    alignItems: 'center',
    marginBottom: 14,
  },
  countdownRing: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownNumber: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  countdownLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  pinDisplayRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 8,
  },
  pinDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
  },
  pinInstruction: {
    fontSize: 12,
    marginBottom: 10,
  },
  keypad: {
    width: '100%',
    gap: 8,
    marginBottom: 14,
  },
  keypadRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  keypadBtn: {
    flex: 1,
    height: 48,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keypadBtnPlaceholder: {
    flex: 1,
  },
  keypadBtnText: {
    fontSize: 20,
    fontWeight: '700',
  },
  safeDismissBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  safeDismissBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  emergencyHelpBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 999,
  },
  emergencyHelpText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
});
