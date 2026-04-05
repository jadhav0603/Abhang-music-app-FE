import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import ProfileIcon, { ProfileIconName } from './ProfileIcons';

type SettingsItemType = 'link' | 'toggle';
type SettingsItemVariant = 'default' | 'danger';

export type SettingsItemProps = {
  icon: ProfileIconName;
  id: string;
  isLast?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  showChevron?: boolean;
  subtitle?: string;
  title: string;
  toggleValue?: boolean;
  type?: SettingsItemType;
  value?: string;
  variant?: SettingsItemVariant;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingHorizontal: 16,
      paddingVertical: 16,
    },
    rowDivider: {
      borderBottomWidth: 1,
      borderBottomColor: colors.border.subtle,
    },
    rowPressed: {
      backgroundColor: colors.background.surface,
    },
    iconWrapper: {
      width: 44,
      height: 44,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    iconWrapperDanger: {
      backgroundColor: colors.background.surfaceMuted,
      borderColor: 'rgba(239,68,68,0.18)',
    },
    copy: {
      flex: 1,
      gap: 4,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text.heading,
    },
    titleDanger: {
      color: colors.status.error,
    },
    subtitle: {
      fontSize: 13,
      lineHeight: 18,
      color: colors.text.secondary,
    },
    trailing: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    value: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.brand.primary,
    },
    valueDanger: {
      color: colors.status.error,
    },
  });

const SettingsItem = ({
  icon,
  isLast = false,
  onPress,
  onToggle,
  showChevron,
  subtitle,
  title,
  toggleValue = false,
  type = 'link',
  value,
  variant = 'default',
}: SettingsItemProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const switchTrackColors = useMemo(
    () => ({
      false: colors.border.default,
      true: colors.brand.primary,
    }),
    [colors],
  );
  const isToggle = type === 'toggle' && typeof onToggle === 'function';
  const shouldShowChevron = showChevron ?? !isToggle;
  const iconColor =
    variant === 'danger' ? colors.status.error : colors.brand.primary;

  const handlePress = () => {
    if (isToggle && onToggle) {
      onToggle(!toggleValue);
      return;
    }

    onPress?.();
  };

  return (
    <Pressable
      disabled={!onPress && !isToggle}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.row,
        !isLast && styles.rowDivider,
        pressed && styles.rowPressed,
      ]}
    >
      <View
        style={[
          styles.iconWrapper,
          variant === 'danger' && styles.iconWrapperDanger,
        ]}
      >
        <ProfileIcon color={iconColor} name={icon} />
      </View>

      <View style={styles.copy}>
        <Text style={[styles.title, variant === 'danger' && styles.titleDanger]}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.trailing}>
        {value ? (
          <Text style={[styles.value, variant === 'danger' && styles.valueDanger]}>
            {value}
          </Text>
        ) : null}

        {isToggle ? (
          <Switch
            onValueChange={nextValue => onToggle?.(nextValue)}
            thumbColor={colors.common.white}
            trackColor={switchTrackColors}
            value={toggleValue}
          />
        ) : null}

        {!isToggle && shouldShowChevron ? (
          <ProfileIcon
            color={variant === 'danger' ? colors.status.error : colors.text.muted}
            name="chevronRight"
            size={18}
          />
        ) : null}
      </View>
    </Pressable>
  );
};

export default SettingsItem;
