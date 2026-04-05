import React, { useEffect, useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';

import { AppColors } from '../constants/colors/colors';
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import GetStarted from '../screens/getStarted/GetStarted';
import Splash from '../screens/splash/Splash';

import { useAuth } from '../hooks/useAuth';
import { useAppTheme } from '../hooks/useAppTheme';
import { isFirstLaunch } from '../utils/storage';

import BottomTabs from './BottomTabs';

const Stack = createNativeStackNavigator();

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

  const [firstLaunch, setFirstLaunch] = useState(false);
  const [checkingFirstLaunch, setCheckingFirstLaunch] = useState(true);
  const [splashDone, setSplashDone] = useState(false);
  const styles = useMemo(() => createStyles(colors), [colors]);

  useEffect(() => {
    let isMounted = true;

    const checkFirstLaunch = async () => {
      const firstLaunchValue = await isFirstLaunch();

      if (isMounted) {
        setFirstLaunch(firstLaunchValue);
        setCheckingFirstLaunch(false);
      }
    };

    checkFirstLaunch();

    const timer = setTimeout(() => {
      if (isMounted) {
        setSplashDone(true);
      }
    }, 2000);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  const showSplash = loading || checkingFirstLaunch || !splashDone;

  return (
    <NavigationContainer theme={navigationTheme}>
      <View style={styles.container}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {showSplash ? (
            <Stack.Screen name="Splash" component={Splash} />
          ) : firstLaunch ? (
            <>
              <Stack.Screen name="GetStarted">
                {props => (
                  <GetStarted
                    {...props}
                    onFinished={() => setFirstLaunch(false)}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Register" component={Register} />
            </>
          ) : user ? (
            <Stack.Screen name="Main" component={BottomTabs} />
          ) : (
            <>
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
