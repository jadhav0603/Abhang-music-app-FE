import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
    contentContainer: {
      paddingTop: 28,
      paddingBottom: 160,
    },
    bannerContainer: {
      marginHorizontal: 16,
    },
    orbTop: {
      position: 'absolute',
      top: -120,
      right: -60,
      width: 240,
      height: 240,
      borderRadius: 999,
      backgroundColor: colors.brand.primary,
      opacity: 0.08,
    },
    orbBottom: {
      position: 'absolute',
      left: -70,
      bottom: 80,
      width: 220,
      height: 220,
      borderRadius: 999,
      backgroundColor: colors.primary,
      opacity: 0.06,
    },
    heroSection: {
      gap: 18,
    },
    sectionsWrapper: {
      paddingBottom: 8,
    },
    horizontalListContent: {
      paddingHorizontal: 6,
      paddingBottom: 4,
    },
    searchGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingHorizontal: 6,
      paddingTop: 4,
      paddingBottom: 8,
    },
    searchStatusCard: {
      marginHorizontal: 16,
      marginTop: 6,
      paddingHorizontal: 20,
      paddingVertical: 24,
      borderRadius: 24,
      alignItems: 'center',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.1,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 4,
    },
    searchStatusTitle: {
      fontFamily: FONTS.display,
      fontSize: 20,
      color: colors.text.heading,
      textAlign: 'center',
    },
    searchStatusCopy: {
      marginTop: 8,
      fontFamily: FONTS.medium,
      fontSize: 14,
      lineHeight: 22,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    searchLoader: {
      marginBottom: 12,
    },
    stateContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
      backgroundColor: colors.background.app,
    },
    stateTitle: {
      fontFamily: FONTS.display,
      fontSize: 24,
      color: colors.text.heading,
      textAlign: 'center',
    },
    stateCopy: {
      marginTop: 10,
      fontFamily: FONTS.medium,
      fontSize: 15,
      lineHeight: 22,
      color: colors.text.secondary,
      textAlign: 'center',
    },
  });
