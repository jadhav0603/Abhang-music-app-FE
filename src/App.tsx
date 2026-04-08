import React, { useEffect, useMemo, useState } from 'react';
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
import {
  initializeNotifications,
  maskFcmToken,
} from './services/notificationService';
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
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  useEffect(() => {
    configureGoogleSignin();
    loadAppLanguage().catch(() => undefined);
    initializeAds().catch(error => {
      console.warn('AdMob initialization failed.', error);
    });
  }, []);

  useEffect(() => {
    let unsubscribeNotifications: (() => void) | undefined;
    let isMounted = true;

    const bootstrapNotifications = async () => {
      try {
        const { token, cleanup } = await initializeNotifications({
          onToken: nextToken => {
            if (!isMounted) {
              return;
            }

            setFcmToken(nextToken);
          },
        });

        unsubscribeNotifications = cleanup;

        if (isMounted) {
          setFcmToken(token);
        }
      } catch (error) {
        console.error('[App] Failed to initialize notifications:', error);
      }
    };

    bootstrapNotifications().catch(error => {
      console.error('[App] Notification bootstrap crashed:', error);
    });

    return () => {
      isMounted = false;
      unsubscribeNotifications?.();
    };
  }, []);

  useEffect(() => {
    if (!fcmToken) {
      console.log('[App] FCM token is not available yet.');
      return;
    }

    console.log(
      '[App] FCM token fetched and stored in state:',
      maskFcmToken(fcmToken),
    );
  }, [fcmToken]);

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AppShell />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

export default App;
