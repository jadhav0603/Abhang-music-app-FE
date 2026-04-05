import { useCallback, useEffect, useState } from 'react';
import { favoriteService } from '../services/favoriteService';
import { SongItem } from '../services/songTypes';
import { getTranslation } from '../utils/i18n';
import { showToast } from './useToast';

type FavoriteTarget = SongItem | string | number;

type FavoriteStoreState = {
  favorites: string[];
  hydrated: boolean;
  loading: boolean;
  pendingSongIds: string[];
};

const INITIAL_STATE: FavoriteStoreState = {
  favorites: [],
  hydrated: false,
  loading: false,
  pendingSongIds: [],
};

let storeState: FavoriteStoreState = INITIAL_STATE;
let loadFavoritesPromise: Promise<void> | null = null;
const storeListeners = new Set<(state: FavoriteStoreState) => void>();

const resolveSongId = (target: FavoriteTarget) => {
  if (typeof target === 'string' || typeof target === 'number') {
    const normalizedId = String(target).trim();
    return normalizedId.length ? normalizedId : null;
  }

  const preferredId = target.id?.trim();

  if (preferredId) {
    return preferredId;
  }

  return String(target.song_id).trim();
};

const emitStoreChange = () => {
  storeListeners.forEach(listener => listener(storeState));
};

const updateStoreState = (
  updater:
    | FavoriteStoreState
    | ((previousState: FavoriteStoreState) => FavoriteStoreState),
) => {
  storeState =
    typeof updater === 'function' ? updater(storeState) : updater;

  emitStoreChange();
};

const subscribeToStore = (listener: (state: FavoriteStoreState) => void) => {
  storeListeners.add(listener);

  return () => {
    storeListeners.delete(listener);
  };
};

const withSongId = (songIds: string[], songId: string) => {
  return songIds.includes(songId) ? songIds : [...songIds, songId];
};

const withoutSongId = (songIds: string[], songId: string) => {
  return songIds.filter(id => id !== songId);
};

const syncFavoritesFromStorage = async (showErrorFeedback: boolean) => {
  updateStoreState(previousState => ({
    ...previousState,
    loading: true,
  }));

  try {
    const response = await favoriteService.getUserFavorites();

    updateStoreState(previousState => ({
      ...previousState,
      favorites: response.favorites,
      hydrated: true,
      loading: false,
    }));
  } catch (error) {
    console.error('Error loading favorites:', error);

    updateStoreState(previousState => ({
      ...previousState,
      hydrated: true,
      loading: false,
    }));

    if (showErrorFeedback) {
      showToast(getTranslation('favouritesLoadError'), 'error');
    }
  }
};

const ensureFavoritesHydrated = async () => {
  if (storeState.hydrated) {
    return;
  }

  if (!loadFavoritesPromise) {
    loadFavoritesPromise = syncFavoritesFromStorage(false).finally(() => {
      loadFavoritesPromise = null;
    });
  }

  await loadFavoritesPromise;
};

export const useFavorites = () => {
  const [state, setState] = useState<FavoriteStoreState>(storeState);

  useEffect(() => {
    const unsubscribe = subscribeToStore(setState);

    ensureFavoritesHydrated().catch(() => undefined);

    return unsubscribe;
  }, []);

  const refreshFavorites = useCallback(
    async (showErrorFeedback = false) => {
      await syncFavoritesFromStorage(showErrorFeedback);
    },
    [],
  );

  const addToFavorites = useCallback(async (target: FavoriteTarget) => {
    const songId = resolveSongId(target);

    if (!songId) {
      return false;
    }

    if (
      storeState.pendingSongIds.includes(songId) ||
      storeState.favorites.includes(songId)
    ) {
      return true;
    }

    updateStoreState(previousState => ({
      ...previousState,
      favorites: withSongId(previousState.favorites, songId),
      pendingSongIds: withSongId(previousState.pendingSongIds, songId),
      hydrated: true,
    }));

    try {
      const response = await favoriteService.addToFavorites(songId);

      updateStoreState(previousState => ({
        ...previousState,
        favorites: response.favorites,
        pendingSongIds: withoutSongId(previousState.pendingSongIds, songId),
        hydrated: true,
      }));

      showToast(getTranslation('favouritesAdded'), 'success');
      return true;
    } catch (error) {
      console.error('Error adding to favorites:', error);

      updateStoreState(previousState => ({
        ...previousState,
        favorites: withoutSongId(previousState.favorites, songId),
        pendingSongIds: withoutSongId(previousState.pendingSongIds, songId),
        hydrated: true,
      }));

      showToast(getTranslation('favouritesUpdateError'), 'error');
      return false;
    }
  }, []);

  const removeFromFavorites = useCallback(async (target: FavoriteTarget) => {
    const songId = resolveSongId(target);

    if (!songId) {
      return false;
    }

    if (storeState.pendingSongIds.includes(songId)) {
      return false;
    }

    updateStoreState(previousState => ({
      ...previousState,
      favorites: withoutSongId(previousState.favorites, songId),
      pendingSongIds: withSongId(previousState.pendingSongIds, songId),
      hydrated: true,
    }));

    try {
      const response = await favoriteService.removeFromFavorites(songId);

      updateStoreState(previousState => ({
        ...previousState,
        favorites: response.favorites,
        pendingSongIds: withoutSongId(previousState.pendingSongIds, songId),
        hydrated: true,
      }));

      showToast(getTranslation('removedFromFavourites'), 'success');
      return true;
    } catch (error) {
      console.error('Error removing from favorites:', error);

      updateStoreState(previousState => ({
        ...previousState,
        favorites: withSongId(previousState.favorites, songId),
        pendingSongIds: withoutSongId(previousState.pendingSongIds, songId),
        hydrated: true,
      }));

      showToast(getTranslation('favouritesUpdateError'), 'error');
      return false;
    }
  }, []);

  const isFavorite = useCallback(
    (target: FavoriteTarget) => {
      const songId = resolveSongId(target);
      return songId ? state.favorites.includes(songId) : false;
    },
    [state.favorites],
  );

  const isUpdating = useCallback(
    (target: FavoriteTarget) => {
      const songId = resolveSongId(target);
      return songId ? state.pendingSongIds.includes(songId) : false;
    },
    [state.pendingSongIds],
  );

  const toggleFavorite = useCallback(
    async (target: FavoriteTarget) => {
      const songId = resolveSongId(target);

      if (!songId) {
        return false;
      }

      return storeState.favorites.includes(songId)
        ? removeFromFavorites(songId)
        : addToFavorites(songId);
    },
    [addToFavorites, removeFromFavorites],
  );

  return {
    addToFavorites,
    favorites: state.favorites,
    hydrated: state.hydrated,
    isFavorite,
    isUpdating,
    loading: state.loading,
    pendingSongIds: state.pendingSongIds,
    refreshFavorites,
    removeFromFavorites,
    toggleFavorite,
  };
};
