import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { getSongs } from '../services/homeService';
import { SongItem } from '../services/songTypes';

const HOME_SECTION_SIZE = 5;
const RATING_MODAL_DELAY_MS = 2000;
const SEARCH_DEBOUNCE_MS = 300;

const normalizeSearchValue = (value: string) => value.trim().toLowerCase();

export const useHome = () => {
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState<SongItem[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showRating, setShowRating] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const ratingTimer = setTimeout(() => {
      if (isMounted) {
        setShowRating(true);
      }
    }, RATING_MODAL_DELAY_MS);

    const fetchSongs = async () => {
      try {
        const data = await getSongs();

        if (!isMounted) {
          return;
        }

        setSongs(data);
        setError(null);
      } catch (fetchError) {
        if (!isMounted) {
          return;
        }

        setError(
          (fetchError instanceof Error
            ? fetchError.message
            : 'Failed to load songs') || 'Failed to load songs',
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSongs();

    return () => {
      isMounted = false;
      clearTimeout(ratingTimer);
    };
  }, []);

  useEffect(() => {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setDebouncedSearch('');
      return;
    }

    const searchTimer = setTimeout(() => {
      setDebouncedSearch(trimmedSearch);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(searchTimer);
  }, [search]);

  const deferredSearch = useDeferredValue(debouncedSearch);
  const normalizedSearch = useMemo(
    () => normalizeSearchValue(deferredSearch),
    [deferredSearch],
  );
  const normalizedLiveSearch = useMemo(
    () => normalizeSearchValue(search),
    [search],
  );

  const filteredSongs = useMemo(() => {
    if (!normalizedSearch) {
      return songs;
    }

    return songs.filter(song => {
      const searchableText = [
        song.title,
        song.song_title,
        song.artist,
        song.category,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [normalizedSearch, songs]);

  const recentlyPlayed = useMemo(
    () => songs.slice(0, HOME_SECTION_SIZE),
    [songs],
  );
  const newSongs = useMemo(
    () => songs.slice(HOME_SECTION_SIZE, HOME_SECTION_SIZE * 2),
    [songs],
  );
  const collections = useMemo(
    () => songs.slice(HOME_SECTION_SIZE * 2, HOME_SECTION_SIZE * 3),
    [songs],
  );
  const hasSearchQuery = normalizedLiveSearch.length > 0;
  const isSearchPending =
    hasSearchQuery && normalizedLiveSearch !== normalizedSearch;
  const activeSearchTerm = debouncedSearch || search.trim();
  const clearSearch = () => setSearch('');

  return {
    activeSearchTerm,
    clearSearch,
    collections,
    filteredSongs,
    hasSearchQuery,
    isSearchPending,
    loading,
    error,
    newSongs,
    recentlyPlayed,
    search,
    setSearch,
    showRating,
    setShowRating,
  };
};
