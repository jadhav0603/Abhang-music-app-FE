import React, { useCallback, useMemo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import { SongItem } from '../../services/songTypes';

type SongCardProps = {
  layout?: 'grid' | 'horizontal';
  onPress?: (song: SongItem) => void;
  song: SongItem;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      borderRadius: 24,
      padding: 10,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 4,
      gap: 10,
    },
    cardHorizontal: {
      width: 164,
      marginRight: 14,
      marginVertical: 6,
    },
    cardGrid: {
      width: '48%',
      marginBottom: 16,
    },
    imageShell: {
      overflow: 'hidden',
      borderRadius: 18,
      backgroundColor: colors.background.surfaceMuted,
    },
    image: {
      width: '100%',
      height: 146,
      backgroundColor: colors.background.surfaceMuted,
    },
    fallback: {
      width: '100%',
      height: 146,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    fallbackText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.text.secondary,
    },
    copy: {
      paddingHorizontal: 2,
      gap: 4,
    },
    title: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.text.heading,
    },
    artist: {
      fontSize: 12,
      lineHeight: 18,
      color: colors.text.secondary,
    },
  });

const SongCard = ({ layout = 'horizontal', onPress, song }: SongCardProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const subtitle = song.artist || song.category || 'Devotional music';

  const handleCardPress = useCallback(() => {
    onPress?.(song);
  }, [onPress, song]);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={handleCardPress}
      style={[
        styles.card,
        layout === 'grid' ? styles.cardGrid : styles.cardHorizontal,
      ]}
    >
      <View style={styles.imageShell}>
        {song.image ? (
          <Image
            resizeMode="cover"
            source={{ uri: song.image }}
            style={styles.image}
          />
        ) : (
          <View style={styles.fallback}>
            <Text style={styles.fallbackText}>No cover</Text>
          </View>
        )}
      </View>

      <View style={styles.copy}>
        <Text numberOfLines={1} style={styles.title}>
          {song.title}
        </Text>

        <Text numberOfLines={1} style={styles.artist}>
          {subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(SongCard);
