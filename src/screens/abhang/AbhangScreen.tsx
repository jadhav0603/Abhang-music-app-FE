import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AbhangCard from '../../components/abhang/AbhangCard';
import CategoryTabs from '../../components/abhang/CategoryTabs';
import BannerAd from '../../components/ads/BannerAd';
import { useAudioPlayerControls } from '../../hooks/useAudioPlayer';
import { useAbhang } from '../../hooks/useAbhang';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useI18n } from '../../utils/i18n';
import { RootTabScreenNavigationProp } from '../../navigation/types';
import type { AbhangSong } from '../../services/abhangService';
import { normalizeSong } from '../../services/songTypes';
import { createStyles } from './styles';

const GRID_ICON = '\u25A6';
const LIST_ICON = '\u25AD';

type AbhangNavigationProp = RootTabScreenNavigationProp<'Abhang'>;

const AbhangScreen = () => {
  const navigation = useNavigation<AbhangNavigationProp>();
  const { colors } = useAppTheme();
  const { play } = useAudioPlayerControls();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    loading,
    error,
    categories,
    selectedCategory,
    filteredSongs,
    isGrid,
    toggleLayout,
    setSelectedCategory,
  } = useAbhang();
  const playableSongs = useMemo(
    () => filteredSongs.map(song => normalizeSong(song)),
    [filteredSongs],
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const animatedContainerStyle = useMemo(() => ({ opacity: fadeAnim }), [fadeAnim]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const listHeader = useMemo(
    () => (
      <View style={styles.listHeaderContent}>
        <CategoryTabs
          activeCategory={selectedCategory}
          categories={categories}
          onSelectCategory={setSelectedCategory}
        />
        <BannerAd placement="abhang" style={styles.bannerContainer} />
      </View>
    ),
    [
      categories,
      selectedCategory,
      setSelectedCategory,
      styles.bannerContainer,
      styles.listHeaderContent,
    ],
  );

  const handleSongPress = useCallback(
    (song: AbhangSong) => {
      const normalizedSong =
        playableSongs.find(playableSong => playableSong.song_id === song.song_id) ??
        normalizeSong(song);

      play(normalizedSong, playableSongs).catch(() => undefined);
      navigation.navigate('PlayerScreen', { song: normalizedSong });
    },
    [navigation, play, playableSongs],
  );

  const keyExtractor = useCallback(
    (item: AbhangSong) => item.song_id.toString(),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: AbhangSong }) => (
      <AbhangCard isGrid={isGrid} onPress={handleSongPress} song={item} />
    ),
    [handleSongPress, isGrid],
  );

  const renderListSeparator = useCallback(
    () => <View style={styles.listSeparator} />,
    [styles.listSeparator],
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.brand.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>{t('abhangUnableToLoad')}</Text>
        <Text style={styles.emptySubtitle}>{error}</Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, animatedContainerStyle]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t('abhangTitle')}</Text>
          <Text style={styles.subtitle}>{t('abhangSubtitle')}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleLayout}
          style={styles.toggleButton}
        >
          <Text style={styles.toggleIcon}>{isGrid ? GRID_ICON : LIST_ICON}</Text>
          <Text style={styles.toggleLabel}>
            {isGrid ? t('abhangGridView') : t('abhangListView')}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        key={isGrid ? 'grid' : 'list'}
        columnWrapperStyle={isGrid ? styles.columnWrapper : undefined}
        contentContainerStyle={styles.listContent}
        data={filteredSongs}
        initialNumToRender={5}
        keyExtractor={keyExtractor}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>{t('abhangEmptyTitle')}</Text>
            <Text style={styles.emptySubtitle}>
              {t('abhangEmptySubtitle')}
            </Text>
          </View>
        }
        ListFooterComponent={<View style={styles.listFooter} />}
        ListHeaderComponent={listHeader}
        ListHeaderComponentStyle={styles.listHeader}
        ItemSeparatorComponent={isGrid ? undefined : renderListSeparator}
        maxToRenderPerBatch={5}
        numColumns={isGrid ? 2 : 1}
        removeClippedSubviews
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        windowSize={5}
      />
    </Animated.View>
  );
};

export default AbhangScreen;
