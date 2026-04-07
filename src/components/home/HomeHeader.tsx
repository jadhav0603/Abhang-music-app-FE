import React, { useMemo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

type HomeHeaderProps = {
  avatarUrl?: string | null;
  onAvatarPress: () => void;
  userName: string;
};

const getInitials = (value: string) => {
  const parts = value
    .split(' ')
    .map(item => item.trim())
    .filter(Boolean);

  if (!parts.length) {
    return 'BH';
  }

  return parts
    .slice(0, 2)
    .map(item => item[0]?.toUpperCase() ?? '')
    .join('');
};

const NotificationIcon = ({
  color,
  size = 20,
}: {
  color: string;
  size?: number;
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 4.75C9.38 4.75 7.25 6.88 7.25 9.5V11.79C7.25 12.28 7.08 12.76 6.77 13.14L5.7 14.46C5.02 15.3 5.42 16.58 6.45 16.86C10.07 17.84 13.93 17.84 17.55 16.86C18.58 16.58 18.98 15.3 18.3 14.46L17.23 13.14C16.92 12.76 16.75 12.28 16.75 11.79V9.5C16.75 6.88 14.62 4.75 12 4.75Z"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
    <Path
      d="M10 19C10.46 19.61 11.19 20 12 20C12.81 20 13.54 19.61 14 19"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </Svg>
);

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 20,
      paddingVertical: 18,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: colors.border.glass,
      backgroundColor: colors.background.surface,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.1,
      shadowRadius: 20,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 6,
    },
    identityRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    avatarButton: {
      borderRadius: 999,
    },
    avatarShell: {
      width: 64,
      height: 64,
      borderRadius: 999,
      overflow: 'hidden',
      backgroundColor: colors.background.surface,
      borderWidth: 2,
      borderColor: colors.background.surface,
    },
    avatarImage: {
      width: '100%',
      height: '100%',
    },
    avatarFallback: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitials: {
      fontFamily: FONTS.display,
      fontSize: 20,
      color: colors.common.white,
    },
    copy: {
      flex: 1,
      marginLeft: 14,
      gap: 4,
    },
    mantra: {
      fontFamily: FONTS.marathiBold,
      fontSize: 26,
      lineHeight: 32,
      color: colors.text.heading,
    },
    userName: {
      fontFamily: FONTS.display,
      fontSize: 15,
      color: colors.text.secondary,
    },
    notificationShell: {
      width: 52,
      height: 52,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    notificationBadge: {
      position: 'absolute',
      top: 14,
      right: 15,
      width: 10,
      height: 10,
      borderRadius: 999,
      backgroundColor: colors.brand.primary,
      borderWidth: 2,
      borderColor: colors.background.surfaceMuted,
    },
  });

const HomeHeader = ({
  avatarUrl,
  onAvatarPress,
  userName,
}: HomeHeaderProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const initials = useMemo(() => getInitials(userName), [userName]);

  return (
    <LinearGradient
      colors={[...colors.gradients.profileHero]}
      style={styles.container}
    >
      <View style={styles.identityRow}>
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.85}
          onPress={onAvatarPress}
          style={styles.avatarButton}
        >
          <View style={styles.avatarShell}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
            ) : (
              <LinearGradient
                colors={[...colors.gradients.profileAvatar]}
                style={styles.avatarFallback}
              >
                <Text style={styles.avatarInitials}>{initials}</Text>
              </LinearGradient>
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.copy}>
          <Text style={styles.mantra}>राम कृष्ण हरी</Text>
          <Text numberOfLines={1} style={styles.userName}>
            {userName}
          </Text>
        </View>
      </View>

      <View style={styles.notificationShell}>
        <NotificationIcon color={colors.text.heading} />
        <View style={styles.notificationBadge} />
      </View>
    </LinearGradient>
  );
};

export default HomeHeader;
