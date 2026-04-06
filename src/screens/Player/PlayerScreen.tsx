import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  GestureResponderEvent,
  LayoutChangeEvent,
} from 'react-native';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FavoriteButton from '../../components/common/FavoriteButton';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useFavorites } from '../../hooks/useFavorites';
import type { RootStackParamList } from '../../navigation/types';
import { createStyles } from './styles';

type PlayerScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PlayerScreen'
>;

type IconProps = {
  color: string;
  size?: number;
  strokeWidth?: number;
};

const ROTATION_DURATION_MS = 14000;
const WAVEFORM_GRADIENT_ID = 'playerWaveformGradient';
const WAVEFORM_BARS = [
  18, 28, 40, 30, 22, 46, 60, 38, 24, 54, 34, 48, 24, 58, 30, 30, 58, 24, 48,
  34, 54, 24, 38, 60, 46, 22, 30, 40, 28, 18,
] as const;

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

const BackIcon = ({ color, size = 22, strokeWidth = 2.2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M15 5L8 12L15 19"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const MusicNoteIcon = ({ color, size = 20, strokeWidth = 1.9 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M14 5V15.6A2.6 2.6 0 1 1 12.4 13.2L18 11.6V7.2L14 8.4"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const ShuffleIcon = ({ color, size = 20, strokeWidth = 2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M4 7H7L17 17H20"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M16 7H20V11"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M20 7L13.5 13.5"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M4 17H7L9.4 14.6"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const PreviousIcon = ({ color, size = 22, strokeWidth = 2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M9 6V18"
      stroke={color}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M18 7L10 12L18 17V7Z"
      stroke={color}
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const PlayIcon = ({ color, size = 24 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M9 7.6V16.4C9 17.2 9.9 17.7 10.6 17.2L17.1 12.8C17.7 12.4 17.7 11.6 17.1 11.2L10.6 6.8C9.9 6.3 9 6.8 9 7.6Z"
      fill={color}
    />
  </Svg>
);

const PauseIcon = ({ color, size = 24, strokeWidth = 2.2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M9.5 7.5V16.5"
      stroke={color}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M14.5 7.5V16.5"
      stroke={color}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const NextIcon = ({ color, size = 22, strokeWidth = 2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M15 6V18"
      stroke={color}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M6 7L14 12L6 17V7Z"
      stroke={color}
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const RepeatIcon = ({ color, size = 20, strokeWidth = 2 }: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M7 7H17L20 10"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M17 7V11"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M17 17H7L4 14"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <Path
      d="M7 13V17"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

const ChevronRightIcon = ({
  color,
  size = 20,
  strokeWidth = 2.2,
}: IconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M9 6L15 12L9 18"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </Svg>
);

type WaveformProgressProps = {
  activeColors: readonly string[];
  inactiveColor: string;
  progressRatio: number;
};

const WaveformProgress = ({
  activeColors,
  inactiveColor,
  progressRatio,
}: WaveformProgressProps) => {
  const barWidth = 4;
  const gap = 4;
  const viewHeight = 72;
  const viewWidth =
    WAVEFORM_BARS.length * barWidth + (WAVEFORM_BARS.length - 1) * gap;
  const activeBarCount = Math.round(
    clamp(progressRatio, 0, 1) * WAVEFORM_BARS.length,
  );

  return (
    <Svg
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      width="100%"
    >
      <Defs>
        <SvgLinearGradient
          id={WAVEFORM_GRADIENT_ID}
          x1="0%"
          x2="100%"
          y1="0%"
          y2="0%"
        >
          {activeColors.map((color, index) => (
            <Stop
              key={`${color}-${index}`}
              offset={`${(index / (activeColors.length - 1)) * 100}%`}
              stopColor={color}
            />
          ))}
        </SvgLinearGradient>
      </Defs>

      {WAVEFORM_BARS.map((barHeight, index) => {
        const x = index * (barWidth + gap);
        const y = (viewHeight - barHeight) / 2;
        const isActive = index < activeBarCount;

        return (
          <Rect
            fill={isActive ? `url(#${WAVEFORM_GRADIENT_ID})` : inactiveColor}
            height={barHeight}
            key={`bar-${index}`}
            opacity={isActive ? 1 : 0.76}
            rx={barWidth / 2}
            width={barWidth}
            x={x}
            y={y}
          />
        );
      })}
    </Svg>
  );
};

const PlayerScreen = ({ navigation, route }: PlayerScreenProps) => {
  const { colors, isDarkMode } = useAppTheme();
  const { width } = useWindowDimensions();
  const artworkSize = Math.min(Math.max(width - 104, 248), 330);
  const styles = useMemo(
    () => createStyles(colors, artworkSize),
    [artworkSize, colors],
  );
  const screenGradientColors = useMemo(
    () => [
      colors.primary,
      colors.secondary,
      colors.brand.primary,
      isDarkMode ? colors.background.dark : colors.brand.primaryDark,
    ],
    [
      colors.background.dark,
      colors.brand.primary,
      colors.brand.primaryDark,
      colors.primary,
      colors.secondary,
      isDarkMode,
    ],
  );
  const artworkRingGradientColors = useMemo(
    () => [colors.secondary, colors.primary, colors.brand.primary],
    [colors.brand.primary, colors.primary, colors.secondary],
  );
  const artworkFallbackGradientColors = useMemo(
    () => [colors.primary, colors.brand.primary],
    [colors.brand.primary, colors.primary],
  );
  const primaryControlGradientColors = useMemo(
    () => [colors.secondary, colors.primary],
    [colors.primary, colors.secondary],
  );
  const waveformGradientColors = useMemo(
    () =>
      [
        colors.error,
        colors.primary,
        colors.brand.primary,
        colors.brand.google,
      ] as const,
    [colors.brand.google, colors.brand.primary, colors.error, colors.primary],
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
  const playbackLabel = error
    ? 'Playback issue'
    : isLoading
      ? 'Loading track'
      : isPlaying
        ? 'Playing now'
        : 'Playback paused';
  const queueLabel =
    queue.length > 1 && currentIndex >= 0
      ? `Track ${currentIndex + 1} of ${queue.length}`
      : activeSong?.album || 'Single track';
  const statusDetail = error
    ? error
    : shuffleEnabled
      ? 'Shuffle is enabled. Tap the waveform to jump to any part of the song.'
      : 'Tap or drag across the waveform to seek through the track.';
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
  const artworkRotationValue = useRef(new Animated.Value(0)).current;
  const rotationAnimationRef = useRef<Animated.CompositeAnimation | null>(null);
  const rotationValueRef = useRef(0);
  const rotationRunIdRef = useRef(0);
  const isRotatingRef = useRef(false);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const listenerId = artworkRotationValue.addListener(({ value }) => {
      rotationValueRef.current = value;
    });

    return () => {
      artworkRotationValue.removeListener(listenerId);
    };
  }, [artworkRotationValue]);

  const normalizeRotation = useCallback(() => {
    artworkRotationValue.stopAnimation(value => {
      const normalizedValue = value % 1;
      rotationValueRef.current = normalizedValue;
      artworkRotationValue.setValue(normalizedValue);
    });
  }, [artworkRotationValue]);

  const stopArtworkRotation = useCallback(() => {
    rotationRunIdRef.current += 1;
    isRotatingRef.current = false;
    rotationAnimationRef.current?.stop();
    normalizeRotation();
  }, [normalizeRotation]);

  const startArtworkRotation = useCallback(() => {
    if (isRotatingRef.current) {
      return;
    }

    isRotatingRef.current = true;
    const runId = rotationRunIdRef.current + 1;
    rotationRunIdRef.current = runId;

    const spinOnce = () => {
      const startValue = rotationValueRef.current % 1;
      const nextValue = startValue + 1;

      artworkRotationValue.setValue(startValue);

      rotationAnimationRef.current = Animated.timing(artworkRotationValue, {
        toValue: nextValue,
        duration: ROTATION_DURATION_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      });

      rotationAnimationRef.current.start(({ finished }) => {
        if (!finished || rotationRunIdRef.current !== runId) {
          isRotatingRef.current = false;
          return;
        }

        const normalizedValue = nextValue % 1;
        rotationValueRef.current = normalizedValue;
        artworkRotationValue.setValue(normalizedValue);

        if (isPlayingRef.current && rotationRunIdRef.current === runId) {
          spinOnce();
          return;
        }

        isRotatingRef.current = false;
      });
    };

    spinOnce();
  }, [artworkRotationValue]);

  const artworkRotation = useMemo(
    () =>
      artworkRotationValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }),
    [artworkRotationValue],
  );

  useEffect(() => {
    if (!currentSong && routeSong) {
      play(routeSong, [routeSong]).catch(() => undefined);
    }
  }, [currentSong, play, routeSong]);

  useEffect(() => {
    if (isPlaying) {
      startArtworkRotation();
      return;
    }

    stopArtworkRotation();
  }, [isPlaying, startArtworkRotation, stopArtworkRotation]);

  useEffect(
    () => () => {
      stopArtworkRotation();
    },
    [stopArtworkRotation],
  );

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
        <StatusBar barStyle="light-content" />

        <LinearGradient colors={screenGradientColors} style={styles.gradient}>
          <View style={styles.backdropWarmGlow} />
          <View style={styles.backdropCoolGlow} />

          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No track is ready yet</Text>
            <Text style={styles.emptyDescription}>
              Pick a devotional song from Home, Abhang, or Songs and the player
              will open here while playback stays synced underneath.
            </Text>

            <LinearGradient
              colors={primaryControlGradientColors}
              style={styles.emptyButtonShell}
            >
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handleBackPress}
                style={styles.emptyButton}
              >
                <Text style={styles.emptyButtonText}>Go Back</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={screenGradientColors} style={styles.gradient}>
        <View style={styles.backdropWarmGlow} />
        <View style={styles.backdropCoolGlow} />
        <View style={styles.backdropSweep} />

        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleBackPress}
            style={styles.headerButton}
          >
            <BackIcon color={colors.text.inverse} />
          </TouchableOpacity>

          <View style={styles.headerCopy}>
            <View style={styles.headerCapsule} />
            <Text style={styles.headerTitle}>Now Playing</Text>
            <Text numberOfLines={1} style={styles.headerSubtitle}>
              {queueLabel}
            </Text>
          </View>

          <View style={styles.headerButton}>
            <MusicNoteIcon color={colors.text.inverse} />
          </View>
        </View>

        <ScrollView
          bounces={false}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroSection}>
            <View style={styles.heroHalo} />
            <View style={styles.heroHaloInner} />

            <View style={styles.artworkRing}>
              <LinearGradient
                colors={artworkRingGradientColors}
                style={styles.artworkRingGradient}
              >
                <View style={styles.artworkDiscFrame}>
                  <Animated.View
                    style={[
                      styles.artworkDisc,
                      { transform: [{ rotate: artworkRotation }] },
                    ]}
                  >
                    {artworkUri ? (
                      <Image source={{ uri: artworkUri }} style={styles.artworkImage} />
                    ) : (
                      <LinearGradient
                        colors={artworkFallbackGradientColors}
                        style={styles.artworkFallback}
                      >
                        <Text style={styles.artworkFallbackText}>
                          {artworkFallbackLabel}
                        </Text>
                      </LinearGradient>
                    )}
                  </Animated.View>
                </View>
              </LinearGradient>
            </View>
          </View>

          <View style={styles.detailsSection}>
            <View
              style={[
                styles.playbackBadge,
                error && styles.playbackBadgeError,
              ]}
            >
              <Text style={styles.playbackBadgeText}>{playbackLabel}</Text>
            </View>

            <Text numberOfLines={2} style={styles.title}>
              {activeSong.title}
            </Text>

            <Text numberOfLines={1} style={styles.artist}>
              {activeSong.artist}
            </Text>

            <View style={styles.favoritePill}>
              <FavoriteButton
                active={isTrackFavorite}
                disabled={isFavoritePending}
                onPress={handleFavoritePress}
              />

              <View style={styles.favoriteCopy}>
                <Text style={styles.favoriteLabel}>
                  {isTrackFavorite ? 'Saved to favourites' : 'Add to favourites'}
                </Text>
                <Text style={styles.favoriteHint}>
                  {isTrackFavorite
                    ? 'This devotional track is already in your collection.'
                    : 'Keep this track close for quick access later.'}
                </Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaChip}>
                <Text numberOfLines={1} style={styles.metaChipText}>
                  Album: {activeSong.album}
                </Text>
              </View>

              <View style={styles.metaChip}>
                <Text numberOfLines={1} style={styles.metaChipText}>
                  Category: {activeSong.category}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.waveformCard}>
            <Text style={styles.waveformCaption}>Waveform progress</Text>

            <View
              onLayout={handleSeekLayout}
              onMoveShouldSetResponder={shouldStartSeekResponder}
              onResponderGrant={handleSeekStart}
              onResponderMove={handleSeekMove}
              onResponderRelease={handleSeekEnd}
              onResponderTerminate={handleSeekTerminate}
              onStartShouldSetResponder={shouldStartSeekResponder}
              style={styles.waveformTouchArea}
            >
              <View style={styles.waveformWrap}>
                <WaveformProgress
                  activeColors={waveformGradientColors}
                  inactiveColor={colors.overlay.glass}
                  progressRatio={progressRatio}
                />
              </View>
            </View>

            <Text style={styles.statusDetail}>{statusDetail}</Text>

            <View style={styles.timeRow}>
              <Text style={styles.timeText}>{formatTime(displayProgress)}</Text>
              <Text style={styles.timeText}>{formatTime(resolvedDuration)}</Text>
            </View>
          </View>

          <View style={styles.controlsSection}>
            <View style={styles.controlsRow}>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handleToggleShuffle}
                style={[
                  styles.controlButton,
                  shuffleEnabled && styles.controlButtonActive,
                ]}
              >
                <ShuffleIcon color={colors.text.inverse} />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handlePreviousPress}
                style={styles.controlButton}
              >
                <PreviousIcon color={colors.text.inverse} />
              </TouchableOpacity>

              <LinearGradient
                colors={primaryControlGradientColors}
                style={styles.primaryControlOuter}
              >
                <TouchableOpacity
                  activeOpacity={0.88}
                  disabled={isLoading}
                  onPress={handleTogglePlayback}
                  style={styles.primaryControlButton}
                >
                  {isLoading ? (
                    <ActivityIndicator color={colors.text.inverse} size="small" />
                  ) : isPlaying ? (
                    <PauseIcon color={colors.text.inverse} />
                  ) : (
                    <PlayIcon color={colors.text.inverse} />
                  )}
                </TouchableOpacity>
              </LinearGradient>

              <TouchableOpacity
                activeOpacity={0.88}
                disabled={!canGoNext}
                onPress={handleNextPress}
                style={[
                  styles.controlButton,
                  !canGoNext && styles.controlDisabled,
                ]}
              >
                <NextIcon color={colors.text.inverse} />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={1}
                disabled
                style={[styles.controlButton, styles.controlDisabled]}
              >
                <RepeatIcon color={colors.text.softInverse} />
              </TouchableOpacity>
            </View>

            <Text style={styles.controlHint}>
              Back keeps playback running and returns you to the mini player.
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryArtworkFrame}>
              {artworkUri ? (
                <Image source={{ uri: artworkUri }} style={styles.summaryArtwork} />
              ) : (
                <View style={styles.summaryArtworkFallback}>
                  <Text style={styles.summaryArtworkFallbackText}>
                    {artworkFallbackLabel}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.summaryCopy}>
              <Text numberOfLines={1} style={styles.summaryTitle}>
                {activeSong.title}
              </Text>
              <Text numberOfLines={1} style={styles.summarySubtitle}>
                {activeSong.artist}
              </Text>
            </View>

            <View style={styles.summaryArrow}>
              <ChevronRightIcon color={colors.text.inverse} />
            </View>
          </View>

          {activeSong.description ? (
            <View style={styles.descriptionCard}>
              <Text style={styles.descriptionEyebrow}>About this track</Text>
              <Text style={styles.descriptionText}>{activeSong.description}</Text>
            </View>
          ) : null}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default PlayerScreen;
