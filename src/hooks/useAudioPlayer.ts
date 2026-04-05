import { useSyncExternalStore } from 'react';
import { audioService } from '../services/audioService';
import {
  getAudioPlayerStoreSnapshot,
  subscribeToAudioPlayerStore,
} from '../services/audioPlayerStore';
import type { SongItem } from '../services/songTypes';

export const useAudioPlayer = () => {
  const state = useSyncExternalStore(
    subscribeToAudioPlayerStore,
    getAudioPlayerStoreSnapshot,
    getAudioPlayerStoreSnapshot,
  );

  return {
    currentIndex: state.currentIndex,
    currentSong: state.currentSong,
    duration: state.duration,
    error: state.error,
    isLoading: state.isLoading,
    isPlaying: state.isPlaying,
    progress: state.progress,
    queue: state.queue,
    shuffleEnabled: state.shuffleEnabled,
    nextSong: audioService.nextSong,
    pause: audioService.pauseSound,
    play: (song: SongItem, queue?: SongItem[]) =>
      audioService.playSound(song, { queue }),
    previousSong: audioService.previousSong,
    seekTo: audioService.seekTo,
    stop: audioService.stopSound,
    toggle: audioService.toggleSound,
    toggleShuffle: audioService.toggleShuffle,
  };
};
