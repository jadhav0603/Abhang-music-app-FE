import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    bannerContainer: {
      marginTop: 18,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
      paddingTop: 28,
    },
    contentContainer: {
      paddingHorizontal: 8,
      paddingBottom: 160,
    },
    emptyState: {
      marginTop: 80,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 20,
      paddingHorizontal: 24,
      paddingVertical: 28,
      borderRadius: 24,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    emptyText: {
      marginTop: 8,
      fontSize: 15,
      lineHeight: 22,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.text.primary,
      textAlign: 'center',
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    headerTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    listFooter: {
      height: 24,
    },
    listSeparator: {
      height: 10,
    },
    row: {
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.text.primary,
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
  });
