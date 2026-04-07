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

const SearchIcon = ({ color, size = 18 }: { color: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="6.5" stroke={color} strokeWidth="1.8" />
    <Path
      d="M16 16L20 20"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  </Svg>
);

const ClearIcon = ({ color, size = 16 }: { color: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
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

const FilterIcon = ({ color, size = 18 }: { color: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line
      x1="5"
      y1="7"
      x2="19"
      y2="7"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
    <Line
      x1="5"
      y1="17"
      x2="19"
      y2="17"
      stroke={color}
      strokeLinecap="round"
      strokeWidth="1.8"
    />
    <Circle cx="9" cy="7" r="2.2" fill={color} />
    <Circle cx="15" cy="17" r="2.2" fill={color} />
  </Svg>
);

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      minHeight: 64,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.background.surface,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.08,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 5,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 14,
      paddingRight: 12,
    },
    leadingIconShell: {
      width: 38,
      height: 38,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
      marginRight: 10,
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
      gap: 8,
    },
    clearButton: {
      width: 36,
      height: 36,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surfaceMuted,
    },
    filterButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.brand.primary,
      shadowColor: colors.shadow.primary,
      shadowOpacity: 0.18,
      shadowRadius: 10,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      elevation: 4,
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
        <View style={styles.leadingIconShell}>
          <SearchIcon color={colors.text.secondary} />
        </View>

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
            style={styles.filterButton}
          >
            <FilterIcon color={colors.common.white} />
          </Pressable>
        </View>
      </View>
    );
  },
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;
