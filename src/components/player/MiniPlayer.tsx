import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { SongItem } from '../../services/songTypes';

type MiniPlayerProps = {
  onOpenPlayer: (song: SongItem) => void;
};

const formatTime = (value: number) => {
  if (!Number.isFinite(value) || value <= 0) {
    return '0:00';
  }

  const totalSeconds = Math.floor(value);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    shell: {
      marginHorizontal: 16,
      marginBottom: 10,
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.16,
      shadowRadius: 20,
      shadowOffset: {
        width: 0,
        height: 12,
      },
      elevation: 10,
    },
    progressTrack: {
      height: 4,
      backgroundColor: colors.background.surfaceMuted,
    },
    progressFill: {
      height: '100%',
      borderRadius: 999,
      backgroundColor: colors.brand.primary,
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    mainPressable: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    artworkFrame: {
      width: 54,
      height: 54,
      borderRadius: 18,
      overflow: 'hidden',
      backgroundColor: colors.background.surfaceMuted,
      alignItems: 'center',
      justifyContent: 'center',
    },
    artwork: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.background.surfaceMuted,
    },
    artworkFallback: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    artworkFallbackText: {
      fontFamily: FONTS.display,
      fontSize: 18,
      color: colors.text.heading,
    },
    copy: {
      flex: 1,
      gap: 4,
    },
    title: {
      fontFamily: FONTS.bold,
      fontSize: 15,
      color: colors.text.heading,
    },
    subtitle: {
      fontFamily: FONTS.medium,
      fontSize: 12,
      color: colors.text.secondary,
    },
    controls: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    button: {
      minWidth: 72,
      paddingHorizontal: 14,
      paddingVertical: 11,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryButton: {
      backgroundColor: colors.brand.primary,
    },
    secondaryButton: {
      backgroundColor: colors.background.surfaceMuted,
    },
    closeButton: {
      minWidth: 44,
      width: 44,
      height: 44,
      paddingHorizontal: 0,
      paddingVertical: 0,
      borderRadius: 14,
    },
    buttonText: {
      fontFamily: FONTS.bold,
      fontSize: 13,
      color: colors.text.inverse,
    },
    secondaryButtonText: {
      color: colors.text.heading,
    },
    closeButtonText: {
      fontSize: 18,
      lineHeight: 20,
    },
  });

const createProgressStyles = (progressRatio: number) =>
  StyleSheet.create({
    progressFill: {
      width: `${Math.max(0, Math.min(progressRatio, 1)) * 100}%`,
    },
  });

const MiniPlayer = ({ onOpenPlayer }: MiniPlayerProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    currentSong,
    duration,
    isLoading,
    isPlaying,
    progress,
    stop,
    toggle,
  } = useAudioPlayer();
  const progressRatio = duration > 0 ? progress / duration : 0;
  const progressStyles = useMemo(
    () => createProgressStyles(progressRatio),
    [progressRatio],
  );

  const handleOpenPlayer = useCallback(() => {
    if (!currentSong) {
      return;
    }

    onOpenPlayer(currentSong);
  }, [currentSong, onOpenPlayer]);

  const handleTogglePress = useCallback(() => {
    toggle().catch(() => undefined);
  }, [toggle]);

  const handleStopPress = useCallback(() => {
    stop().catch(() => undefined);
  }, [stop]);

  if (!currentSong) {
    return null;
  }

  const artworkUri = currentSong.artwork || currentSong.image;
  const artworkInitial = currentSong.title.trim().charAt(0).toUpperCase() || 'N';
  const playbackLabel = isLoading
    ? 'Loading audio...'
    : `${isPlaying ? 'Playing' : 'Paused'} - ${formatTime(progress)} / ${formatTime(
        duration,
      )}`;

  return (
    <View style={styles.shell}>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, progressStyles.progressFill]} />
      </View>

      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleOpenPlayer}
          style={styles.mainPressable}
        >
          <View style={styles.artworkFrame}>
            {artworkUri ? (
              <Image source={{ uri: artworkUri }} style={styles.artwork} />
            ) : (
              <View style={styles.artworkFallback}>
                <Text style={styles.artworkFallbackText}>{artworkInitial}</Text>
              </View>
            )}
          </View>

          <View style={styles.copy}>
            <Text numberOfLines={1} style={styles.title}>
              {currentSong.title}
            </Text>
            <Text numberOfLines={1} style={styles.subtitle}>
              {playbackLabel}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.controls}>
          <TouchableOpacity
            activeOpacity={0.88}
            disabled={isLoading}
            onPress={handleTogglePress}
            style={[styles.button, styles.primaryButton]}
          >
            {isLoading ? (
              <ActivityIndicator color={colors.text.inverse} size="small" />
            ) : (
              <Text style={styles.buttonText}>{isPlaying ? 'Pause' : 'Play'}</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            disabled={isLoading}
            onPress={handleStopPress}
            style={[styles.button, styles.secondaryButton, styles.closeButton]}
          >
            <Text
              style={[
                styles.buttonText,
                styles.secondaryButtonText,
                styles.closeButtonText,
              ]}
            >
              X
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default MiniPlayer;
