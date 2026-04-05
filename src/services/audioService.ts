import Sound from 'react-native-sound';
import { showToast } from '../hooks/useToast';
import {
  getAudioPlayerStoreSnapshot,
  setAudioPlayerStoreState,
} from './audioPlayerStore';
import type { AudioPlayerStoreState } from './audioPlayerStore';
import type { SongItem } from './songTypes';

type SoundInstance = InstanceType<typeof Sound>;

export type PlaySoundOptions = {
  queue?: SongItem[];
  startIndex?: number;
};

const PLAYBACK_PROGRESS_INTERVAL_MS = 500;
const PREVIOUS_TRACK_THRESHOLD_SECONDS = 3;

let activeSound: SoundInstance | null = null;
let activeRequestId = 0;
let categoryConfigured = false;
let progressInterval: ReturnType<typeof setInterval> | null = null;

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  return 'Unable to play this audio track.';
};

const clampTime = (value: number, maxValue: number) => {
  if (maxValue <= 0) {
    return Math.max(0, value);
  }

  return Math.max(0, Math.min(value, maxValue));
};

const configureAudioCategory = () => {
  if (categoryConfigured) {
    return;
  }

  Sound.setCategory('Playback');
  categoryConfigured = true;
};

const resolveSongUrl = (song: SongItem) => {
  const url = (song.song_url || song.url || '').trim();

  if (!url) {
    throw new Error('This track is missing an audio URL.');
  }

  return encodeURI(url);
};

const createQueue = (song: SongItem, queue?: SongItem[]) => {
  const sourceQueue = queue?.length ? queue : [song];
  const seenSongIds = new Set<string>();
  const normalizedQueue: SongItem[] = [];

  sourceQueue.forEach(queueSong => {
    if (seenSongIds.has(queueSong.id)) {
      return;
    }

    seenSongIds.add(queueSong.id);
    normalizedQueue.push(queueSong);
  });

  if (!seenSongIds.has(song.id)) {
    normalizedQueue.unshift(song);
  }

  return normalizedQueue;
};

const resolveQueueIndex = (
  song: SongItem,
  queue: SongItem[],
  startIndex?: number,
) => {
  if (
    typeof startIndex === 'number' &&
    startIndex >= 0 &&
    startIndex < queue.length &&
    queue[startIndex]?.id === song.id
  ) {
    return startIndex;
  }

  const queueIndex = queue.findIndex(queueSong => queueSong.id === song.id);

  return queueIndex >= 0 ? queueIndex : 0;
};

const clearProgressInterval = () => {
  if (progressInterval === null) {
    return;
  }

  clearInterval(progressInterval);
  progressInterval = null;
};

const releaseSound = (sound: SoundInstance | null) => {
  if (!sound) {
    return;
  }

  try {
    sound.release();
  } catch {
    // Ignore native cleanup failures for stale instances.
  }
};

const stopAndReleaseActiveSound = () => {
  clearProgressInterval();

  const sound = activeSound;
  activeSound = null;

  if (!sound) {
    return;
  }

  try {
    sound.stop(() => {
      releaseSound(sound);
    });
  } catch {
    releaseSound(sound);
  }
};

const setErrorState = (message: string | null) => {
  clearProgressInterval();

  setAudioPlayerStoreState(previousState => ({
    ...previousState,
    error: message,
    isLoading: false,
    isPlaying: false,
  }));
};

const getRandomIndex = (queueLength: number, currentIndex: number) => {
  if (queueLength <= 1) {
    return null;
  }

  const availableIndices = Array.from(
    { length: queueLength },
    (_, index) => index,
  ).filter(index => index !== currentIndex);

  if (!availableIndices.length) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * availableIndices.length);

  return availableIndices[randomIndex] ?? null;
};

const getNextQueueIndex = (state: AudioPlayerStoreState) => {
  if (!state.queue.length || state.currentIndex < 0) {
    return null;
  }

  if (state.shuffleEnabled) {
    return getRandomIndex(state.queue.length, state.currentIndex);
  }

  if (state.currentIndex >= state.queue.length - 1) {
    return null;
  }

  return state.currentIndex + 1;
};

const syncSoundProgress = (sound: SoundInstance, requestId: number) => {
  if (requestId !== activeRequestId || sound !== activeSound) {
    return;
  }

  const soundDuration = sound.getDuration() || 0;

  sound.getCurrentTime(seconds => {
    if (requestId !== activeRequestId || sound !== activeSound) {
      return;
    }

    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      duration: soundDuration || previousState.duration,
      progress: clampTime(
        seconds,
        soundDuration || previousState.duration || seconds,
      ),
    }));
  });
};

const startProgressTracking = (sound: SoundInstance, requestId: number) => {
  clearProgressInterval();
  syncSoundProgress(sound, requestId);

  progressInterval = setInterval(() => {
    syncSoundProgress(sound, requestId);
  }, PLAYBACK_PROGRESS_INTERVAL_MS);
};

const playQueueIndex = async (queue: SongItem[], index: number) => {
  const nextSong = queue[index];

  if (!nextSong) {
    return;
  }

  await audioService.playSound(nextSong, {
    queue,
    startIndex: index,
  });
};

const handlePlaybackFinished = (
  sound: SoundInstance,
  requestId: number,
  succeeded: boolean,
) => {
  if (requestId !== activeRequestId) {
    releaseSound(sound);
    return;
  }

  const completedDuration = sound.getDuration() || 0;
  const snapshot = getAudioPlayerStoreSnapshot();
  const nextQueueIndex = succeeded ? getNextQueueIndex(snapshot) : null;

  clearProgressInterval();
  activeSound = null;
  releaseSound(sound);

  if (!succeeded) {
    const message = 'Playback failed for this audio track.';

    setErrorState(message);
    showToast(message, 'error');
    return;
  }

  if (nextQueueIndex !== null) {
    playQueueIndex(snapshot.queue, nextQueueIndex).catch(() => undefined);
    return;
  }

  setAudioPlayerStoreState(previousState => ({
    ...previousState,
    duration: completedDuration || previousState.duration,
    error: null,
    isLoading: false,
    isPlaying: false,
    progress: completedDuration || previousState.duration,
  }));
};

export const audioService = {
  pauseSound: async () => {
    const sound = activeSound;

    if (!sound) {
      return;
    }

    clearProgressInterval();

    sound.pause(() => {
      sound.getCurrentTime(seconds => {
        setAudioPlayerStoreState(previousState => ({
          ...previousState,
          isLoading: false,
          isPlaying: false,
          progress: clampTime(
            seconds,
            previousState.duration || seconds || 0,
          ),
        }));
      });
    });
  },

  playSound: async (song: SongItem, options?: PlaySoundOptions) => {
    try {
      configureAudioCategory();

      const requestId = ++activeRequestId;
      const url = resolveSongUrl(song);
      const queue = createQueue(song, options?.queue);
      const currentIndex = resolveQueueIndex(song, queue, options?.startIndex);

      stopAndReleaseActiveSound();

      setAudioPlayerStoreState(previousState => ({
        ...previousState,
        currentIndex,
        currentSong: song,
        duration: 0,
        error: null,
        isLoading: true,
        isPlaying: false,
        progress: 0,
        queue,
      }));

      await new Promise<void>((resolve, reject) => {
        const nextSound = new Sound(url, '', error => {
          if (requestId !== activeRequestId) {
            releaseSound(nextSound);
            resolve();
            return;
          }

          if (error) {
            releaseSound(nextSound);
            reject(error);
            return;
          }

          const soundDuration = nextSound.getDuration() || song.duration || 0;

          activeSound = nextSound;

          setAudioPlayerStoreState(previousState => ({
            ...previousState,
            currentIndex,
            currentSong: song,
            duration: soundDuration,
            error: null,
            isLoading: false,
            isPlaying: true,
            progress: 0,
            queue,
          }));

          startProgressTracking(nextSound, requestId);

          nextSound.play(success => {
            handlePlaybackFinished(nextSound, requestId, success);
          });

          resolve();
        });
      });
    } catch (error) {
      const message = getErrorMessage(error);

      setErrorState(message);
      showToast(message, 'error');

      throw error;
    }
  },

  nextSong: async () => {
    const snapshot = getAudioPlayerStoreSnapshot();
    const nextQueueIndex = getNextQueueIndex(snapshot);

    if (nextQueueIndex === null) {
      return;
    }

    await playQueueIndex(snapshot.queue, nextQueueIndex);
  },

  previousSong: async () => {
    const snapshot = getAudioPlayerStoreSnapshot();

    if (!snapshot.currentSong) {
      return;
    }

    if (snapshot.progress > PREVIOUS_TRACK_THRESHOLD_SECONDS && activeSound) {
      await audioService.seekTo(0);
      return;
    }

    if (snapshot.currentIndex > 0) {
      await playQueueIndex(snapshot.queue, snapshot.currentIndex - 1);
      return;
    }

    if (activeSound) {
      await audioService.seekTo(0);
      return;
    }

    await audioService.playSound(snapshot.currentSong, {
      queue: snapshot.queue,
      startIndex: snapshot.currentIndex >= 0 ? snapshot.currentIndex : 0,
    });
  },

  seekTo: async (positionInSeconds: number) => {
    const sound = activeSound;

    if (!sound) {
      return;
    }

    const snapshot = getAudioPlayerStoreSnapshot();
    const nextPosition = clampTime(positionInSeconds, snapshot.duration);

    sound.setCurrentTime(nextPosition);

    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      progress: nextPosition,
    }));
  },

  stopSound: async () => {
    activeRequestId += 1;
    stopAndReleaseActiveSound();

    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      currentIndex: -1,
      currentSong: null,
      duration: 0,
      error: null,
      isLoading: false,
      isPlaying: false,
      progress: 0,
      queue: [],
    }));
  },

  toggleShuffle: async () => {
    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      shuffleEnabled: !previousState.shuffleEnabled,
    }));
  },

  toggleSound: async () => {
    const sound = activeSound;
    const snapshot = getAudioPlayerStoreSnapshot();

    if (!sound) {
      if (!snapshot.currentSong) {
        return;
      }

      await audioService.playSound(snapshot.currentSong, {
        queue: snapshot.queue,
        startIndex: snapshot.currentIndex >= 0 ? snapshot.currentIndex : 0,
      });
      return;
    }

    if (snapshot.isPlaying) {
      await audioService.pauseSound();
      return;
    }

    startProgressTracking(sound, activeRequestId);

    sound.play(success => {
      handlePlaybackFinished(sound, activeRequestId, success);
    });

    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      error: null,
      isLoading: false,
      isPlaying: true,
    }));
  },
};
