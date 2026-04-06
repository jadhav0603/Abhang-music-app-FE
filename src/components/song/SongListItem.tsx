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

type SongListItemProps = {
  artist: string;
  image?: string;
  onPress?: () => void;
  title: string;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      minHeight: 112,
      marginHorizontal: 8,
      marginBottom: 16,
      borderRadius: 18,
      overflow: 'hidden',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
    cardDisabled: {
      opacity: 1,
    },
    imageContainer: {
      width: 110,
      alignSelf: 'stretch',
      backgroundColor: colors.background.surfaceMuted,
    },
    image: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.background.surfaceMuted,
    },
    imageFallback: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    imageFallbackText: {
      fontFamily: FONTS.medium,
      fontSize: 12,
      color: colors.text.secondary,
    },
    content: {
      flex: 1,
      padding: 14,
    },
    title: {
      fontFamily: FONTS.bold,
      fontSize: 15,
      lineHeight: 20,
      color: colors.text.heading,
    },
    artist: {
      marginTop: 6,
      fontFamily: FONTS.regular,
      fontSize: 13,
      lineHeight: 18,
      color: colors.text.secondary,
    },
  });

const SongListItem = ({
  artist,
  image,
  onPress,
  title,
}: SongListItemProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.88 : 1}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.card, !onPress && styles.cardDisabled]}
    >
      <View style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.imageFallbackText}>No cover</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {title}
        </Text>

        <Text numberOfLines={1} style={styles.artist}>
          {artist}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(SongListItem);
