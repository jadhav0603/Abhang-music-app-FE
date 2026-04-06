import React, { useMemo } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

export type SongListItemProps = {
  image?: string;
  onPress?: () => void;
  showsTrailingMenu?: boolean;
  subtitle: string;
  title: string;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    artwork: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.background.surfaceMuted,
    },
    artworkFallback: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    artworkFallbackText: {
      fontFamily: FONTS.bold,
      fontSize: 16,
      color: colors.text.heading,
    },
    artworkFrame: {
      width: 56,
      height: 56,
      borderRadius: 10,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingHorizontal: 12,
      paddingVertical: 11,
      borderRadius: 18,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      gap: 4,
      minWidth: 0,
    },
    disabledCard: {
      opacity: 1,
    },
    subtitle: {
      fontFamily: FONTS.regular,
      fontSize: 13,
      lineHeight: 18,
      color: colors.text.secondary,
    },
    title: {
      fontFamily: FONTS.bold,
      fontSize: 15,
      lineHeight: 20,
      color: colors.text.heading,
    },
    trailingMenu: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    trailingMenuText: {
      fontFamily: FONTS.medium,
      fontSize: 16,
      lineHeight: 18,
      color: colors.text.secondary,
    },
    trailingWrap: {
      marginLeft: 'auto',
      paddingLeft: 4,
    },
  });

const SongListItem = ({
  image,
  onPress,
  showsTrailingMenu = true,
  subtitle,
  title,
}: SongListItemProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const fallbackLabel =
    title.trim().charAt(0).toUpperCase() ||
    subtitle.trim().charAt(0).toUpperCase() ||
    'N';

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={onPress ? 0.88 : 1}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.card, !onPress && styles.disabledCard]}
    >
      <View style={styles.artworkFrame}>
        {image ? (
          <Image resizeMode="cover" source={{ uri: image }} style={styles.artwork} />
        ) : (
          <View style={[styles.artwork, styles.artworkFallback]}>
            <Text style={styles.artworkFallbackText}>{fallbackLabel}</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        <Text numberOfLines={1} style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>

      {showsTrailingMenu ? (
        <View style={styles.trailingWrap}>
          <View style={styles.trailingMenu}>
            <Text style={styles.trailingMenuText}>{'\u22EE'}</Text>
          </View>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default React.memo(SongListItem);
