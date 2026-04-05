import React, { useMemo } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileHeader from '../../components/profile/ProfileHeader';
import SettingsItem from '../../components/profile/SettingsItem';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useProfile } from '../../hooks/useProfile';
import { createStyles } from './styles';

const ProfileScreen = () => {
  const { colors, isDarkMode } = useAppTheme();
  const { profile, sections } = useProfile();
  const styles = useMemo(() => createStyles(colors), [colors]);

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
            <Text style={styles.eyebrow}>Account Center</Text>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>
              Keep your identity, preferences, and support actions all in one
              calm place.
            </Text>
          </View>

          <ProfileHeader {...profile} />

          {sections.map(section => (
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
    </SafeAreaView>
  );
};

export default ProfileScreen;
