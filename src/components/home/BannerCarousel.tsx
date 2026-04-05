import React, { useEffect, useMemo, useRef } from 'react';
import {
  FlatList,
  Image,
  ListRenderItemInfo,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { AppColors } from '../../constants/colors/colors';
import { useAppTheme } from '../../hooks/useAppTheme';

const banners = [
  require('../../assets/images/getStarted-bg.jpg'),
  require('../../assets/images/login-bg.jpg'),
];

const createStyles = (colors: AppColors, width: number) =>
  StyleSheet.create({
    carousel: {
      marginTop: 8,
    },
    contentContainer: {
      paddingHorizontal: 0,
    },
    slideShell: {
      width,
      paddingHorizontal: 16,
    },
    slideCard: {
      borderRadius: 28,
      overflow: 'hidden',
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.12,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 5,
    },
    image: {
      width: '100%',
      height: 190,
    },
  });

const BannerCarousel = () => {
  const flatListRef = useRef<FlatList<number>>(null);
  const indexRef = useRef(0);
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors, width), [colors, width]);

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % banners.length;
      flatListRef.current?.scrollToIndex({
        index: indexRef.current,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const renderItem = ({ item }: ListRenderItemInfo<number>) => (
    <View style={styles.slideShell}>
      <View style={styles.slideCard}>
        <Image
          source={item}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </View>
  );

  return (
    <FlatList
      ref={flatListRef}
      data={banners}
      contentContainerStyle={styles.contentContainer}
      getItemLayout={(_, index) => ({
        index,
        length: width,
        offset: width * index,
      })}
      horizontal
      pagingEnabled
      renderItem={renderItem}
      keyExtractor={(_, i) => i.toString()}
      showsHorizontalScrollIndicator={false}
      style={styles.carousel}
    />
  );
};

export default BannerCarousel;
