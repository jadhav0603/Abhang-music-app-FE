import { useSyncExternalStore } from 'react';
import { audioService } from '../services/audioService';
import {
  getAudioPlayerStoreSnapshot,
  subscribeToAudioPlayerStore,
} from '../services/audioPlayerStore';
import type { SongItem } from '../services/songTypes';

const audioPlayerControls = {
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

export const useAudioPlayerState = () =>
  useSyncExternalStore(
    subscribeToAudioPlayerStore,
    getAudioPlayerStoreSnapshot,
    getAudioPlayerStoreSnapshot,
  );

export const useAudioPlayerControls = () => audioPlayerControls;

export const useAudioPlayer = () => {
  const state = useAudioPlayerState();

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
    ...audioPlayerControls,
  };
};
