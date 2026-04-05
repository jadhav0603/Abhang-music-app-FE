import abhangSongs from '../assets/data/SongApi.json';

export interface AbhangSong {
  song_id: number;
  song_title: string;
  song_description: string;
  song_url: string;
  song_thumbnail_url?: string;
  album: string;
  app_id: string;
  createddate: string;
  updateddate: string;
}

export const ABHANG_CATEGORIES = ['All', 'Gavalani', 'Abhang', 'New'] as const;
export type AbhangCategory = typeof ABHANG_CATEGORIES[number];

const categoryAlbumMap: Record<AbhangCategory, string | null> = {
  All: null,
  Gavalani: 'Gavalani',
  Abhang: 'Gavalani - Abhang',
  New: 'New - Gavalani',
};

export const getAbhangSongs = async (): Promise<AbhangSong[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(abhangSongs as AbhangSong[]);
    }, 700);
  });
};

export const getAbhangCategories = (): AbhangCategory[] => [...ABHANG_CATEGORIES];

export const filterAbhangSongs = (
  songs: AbhangSong[],
  category: AbhangCategory,
): AbhangSong[] => {
  const filterAlbum = categoryAlbumMap[category];
  return filterAlbum ? songs.filter(song => song.album === filterAlbum) : songs;
};
