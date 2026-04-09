import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SONG_CATEGORY,
  getSongsByCategory,
  SONG_CATEGORIES,
  SongCategory,
} from '../services/SongCategory';
import { SongItem } from '../services/songTypes';
import { fetchSongs } from '../services/songService';
import { useFavorites } from './useFavorites';

export const useSongs = () => {
  const [allSongs, setAllSongs] = useState<SongItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<SongCategory>(
    DEFAULT_SONG_CATEGORY,
  );
  const [songsLoading, setSongsLoading] = useState(true);
  const { favorites, hydrated, loading: favoritesLoading, refreshFavorites } =
    useFavorites();

  useEffect(() => {
    const load = async () => {
      const songs = await fetchSongs();
      setAllSongs(songs);
      setSongsLoading(false);
    };

    load();
  }, []);

  const songsWithFavorites = useMemo(() => {
    return allSongs.map(song => ({
      ...song,
      liked: favorites.includes(song.id),
    }));
  }, [allSongs, favorites]);

  const filteredSongs = useMemo(
    () => getSongsByCategory(activeCategory, songsWithFavorites),
    [activeCategory, songsWithFavorites],
  );

  const selectCategory = useCallback((category: SongCategory) => {
    setActiveCategory(category);
  }, []);

  const loading =
    songsLoading ||
    (activeCategory === DEFAULT_SONG_CATEGORY && (!hydrated || favoritesLoading));

  return {
    categories: SONG_CATEGORIES,
    activeCategory,
    filteredSongs,
    loading,
    refreshFavorites,
    selectCategory,
  };
};
