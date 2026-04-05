import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

export const createCategoryStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: 8,
      justifyContent: 'space-between',
    },
    tab: {
      flex: 1,
      minWidth: 90,
      marginHorizontal: 4,
      marginBottom: 8,
      borderRadius: 999,
      backgroundColor: colors.background.surface,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    tabActive: {
      backgroundColor: colors.brand.primary,
      borderColor: colors.brand.primary,
    },
    tabInner: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabLabel: {
      fontFamily: FONTS.medium,
      fontSize: 13,
      color: colors.text.secondary,
    },
    tabLabelActive: {
      color: colors.common.white,
    },
  });

export const createCardStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.background.surface,
      borderRadius: 16,
      overflow: 'hidden',
      marginBottom: 16,
      shadowColor: colors.shadow.base,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    gridCard: {
      flex: 1,
      marginHorizontal: 8,
      minWidth: 150,
    },
    listCard: {
      flexDirection: 'row',
      marginHorizontal: 8,
      minHeight: 110,
    },
    image: {
      backgroundColor: colors.background.surfaceMuted,
    },
    imageGrid: {
      width: '100%',
      height: 170,
    },
    imageList: {
      width: 110,
      height: '100%',
    },
    textBlockGrid: {
      padding: 14,
    },
    textBlockList: {
      flex: 1,
      justifyContent: 'center',
      padding: 14,
    },
    title: {
      fontFamily: FONTS.bold,
      fontSize: 15,
      color: colors.text.heading,
    },
    artist: {
      marginTop: 6,
      fontFamily: FONTS.regular,
      fontSize: 13,
      color: colors.text.secondary,
    },
  });
