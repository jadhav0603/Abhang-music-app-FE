import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

interface SectionHeaderProps {
  title: string;
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      marginHorizontal: 16,
      marginTop: 24,
      marginBottom: 8,
    },
    title: {
      fontFamily: FONTS.display,
      fontSize: 20,
      color: colors.text.heading,
    },
  });

const SectionHeader = ({ title }: SectionHeaderProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default SectionHeader;
