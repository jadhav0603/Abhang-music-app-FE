import { Dimensions, StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';

const { width } = Dimensions.get('window');

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 20,
      width: '100%',
      alignItems: 'center',
    },
    tabBar: {
      flexDirection: 'row',
      width: width * 0.9,
      backgroundColor: colors.overlay.tabBar,
      borderRadius: 40,
      paddingVertical: 12,
      paddingHorizontal: 10,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.2,
      shadowRadius: 15,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 10,
    },
    tabItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
      borderRadius: 30,
    },
    activeTab: {
      backgroundColor: colors.overlay.activeTab,
      shadowColor: colors.shadow.primary,
      shadowOpacity: 0.6,
      shadowRadius: 10,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      elevation: 8,
    },
    icon: {
      fontSize: 18,
      color: colors.text.tabInactive,
    },
    activeIcon: {
      color: colors.text.inverse,
    },
    label: {
      marginTop: 4,
      fontSize: 12,
      color: colors.text.inverse,
      fontWeight: '600',
    },
  });
