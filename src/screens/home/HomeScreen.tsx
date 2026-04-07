import React, { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  ListRenderItemInfo,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BannerAd from '../../components/ads/BannerAd';
import SearchBar from '../../components/common/SearchBar';
import BannerCarousel from '../../components/home/BannerCarousel';
import HomeHeader from '../../components/home/HomeHeader';
import RatingModal from '../../components/home/RatingModal';
import SectionHeader from '../../components/home/SectionHeader';
import SkeletonLoader from '../../components/home/SkeletonLoader';
import SongCard from '../../components/home/SongCard';
import { useAudioPlayerControls } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAuth } from '../../hooks/useAuth';
import { useHome } from '../../hooks/useHome';
import { RootTabScreenNavigationProp } from '../../navigation/types';
import { SongItem } from '../../services/songTypes';
import { useI18n } from '../../utils/i18n';
import { createStyles } from './styles';

type HomeNavigationProp = RootTabScreenNavigationProp<'Home'>;

type SectionOptions = {
  emptyCopy?: string;
  emptyTitle?: string;
  showEmptyState?: boolean;
};

const toDisplayName = (
  displayName?: string | null,
  email?: string | null,
  fallback?: string,
) => {
  const trimmedDisplayName = displayName?.trim();

  if (trimmedDisplayName) {
    return trimmedDisplayName;
  }

  const emailPrefix = email?.split('@')[0]?.trim();

  if (!emailPrefix) {
    return fallback || 'Devotional Listener';
  }

  return emailPrefix
    .split(/[._-]+/)
    .filter(Boolean)
    .map(part => part[0]?.toUpperCase() + part.slice(1))
    .join(' ');
};

const HomeScreen = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  const { colors, isDarkMode } = useAppTheme();
  const { user } = useAuth();
  const { play } = useAudioPlayerControls();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    activeSearchTerm,
    clearSearch,
    collections,
    error,
    filteredSongs,
    hasSearchQuery,
    isSearchPending,
    loading,
    newSongs,
    recentlyPlayed,
    search,
    setSearch,
    showRating,
    setShowRating,
  } = useHome();

  const userName = useMemo(
    () =>
      toDisplayName(user?.displayName, user?.email, t('devotionalListener')),
    [user?.displayName, user?.email, t],
  );

  const handleProfilePress = useCallback(() => {
    navigation.navigate('Profile');
  }, [navigation]);

  const closeRatingModal = useCallback(() => {
    setShowRating(false);
  }, [setShowRating]);

  const handleSongPress = useCallback(
    (song: SongItem, queue: SongItem[]) => {
      play(song, queue).catch(() => undefined);
      navigation.navigate('PlayerScreen', { song });
    },
    [navigation, play],
  );

  const keyExtractor = useCallback((item: SongItem) => item.id, []);

  const renderHorizontalSection = useCallback(
    (title: string, data: SongItem[], options?: SectionOptions) => {
      if (!data.length) {
        if (!options?.showEmptyState) {
          return null;
        }

        return (
          <View style={styles.sectionBlock}>
            <SectionHeader title={title} />
            <View style={styles.emptySectionCard}>
              <Text style={styles.emptySectionTitle}>
                {options.emptyTitle || 'No recent played musics'}
              </Text>
              <Text style={styles.emptySectionCopy}>
                {options.emptyCopy ||
                  'Play a song and it will appear here for quick access.'}
              </Text>
            </View>
          </View>
        );
      }

      return (
        <View style={styles.sectionBlock}>
          <SectionHeader title={title} />
          <FlatList
            contentContainerStyle={styles.horizontalListContent}
            data={data}
            horizontal
            initialNumToRender={5}
            keyExtractor={keyExtractor}
            maxToRenderPerBatch={5}
            removeClippedSubviews
            renderItem={({ item }: ListRenderItemInfo<SongItem>) => (
              <SongCard
                onPress={selectedSong => handleSongPress(selectedSong, data)}
                song={item}
              />
            )}
            showsHorizontalScrollIndicator={false}
            windowSize={5}
          />
        </View>
      );
    },
    [
      handleSongPress,
      keyExtractor,
      styles.emptySectionCard,
      styles.emptySectionCopy,
      styles.emptySectionTitle,
      styles.horizontalListContent,
      styles.sectionBlock,
    ],
  );

  if (loading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateTitle}>Unable to load songs</Text>
        <Text style={styles.stateCopy}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <StatusBar
        backgroundColor={colors.background.app}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      <View style={styles.container}>
        <View style={styles.orbTop} />
        <View style={styles.orbBottom} />

        <RatingModal onClose={closeRatingModal} visible={showRating} />

        <View style={styles.topChrome}>
          <HomeHeader
            avatarUrl={user?.photoURL}
            onAvatarPress={handleProfilePress}
            userName={userName}
          />

          <SearchBar
            onChangeText={setSearch}
            onClear={clearSearch}
            onSearchPress={Keyboard.dismiss}
            placeholder="Search bhajans, artists, or collections"
            value={search}
          />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroBlock}>
            <BannerCarousel />
            <BannerAd placement="home" style={styles.bannerContainer} />
          </View>

          {hasSearchQuery ? (
            <View style={styles.sectionsWrapper}>
              <View style={styles.sectionBlock}>
                <SectionHeader showAction={false} title={t('songsTitle')} />

                {isSearchPending ? (
                  <View style={styles.searchStatusCard}>
                    <ActivityIndicator
                      color={colors.brand.primary}
                      size="small"
                      style={styles.searchLoader}
                    />
                    <Text style={styles.searchStatusCopy}>
                      Finding songs for "{search.trim()}"...
                    </Text>
                  </View>
                ) : filteredSongs.length ? (
                  <View style={styles.searchGrid}>
                    {filteredSongs.map(song => (
                      <SongCard
                        key={song.id}
                        layout="grid"
                        onPress={selectedSong =>
                          handleSongPress(selectedSong, filteredSongs)
                        }
                        song={song}
                      />
                    ))}
                  </View>
                ) : (
                  <View style={styles.searchStatusCard}>
                    <Text style={styles.searchStatusTitle}>No songs found</Text>
                    <Text style={styles.searchStatusCopy}>
                      We could not find results for "{activeSearchTerm}". Try a
                      song title, artist name, or category.
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ) : (
            <View style={styles.sectionsWrapper}>
              {renderHorizontalSection('Recently Played', recentlyPlayed, {
                emptyCopy:
                  'Play devotional tracks and your latest five listens will surface here.',
                emptyTitle: 'No recent played musics',
                showEmptyState: true,
              })}
              {renderHorizontalSection('Newly Added', newSongs)}
              {renderHorizontalSection('Categories & Collections', collections)}
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
