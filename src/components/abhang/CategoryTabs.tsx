import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { AbhangCategory } from '../../services/abhangService';
import { createCategoryStyles } from './styles';

interface CategoryTabsProps {
  categories: AbhangCategory[];
  activeCategory: AbhangCategory;
  onSelectCategory: (category: AbhangCategory) => void;
}

const CategoryTabs = ({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryTabsProps) => {
  const { colors } = useAppTheme();
  const categoryStyles = useMemo(() => createCategoryStyles(colors), [colors]);
  const activeIndex = categories.indexOf(activeCategory);
  const animation = useRef(new Animated.Value(activeIndex)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: activeIndex,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [activeIndex, animation]);

  return (
    <View style={categoryStyles.container}>
      {categories.map((category, index) => {
        const isActive = category === activeCategory;
        const scale = animation.interpolate({
          inputRange: [index - 1, index, index + 1],
          outputRange: [0.95, 1.05, 0.95],
          extrapolate: 'clamp',
        });

        return (
          <TouchableOpacity
            key={category}
            activeOpacity={0.8}
            onPress={() => onSelectCategory(category)}
            style={[
              categoryStyles.tab,
              isActive && categoryStyles.tabActive,
            ]}
          >
            <Animated.View style={[categoryStyles.tabInner, { transform: [{ scale }] }]}> 
              <Text
                style={[
                  categoryStyles.tabLabel,
                  isActive && categoryStyles.tabLabelActive,
                ]}
              >
                {category}
              </Text>
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CategoryTabs;
