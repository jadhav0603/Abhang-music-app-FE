import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';
import { SongCategory } from '../../services/SongCategory';
import { useI18n } from '../../utils/i18n';

interface CategorySwitcherProps {
  categories: SongCategory[];
  activeCategory: SongCategory;
  onSelectCategory: (category: SongCategory) => void;
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    wrapper: {
      marginTop: 12,
    },
    list: {
      paddingRight: 8,
    },
    tab: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 24,
      marginRight: 10,
      backgroundColor: colors.background.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    tabActive: {
      backgroundColor: colors.brand.primary,
      borderColor: colors.brand.primary,
    },
    label: {
      fontSize: 13,
      color: colors.text.secondary,
    },
    labelActive: {
      color: colors.common.white,
      fontWeight: '700',
    },
  });

const CategorySwitcher = ({
  categories,
  activeCategory,
  onSelectCategory,
}: CategorySwitcherProps) => {
  const { colors } = useAppTheme();
  const { t } = useI18n();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const getCategoryLabel = useCallback(
    (category: SongCategory) => {
      return category === 'Liked Songs' ? t('favouritesSection') : category;
    },
    [t],
  );

  const renderCategory = useCallback(
    ({ item }: { item: SongCategory }) => {
      const selected = item === activeCategory;

      return (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSelectCategory(item)}
          style={[
            styles.tab,
            selected && styles.tabActive,
          ]}
        >
          <Text
            style={[
              styles.label,
              selected && styles.labelActive,
            ]}
          >
            {getCategoryLabel(item)}
          </Text>
        </TouchableOpacity>
      );
    },
    [activeCategory, getCategoryLabel, onSelectCategory, styles],
  );

  return (
    <View style={styles.wrapper}>
      <FlatList
        contentContainerStyle={styles.list}
        data={categories}
        horizontal
        keyExtractor={item => item}
        renderItem={renderCategory}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default React.memo(CategorySwitcher);
