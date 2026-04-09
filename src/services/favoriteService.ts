import { getApp } from '@react-native-firebase/app';
import { getAuth } from '@react-native-firebase/auth';
import { buildApiUrl } from './apiConfig';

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
    const userId = getCurrentUserId();
    if (!userId) throw new Error('User not authenticated');

    const normalizedSongId = normalizeSongId(songId);

    const response = await fetch(buildApiUrl('/api/favorites'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, songId: normalizedSongId }),
    });

    if (!response.ok && response.status !== 400) {
      throw new Error(`Failed to add favorite: ${response.status}`);
    }

    // Refresh and return latest favorites from backend to stay in sync
    const userFaves = await favoriteService.getUserFavorites();

    return {
      favorites: sanitizeFavorites(userFaves.favorites),
      message: 'Added to favorites',
    };
  },

  removeFromFavorites: async (songId: string): Promise<FavoriteResponse> => {
    const userId = getCurrentUserId();
    if (!userId) throw new Error('User not authenticated');

    const normalizedSongId = normalizeSongId(songId);

    const response = await fetch(
      buildApiUrl(`/api/favorites/${normalizedSongId}?userId=${userId}`),
      { method: 'DELETE' }
    );

    if (!response.ok) {
      throw new Error(`Failed to remove favorite: ${response.status}`);
    }

    // Refresh and return latest
    const userFaves = await favoriteService.getUserFavorites();

    return {
      favorites: sanitizeFavorites(userFaves.favorites),
      message: 'Removed from favorites',
    };
  },

  getUserFavorites: async (): Promise<FavoritesListResponse> => {
    const userId = getCurrentUserId();
    if (!userId) {
      return { favorites: [], userId: null };
    }

    try {
      const response = await fetch(buildApiUrl(`/api/favorites/${userId}`));
      if (!response.ok) {
        throw new Error(`Failed to fetch favorites: ${response.status}`);
      }
      
      const data = await response.json();
      return {
        favorites: sanitizeFavorites(data.favorites),
        userId,
      };
    } catch (error) {
      console.error('Error fetching favorites from backend:', error);
      return { favorites: [], userId };
    }
  },
};
