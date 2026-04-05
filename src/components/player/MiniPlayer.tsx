import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAppTheme } from '../../hooks/useAppTheme';

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      marginHorizontal: 16,
      marginBottom: 10,
      paddingHorizontal: 16,
      paddingVertical: 14,
      borderRadius: 20,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    copy: {
      flex: 1,
      gap: 4,
    },
    title: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.heading,
    },
    subtitle: {
      fontSize: 12,
      color: colors.text.secondary,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    button: {
      minWidth: 72,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.brand.primary,
    },
    secondaryButton: {
      backgroundColor: colors.background.surfaceMuted,
    },
    buttonText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.inverse,
    },
    secondaryButtonText: {
      color: colors.text.heading,
    },
  });

const MiniPlayer = () => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { currentSong, isLoading, isPlaying, stop, toggle } = useAudioPlayer();

  if (!currentSong) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        <Text numberOfLines={1} style={styles.title}>
          {currentSong.title}
        </Text>
        <Text numberOfLines={1} style={styles.subtitle}>
          {isLoading
            ? 'Loading audio...'
            : isPlaying
              ? `Now playing • ${currentSong.artist}`
              : `Paused • ${currentSong.artist}`}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          activeOpacity={0.85}
          disabled={isLoading}
          onPress={() => toggle().catch(() => undefined)}
          style={styles.button}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.text.inverse} size="small" />
          ) : (
            <Text style={styles.buttonText}>{isPlaying ? 'Pause' : 'Play'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={isLoading}
          onPress={() => stop().catch(() => undefined)}
          style={[styles.button, styles.secondaryButton]}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Stop
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MiniPlayer;
