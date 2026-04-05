import React, { useEffect, useRef } from 'react';
import { Dimensions, Animated } from 'react-native';
import Svg, { Line } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

const AnimatedLine = Animated.createAnimatedComponent(Line);

const FloatingLines = () => {
  const translateY = useRef(new Animated.Value(-height)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateY, {
        toValue: height,
        duration: 6000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  return (
    <Svg
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
      }}
    >
      {[...Array(10)].map((_, i) => {
  const speed = 4000 + i * 500;

  const animatedValue = new Animated.Value(-height);

  Animated.loop(
    Animated.timing(animatedValue, {
      toValue: height,
      duration: speed,
      useNativeDriver: true,
    })
  ).start();

  return (
    <AnimatedLine
      key={i}
      x1={(i + 1) * (width / 10)}
      x2={(i + 1) * (width / 10) + 30}
      y1={animatedValue}
      y2={Animated.add(animatedValue, 200)}
      stroke="rgba(147,197,253,0.15)"
      strokeWidth="1.5"
    />
  );
})}
    </Svg>
  );
};

export default FloatingLines;