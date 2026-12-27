import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { create } from 'zustand';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react-native';
import { lightColors, darkColors } from '@/theme/tokens';
import { useUserStore } from '@/store';

type DialogVariant = 'info' | 'success' | 'danger';

interface DialogState {
  visible: boolean;
  title: string;
  message: string;
  variant: DialogVariant;
  confirmText: string;
  cancelText: string | null;
  onConfirm?: () => void | Promise<void>;
  open: (opts: {
    title: string;
    message: string;
    variant?: DialogVariant;
    confirmText?: string;
    cancelText?: string | null;
    onConfirm?: () => void | Promise<void>;
  }) => void;
  close: () => void;
}

export const useDialogStore = create<DialogState>((set) => ({
  visible: false,
  title: '',
  message: '',
  variant: 'info',
  confirmText: 'OK',
  cancelText: null,
  onConfirm: undefined,
  open: ({ title, message, variant = 'info', confirmText = 'OK', cancelText = null, onConfirm }) =>
    set({
      visible: true,
      title,
      message,
      variant,
      confirmText,
      cancelText,
      onConfirm,
    }),
  close: () =>
    set({
      visible: false,
      onConfirm: undefined,
    }),
}));

export function showAppAlert(title: string, message: string, variant: DialogVariant = 'info') {
  useDialogStore.getState().open({
    title,
    message,
    variant,
    confirmText: 'OK',
    cancelText: null,
  });
}

export function showAppConfirm(opts: {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: DialogVariant;
  onConfirm: () => void | Promise<void>;
}) {
  useDialogStore.getState().open({
    title: opts.title,
    message: opts.message,
    variant: opts.variant || 'danger',
    confirmText: opts.confirmText || 'Confirm',
    cancelText: opts.cancelText || 'Cancel',
    onConfirm: opts.onConfirm,
  });
}

export function AppDialog() {
  const { visible, title, message, variant, confirmText, cancelText, onConfirm, close } = useDialogStore();
  const isDarkMode = useUserStore((s) => s.isDarkMode);
  const colors = isDarkMode ? darkColors : lightColors;

  if (!visible) return null;

  const accentColor =
    variant === 'danger' ? colors.danger : variant === 'success' ? colors.safe : colors.signal;

  const handleConfirm = async () => {
    const cb = onConfirm;
    close();
    if (cb) {
      await cb();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.line }]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.surfaceSubtle }]}>
            {variant === 'danger' ? (
              <AlertTriangle size={24} color={colors.danger} />
            ) : variant === 'success' ? (
              <CheckCircle2 size={24} color={colors.safe} />
            ) : (
              <AlertCircle size={24} color={colors.signal} />
            )}
          </View>

          <Text style={[styles.title, { color: colors.ink }]}>{title}</Text>
          <Text style={[styles.message, { color: colors.muted }]}>{message}</Text>

          <View style={styles.actionsRow}>
            {cancelText ? (
              <TouchableOpacity
                onPress={close}
                style={[styles.btn, styles.cancelBtn, { borderColor: colors.line, backgroundColor: colors.surfaceSubtle }]}
                accessibilityRole="button"
                accessibilityLabel={cancelText}
              >
                <Text style={[styles.btnText, { color: colors.ink }]}>{cancelText}</Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              onPress={handleConfirm}
              style={[styles.btn, { backgroundColor: accentColor }]}
              accessibilityRole="button"
              accessibilityLabel={confirmText}
            >
              <Text style={[styles.btnText, { color: '#ffffff' }]}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.58)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  message: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginBottom: 18,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  btn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    borderWidth: 1,
  },
  btnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
