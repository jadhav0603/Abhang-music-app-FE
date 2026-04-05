import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme as NavigationTheme } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import {
  AppColors,
  COLOR_SCHEMES,
  ColorScheme,
} from '../constants/colors/colors';

const THEME_PREFERENCE_KEY = 'app_theme_preference';

type ThemePreference = ColorScheme | null;

type ThemeContextValue = {
  colors: AppColors;
  isDarkMode: boolean;
  navigationTheme: NavigationTheme;
  scheme: ColorScheme;
  setThemePreference: (preference: ThemePreference) => Promise<void>;
  toggleTheme: () => Promise<void>;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const buildNavigationTheme = (
  colors: AppColors,
  scheme: ColorScheme,
): NavigationTheme => ({
  dark: scheme === 'dark',
  colors: {
    primary: colors.brand.primary,
    background: colors.background.app,
    card: colors.background.surface,
    text: colors.text.primary,
    border: colors.border.subtle,
    notification: colors.status.info,
  },
  fonts: {
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700',
    },
    heavy: {
      fontFamily: 'System',
      fontWeight: '800',
    },
  },
});

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const systemScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [preference, setPreference] = useState<ThemePreference>(null);

  useEffect(() => {
    let isMounted = true;

    const loadPreference = async () => {
      try {
        const storedPreference = await AsyncStorage.getItem(THEME_PREFERENCE_KEY);

        if (
          isMounted &&
          (storedPreference === 'light' || storedPreference === 'dark')
        ) {
          setPreference(storedPreference);
        }
      } catch {
        // Keep the system preference when persistence is unavailable.
      }
    };

    loadPreference();

    return () => {
      isMounted = false;
    };
  }, []);

  const scheme = preference ?? systemScheme;
  const colors = COLOR_SCHEMES[scheme];

  const setThemePreference = useCallback(
    async (nextPreference: ThemePreference) => {
      setPreference(nextPreference);

      try {
        if (nextPreference) {
          await AsyncStorage.setItem(THEME_PREFERENCE_KEY, nextPreference);
          return;
        }

        await AsyncStorage.removeItem(THEME_PREFERENCE_KEY);
      } catch {
        // Ignore persistence failures and keep the in-memory preference.
      }
    },
    [],
  );

  const toggleTheme = useCallback(async () => {
    const nextScheme: ColorScheme = scheme === 'dark' ? 'light' : 'dark';
    await setThemePreference(nextScheme);
  }, [scheme, setThemePreference]);

  const navigationTheme = useMemo(
    () => buildNavigationTheme(colors, scheme),
    [colors, scheme],
  );

  const value = useMemo(
    () => ({
      colors,
      isDarkMode: scheme === 'dark',
      navigationTheme,
      scheme,
      setThemePreference,
      toggleTheme,
    }),
    [colors, navigationTheme, scheme, setThemePreference, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used inside ThemeProvider.');
  }

  return context;
};
