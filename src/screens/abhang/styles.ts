import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.screen,
      paddingTop: 28,
    },
    header: {
      marginTop: 20,
      marginHorizontal: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12,
    },
    title: {
      color: colors.text.heading,
      fontFamily: FONTS.bold,
      fontSize: 28,
      marginBottom: 4,
    },
    subtitle: {
      color: colors.text.secondary,
      fontFamily: FONTS.regular,
      fontSize: 14,
    },
    toggleButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background.surface,
      borderRadius: 999,
      paddingVertical: 10,
      paddingHorizontal: 14,
      shadowColor: colors.shadow.base,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 3,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    bannerContainer: {
      marginTop: 4,
    },
    toggleIcon: {
      color: colors.brand.primary,
      fontSize: 16,
    },
    toggleLabel: {
      marginLeft: 8,
      color: colors.text.primary,
      fontFamily: FONTS.medium,
      fontSize: 13,
    },
    listContent: {
      paddingHorizontal: 8,
      // paddingBottom: 24,
      paddingBottom: 160,
    },
    listHeader: {
      paddingTop: 20,
      paddingBottom: 18,
    },
    listHeaderContent: {
      gap: 18,
    },
    columnWrapper: {
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    listFooter: {
      height: 24,
    },
    listSeparator: {
      height: 10,
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background.screen,
    },
    emptyContainer: {
      marginTop: 64,
      alignItems: 'center',
      paddingHorizontal: 24,
    },
    emptyTitle: {
      color: colors.text.heading,
      fontFamily: FONTS.bold,
      fontSize: 18,
      marginBottom: 8,
      textAlign: 'center',
    },
    emptySubtitle: {
      color: colors.text.secondary,
      fontFamily: FONTS.regular,
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 20,
    },
  });
