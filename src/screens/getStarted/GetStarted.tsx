import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  ImageBackground,
  Text,
  View,
} from 'react-native';
import PremiumSwipeButton from '../../components/swipeButton/PremiumSwipeButton';
import { setFirstLaunchDone } from '../../utils/storage';
import styles from './styles';

const { width } = Dimensions.get('window');

type GetStartedProps = {
  navigation: {
    replace: (screen: string) => void;
  };
  onFinished?: () => void;
};

const GetStarted = ({ navigation, onFinished }: GetStartedProps) => {
  const slideAnim = useRef(new Animated.Value(-width)).current;

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  const handleStart = async () => {
    await setFirstLaunchDone();
    onFinished?.();
    navigation.replace('Login');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/getStarted-bg.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <View style={styles.content}>
        <View>
          <Text style={styles.title}>Abhang Bhakti</Text>
          <Text style={styles.subtitle}>
            Experience divine devotional music
          </Text>
        </View>

        <Animated.View
          style={[
            styles.buttonWrapper,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <PremiumSwipeButton onSwipeSuccess={handleStart} />
        </Animated.View>
      </View>
    </ImageBackground>
  );
};

export default GetStarted;
