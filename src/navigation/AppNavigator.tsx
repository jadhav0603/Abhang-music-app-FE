import React, { useEffect, useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';

import { AppColors } from '../constants/colors/colors';
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import GetStarted from '../screens/getStarted/GetStarted';
import Splash from '../screens/splash/Splash';
import PlayerScreen from '../screens/Player/PlayerScreen';

import { useAuth } from '../hooks/useAuth';
import { useAppTheme } from '../hooks/useAppTheme';

import BottomTabs from './BottomTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
  });

const AppNavigator = () => {
  const { user, loading } = useAuth();
  const { colors, navigationTheme } = useAppTheme();

  const [splashDone, setSplashDone] = useState(false);
  const styles = useMemo(() => createStyles(colors), [colors]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashDone(true);
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const showSplash = loading || !splashDone;

  return (
    <NavigationContainer theme={navigationTheme}>
      <View style={styles.container}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {showSplash ? (
            <Stack.Screen name="Splash" component={Splash} />
          ) : user ? (
            <>
              <Stack.Screen name="Main" component={BottomTabs} />
              <Stack.Screen name="PlayerScreen" component={PlayerScreen} />
            </>
          ) : (
            <>
              <Stack.Screen name="GetStarted" component={GetStarted} />
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Register" component={Register} />
            </>
          )}
        </Stack.Navigator>
      </View>
    </NavigationContainer>
  );
};

export default AppNavigator;
