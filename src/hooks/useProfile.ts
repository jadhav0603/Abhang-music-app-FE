import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';
import { SettingsItemProps } from '../components/profile/SettingsItem';
import { sendAuthNotification } from '../services/apiService';
import { logout } from '../services/auth';
import { ensureFcmToken } from '../services/notificationService';
import { AppLanguage, TranslationKey, changeLanguage } from '../utils/i18n';
import { useAuth } from './useAuth';
import { useAppTheme } from './useAppTheme';
import { showToast } from './useToast';

export type ProfileSection = {
  description: string;
  id: string;
  items: SettingsItemProps[];
  title: string;
};

const getFallbackName = (
  user: FirebaseAuthTypes.User | null,
  fallbackLabel: string,
) => {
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

  return fallbackLabel;
};

const getInitials = (name: string) => {
  const parts = name.split(' ').filter(Boolean).slice(0, 2);

  return parts.map(part => part.charAt(0).toUpperCase()).join('') || 'DL';
};

const getMemberLabel = (
  creationTime: string | null | undefined,
  language: AppLanguage,
  translate: (
    key: TranslationKey,
    options?: Record<string, string>,
  ) => string,
) => {
  if (!creationTime) {
    return translate('profileSignedInSecurely');
  }

  const date = new Date(creationTime);

  if (Number.isNaN(date.getTime())) {
    return translate('profileSignedInSecurely');
  }

  try {
    const locale = language === 'mr' ? 'mr-IN' : 'en-US';
    const formattedDate = new Intl.DateTimeFormat(locale, {
      month: 'short',
      year: 'numeric',
    }).format(date);

    return translate('profileMemberSince', { date: formattedDate });
  } catch {
    return translate('profileSignedInSecurely');
  }
};

export const useProfile = () => {
  const { user } = useAuth();
  const { isDarkMode, toggleTheme } = useAppTheme();
  const { i18n, t } = useTranslation();

  const language: AppLanguage =
    (i18n.resolvedLanguage ?? i18n.language) === 'mr' ? 'mr' : 'en';

  const translate = useCallback(
    (key: TranslationKey, options?: Record<string, string>) =>
      String(t(key, options)),
    [t],
  );

  const name = useMemo(
    () => getFallbackName(user, translate('profileFallbackName')),
    [translate, user],
  );
  const initials = useMemo(() => getInitials(name), [name]);
  const email = user?.email ?? translate('profileNoEmail');
  const memberLabel = useMemo(
    () => getMemberLabel(user?.metadata.creationTime, language, translate),
    [language, translate, user?.metadata.creationTime],
  );

  const handleEditProfile = useCallback(() => {
    Alert.alert(
      translate('profileEditProfile'),
      translate('profileEditProfileMessage'),
    );
  }, [translate]);

  const handleLanguageChange = useCallback(
    async (nextLanguage: AppLanguage) => {
      if (nextLanguage === language) {
        return;
      }

      await changeLanguage(nextLanguage);
      showToast(
        translate('profileLanguageSwitched', {
          language: translate(
            nextLanguage === 'en' ? 'languageEnglish' : 'languageMarathi',
          ),
        }),
        'success',
      );
    },
    [language, translate],
  );

  const handleThemeToggle = useCallback(async () => {
    await toggleTheme();
    showToast(
      translate(isDarkMode ? 'profileThemeDisabled' : 'profileThemeEnabled'),
      'success',
    );
  }, [isDarkMode, toggleTheme, translate]);

  const handlePrivacyPolicy = useCallback(() => {
    Alert.alert(
      translate('profilePrivacyPolicyTitle'),
      translate('profilePrivacyPolicyMessage'),
    );
  }, [translate]);

  const handleAboutUs = useCallback(() => {
    Alert.alert(
      translate('profileAboutUsTitle'),
      translate('profileAboutUsMessage'),
    );
  }, [translate]);

  const handleContactUs = useCallback(() => {
    Alert.alert(
      translate('profileContactUsTitle'),
      translate('profileContactUsMessage'),
    );
  }, [translate]);

  const handleLogout = useCallback(async () => {
    try {
      console.log('[Auth] Starting logout flow.');
      await logout();
      console.log('[Auth] Logout successful.');

      try {
        const token = await ensureFcmToken();
        const result = await sendAuthNotification({
          token,
          type: 'logout',
        });

        if (result.skipped) {
          console.warn(
            '[Auth] Logout notification was skipped because the FCM token is unavailable.',
          );
        } else {
          console.log(
            '[Auth] Logout notification request completed successfully.',
          );
        }
      } catch (notificationError) {
        console.error(
          '[Auth] Failed to send logout notification:',
          notificationError,
        );
      }

      showToast(translate('profileLogoutSuccess'), 'success');
    } catch (error) {
      console.error('[Auth] Logout failed:', error);
      showToast(translate('profileLogoutFailure'), 'error');
    }
  }, [translate]);

  const sections = useMemo<ProfileSection[]>(
    () => [
      {
        id: 'preferences',
        title: translate('profilePreferencesTitle'),
        description: translate('profilePreferencesDescription'),
        items: [
          {
            id: 'language-en',
            icon: 'language',
            title: translate('profileLanguageEnglishTitle'),
            subtitle: translate('profileLanguageEnglishSubtitle'),
            value:
              language === 'en'
                ? translate('profileLanguageSelected')
                : undefined,
            onPress: () => {
              handleLanguageChange('en').catch(() => undefined);
            },
            showChevron: false,
          },
          {
            id: 'language-mr',
            icon: 'language',
            title: translate('profileLanguageMarathiTitle'),
            subtitle: translate('profileLanguageMarathiSubtitle'),
            value:
              language === 'mr'
                ? translate('profileLanguageSelected')
                : undefined,
            onPress: () => {
              handleLanguageChange('mr').catch(() => undefined);
            },
            showChevron: false,
          },
          {
            id: 'dark-mode',
            icon: 'moon',
            title: translate('profileDarkModeTitle'),
            subtitle: translate('profileDarkModeSubtitle'),
            type: 'toggle',
            toggleValue: isDarkMode,
            onToggle: () => {
              handleThemeToggle().catch(() => undefined);
            },
            showChevron: false,
          },
        ],
      },
      {
        id: 'support',
        title: translate('profileSupportTitle'),
        description: translate('profileSupportDescription'),
        items: [
          {
            id: 'privacy-policy',
            icon: 'shield',
            title: translate('profilePrivacyPolicyTitle'),
            subtitle: translate('profilePrivacyPolicySubtitle'),
            onPress: handlePrivacyPolicy,
          },
          {
            id: 'about-us',
            icon: 'info',
            title: translate('profileAboutUsTitle'),
            subtitle: translate('profileAboutUsSubtitle'),
            onPress: handleAboutUs,
          },
          {
            id: 'contact-us',
            icon: 'mail',
            title: translate('profileContactUsTitle'),
            subtitle: translate('profileContactUsSubtitle'),
            onPress: handleContactUs,
          },
        ],
      },
      {
        id: 'session',
        title: translate('profileSessionTitle'),
        description: translate('profileSessionDescription'),
        items: [
          {
            id: 'logout',
            icon: 'logout',
            title: translate('profileLogoutTitle'),
            subtitle: translate('profileLogoutSubtitle'),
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
      handleLanguageChange,
      handleLogout,
      handlePrivacyPolicy,
      handleThemeToggle,
      isDarkMode,
      language,
      translate,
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
