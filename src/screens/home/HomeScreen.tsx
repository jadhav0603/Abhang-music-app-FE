import React, { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  ListRenderItemInfo,
  ScrollView,
  Text,
  View,
} from 'react-native';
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
import { showToast } from '../../hooks/useToast';
import { useI18n } from '../../utils/i18n';
import { RootTabScreenNavigationProp } from '../../navigation/types';
import { logout } from '../../services/auth';
import { SongItem } from '../../services/songTypes';
import { createStyles } from './styles';

type HomeNavigationProp = RootTabScreenNavigationProp<'Home'>;

const toDisplayName = (displayName?: string | null, email?: string | null, fallback?: string) => {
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
  const { colors } = useAppTheme();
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
    () => toDisplayName(user?.displayName, user?.email, t('devotionalListener')),
    [user?.displayName, user?.email, t],
  );

  const handleLogout = useCallback(async () => {
    try {
      await logout();
    } catch {
      showToast('Logout Failed', 'error');
    }
  }, []);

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
    (title: string, data: SongItem[]) => {
      if (!data.length) {
        return null;
      }

      return (
        <View>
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
    [handleSongPress, keyExtractor, styles.horizontalListContent],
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
    <View style={styles.container}>
      <View style={styles.orbTop} />
      <View style={styles.orbBottom} />

      <RatingModal onClose={closeRatingModal} visible={showRating} />

      <ScrollView
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSection}>
          <HomeHeader
            avatarUrl={user?.photoURL}
            onAvatarPress={handleProfilePress}
            onLogoutPress={handleLogout}
            userName={userName}
          />

          <BannerCarousel />

          <SearchBar
            onChangeText={setSearch}
            onClear={clearSearch}
            onSearchPress={Keyboard.dismiss}
            placeholder="Search by song, artist, or category"
            value={search}
          />

          <BannerAd placement="home" style={styles.bannerContainer} />
        </View>

        {hasSearchQuery ? (
          <View style={styles.sectionsWrapper}>
            <SectionHeader title={t('songsTitle')} />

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
                  We could not find results for "{activeSearchTerm}". Try a song
                  title, artist name, or category.
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.sectionsWrapper}>
            {renderHorizontalSection('Recently Played', recentlyPlayed)}
            {renderHorizontalSection('Newly Added', newSongs)}
            {renderHorizontalSection('Collections', collections)}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
