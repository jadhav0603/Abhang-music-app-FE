import { normalizeSongs, RawSongItem, SongItem } from './songTypes';

const rawSongs = require('../assets/data/SongApi.json') as RawSongItem[];

export const SONG_CATEGORIES = [
  'Liked Songs',
  'gawalani',
  'Abhang',
  'Bhakti Geete',
  'Kakda',
] as const;

export type SongCategory = (typeof SONG_CATEGORIES)[number];
export const DEFAULT_SONG_CATEGORY: SongCategory = SONG_CATEGORIES[0];

const allSongs = normalizeSongs(rawSongs);

export const getAllSongs = async (): Promise<SongItem[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(allSongs), 260);
  });
};

export const getSongsByCategory = (
  category: SongCategory,
  songs: SongItem[],
): SongItem[] => {
  if (category === 'Liked Songs') {
    return songs.filter(item => item.liked);
  }

  const normalizedCategory = category.trim().toLowerCase();

  return songs.filter(
    item => item.category.trim().toLowerCase() === normalizedCategory,
  );
};
