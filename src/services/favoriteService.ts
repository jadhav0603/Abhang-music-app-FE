import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp } from '@react-native-firebase/app';
import { getAuth } from '@react-native-firebase/auth';

const FAVORITES_STORAGE_PREFIX = 'user_favorites';
const authInstance = getAuth(getApp());

export interface FavoriteResponse {
  favorites: string[];
  message: string;
}

export interface FavoritesListResponse {
  favorites: string[];
  userId: string | null;
}

const getCurrentUserId = () => authInstance.currentUser?.uid ?? null;

const getFavoritesStorageKey = (userId: string | null = getCurrentUserId()) =>
  `${FAVORITES_STORAGE_PREFIX}:${userId ?? 'guest'}`;

const normalizeSongId = (songId: string | number) => String(songId).trim();

const sanitizeFavorites = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return Array.from(
    new Set(
      value
        .filter((item): item is string => typeof item === 'string')
        .map(item => item.trim())
        .filter(Boolean),
    ),
  );
};

export const favoriteService = {
  addToFavorites: async (songId: string): Promise<FavoriteResponse> => {
    const normalizedSongId = normalizeSongId(songId);
    const favorites = await getFavoritesFromStorage();
    const updatedFavorites = favorites.includes(normalizedSongId)
      ? favorites
      : [...favorites, normalizedSongId];

    await saveFavoritesToStorage(updatedFavorites);

    return {
      favorites: updatedFavorites,
      message: 'Added to favorites',
    };
  },

  removeFromFavorites: async (songId: string): Promise<FavoriteResponse> => {
    const normalizedSongId = normalizeSongId(songId);
    const favorites = await getFavoritesFromStorage();
    const updatedFavorites = favorites.filter(id => id !== normalizedSongId);

    await saveFavoritesToStorage(updatedFavorites);

    return {
      favorites: updatedFavorites,
      message: 'Removed from favorites',
    };
  },

  getUserFavorites: async (): Promise<FavoritesListResponse> => {
    const userId = getCurrentUserId();
    const favorites = await getFavoritesFromStorage(userId);

    return {
      favorites,
      userId,
    };
  },
};

const getFavoritesFromStorage = async (
  userId: string | null = getCurrentUserId(),
): Promise<string[]> => {
  try {
    const data = await AsyncStorage.getItem(getFavoritesStorageKey(userId));
    return sanitizeFavorites(data ? JSON.parse(data) : []);
  } catch (error) {
    console.error('Error getting favorites from storage:', error);
    return [];
  }
};

const saveFavoritesToStorage = async (
  favorites: string[],
  userId: string | null = getCurrentUserId(),
): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      getFavoritesStorageKey(userId),
      JSON.stringify(sanitizeFavorites(favorites)),
    );
  } catch (error) {
    console.error('Error saving favorites to storage:', error);
    throw new Error('Failed to save favorites');
  }
};
