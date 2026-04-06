import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useI18n } from '../../utils/i18n';
import ProfileIcon from '../profile/ProfileIcons';

type FavoriteButtonProps = {
  active: boolean;
  disabled?: boolean;
  onPress: () => void;
  size?: 'default' | 'large';
  style?: StyleProp<ViewStyle>;
};

const BUTTON_HIT_SLOP = {
  bottom: 8,
  left: 8,
  right: 8,
  top: 8,
} as const;

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    button: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.16,
      shadowRadius: 12,
  shadowOffset: {
        width: 0,
        height: 6,
      },
      elevation: 5,
    },
    buttonLarge: {
      width: 54,
      height: 54,
      borderRadius: 27,
      shadowOpacity: 0.2,
      shadowRadius: 16,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 7,
    },
    buttonActive: {
      borderColor: colors.brand.primary,
      backgroundColor: colors.background.surfaceMuted,
    },
    buttonDisabled: {
      opacity: 0.6,
    },
  });

const FavoriteButton = ({
  active,
  disabled = false,
  onPress,
  size = 'default',
  style,
}: FavoriteButtonProps) => {
  const scale = useRef(new Animated.Value(1)).current;
  const isFirstRender = useRef(true);
  const { colors } = useAppTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors), [colors]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.16,
        useNativeDriver: true,
        speed: 28,
        bounciness: 10,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 24,
        bounciness: 8,
      }),
    ]).start();
  }, [active, scale]);

  const animatedStyle = useMemo(
    () => ({
      transform: [{ scale }],
    }),
    [scale],
  );

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        accessibilityLabel={
          active ? t('removeFromFavourites') : t('addToFavourites')
        }
        accessibilityRole="button"
        disabled={disabled}
        hitSlop={BUTTON_HIT_SLOP}
        onPress={onPress}
        style={[
          styles.button,
          size === 'large' && styles.buttonLarge,
          active && styles.buttonActive,
          disabled && styles.buttonDisabled,
        ]}
      >
        <ProfileIcon
          color={active ? colors.primary : colors.text.secondary}
          fill={active ? colors.primary : undefined}
          name="heart"
          size={size === 'large' ? 24 : 18}
          strokeWidth={active ? 1.2 : 1.9}
        />
      </Pressable>
    </Animated.View>
  );
};

export default FavoriteButton;
