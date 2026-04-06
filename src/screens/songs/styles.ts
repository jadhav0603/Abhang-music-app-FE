import { StyleSheet } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

export const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.app,
      paddingTop: 28,
    },
    contentContainer: {
      paddingBottom: 160,
      paddingHorizontal:8,
      // paddingBottom: 176,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    bannerContainer: {
      marginTop: 18,
    },
    headerTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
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
    row: {
      justifyContent: 'space-between',
      paddingHorizontal: 8,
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
    emptyTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.text.primary,
      textAlign: 'center',
    },
    emptyText: {
      marginTop: 8,
      fontSize: 15,
      lineHeight: 22,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    listCard: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: colors.background.surface,
  borderRadius: 16,
  marginVertical: 6,
  padding: 10,
},

listImage: {
  width: 70,
  height: 70,
  borderRadius: 12,
},

listContent: {
  flex: 1,
  marginLeft: 12,
},

songTitle: {
  fontSize: 16,
  fontFamily: FONTS.medium,
  color: colors.text.primary,
},

songSubtitle: {
  fontSize: 13,
  color: colors.text.secondary,
  marginTop: 4,
},
  });


// export const createStyles = (colors: AppColors) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: colors.background.screen, // ✅ same as Abhang
//       paddingTop: 28,
//     },

//     header: {
//       marginTop: 20,
//       marginHorizontal: 16,
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       alignItems: 'flex-start',
//       gap: 12,
//     },

//     title: {
//       color: colors.text.heading,
//       fontFamily: FONTS.bold,
//       fontSize: 28,
//       marginBottom: 4,
//     },

//     subtitle: {
//       color: colors.text.secondary,
//       fontFamily: FONTS.regular,
//       fontSize: 14,
//     },

//     toggleButton: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: colors.background.surface,
//       borderRadius: 999,
//       paddingVertical: 10,
//       paddingHorizontal: 14,
//       shadowColor: colors.shadow.base,
//       shadowOffset: { width: 0, height: 5 },
//       shadowOpacity: 0.08,
//       shadowRadius: 10,
//       elevation: 3,
//       borderWidth: 1,
//       borderColor: colors.border.subtle,
//     },

//     toggleIcon: {
//       color: colors.brand.primary,
//       fontSize: 16,
//     },

//     toggleLabel: {
//       marginLeft: 8,
//       color: colors.text.primary,
//       fontFamily: FONTS.medium,
//       fontSize: 13,
//     },

//     contentContainer: {
//       paddingHorizontal: 8,
//       paddingBottom: 160,
//     },

//     listHeader: {
//       paddingTop: 20,
//       paddingBottom: 18,
//     },

//     row: {
//       justifyContent: 'space-between',
//       paddingHorizontal: 8,
//     },

//     listFooter: {
//       height: 24,
//     },

//     emptyState: {
//       marginTop: 64,
//       alignItems: 'center',
//       paddingHorizontal: 24,
//     },

//     emptyTitle: {
//       color: colors.text.heading,
//       fontFamily: FONTS.bold,
//       fontSize: 18,
//       marginBottom: 8,
//       textAlign: 'center',
//     },

//     emptyText: {
//       color: colors.text.secondary,
//       fontFamily: FONTS.regular,
//       fontSize: 14,
//       textAlign: 'center',
//       lineHeight: 20,
//     },
//   });
