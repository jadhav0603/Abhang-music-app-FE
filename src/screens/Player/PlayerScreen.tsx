import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  GestureResponderEvent,
  LayoutChangeEvent,
} from 'react-native';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FavoriteButton from '../../components/common/FavoriteButton';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useFavorites } from '../../hooks/useFavorites';
import type { RootStackParamList } from '../../navigation/types';
import { createProgressStyles, createStyles } from './styles';

type PlayerScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PlayerScreen'
>;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

const formatTime = (value: number) => {
  if (!Number.isFinite(value) || value <= 0) {
    return '0:00';
  }

  const totalSeconds = Math.floor(value);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const PlayerScreen = ({ navigation, route }: PlayerScreenProps) => {
  const { colors, isDarkMode } = useAppTheme();
  const { width } = useWindowDimensions();
  const artworkSize = Math.min(Math.max(width - 96, 250), 360);
  const styles = useMemo(
    () => createStyles(colors, artworkSize),
    [artworkSize, colors],
  );
  const screenGradientColors = useMemo(
    () =>
      isDarkMode
        ? [colors.background.app, colors.background.darkElevated, '#040816']
        : ['#F8FAFC', '#EEF2FF', '#DBEAFE'],
    [colors.background.app, colors.background.darkElevated, isDarkMode],
  );
  const artworkGradientColors = useMemo(
    () =>
      isDarkMode
        ? [colors.background.darkElevated, colors.background.surface, '#172554']
        : ['#FFFFFF', '#F8FAFC', '#E2E8F0'],
    [colors.background.darkElevated, colors.background.surface, isDarkMode],
  );
  const {
    currentIndex,
    currentSong,
    duration,
    error,
    isLoading,
    isPlaying,
    nextSong,
    play,
    previousSong,
    progress,
    queue,
    seekTo,
    shuffleEnabled,
    toggle,
    toggleShuffle,
  } = useAudioPlayer();
  const { isFavorite, isUpdating, toggleFavorite } = useFavorites();
  const routeSong = route.params?.song;
  const activeSong = currentSong ?? routeSong ?? null;
  const resolvedDuration = duration > 0 ? duration : activeSong?.duration ?? 0;
  const [seekTrackWidth, setSeekTrackWidth] = useState(0);
  const [previewProgress, setPreviewProgress] = useState<number | null>(null);
  const displayProgress = previewProgress ?? progress;
  const progressRatio =
    resolvedDuration > 0 ? clamp(displayProgress / resolvedDuration, 0, 1) : 0;
  const thumbOffset =
    seekTrackWidth > 0
      ? clamp(progressRatio * seekTrackWidth - 8, 0, seekTrackWidth - 16)
      : 0;
  const progressStyles = useMemo(
    () => createProgressStyles(progressRatio, thumbOffset),
    [progressRatio, thumbOffset],
  );
  const queueLabel =
    queue.length > 1 && currentIndex >= 0
      ? `${currentIndex + 1} of ${queue.length} in queue`
      : 'Single track playback';
  const headerMeta =
    queue.length > 1 && currentIndex >= 0
      ? `${currentIndex + 1} / ${queue.length}`
      : 'Music Player';
  const statusLabel = error
    ? 'Playback Issue'
    : isLoading
      ? 'Loading Track'
      : shuffleEnabled && queue.length > 1
        ? 'Shuffle Queue On'
        : queueLabel;
  const canGoNext =
    queue.length > 1 && (shuffleEnabled || currentIndex < queue.length - 1);
  const canSeek = resolvedDuration > 0;
  const artworkUri =
    activeSong?.artwork ||
    activeSong?.image ||
    activeSong?.song_image ||
    activeSong?.song_thumbnail_url;
  const artworkFallbackLabel =
    activeSong?.title.trim().charAt(0).toUpperCase() || 'N';
  const isTrackFavorite = activeSong ? isFavorite(activeSong) : false;
  const isFavoritePending = activeSong ? isUpdating(activeSong) : false;

  useEffect(() => {
    if (!currentSong && routeSong) {
      play(routeSong, [routeSong]).catch(() => undefined);
    }
  }, [currentSong, play, routeSong]);

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleNextPress = useCallback(() => {
    nextSong().catch(() => undefined);
  }, [nextSong]);

  const handlePreviousPress = useCallback(() => {
    previousSong().catch(() => undefined);
  }, [previousSong]);

  const handleTogglePlayback = useCallback(() => {
    toggle().catch(() => undefined);
  }, [toggle]);

  const handleToggleShuffle = useCallback(() => {
    toggleShuffle().catch(() => undefined);
  }, [toggleShuffle]);

  const handleFavoritePress = useCallback(() => {
    if (!activeSong) {
      return;
    }

    toggleFavorite(activeSong).catch(() => undefined);
  }, [activeSong, toggleFavorite]);

  const handleSeekLayout = useCallback((event: LayoutChangeEvent) => {
    setSeekTrackWidth(event.nativeEvent.layout.width);
  }, []);

  const commitSeek = useCallback(
    (nextPosition: number) => {
      setPreviewProgress(null);
      seekTo(nextPosition).catch(() => undefined);
    },
    [seekTo],
  );

  const handleSeekGesture = useCallback(
    (event: GestureResponderEvent, shouldCommit: boolean) => {
      if (!canSeek || !seekTrackWidth) {
        return;
      }

      const nextPosition = clamp(
        (event.nativeEvent.locationX / seekTrackWidth) * resolvedDuration,
        0,
        resolvedDuration,
      );

      if (shouldCommit) {
        commitSeek(nextPosition);
        return;
      }

      setPreviewProgress(nextPosition);
    },
    [canSeek, commitSeek, resolvedDuration, seekTrackWidth],
  );

  const handleSeekStart = useCallback(
    (event: GestureResponderEvent) => {
      handleSeekGesture(event, false);
    },
    [handleSeekGesture],
  );

  const handleSeekMove = useCallback(
    (event: GestureResponderEvent) => {
      handleSeekGesture(event, false);
    },
    [handleSeekGesture],
  );

  const handleSeekEnd = useCallback(
    (event: GestureResponderEvent) => {
      handleSeekGesture(event, true);
    },
    [handleSeekGesture],
  );

  const handleSeekTerminate = useCallback(() => {
    if (previewProgress === null) {
      return;
    }

    commitSeek(previewProgress);
  }, [commitSeek, previewProgress]);

  const shouldStartSeekResponder = useCallback(() => canSeek, [canSeek]);

  if (!activeSong) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <LinearGradient colors={screenGradientColors} style={styles.gradient}>
          <View style={styles.orbTop} />
          <View style={styles.orbMiddle} />
          <View style={styles.orbBottom} />

          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No track is ready yet</Text>
            <Text style={styles.emptyDescription}>
              Pick a devotional song from Home, Abhang, or Songs and the player
              will open here while the mini player stays synced underneath.
            </Text>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleBackPress}
              style={styles.emptyButton}
            >
              <Text style={styles.emptyButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <LinearGradient colors={screenGradientColors} style={styles.gradient}>
        <View style={styles.orbTop} />
        <View style={styles.orbMiddle} />
        <View style={styles.orbBottom} />

        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleBackPress}
            style={styles.headerButton}
          >
            <Text style={styles.headerButtonText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.headerCopy}>
            <Text style={styles.headerEyebrow}>Now Playing</Text>
            <Text style={styles.headerMeta}>{headerMeta}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleToggleShuffle}
            style={[
              styles.headerButton,
              shuffleEnabled && styles.headerButtonActive,
            ]}
          >
            <Text
              style={[
                styles.headerButtonText,
                shuffleEnabled && styles.headerButtonTextActive,
              ]}
            >
              Shuffle
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          bounces={false}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.artworkSection}>
            <View style={styles.artworkFrame}>
              <LinearGradient
                colors={artworkGradientColors}
                style={styles.artworkGlow}
              >
                {artworkUri ? (
                  <Image source={{ uri: artworkUri }} style={styles.artworkImage} />
                ) : (
                  <View style={styles.artworkFallback}>
                    <Text style={styles.artworkFallbackText}>
                      {artworkFallbackLabel}
                    </Text>
                  </View>
                )}
              </LinearGradient>
            </View>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.caption}>Immersive Playback</Text>
            <View style={styles.titleRow}>
              <View style={styles.titleWrap}>
                <Text numberOfLines={3} style={styles.title}>
                  {activeSong.title}
                </Text>
              </View>

              <View style={styles.favoriteCard}>
                <FavoriteButton
                  active={isTrackFavorite}
                  disabled={isFavoritePending}
                  onPress={handleFavoritePress}
                  size="large"
                />
                <View style={styles.favoriteCopy}>
                  <Text style={styles.favoriteLabel}>
                    {isTrackFavorite ? 'Saved' : 'Favourite'}
                  </Text>
                  <Text style={styles.favoriteHint}>
                    {isTrackFavorite
                      ? 'Added to your devotional list'
                      : 'Tap to save this track'}
                  </Text>
                </View>
              </View>
            </View>
            
          </View>

          <View style={styles.progressCard}>
            <View
              style={[
                styles.statusPill,
                error && styles.statusPillError,
              ]}
            >
              <Text
                style={[
                  styles.statusPillText,
                  error && styles.statusPillTextError,
                ]}
              >
                {statusLabel}
              </Text>
            </View>

            {error ? (
              <Text style={styles.statusDetail}>{error}</Text>
            ) : null}

            <View
              onLayout={handleSeekLayout}
              onMoveShouldSetResponder={shouldStartSeekResponder}
              onResponderGrant={handleSeekStart}
              onResponderMove={handleSeekMove}
              onResponderRelease={handleSeekEnd}
              onResponderTerminate={handleSeekTerminate}
              onStartShouldSetResponder={shouldStartSeekResponder}
              style={styles.progressTouchArea}
            >
              <View style={styles.progressRail}>
                <View style={[styles.progressFill, progressStyles.progressFill]} />
                <View
                  style={[styles.progressThumb, progressStyles.progressThumb]}
                />
              </View>
            </View>

            <View style={styles.timeRow}>
              <Text style={styles.timeText}>{formatTime(displayProgress)}</Text>
              <Text style={styles.timeText}>{formatTime(resolvedDuration)}</Text>
            </View>
          </View>

          <View style={styles.controlsCard}>
            <View style={styles.controlsRow}>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handlePreviousPress}
                style={styles.secondaryControl}
              >
                <Text style={styles.secondaryControlText}>Prev</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                disabled={isLoading}
                onPress={handleTogglePlayback}
                style={styles.primaryControl}
              >
                {isLoading ? (
                  <ActivityIndicator color={colors.text.inverse} size="small" />
                ) : (
                  <Text style={styles.primaryControlText}>
                    {isPlaying ? 'Pause' : 'Play'}
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                disabled={!canGoNext}
                onPress={handleNextPress}
                style={[
                  styles.secondaryControl,
                  !canGoNext && styles.controlDisabled,
                ]}
              >
                <Text style={styles.secondaryControlText}>Next</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.controlHint}>
              Back keeps playback running and returns you to the mini player.
            </Text>
          </View>


          <View style={styles.infoBlock}>
          <Text numberOfLines={2} style={styles.artist}>
              Artist : {activeSong.artist}
            </Text>

            <View style={styles.metaRow}>
              <View style={styles.metaChip}>
                <Text numberOfLines={1} style={styles.metaChipText}>
                  Album : {activeSong.album}
                </Text>
              </View>
              <View style={styles.metaChip}>
                <Text numberOfLines={1} style={styles.metaChipText}>
                  Category : {activeSong.category}
                </Text>
              </View>
            </View>
            </View>

          {activeSong.description ? (
            <View style={styles.descriptionCard}>
              <Text style={styles.descriptionEyebrow}>About This Track</Text>
              <Text style={styles.descriptionText}>{activeSong.description}</Text>
            </View>
          ) : null}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default PlayerScreen;
