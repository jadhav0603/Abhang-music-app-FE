import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BannerAd from '../../components/ads/BannerAd';
import CategorySwitcher from '../../components/song/CategorySwitcher';
import SongGridCard from '../../components/song/SongGridCard';
import { useAudioPlayerControls } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useSongs } from '../../hooks/useSongs';
import { RootTabScreenNavigationProp } from '../../navigation/types';
import { DEFAULT_SONG_CATEGORY } from '../../services/SongCategory';
import { useI18n } from '../../utils/i18n';
import { createStyles } from './styles';

type SongItem = ReturnType<typeof useSongs>['filteredSongs'][number];
type SongsNavigationProp = RootTabScreenNavigationProp<'Songs'>;

const GRID_ICON = '\u25A6';
const LIST_ICON = '\u25AD';

const SongsScreen = () => {
  const navigation = useNavigation<SongsNavigationProp>();
  const { colors } = useAppTheme();
  const { play } = useAudioPlayerControls();
  const songScreenStyles = useMemo(() => createStyles(colors), [colors]);
  const { t } = useI18n();
  const {
    categories,
    activeCategory,
    filteredSongs,
    loading,
    refreshFavorites: refreshFavoriteSongs,
    selectCategory,
  } = useSongs();
  const [isGrid, setIsGrid] = useState(true);

  useFocusEffect(
    useCallback(() => {
      refreshFavoriteSongs().catch(() => undefined);
    }, [refreshFavoriteSongs]),
  );

  const toggleLayout = useCallback(() => {
    setIsGrid(previousState => !previousState);
  }, []);

  const handleSongPress = useCallback(
    (song: SongItem) => {
      play(song, filteredSongs).catch(() => undefined);
      navigation.navigate('PlayerScreen', { song });
    },
    [filteredSongs, navigation, play],
  );

  const renderItem = useCallback(
    ({ item }: { item: SongItem }) => (
      <SongGridCard isGrid={isGrid} onPress={handleSongPress} song={item} />
    ),
    [handleSongPress, isGrid],
  );

  const renderListSeparator = useCallback(
    () => <View style={songScreenStyles.listSeparator} />,
    [songScreenStyles.listSeparator],
  );

  const keyExtractor = useCallback(
    (item: SongItem) => item.song_id.toString(),
    [],
  );

  const header = useMemo(
    () => (
      <View style={songScreenStyles.header}>
        <View style={songScreenStyles.headerTopRow}>
          <Text style={songScreenStyles.title}>{t('songsTitle')}</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={toggleLayout}
            style={songScreenStyles.toggleButton}
          >
            <Text style={songScreenStyles.toggleIcon}>
              {isGrid ? GRID_ICON : LIST_ICON}
            </Text>
            <Text style={songScreenStyles.toggleLabel}>
              {isGrid ? t('songsGridView') : t('songsListView')}
            </Text>
          </TouchableOpacity>
        </View>
        <CategorySwitcher
          categories={[...categories]}
          activeCategory={activeCategory}
          onSelectCategory={selectCategory}
        />
        <BannerAd placement="songs" style={songScreenStyles.bannerContainer} />
      </View>
    ),
    [
      activeCategory,
      categories,
      isGrid,
      selectCategory,
      songScreenStyles,
      t,
      toggleLayout,
    ],
  );

  const emptyState = loading ? (
    <ActivityIndicator size="large" style={songScreenStyles.emptyState} />
  ) : (
    <View style={songScreenStyles.emptyState}>
      <Text style={songScreenStyles.emptyTitle}>
        {activeCategory === DEFAULT_SONG_CATEGORY
          ? t('favouritesEmptyTitle')
          : t('songsTitle')}
      </Text>
      <Text style={songScreenStyles.emptyText}>
        {activeCategory === DEFAULT_SONG_CATEGORY
          ? t('favouritesEmptyDescription')
          : t('songsEmptyDescription')}
      </Text>
    </View>
  );

  return (
    <View style={songScreenStyles.container}>
      <FlatList
        key={isGrid ? 'grid' : 'list'}
        columnWrapperStyle={isGrid ? songScreenStyles.row : undefined}
        contentContainerStyle={songScreenStyles.contentContainer}
        data={filteredSongs}
        initialNumToRender={5}
        ItemSeparatorComponent={isGrid ? undefined : renderListSeparator}
        keyExtractor={keyExtractor}
        ListEmptyComponent={emptyState}
        ListFooterComponent={<View style={songScreenStyles.listFooter} />}
        ListHeaderComponent={header}
        maxToRenderPerBatch={5}
        numColumns={isGrid ? 2 : 1}
        removeClippedSubviews
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        windowSize={5}
      />
    </View>
  );
};

export default SongsScreen;
