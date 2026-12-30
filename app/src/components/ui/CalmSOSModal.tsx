import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Linking } from 'react-native';
import { ShieldCheck, PhoneCall, CheckCircle2, Lock } from 'lucide-react-native';
import { lightColors, darkColors, getGlassStyle } from '@/theme/tokens';
import { useTripStore, useUserStore } from '@/store';
import { LiquidBackdrop } from '@/components/ui/LiquidGlass';

export function CalmSOSModal() {
  const status = useTripStore((s) => s.status);
  const cancelSOS = useTripStore((s) => s.cancelSOS);
  const trackingUrl = useTripStore((s) => s.trackingUrl);
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  const [enteredPin, setEnteredPin] = useState('');
  const [showPinInput, setShowPinInput] = useState(false);
  const [errorText, setErrorText] = useState('');

  const isVisible = status === 'SOS_ACTIVE';

  const handleCall112 = () => {
    Linking.openURL('tel:112');
  };

  const handleKeyPress = (num: string) => {
    if (enteredPin.length < 4) {
      const nextPin = enteredPin + num;
      setEnteredPin(nextPin);
      if (nextPin.length === 4) {
        verifyCancel(nextPin);
      }
    }
  };

  const verifyCancel = async (pin: string) => {
    const success = await cancelSOS(pin);
    if (success) {
      setEnteredPin('');
      setShowPinInput(false);
      setErrorText('');
    } else {
      setErrorText('Incorrect PIN. Emergency alert remains active.');
      setEnteredPin('');
    }
  };

  if (!isVisible) return null;

  return (
    <Modal visible={isVisible} animationType="slide" transparent={false}>
      <View style={styles.container}>
        <LiquidBackdrop />
        <View style={[getGlassStyle(isDarkMode, 'elevated'), styles.glassPanel]}>
          {/* Calm Protective Shield */}
          <View style={[getGlassStyle(isDarkMode, 'safe'), styles.iconCircle]}>
            <ShieldCheck size={52} color={colors.safe} />
          </View>

          <Text style={[styles.mainHeading, { color: colors.ink }]}>Help is on the way.</Text>
          <Text style={[styles.description, { color: colors.muted }]}>
            Your emergency alert has been broadcast. Trusted contacts and nearby verified volunteers in Delhi have received your live tracking link.
          </Text>

          {/* Status Badges */}
          <View style={[getGlassStyle(isDarkMode, 'subtle'), styles.statusBox]}>
            <View style={styles.statusRow}>
              <CheckCircle2 size={17} color={colors.safe} />
              <Text style={[styles.statusText, { color: colors.ink }]}>Emergency contacts alerted via SMS & Email</Text>
            </View>
            <View style={styles.statusRow}>
              <CheckCircle2 size={17} color={colors.safe} />
              <Text style={[styles.statusText, { color: colors.ink }]}>Nearby community volunteers notified</Text>
            </View>
            <View style={styles.statusRow}>
              <CheckCircle2 size={17} color={colors.signal} />
              <Text style={[styles.statusText, { color: colors.signal }]} numberOfLines={1}>
                Live link: {trackingUrl || 'Active on Delhi radar'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity
            onPress={handleCall112}
            style={[styles.call112Btn, { backgroundColor: colors.danger }]}
            accessibilityRole="button"
            accessibilityLabel="Call 112 Delhi Police"
          >
            <PhoneCall size={20} color="#ffffff" />
            <Text style={styles.call112Text}>Call 112 (Delhi Police)</Text>
          </TouchableOpacity>

          {!showPinInput ? (
            <TouchableOpacity
              onPress={() => setShowPinInput(true)}
              style={[getGlassStyle(isDarkMode, 'pill'), styles.safeCancelBtn]}
              accessibilityRole="button"
              accessibilityLabel="I am safe. Enter PIN to cancel alert"
            >
              <Lock size={16} color={colors.ink} />
              <Text style={[styles.safeCancelText, { color: colors.ink }]}>I'm safe (Enter PIN to cancel)</Text>
            </TouchableOpacity>
          ) : (
            <View style={[getGlassStyle(isDarkMode, 'subtle'), styles.pinSection]}>
              <Text style={[styles.pinHeading, { color: colors.ink }]}>Enter Safety Code to resolve alert</Text>

              <View style={styles.pinDisplayRow}>
                {[0, 1, 2, 3].map((idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.pinDot,
                      {
                        backgroundColor: idx < enteredPin.length ? colors.signal : 'transparent',
                        borderColor: idx < enteredPin.length ? colors.signal : colors.muted,
                      },
                    ]}
                  />
                ))}
              </View>

              {errorText ? (
                <Text style={[styles.errorText, { color: colors.danger }]}>{errorText}</Text>
              ) : null}

              <View style={styles.keypad}>
                {[['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', '⌫']].map(
                  (row, rowIdx) => (
                    <View key={rowIdx} style={styles.keypadRow}>
                      {row.map((btn, colIdx) => {
                        if (btn === '') return <View key={colIdx} style={styles.keypadBtnPlaceholder} />;
                        if (btn === '⌫') {
                          return (
                            <TouchableOpacity
                              key={colIdx}
                              onPress={() => setEnteredPin(enteredPin.slice(0, -1))}
                              style={[getGlassStyle(isDarkMode, 'subtle'), styles.keypadBtn]}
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
                          >
                            <Text style={[styles.keypadBtnText, { color: colors.ink }]}>{btn}</Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  )
                )}
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  glassPanel: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    borderRadius: 32,
    padding: 26,
  },
  iconCircle: {
    width: 98,
    height: 98,
    borderRadius: 49,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  mainHeading: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  statusBox: {
    width: '100%',
    padding: 15,
    borderRadius: 20,
    marginBottom: 20,
    gap: 11,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  call112Btn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 15,
    borderRadius: 999,
    marginBottom: 12,
  },
  call112Text: {
    color: '#ffffff',
    fontSize: 15.5,
    fontWeight: '700',
  },
  safeCancelBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 999,
  },
  safeCancelText: {
    fontSize: 14,
    fontWeight: '700',
  },
  pinSection: {
    width: '100%',
    padding: 16,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 6,
  },
  pinHeading: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 12,
  },
  pinDisplayRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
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
  keypad: {
    width: '100%',
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 10,
  },
  keypadBtn: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keypadBtnPlaceholder: {
    flex: 1,
  },
  keypadBtnText: {
    fontSize: 18,
    fontWeight: '700',
  },
});
