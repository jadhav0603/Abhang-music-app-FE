import { useEffect, useMemo, useState } from 'react';
import {
  AbhangSong,
  AbhangCategory,
  getAbhangCategories,
  getAbhangSongs,
  filterAbhangSongs,
} from '../services/abhangService';

export const useAbhang = () => {
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState<AbhangSong[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<AbhangCategory>('All');
  const [isGrid, setIsGrid] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const data = await getAbhangSongs();
        setSongs(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load devotional songs',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const categories = useMemo(() => getAbhangCategories(), []);

  const filteredSongs = useMemo(
    () => filterAbhangSongs(songs, selectedCategory),
    [selectedCategory, songs],
  );

  const toggleLayout = () => {
    setIsGrid(prev => !prev);
  };

  return {
    loading,
    error,
    categories,
    selectedCategory,
    filteredSongs,
    isGrid,
    toggleLayout,
    setSelectedCategory,
  };
};
