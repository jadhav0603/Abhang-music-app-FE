import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import CustomBottomTab from '../components/BottomTab/CustomBottomTab';
import Home from '../screens/home/HomeScreen';
import Abhang from '../screens/abhang/Abhang';
import Songs from '../screens/songs/Songs';
import Profile from '../screens/profile/Profile';

export type RootTabParamList = {
  Home: undefined;
  Abhang: undefined;
  Songs: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const renderTabBar = (props: BottomTabBarProps) => (
  <CustomBottomTab {...props} />
);

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={renderTabBar}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Abhang" component={Abhang} />
      <Tab.Screen name="Songs" component={Songs} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default BottomTabs;
