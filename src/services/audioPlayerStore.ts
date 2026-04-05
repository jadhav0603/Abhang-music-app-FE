import type { SongItem } from './songTypes';

export type AudioPlayerStoreState = {
  currentSong: SongItem | null;
  error: string | null;
  isLoading: boolean;
  isPlaying: boolean;
};

const INITIAL_STATE: AudioPlayerStoreState = {
  currentSong: null,
  error: null,
  isLoading: false,
  isPlaying: false,
};

let storeState: AudioPlayerStoreState = INITIAL_STATE;

const storeListeners = new Set<(state: AudioPlayerStoreState) => void>();

const emitStoreChange = () => {
  storeListeners.forEach(listener => listener(storeState));
};

export const getAudioPlayerStoreSnapshot = () => storeState;

export const subscribeToAudioPlayerStore = (
  listener: (state: AudioPlayerStoreState) => void,
) => {
  storeListeners.add(listener);

  return () => {
    storeListeners.delete(listener);
  };
};

export const setAudioPlayerStoreState = (
  updater:
    | AudioPlayerStoreState
    | ((previousState: AudioPlayerStoreState) => AudioPlayerStoreState),
) => {
  storeState =
    typeof updater === 'function' ? updater(storeState) : updater;

  emitStoreChange();
};
