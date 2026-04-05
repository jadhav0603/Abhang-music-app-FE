import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
    },
    contentContainer: {
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 160,
      gap: 18,
    },
    titleBlock: {
      gap: 6,
    },
    eyebrow: {
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 1.5,
      textTransform: 'uppercase',
      color: colors.brand.primary,
    },
    title: {
      fontSize: 32,
      fontWeight: '800',
      color: colors.text.heading,
    },
    subtitle: {
      fontSize: 15,
      lineHeight: 22,
      color: colors.text.secondary,
    },
    sectionCard: {
      borderRadius: 24,
      padding: 20,
      gap: 14,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.08,
      shadowRadius: 20,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 4,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.text.heading,
    },
    sectionDescription: {
      fontSize: 14,
      lineHeight: 20,
      color: colors.text.secondary,
    },
    sectionItems: {
      borderRadius: 20,
      overflow: 'hidden',
      backgroundColor: colors.background.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    orbTop: {
      position: 'absolute',
      top: -96,
      right: -48,
      width: 220,
      height: 220,
      borderRadius: 999,
      backgroundColor: colors.brand.primary,
      opacity: 0.08,
    },
    orbBottom: {
      position: 'absolute',
      bottom: 120,
      left: -90,
      width: 200,
      height: 200,
      borderRadius: 999,
      backgroundColor: colors.primary,
      opacity: 0.08,
    },
  });
