import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Image, Text, View } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { AbhangSong } from '../../services/abhangService';
import { createCardStyles } from './styles';

interface AbhangCardProps {
  song: AbhangSong;
  isGrid: boolean;
}

const AbhangCard = ({ song, isGrid }: AbhangCardProps) => {
  const { colors } = useAppTheme();
  const cardStyles = useMemo(() => createCardStyles(colors), [colors]);
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [animation]);

  const imageSource = song.song_thumbnail_url
    ? { uri: song.song_thumbnail_url }
    : undefined;

  return (
    <Animated.View
      style={[
        cardStyles.card,
        isGrid ? cardStyles.gridCard : cardStyles.listCard,
        { opacity: animation },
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
    </Animated.View>
  );
};

export default AbhangCard;
