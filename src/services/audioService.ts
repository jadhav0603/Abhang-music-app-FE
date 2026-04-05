import Sound from 'react-native-sound';
import { showToast } from '../hooks/useToast';
import {
  getAudioPlayerStoreSnapshot,
  setAudioPlayerStoreState,
} from './audioPlayerStore';
import type { SongItem } from './songTypes';

type SoundInstance = InstanceType<typeof Sound>;

let activeSound: SoundInstance | null = null;
let activeRequestId = 0;
let categoryConfigured = false;

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  return 'Unable to play this audio track.';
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
  setAudioPlayerStoreState(previousState => ({
    ...previousState,
    error: message,
    isLoading: false,
    isPlaying: false,
  }));
};

export const audioService = {
  pauseSound: async () => {
    const sound = activeSound;

    if (!sound) {
      return;
    }

    sound.pause(() => {
      setAudioPlayerStoreState(previousState => ({
        ...previousState,
        isLoading: false,
        isPlaying: false,
      }));
    });
  },

  playSound: async (song: SongItem) => {
    try {
      configureAudioCategory();

      const requestId = ++activeRequestId;
      const url = resolveSongUrl(song);

      stopAndReleaseActiveSound();

      setAudioPlayerStoreState(previousState => ({
        ...previousState,
        currentSong: song,
        error: null,
        isLoading: true,
        isPlaying: false,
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

          activeSound = nextSound;

          setAudioPlayerStoreState(previousState => ({
            ...previousState,
            currentSong: song,
            error: null,
            isLoading: false,
            isPlaying: true,
          }));

          nextSound.play(success => {
            if (requestId !== activeRequestId) {
              releaseSound(nextSound);
              return;
            }

            activeSound = null;
            releaseSound(nextSound);

            if (!success) {
              const message = 'Playback failed for this audio track.';

              setAudioPlayerStoreState(previousState => ({
                ...previousState,
                error: message,
                isLoading: false,
                isPlaying: false,
              }));
              showToast(message, 'error');
              return;
            }

            setAudioPlayerStoreState(previousState => ({
              ...previousState,
              isLoading: false,
              isPlaying: false,
            }));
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

  stopSound: async () => {
    activeRequestId += 1;
    stopAndReleaseActiveSound();

    setAudioPlayerStoreState({
      currentSong: null,
      error: null,
      isLoading: false,
      isPlaying: false,
    });
  },

  toggleSound: async () => {
    const sound = activeSound;

    if (!sound) {
      return;
    }

    if (getAudioPlayerStoreSnapshot().isPlaying) {
      await audioService.pauseSound();
      return;
    }

    sound.play(success => {
      if (sound !== activeSound) {
        releaseSound(sound);
        return;
      }

      if (!success) {
        const message = 'Playback failed for this audio track.';

        setErrorState(message);
        showToast(message, 'error');
        return;
      }

      activeSound = null;
      releaseSound(sound);

      setAudioPlayerStoreState(previousState => ({
        ...previousState,
        isLoading: false,
        isPlaying: false,
      }));
    });

    setAudioPlayerStoreState(previousState => ({
      ...previousState,
      error: null,
      isLoading: false,
      isPlaying: true,
    }));
  },
};
