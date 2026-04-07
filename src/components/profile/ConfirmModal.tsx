import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BlurView } from '@react-native-community/blur';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import ProfileIcon from '../profile/ProfileIcons';

type ConfirmModalProps = {
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
  title: string;
  visible: boolean;
};

const ENTRY_DURATION = 220;
const EXIT_DURATION = 180;
const INITIAL_SCALE = 0.94;

const withOpacity = (color: string, opacity: number) => {
  const normalizedColor = color.replace('#', '');

  if (normalizedColor.length !== 6) {
    return color;
  }

  const red = Number.parseInt(normalizedColor.slice(0, 2), 16);
  const green = Number.parseInt(normalizedColor.slice(2, 4), 16);
  const blue = Number.parseInt(normalizedColor.slice(4, 6), 16);

  return `rgba(${red},${green},${blue},${opacity})`;
};

const createStyles = (colors: AppColors, isDarkMode: boolean) =>
  StyleSheet.create({
    modalRoot: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: 24,
    },
    absoluteFill: {
      ...StyleSheet.absoluteFillObject,
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.overlay.modal,
    },
    dialogLayout: {
      width: '100%',
      maxWidth: 380,
      alignSelf: 'center',
    },
    card: {
      borderRadius: 28,
      padding: 24,
      gap: 22,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.glass,
      shadowColor: colors.shadow.base,
      shadowOpacity: isDarkMode ? 0.34 : 0.14,
      shadowRadius: 24,
      shadowOffset: {
        width: 0,
        height: 14,
      },
      elevation: 16,
    },
    iconWrapper: {
      width: 68,
      height: 68,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: withOpacity(colors.error, isDarkMode ? 0.18 : 0.1),
      borderWidth: 1,
      borderColor: withOpacity(colors.error, isDarkMode ? 0.3 : 0.16),
    },
    iconInner: {
      width: 52,
      height: 52,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: withOpacity(colors.background.surfaceMuted, 0.92),
    },
    copyBlock: {
      gap: 10,
      alignItems: 'center',
    },
    title: {
      fontSize: 22,
      fontWeight: '800',
      textAlign: 'center',
      color: colors.text.heading,
    },
    message: {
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
      minHeight: 52,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cancelButton: {
      borderWidth: 1,
      borderColor: colors.border.default,
      backgroundColor: colors.background.surfaceMuted,
    },
    confirmButton: {
      backgroundColor: colors.error,
      shadowColor: colors.error,
      shadowOpacity: isDarkMode ? 0.28 : 0.2,
      shadowRadius: 12,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 8,
    },
    buttonPressed: {
      transform: [{ scale: 0.98 }],
    },
    cancelLabel: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
    confirmLabel: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.text.inverse,
    },
  });

const ConfirmModal = ({
  message,
  onCancel,
  onConfirm,
  title,
  visible,
}: ConfirmModalProps) => {
  const { colors, isDarkMode } = useAppTheme();
  const { t } = useTranslation();
  const styles = useMemo(
    () => createStyles(colors, isDarkMode),
    [colors, isDarkMode],
  );
  const [isRendered, setIsRendered] = useState(visible);
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(INITIAL_SCALE)).current;

  useEffect(() => {
    if (visible) {
      if (!isRendered) {
        setIsRendered(true);
        return;
      }

      opacity.stopAnimation();
      scale.stopAnimation();
      Vibration.vibrate(12);
      opacity.setValue(0);
      scale.setValue(INITIAL_SCALE);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: ENTRY_DURATION,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: ENTRY_DURATION,
          easing: Easing.out(Easing.back(1.4)),
          useNativeDriver: true,
        }),
      ]).start();

      return;
    }

    if (!isRendered) {
      return;
    }

    opacity.stopAnimation();
    scale.stopAnimation();

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: EXIT_DURATION,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: INITIAL_SCALE,
        duration: EXIT_DURATION,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setIsRendered(false);
      }
    });
  }, [isRendered, opacity, scale, visible]);

  const backdropAnimatedStyle = useMemo(
    () => ({
      opacity,
    }),
    [opacity],
  );

  const cardAnimatedStyle = useMemo(
    () => ({
      opacity,
      transform: [{ scale }],
    }),
    [opacity, scale],
  );

  if (!isRendered) {
    return null;
  }

  return (
    <Modal
      transparent
      visible={isRendered}
      animationType="none"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <View style={styles.modalRoot}>
        <BlurView
          blurAmount={16}
          blurType={isDarkMode ? 'dark' : 'light'}
          reducedTransparencyFallbackColor={colors.overlay.modal}
          style={styles.absoluteFill}
        />
        <Animated.View style={[styles.backdrop, backdropAnimatedStyle]} />

        <View style={styles.dialogLayout}>
          <Animated.View style={[styles.card, cardAnimatedStyle]}>
            <View style={styles.iconWrapper}>
              <View style={styles.iconInner}>
                <ProfileIcon color={colors.error} name="logout" size={24} />
              </View>
            </View>

            <View style={styles.copyBlock}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.message}>{message}</Text>
            </View>

            <View style={styles.buttonRow}>
              <Pressable
                accessibilityRole="button"
                onPress={onCancel}
                style={({ pressed }) => [
                  styles.buttonBase,
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.cancelLabel}>{t('cancel')}</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={onConfirm}
                style={({ pressed }) => [
                  styles.buttonBase,
                  styles.confirmButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.confirmLabel}>{t('logout')}</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmModal;