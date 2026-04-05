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
import { useFavorites } from '../../hooks/useFavorites';
import FavoriteButton from '../common/FavoriteButton';
import SongListItem from './SongListItem';
import { SongItem } from '../../services/songTypes';
import FONTS from '../../constants/fonts/font';


interface SongGridCardProps {
  isGrid?: boolean;
  song: SongItem;
  onPress?: (song: SongItem) => void;
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.background.surface,
      borderRadius: 16,
      overflow: 'hidden',
      marginBottom: 16,
      shadowColor: colors.shadow.base,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      },
    gridCard: {
      flex: 1,
      marginHorizontal: 8,
      minWidth: 150,
    },
    listCard: {
      flexDirection: 'row',
      marginHorizontal: 8,
      minHeight: 110,
    },
    image: {
      backgroundColor: colors.background.surfaceMuted,
    },
    imageContainer: {
      position: 'relative',
    },
    imageContainerGrid: {
      width: '100%',
    },
    imageGrid: {
      width: '100%',
      height: 170,
    },
       imageList: {
      width: 110,
      height: '100%',
    },
    favoriteButton: {
      position: 'absolute',
      top: 12,
      right: 12,
    },
    fallback: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    fallbackGrid: {
      width: '100%',
      height: 140,
    },
    fallbackText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.text.secondary,
    },
    body: {
      paddingHorizontal: 14,
      paddingVertical: 12,
      gap: 6,
    },
    title: {
       fontFamily: FONTS.bold,
      fontSize: 15,
      color: colors.text.heading,
    },
    artist: {
      marginTop: 6,
      fontFamily: FONTS.regular,
      fontSize: 13,
      color: colors.text.secondary,
    },
  });

const SongGridCard = ({ isGrid = true, song, onPress }: SongGridCardProps) => {
  const { colors } = useAppTheme();
  const { isFavorite, isUpdating, toggleFavorite } = useFavorites();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const liked = isFavorite(song);
  const updating = isUpdating(song);

  const handleFavoritePress = useCallback(() => {
    toggleFavorite(song).catch(() => undefined);
  }, [song, toggleFavorite]);

  if (!isGrid) {
    return (
      <SongListItem
        artist={song.artist}
        image={song.image}
        isFavorite={liked}
        isFavoriteDisabled={updating}
        onPress={onPress ? () => onPress(song) : undefined}
        onToggleFavorite={handleFavoritePress}
        title={song.title}
      />
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={() => onPress?.(song)}
      style={[
        styles.card,
        styles.gridCard,
      ]}
    >
      <View
        style={[
          styles.imageContainer,
          styles.imageContainerGrid,
        ]}
      >
        {song.image ? (
          <Image
            source={{ uri: song.image }}
            style={[
              styles.image,
              styles.imageGrid,
            ]}
          />
        ) : (
          <View
            style={[
              styles.fallback,
              styles.fallbackGrid,
            ]}
          >
            <Text style={styles.fallbackText}>No cover</Text>
          </View>
        )}

        <FavoriteButton
          active={liked}
          disabled={updating}
          onPress={handleFavoritePress}
          style={styles.favoriteButton}
        />
      </View>

      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.title}>
          {song.title}
        </Text>
        <Text numberOfLines={1} style={styles.artist}>
          {song.artist}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(SongGridCard);
