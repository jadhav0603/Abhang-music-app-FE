import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { SettingsItemProps } from '../components/profile/SettingsItem';
import { logout } from '../services/auth';
import {
  AppLanguage,
  loadAppLanguage,
  setAppLanguagePreference,
} from '../utils/i18n';
import { useAuth } from './useAuth';
import { useAppTheme } from './useAppTheme';
import { showToast } from './useToast';

export type ProfileSection = {
  description: string;
  id: string;
  items: SettingsItemProps[];
  title: string;
};

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const getFallbackName = (user: FirebaseAuthTypes.User | null) => {
  const displayName = user?.displayName?.trim();

  if (displayName) {
    return displayName;
  }

  const emailPrefix = user?.email?.split('@')[0]?.trim();

  if (emailPrefix) {
    return emailPrefix
      .split(/[._-]/)
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  return 'Devotional Listener';
};

const getInitials = (name: string) => {
  const parts = name.split(' ').filter(Boolean).slice(0, 2);

  return parts.map(part => part.charAt(0).toUpperCase()).join('') || 'DL';
};

const getMemberLabel = (creationTime?: string | null) => {
  if (!creationTime) {
    return 'Signed in securely';
  }

  const date = new Date(creationTime);

  if (Number.isNaN(date.getTime())) {
    return 'Signed in securely';
  }

  return `Member since ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
};

export const useProfile = () => {
  const { user } = useAuth();
  const { isDarkMode, toggleTheme } = useAppTheme();
  const [language, setLanguage] = useState<AppLanguage>('english');

  useEffect(() => {
    let isMounted = true;

    const loadLanguagePreference = async () => {
      const storedLanguage = await loadAppLanguage();

      if (isMounted) {
        setLanguage(storedLanguage);
      }
    };

    loadLanguagePreference();

    return () => {
      isMounted = false;
    };
  }, []);

  const name = getFallbackName(user);
  const initials = getInitials(name);
  const email = user?.email ?? 'No email connected';
  const memberLabel = getMemberLabel(user?.metadata.creationTime);

  const handleEditProfile = useCallback(() => {
    Alert.alert(
      'Edit Profile',
      'Connect this button to your edit-profile form or modal when that flow is ready.',
    );
  }, []);

  const handleLanguageToggle = useCallback(async () => {
    const nextLanguage: AppLanguage =
      language === 'english' ? 'hindi' : 'english';

    setLanguage(nextLanguage);
    await setAppLanguagePreference(nextLanguage);

    showToast(`Language switched to ${nextLanguage}.`, 'success');
  }, [language]);

  const handleThemeToggle = useCallback(async () => {
    await toggleTheme();
    showToast(`Dark mode ${isDarkMode ? 'disabled' : 'enabled'}.`, 'success');
  }, [isDarkMode, toggleTheme]);

  const handlePrivacyPolicy = useCallback(() => {
    Alert.alert(
      'Privacy Policy',
      'Add your live Privacy Policy URL inside src/hooks/useProfile.ts to launch it from this setting.',
    );
  }, []);

  const handleAboutUs = useCallback(() => {
    Alert.alert(
      'About Us',
      'Point this item to your About screen or website once that content is available.',
    );
  }, []);

  const handleContactUs = useCallback(() => {
    Alert.alert(
      'Contact Us',
      'Add your support email, WhatsApp flow, or contact screen inside src/hooks/useProfile.ts to complete this action.',
    );
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await logout();
      showToast('Logged out successfully.', 'success');
    } catch {
      showToast('Logout failed. Please try again.', 'error');
    }
  }, []);

  const sections = useMemo<ProfileSection[]>(
    () => [
      {
        id: 'preferences',
        title: 'Preferences',
        description: 'Tune the experience for how you want to browse and listen.',
        items: [
          {
            id: 'language',
            icon: 'language',
            title: 'Language',
            subtitle: 'Switch between English and Hindi labels.',
            value: language === 'english' ? 'English' : 'Hindi',
            onPress: handleLanguageToggle,
          },
          {
            id: 'dark-mode',
            icon: 'moon',
            title: 'Dark Mode',
            subtitle: 'Use a calmer, low-glare visual theme.',
            type: 'toggle',
            toggleValue: isDarkMode,
            onToggle: handleThemeToggle,
            showChevron: false,
          },
        ],
      },
      {
        id: 'support',
        title: 'Support',
        description: 'Keep the core legal and support links close at hand.',
        items: [
          {
            id: 'privacy-policy',
            icon: 'shield',
            title: 'Privacy Policy',
            subtitle: 'Review how account and listening data is handled.',
            onPress: handlePrivacyPolicy,
          },
          {
            id: 'about-us',
            icon: 'info',
            title: 'About Us',
            subtitle: 'Share the story behind the devotional music experience.',
            onPress: handleAboutUs,
          },
          {
            id: 'contact-us',
            icon: 'mail',
            title: 'Contact Us',
            subtitle: 'Connect this row to your support or contact channel.',
            onPress: handleContactUs,
          },
        ],
      },
      {
        id: 'session',
        title: 'Session',
        description: 'Manage the active account on this device.',
        items: [
          {
            id: 'logout',
            icon: 'logout',
            title: 'Logout',
            subtitle: 'Securely sign out of the current account.',
            onPress: handleLogout,
            showChevron: false,
            variant: 'danger',
          },
        ],
      },
    ],
    [
      handleAboutUs,
      handleContactUs,
      handleLanguageToggle,
      handleLogout,
      handlePrivacyPolicy,
      handleThemeToggle,
      isDarkMode,
      language,
    ],
  );

  const profile = useMemo(
    () => ({
      avatarUrl: user?.photoURL,
      email,
      initials,
      memberLabel,
      name,
      onEditProfile: handleEditProfile,
    }),
    [email, handleEditProfile, initials, memberLabel, name, user?.photoURL],
  );

  return {
    profile,
    sections,
  };
};
