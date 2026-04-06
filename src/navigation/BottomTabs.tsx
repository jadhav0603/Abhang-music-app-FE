import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomBottomTab from '../components/BottomTab/CustomBottomTab';
import MiniPlayer from '../components/player/MiniPlayer';
import { useAppTheme } from '../hooks/useAppTheme';
import Home from '../screens/home/HomeScreen';
import Abhang from '../screens/abhang/Abhang';
import Songs from '../screens/songs/Songs';
import Profile from '../screens/profile/Profile';
import { SongItem } from '../services/songTypes';
import type { RootStackParamList, RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const renderTabBar = (props: BottomTabBarProps) => (
  <CustomBottomTab {...props} />
);

const createStyles = (backgroundColor: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor,
    },
    miniPlayerOverlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 104,
    },
  });

const BottomTabs = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useAppTheme();
  const styles = React.useMemo(
    () => createStyles(colors.background.app),
    [colors.background.app],
  );
  const handleOpenPlayer = React.useCallback(
    (song: SongItem) => {
      navigation.navigate('PlayerScreen', { song });
    },
    [navigation],
  );

  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{ headerShown: false, lazy: true }}
        tabBar={renderTabBar}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Abhang" component={Abhang} />
        <Tab.Screen name="Songs" component={Songs} />
        <Tab.Screen name="Profile" component={Profile} />
      </Tab.Navigator>
      <View pointerEvents="box-none" style={styles.miniPlayerOverlay}>
        <MiniPlayer onOpenPlayer={handleOpenPlayer} />
      </View>
    </View>
  );
};

export default BottomTabs;
