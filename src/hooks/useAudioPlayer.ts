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
    currentSong: state.currentSong,
    error: state.error,
    isLoading: state.isLoading,
    isPlaying: state.isPlaying,
    pause: audioService.pauseSound,
    play: (song: SongItem) => audioService.playSound(song),
    stop: audioService.stopSound,
    toggle: audioService.toggleSound,
  };
};
