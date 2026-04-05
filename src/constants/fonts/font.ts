import { Platform } from 'react-native';

const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  display:
    Platform.select({
      ios: 'Avenir Next',
      android: 'sans-serif-medium',
      default: 'System',
    }) ?? 'System',
  marathi:
    Platform.select({
      ios: 'Kohinoor Devanagari',
      android: 'sans-serif-medium',
      default: 'System',
    }) ?? 'System',
  marathiBold:
    Platform.select({
      ios: 'Kohinoor Devanagari',
      android: 'sans-serif-medium',
      default: 'System',
    }) ?? 'System',
};

export default FONTS;
