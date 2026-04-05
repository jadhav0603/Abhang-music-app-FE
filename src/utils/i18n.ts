import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

export const APP_LANGUAGE_STORAGE_KEY = 'app_language_preference';

export type AppLanguage = 'english' | 'hindi';

const DEFAULT_LANGUAGE: AppLanguage = 'english';

const translations = {
  english: {
    addToFavourites: 'Add to favourites',
    favouritesAdded: 'Added to favourites.',
    favouritesEmptyDescription:
      'Tap the heart on any song to keep it in your favourites.',
    favouritesEmptyTitle: 'No favourites yet',
    favouritesLoadError: 'Failed to load favourites.',
    favouritesSection: 'Favourites',
    favouritesUpdateError: 'Could not update favourites.',
    removeFromFavourites: 'Remove from favourites',
    removedFromFavourites: 'Removed from favourites.',
    songsEmptyDescription: 'No songs available in this category.',
    songsTitle: 'Songs',
  },
  hindi: {
    addToFavourites: 'पसंदीदा में जोड़ें',
    favouritesAdded: 'पसंदीदा में जोड़ा गया।',
    favouritesEmptyDescription:
      'किसी भी गीत पर दिल दबाकर उसे अपने पसंदीदा में रखें।',
    favouritesEmptyTitle: 'अभी कोई पसंदीदा गीत नहीं',
    favouritesLoadError: 'पसंदीदा लोड नहीं हो सके।',
    favouritesSection: 'पसंदीदा',
    favouritesUpdateError: 'पसंदीदा अपडेट नहीं हो सके।',
    removeFromFavourites: 'पसंदीदा से हटाएं',
    removedFromFavourites: 'पसंदीदा से हटाया गया।',
    songsEmptyDescription: 'इस श्रेणी में कोई गीत उपलब्ध नहीं है।',
    songsTitle: 'गीत',
  },
} as const satisfies Record<AppLanguage, Record<string, string>>;

export type TranslationKey = keyof (typeof translations)[AppLanguage];

let currentLanguage: AppLanguage = DEFAULT_LANGUAGE;
let activeLoadPromise: Promise<AppLanguage> | null = null;
const languageListeners = new Set<(language: AppLanguage) => void>();

const emitLanguageChange = () => {
  languageListeners.forEach(listener => listener(currentLanguage));
};

const normalizeLanguage = (value?: string | null): AppLanguage => {
  return value === 'hindi' ? 'hindi' : DEFAULT_LANGUAGE;
};

export const getTranslation = (
  key: TranslationKey,
  language: AppLanguage = currentLanguage,
) => {
  return translations[language][key] ?? translations.english[key];
};

export const getCurrentAppLanguage = () => currentLanguage;

export const loadAppLanguage = async (): Promise<AppLanguage> => {
  if (activeLoadPromise) {
    return activeLoadPromise;
  }

  activeLoadPromise = (async () => {
    try {
      const storedLanguage = await AsyncStorage.getItem(APP_LANGUAGE_STORAGE_KEY);
      currentLanguage = normalizeLanguage(storedLanguage);
    } catch {
      currentLanguage = DEFAULT_LANGUAGE;
    }

    emitLanguageChange();
    return currentLanguage;
  })();

  try {
    return await activeLoadPromise;
  } finally {
    activeLoadPromise = null;
  }
};

export const setAppLanguagePreference = async (language: AppLanguage) => {
  currentLanguage = language;
  emitLanguageChange();

  try {
    await AsyncStorage.setItem(APP_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Keep the in-memory selection even if persistence fails.
  }
};

const subscribeToLanguage = (listener: (language: AppLanguage) => void) => {
  languageListeners.add(listener);

  return () => {
    languageListeners.delete(listener);
  };
};

export const useI18n = () => {
  const [language, setLanguage] = useState<AppLanguage>(getCurrentAppLanguage());

  useEffect(() => {
    const unsubscribe = subscribeToLanguage(setLanguage);

    loadAppLanguage().catch(() => undefined);

    return unsubscribe;
  }, []);

  const t = useCallback(
    (key: TranslationKey) => getTranslation(key, language),
    [language],
  );

  return {
    language,
    t,
  };
};
