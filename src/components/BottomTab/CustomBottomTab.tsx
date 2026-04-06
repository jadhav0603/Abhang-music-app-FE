import React, { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useI18n } from '../../utils/i18n';
import { createStyles } from './styles';

type TabItem = {
  name: 'Home' | 'Abhang' | 'Songs' | 'Profile';
  icon: string;
  labelKey: 'home' | 'abhang' | 'songs' | 'profile';
};

const tabs: TabItem[] = [
  { name: 'Home', icon: '\uD83C\uDFE0', labelKey: 'home' },
  { name: 'Abhang', icon: '\uD83D\uDCDC', labelKey: 'abhang' },
  { name: 'Songs', icon: '\uD83C\uDFB5', labelKey: 'songs' },
  { name: 'Profile', icon: '\uD83D\uDC64', labelKey: 'profile' },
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
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isActive = state.index === index;
          const label = t(tab.labelKey);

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

              {isActive && <Text style={styles.label}>{label}</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomBottomTab;
