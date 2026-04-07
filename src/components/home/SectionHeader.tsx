import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

interface SectionHeaderProps {
  showAction?: boolean;
  title: string;
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: 16,
      marginBottom: 12,
    },
    title: {
      fontFamily: FONTS.display,
      fontSize: 22,
      color: colors.text.heading,
    },
    actionChip: {
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 999,
      backgroundColor: colors.background.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    actionText: {
      fontFamily: FONTS.medium,
      fontSize: 12,
      color: colors.text.secondary,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
  });

const SectionHeader = ({ showAction = true, title }: SectionHeaderProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showAction ? (
        <View style={styles.actionChip}>
          <Text style={styles.actionText}>See All</Text>
        </View>
      ) : null}
    </View>
  );
};

export default SectionHeader;
