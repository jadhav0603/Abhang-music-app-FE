export interface RawSongItem {
  album?: string;
  app_id?: string;
  artist?: string;
  category?: string;
  createddate?: string;
  duration?: number;
  id?: string;
  image?: string;
  liked?: boolean;
  song_description?: string;
  song_id: number;
  song_image?: string;
  song_thumbnail_url?: string;
  song_title?: string;
  song_url?: string;
  title?: string;
  updateddate?: string;
  url?: string;
}

export interface SongItem {
  album: string;
  app_id?: string;
  artist: string;
  artwork?: string;
  category: string;
  createddate?: string;
  description?: string;
  duration?: number;
  id: string;
  image?: string;
  liked: boolean;
  song_description?: string;
  song_id: number;
  song_image?: string;
  song_thumbnail_url?: string;
  song_title: string;
  song_url: string;
  title: string;
  updateddate?: string;
  url: string;
}

const DEFAULT_ARTIST = 'ND Devotional';
const DEFAULT_ALBUM = 'Devotional Collection';

const trimValue = (value?: string | null) => value?.trim() ?? '';

const resolveCategory = (song: RawSongItem) => {
  const explicitCategory = trimValue(song.category);

  if (explicitCategory) {
    return explicitCategory;
  }

  const source = `${trimValue(song.album)} ${trimValue(song.app_id)}`.toLowerCase();

  if (source.includes('abhang')) {
    return 'Abhang';
  }

  if (source.includes('kakda')) {
    return 'Kakda';
  }

  if (source.includes('bhakti')) {
    return 'Bhakti Geete';
  }

  return 'gawalani';
};

export const normalizeSong = (song: RawSongItem): SongItem => {
  const songId = Number(song.song_id);
  const title = trimValue(song.title) || trimValue(song.song_title) || 'Untitled Track';
  const album = trimValue(song.album) || DEFAULT_ALBUM;
  const artist = trimValue(song.artist) || album || DEFAULT_ARTIST;
  const url = trimValue(song.url) || trimValue(song.song_url);
  const image =
    trimValue(song.image) ||
    trimValue(song.song_image) ||
    trimValue(song.song_thumbnail_url) ||
    undefined;
  const description = trimValue(song.song_description) || undefined;
  const category = resolveCategory(song);

  return {
    album,
    app_id: song.app_id,
    artist,
    artwork: image,
    category,
    createddate: song.createddate,
    description,
    duration: song.duration,
    id: trimValue(song.id) || String(songId),
    image,
    liked: Boolean(song.liked),
    song_description: description,
    song_id: songId,
    song_image: image,
    song_thumbnail_url: image,
    song_title: title,
    song_url: url,
    title,
    updateddate: song.updateddate,
    url,
  };
};

export const normalizeSongs = (songs: RawSongItem[]): SongItem[] =>
  songs.map(normalizeSong);
