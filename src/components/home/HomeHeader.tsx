import React, { useMemo } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';
import ProfileIcon from '../profile/ProfileIcons';

type HomeHeaderProps = {
  avatarUrl?: string | null;
  onAvatarPress: () => void;
  onLogoutPress: () => void;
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

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      marginHorizontal: 16,
      padding: 18,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: colors.border.glass,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.12,
      shadowRadius: 24,
      shadowOffset: {
        width: 0,
        height: 14,
      },
      elevation: 6,
    },
    identityRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 14,
    },
    avatarButton: {
      borderRadius: 999,
    },
    avatarShell: {
      width: 68,
      height: 68,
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
      fontSize: 22,
      color: colors.common.white,
    },
    copy: {
      flex: 1,
      marginLeft: 14,
    },
    mantra: {
      fontFamily: FONTS.marathiBold,
      fontSize: 24,
      lineHeight: 30,
      color: colors.text.heading,
    },
    userName: {
      marginTop: 4,
      fontFamily: FONTS.display,
      fontSize: 15,
      color: colors.text.secondary,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 11,
      borderRadius: 16,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    logoutText: {
      marginLeft: 8,
      fontFamily: FONTS.medium,
      fontSize: 13,
      color: colors.text.heading,
    },
  });

const HomeHeader = ({
  avatarUrl,
  onAvatarPress,
  onLogoutPress,
  userName,
}: HomeHeaderProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const initials = useMemo(() => getInitials(userName), [userName]);

  return (
    <LinearGradient colors={[...colors.gradients.profileHero]} style={styles.container}>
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

      <TouchableOpacity
        accessibilityRole="button"
        activeOpacity={0.85}
        onPress={onLogoutPress}
        style={styles.logoutButton}
      >
        <ProfileIcon color={colors.brand.primary} name="logout" size={18} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default HomeHeader;
