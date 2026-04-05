import React, { useEffect, useMemo, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AbhangCard from '../../components/abhang/AbhangCard';
import CategoryTabs from '../../components/abhang/CategoryTabs';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAbhang } from '../../hooks/useAbhang';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { AbhangSong } from '../../services/abhangService';
import { normalizeSong } from '../../services/songTypes';
import { createStyles } from './styles';

const GRID_ICON = '▦';
const LIST_ICON = '▭';

const AbhangScreen = () => {
  const { colors } = useAppTheme();
  const { play } = useAudioPlayer();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    loading,
    error,
    categories,
    selectedCategory,
    filteredSongs,
    isGrid,
    toggleLayout,
    setSelectedCategory,
  } = useAbhang();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleSongPress = React.useCallback(
    (song: AbhangSong) => {
      play(normalizeSong(song)).catch(() => undefined);
    },
    [play],
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.brand.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Unable to load Abhang songs</Text>
        <Text style={styles.emptySubtitle}>{error}</Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Abhang</Text>
          <Text style={styles.subtitle}>Devotional songs by category</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleLayout}
          style={styles.toggleButton}
        >
          <Text style={styles.toggleIcon}>{isGrid ? GRID_ICON : LIST_ICON}</Text>
          <Text style={styles.toggleLabel}>
            {isGrid ? 'Grid View' : 'List View'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        key={isGrid ? 'grid' : 'list'}
        columnWrapperStyle={isGrid ? styles.columnWrapper : undefined}
        contentContainerStyle={styles.listContent}
        data={filteredSongs}
        keyExtractor={item => item.song_id.toString()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No abhang songs available</Text>
            <Text style={styles.emptySubtitle}>
              Change the category or toggle the layout to browse more devotional
              songs.
            </Text>
          </View>
        }
        ListFooterComponent={<View style={styles.listFooter} />}
        ListHeaderComponent={
          <CategoryTabs
            activeCategory={selectedCategory}
            categories={categories}
            onSelectCategory={setSelectedCategory}
          />
        }
        ListHeaderComponentStyle={styles.listHeader}
        numColumns={isGrid ? 2 : 1}
        renderItem={({ item }) => (
          <AbhangCard isGrid={isGrid} onPress={handleSongPress} song={item} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </Animated.View>
  );
};

export default AbhangScreen;
