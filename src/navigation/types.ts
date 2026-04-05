import type { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SongItem } from '../services/songTypes';

export type RootTabParamList = {
  Home: undefined;
  Abhang: undefined;
  Songs: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  GetStarted: undefined;
  Login: undefined;
  Register: undefined;
  Main: NavigatorScreenParams<RootTabParamList> | undefined;
  PlayerScreen: { song?: SongItem } | undefined;
};

export type RootTabScreenNavigationProp<
  Screen extends keyof RootTabParamList,
> = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList, Screen>,
  NativeStackNavigationProp<RootStackParamList>
>;
