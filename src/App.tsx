import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import CustomToast from './components/toast/CustomToast';
import { AppColors } from './constants/colors/colors';
import { useAppTheme } from './hooks/useAppTheme';
import { useToast } from './hooks/useToast';
import AppNavigator from './navigation/AppNavigator';
import { initializeAds } from './services/adService';
import { configureGoogleSignin } from './services/auth';
import { ThemeProvider } from './theme/ThemeProvider';
import { loadAppLanguage } from './utils/i18n';

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
  });

const AppShell = () => {
  const { visible, message, type } = useToast();
  const { colors } = useAppTheme();
  useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <AppNavigator />
      {visible && (
        <CustomToast message={message} type={type} visible={visible} />
      )}
    </View>
  );
};

function App() {
  useEffect(() => {
    configureGoogleSignin();
    loadAppLanguage().catch(() => undefined);
    initializeAds().catch(error => {
      console.warn('AdMob initialization failed.', error);
    });
  }, []);

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AppShell />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

export default App;
