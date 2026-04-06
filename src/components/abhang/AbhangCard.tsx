import React, { useCallback, useMemo } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { AbhangSong } from '../../services/abhangService';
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

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={handlePress}
      style={[
        cardStyles.card,
        isGrid ? cardStyles.gridCard : cardStyles.listCard,
      ]}
    >
      <Image
        source={imageSource}
        style={[
          cardStyles.image,
          isGrid ? cardStyles.imageGrid : cardStyles.imageList,
        ]}
        resizeMode="cover"
      />

      <View style={isGrid ? cardStyles.textBlockGrid : cardStyles.textBlockList}>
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
