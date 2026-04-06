import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import ProfileIcon from './ProfileIcons';

type ProfileHeaderProps = {
  avatarUrl?: string | null;
  email: string;
  initials: string;
  memberLabel: string;
  name: string;
  onEditProfile: () => void;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      borderRadius: 28,
      padding: 22,
      gap: 20,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.12,
      shadowRadius: 24,
      shadowOffset: {
        width: 0,
        height: 12,
      },
      elevation: 6,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    avatarFrame: {
      width: 78,
      height: 78,
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.glass,
    },
    avatarFallback: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitials: {
      fontSize: 26,
      fontWeight: '800',
      color: colors.common.white,
    },
    avatarImage: {
      width: '100%',
      height: '100%',
    },
    copy: {
      flex: 1,
      gap: 6,
    },
    name: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.text.heading,
    },
    email: {
      fontSize: 14,
      color: colors.text.secondary,
    },
    memberBadge: {
      alignSelf: 'flex-start',
      marginTop: 4,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 999,
      backgroundColor: colors.overlay.glass,
      borderWidth: 1,
      borderColor: colors.border.glass,
    },
    memberBadgeText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.text.heading,
    },
    editButton: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 16,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    editButtonText: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.heading,
    },
  });

const ProfileHeader = ({
  avatarUrl,
  email,
  initials,
  memberLabel,
  name,
  onEditProfile,
}: ProfileHeaderProps) => {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <LinearGradient colors={[...colors.gradients.profileHero]} style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.avatarFrame}>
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

        <View style={styles.copy}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
          <View style={styles.memberBadge}>
            <Text style={styles.memberBadgeText}>{memberLabel}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onEditProfile}
        style={styles.editButton}
      >
        <ProfileIcon color={colors.brand.primary} name="edit" />
        <Text style={styles.editButtonText}>{t('profileEditProfile')}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default ProfileHeader;
