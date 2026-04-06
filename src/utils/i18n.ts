import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';

import en from '../locales/en.json';
import mr from '../locales/mr.json';

export const APP_LANGUAGE_STORAGE_KEY = 'app_language_preference';

export type AppLanguage = 'en' | 'mr';
export type TranslationKey = keyof typeof en;

const DEFAULT_LANGUAGE: AppLanguage = 'en';

const resources = {
  en: { translation: en },
  mr: { translation: mr },
} as const;

const normalizeLanguage = (value?: string | null): AppLanguage => {
  return value === 'mr' ? 'mr' : DEFAULT_LANGUAGE;
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: {
      escapeValue: false,
    },
    lng: DEFAULT_LANGUAGE,
    react: {
      useSuspense: false,
    },
    resources,
  });
}

let activeLoadPromise: Promise<AppLanguage> | null = null;

export const getCurrentAppLanguage = (): AppLanguage => {
  return normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
};

export const getTranslation = (
  key: TranslationKey,
  language: AppLanguage = getCurrentAppLanguage(),
) => {
  return String(i18n.t(key, { lng: language }));
};

export const loadAppLanguage = async (): Promise<AppLanguage> => {
  if (activeLoadPromise) {
    return activeLoadPromise;
  }

  activeLoadPromise = (async () => {
    try {
      const storedLanguage = await AsyncStorage.getItem(APP_LANGUAGE_STORAGE_KEY);
      const nextLanguage = normalizeLanguage(storedLanguage);

      if (getCurrentAppLanguage() !== nextLanguage) {
        await i18n.changeLanguage(nextLanguage);
      }

      return nextLanguage;
    } catch {
      return DEFAULT_LANGUAGE;
    }
  })();

  try {
    return await activeLoadPromise;
  } finally {
    activeLoadPromise = null;
  }
};

export const changeLanguage = async (language: AppLanguage) => {
  const nextLanguage = normalizeLanguage(language);

  if (getCurrentAppLanguage() !== nextLanguage) {
    await i18n.changeLanguage(nextLanguage);
  }

  try {
    await AsyncStorage.setItem(APP_LANGUAGE_STORAGE_KEY, nextLanguage);
  } catch {
    // Keep the in-memory selection even if persistence fails.
  }
};

export const setAppLanguagePreference = changeLanguage;

export const useI18n = () => {
  const { i18n: i18nInstance, t: translate } = useTranslation();
  const language = normalizeLanguage(
    i18nInstance.resolvedLanguage ?? i18nInstance.language,
  );

  return {
    language,
    t: (key: TranslationKey) => String(translate(key)),
  };
};
