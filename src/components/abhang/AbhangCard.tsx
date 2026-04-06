import React, { useCallback, useMemo } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { AbhangSong } from '../../services/abhangService';
import SongListItem from '../common/SongListItem';
import { createCardStyles } from './styles';

interface AbhangCardProps {
  song: AbhangSong;
  isGrid: boolean;
  onPress?: (song: AbhangSong) => void;
}

const AbhangCard = ({ song, isGrid, onPress }: AbhangCardProps) => {
  const { colors } = useAppTheme();
  const cardStyles = useMemo(() => createCardStyles(colors), [colors]);
  const handlePress = useCallback(() => {
    onPress?.(song);
  }, [onPress, song]);

  const imageSource = song.song_thumbnail_url
    ? { uri: song.song_thumbnail_url }
    : undefined;

  if (!isGrid) {
    return (
      <SongListItem
        image={imageSource?.uri}
        onPress={onPress ? handlePress : undefined}
        subtitle={song.album}
        title={song.song_title}
      />
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={handlePress}
      style={[cardStyles.card, cardStyles.gridCard]}
    >
      <Image
        source={imageSource}
        style={[cardStyles.image, cardStyles.imageGrid]}
        resizeMode="cover"
      />

      <View style={cardStyles.textBlockGrid}>
        <Text style={cardStyles.title} numberOfLines={2}>
          {song.song_title}
        </Text>
        <Text style={cardStyles.artist} numberOfLines={1}>
          {song.album}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(AbhangCard);
