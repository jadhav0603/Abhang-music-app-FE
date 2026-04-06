import React, { useCallback, useMemo } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import { SongItem } from '../../services/songTypes';

type SongCardProps = {
  onPress?: (song: SongItem) => void;
  song: SongItem;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      width: 140,
      marginHorizontal: 10,
      marginVertical: 8,
      gap: 8,
    },
    image: {
      width: '100%',
      height: 120,
      borderRadius: 18,
      backgroundColor: colors.background.surfaceMuted,
    },
    fallback: {
      width: '100%',
      height: 120,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    fallbackText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.text.secondary,
    },
    title: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.heading,
    },
    artist: {
      fontSize: 12,
      color: colors.text.secondary,
    },
  });

const SongCard = ({ onPress, song }: SongCardProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handleCardPress = useCallback(() => {
    onPress?.(song);
  }, [onPress, song]);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={handleCardPress}
      style={styles.card}
    >
      {song.image ? (
        <Image resizeMode="cover" source={{ uri: song.image }} style={styles.image} />
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.fallbackText}>No cover</Text>
        </View>
      )}

      <Text numberOfLines={1} style={styles.title}>
        {song.title}
      </Text>

      <Text numberOfLines={1} style={styles.artist}>
        {song.artist}
      </Text>
    </TouchableOpacity>
  );
};

export default React.memo(SongCard);
