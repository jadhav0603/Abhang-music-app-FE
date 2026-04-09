import { buildApiUrl } from './apiConfig';
import { SongItem } from './songTypes';

export const fetchSongs = async (): Promise<SongItem[]> => {
  try {
    const response = await fetch(buildApiUrl('/api/songs'));
    if (!response.ok) {
      throw new Error(`Failed to fetch songs: ${response.status}`);
    }
    const data = await response.json();
    return data.map((song: any) => ({
      id: song._id,
      song_id: song.song_id || song._id,
      title: song.title,
      song_title: song.title,
      artist: song.artist,
      category: song.category,
      url: song.audioUrl,
      song_url: song.audioUrl,
      image: song.image,
      artwork: song.image,
      album: song.artist,
      liked: song.isFavorite || false,
    }));
  } catch (error) {
    console.error('Error fetching songs from API:', error);
    return [];
  }
};
