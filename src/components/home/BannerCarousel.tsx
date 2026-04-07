import React, { useEffect, useMemo, useRef } from 'react';
import {
  FlatList,
  Image,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import { useAppTheme } from '../../hooks/useAppTheme';

type BannerItem = {
  id: string;
  image: number;
  subtitle: string;
  title: string;
};

const withOpacity = (color: string, opacity: number) => {
  const normalizedColor = color.replace('#', '');

  if (normalizedColor.length !== 6) {
    return color;
  }

  const red = Number.parseInt(normalizedColor.slice(0, 2), 16);
  const green = Number.parseInt(normalizedColor.slice(2, 4), 16);
  const blue = Number.parseInt(normalizedColor.slice(4, 6), 16);

  return `rgba(${red},${green},${blue},${opacity})`;
};

const banners: BannerItem[] = [
  {
    id: 'devotion',
    image: require('../../assets/images/getStarted-bg.jpg'),
    title: 'Sacred Mornings',
    subtitle: 'Start your listening with calm chants and timeless devotion.',
  },
  {
    id: 'rhythm',
    image: require('../../assets/images/login-bg.jpg'),
    title: 'Fresh Discoveries',
    subtitle: 'Move between bhajans, abhang, and soulful daily favourites.',
  },
];

const createStyles = (colors: AppColors, width: number) =>
  StyleSheet.create({
    carousel: {
      marginTop: 4,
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
      shadowRadius: 20,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      elevation: 5,
    },
    image: {
      width: '100%',
      height: 198,
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'flex-end',
      paddingHorizontal: 20,
      paddingVertical: 18,
    },
    eyebrow: {
      alignSelf: 'flex-start',
      marginBottom: 10,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: withOpacity(colors.background.surface, 0.18),
      borderWidth: 1,
      borderColor: colors.border.glass,
      fontFamily: FONTS.medium,
      fontSize: 11,
      color: colors.text.inverse,
      textTransform: 'uppercase',
      letterSpacing: 0.9,
    },
    title: {
      fontFamily: FONTS.display,
      fontSize: 24,
      color: colors.text.inverse,
    },
    subtitle: {
      marginTop: 6,
      fontFamily: FONTS.medium,
      fontSize: 13,
      lineHeight: 20,
      color: colors.text.softInverse,
    },
  });

const BannerCarousel = () => {
  const flatListRef = useRef<FlatList<BannerItem>>(null);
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

  const renderItem = ({ item }: ListRenderItemInfo<BannerItem>) => (
    <View style={styles.slideShell}>
      <View style={styles.slideCard}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
        <LinearGradient
          colors={[
            withOpacity(colors.common.black, 0),
            withOpacity(colors.common.black, 0.15),
            colors.overlay.modal,
          ]}
          style={styles.overlay}
        >
          <Text style={styles.eyebrow}>Curated for today</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </LinearGradient>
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
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
      style={styles.carousel}
    />
  );
};

export default BannerCarousel;
