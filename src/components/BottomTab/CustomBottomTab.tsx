import React, { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { createStyles } from './styles';

const tabs = [
  { name: 'Home', icon: '\uD83C\uDFE0' },
  { name: 'Abhang', icon: '\uD83D\uDCDC' },
  { name: 'Songs', icon: '\uD83C\uDFB5' },
  { name: 'Profile', icon: '\uD83D\uDC64' },
];

type Props = {
  navigation: {
    navigate: (screen: string) => void;
  };
  state: {
    index: number;
  };
};

const CustomBottomTab = ({ state, navigation }: Props) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isActive = state.index === index;

          return (
            <TouchableOpacity
              key={tab.name}
              activeOpacity={0.8}
              onPress={() => navigation.navigate(tab.name)}
              style={[styles.tabItem, isActive && styles.activeTab]}
            >
              <Text style={[styles.icon, isActive && styles.activeIcon]}>
                {tab.icon}
              </Text>

              {isActive && <Text style={styles.label}>{tab.name}</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomBottomTab;
