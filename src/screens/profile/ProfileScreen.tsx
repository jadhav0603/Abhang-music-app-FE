import React, { useCallback, useMemo } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InterstitialAd from '../../components/ads/InterstitialAd';
import ProfileHeader from '../../components/profile/ProfileHeader';
import SettingsItem from '../../components/profile/SettingsItem';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useProfile } from '../../hooks/useProfile';
import { createStyles } from './styles';

const ProfileScreen = () => {
  const { colors, isDarkMode } = useAppTheme();
  const { profile, sections } = useProfile();
  const isFocused = useIsFocused();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const logoutAction = useMemo(() => {
    for (const section of sections) {
      const logoutItem = section.items.find(item => item.id === 'logout');

      if (logoutItem?.onPress) {
        return logoutItem.onPress;
      }
    }

    return undefined;
  }, [sections]);

  const handleLogoutPress = useCallback(() => {
    if (!logoutAction) {
      console.warn('[Profile] Logout action is unavailable.');
      return;
    }

    console.log('[Profile] Opening logout confirmation alert.');

    Alert.alert(
      t('logout_confirm_title'),
      t('logout_confirm_message'),
      [
        {
          text: t('cancel'),
          style: 'cancel',
          onPress: () => {
            console.log('[Profile] Logout canceled.');
          },
        },
        {
          text: t('logout'),
          style: 'destructive',
          onPress: () => {
            console.log('[Profile] Logout confirmed.');
            Promise.resolve(logoutAction()).catch(error => {
              console.log('[Profile] Logout Error:', error);
            });
          },
        },
      ],
      { cancelable: true },
    );
  }, [logoutAction, t]);

  const sectionsWithLogoutConfirmation = useMemo(
    () =>
      sections.map(section => ({
        ...section,
        items: section.items.map(item =>
          item.id === 'logout'
            ? {
                ...item,
                onPress: handleLogoutPress,
              }
            : item,
        ),
      })),
    [handleLogoutPress, sections],
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <StatusBar
        backgroundColor={colors.background.app}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      <View style={styles.container}>
        <View style={styles.orbTop} />
        <View style={styles.orbBottom} />

        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>{t('profileEyebrow')}</Text>
            <Text style={styles.title}>{t('profileTitle')}</Text>
            <Text style={styles.subtitle}>{t('profileSubtitle')}</Text>
          </View>

          <ProfileHeader {...profile} />

          {sectionsWithLogoutConfirmation.map(section => (
            <View key={section.id} style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionDescription}>
                {section.description}
              </Text>

              <View style={styles.sectionItems}>
                {section.items.map((item, index) => (
                  <SettingsItem
                    key={item.id}
                    {...item}
                    isLast={index === section.items.length - 1}
                  />
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      <InterstitialAd active={isFocused} placement="profile" />
    </SafeAreaView>
  );
};

export default ProfileScreen;
