import React, { forwardRef, useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

type SearchBarProps = {
  onClear?: () => void;
  onSearchPress?: () => void;
  placeholder?: string;
  value: string;
} & Pick<TextInputProps, 'onChangeText' | 'onSubmitEditing'>;

const SearchIcon = ({
  color,
  size = 18,
}: {
  color: string;
  size?: number;
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
  >
    <Circle
      cx="11"
      cy="11"
      r="6.5"
      stroke={color}
      strokeWidth="1.8"
    />
    <Path
      d="M16 16L20 20"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  </Svg>
);

const ClearIcon = ({
  color,
  size = 16,
}: {
  color: string;
  size?: number;
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
  >
    <Line
      x1="7"
      y1="7"
      x2="17"
      y2="17"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
    <Line
      x1="17"
      y1="7"
      x2="7"
      y2="17"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  </Svg>
);

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      marginHorizontal: 16,
      minHeight: 62,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.background.surface,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.1,
      shadowRadius: 20,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 5,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 18,
      paddingRight: 12,
    },
    input: {
      flex: 1,
      paddingVertical: 16,
      fontFamily: FONTS.medium,
      fontSize: 15,
      color: colors.text.primary,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    clearButton: {
      width: 34,
      height: 34,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
      backgroundColor: colors.background.surfaceMuted,
    },
    searchButton: {
      width: 40,
      height: 40,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.brand.primary,
    },
  });

const SearchBar = forwardRef<TextInput, SearchBarProps>(
  (
    {
      onChangeText,
      onClear,
      onSearchPress,
      onSubmitEditing,
      placeholder = 'Search devotional songs',
      value,
    },
    ref,
  ) => {
    const { colors } = useAppTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const hasValue = value.trim().length > 0;

    return (
      <View style={styles.container}>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          placeholder={placeholder}
          placeholderTextColor={colors.text.muted}
          ref={ref}
          returnKeyType="search"
          selectionColor={colors.brand.primary}
          style={styles.input}
          value={value}
        />

        <View style={styles.actions}>
          {hasValue && onClear ? (
            <Pressable
              accessibilityRole="button"
              onPress={onClear}
              style={styles.clearButton}
            >
              <ClearIcon color={colors.text.secondary} />
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={onSearchPress}
            style={styles.searchButton}
          >
            <SearchIcon color={colors.common.white} />
          </Pressable>
        </View>
      </View>
    );
  },
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;
