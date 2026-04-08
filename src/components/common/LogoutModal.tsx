import React, { useMemo } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useTranslation } from 'react-i18next';

type LogoutModalProps = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
      backgroundColor: colors.overlay.modal,
    },
    card: {
      width: '100%',
      maxWidth: 360,
      borderRadius: 18,
      padding: 24,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.16,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 10,
    },
    title: {
      fontSize: 22,
      fontWeight: '800',
      textAlign: 'center',
      color: colors.text.heading,
    },
    message: {
      marginTop: 10,
      marginBottom: 24,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
      color: colors.text.secondary,
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 12,
    },
    buttonBase: {
      flex: 1,
      minHeight: 48,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cancelButton: {
      borderWidth: 1,
      borderColor: colors.border.default,
      backgroundColor: colors.background.surface,
    },
    confirmButton: {
      backgroundColor: colors.error,
    },
    cancelText: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
    confirmText: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.text.inverse,
    },
  });

const LogoutModal = ({ visible, onConfirm, onCancel }: LogoutModalProps) => {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (!visible) {
    return null;
  }

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={() => {
        onCancel?.();
      }}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{t('logout_confirm_title')}</Text>
          <Text style={styles.message}>{t('logout_confirm_message')}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.buttonBase, styles.cancelButton]}
              onPress={() => {
                onCancel?.();
              }}
            >
              <Text style={styles.cancelText}>{t('cancel')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.88}
              style={[styles.buttonBase, styles.confirmButton]}
              onPress={() => {
                onConfirm?.();
              }}
            >
              <Text style={styles.confirmText}>{t('logout')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutModal;
