import React from 'react';
import { ImageBackground, View } from 'react-native';
import styles from './styles';

const Splash = () => {
  return (
    <ImageBackground
      source={require('../../assets/images/getStarted-bg.jpg')}
      style={styles.container}
    >
      <View style={styles.overlay} />
    </ImageBackground>
  );
};

export default Splash;
