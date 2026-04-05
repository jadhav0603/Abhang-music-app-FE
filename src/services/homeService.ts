import rawSongs from '../assets/data/SongApi.json';
import { normalizeSongs, RawSongItem, SongItem } from './songTypes';

export const getSongs = async (): Promise<SongItem[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(normalizeSongs(rawSongs as RawSongItem[]));
    }, 1000);
  });
};
