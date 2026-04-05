import React, { useRef } from 'react'
import {
  View,
  Text,
  Animated,
  PanResponder,
  Dimensions
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { COLORS } from '../../constants/colors/colors'
import styles from './styles'

const { width } = Dimensions.get('window')

const BUTTON_WIDTH = width * 0.85
const SLIDER_SIZE = 65

type Props = {
  onSwipeSuccess: () => void
}

const PremiumSwipeButton: React.FC<Props> = ({ onSwipeSuccess }) => {
  const pan = useRef(new Animated.Value(0)).current
  const textOpacity = useRef(new Animated.Value(1)).current

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,

      onPanResponderMove: (_, gesture) => {
        if (gesture.dx > 0 && gesture.dx <= BUTTON_WIDTH - SLIDER_SIZE) {
          pan.setValue(gesture.dx)

          // Fade text while sliding
          textOpacity.setValue(1 - gesture.dx / BUTTON_WIDTH)
        }
      },

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > BUTTON_WIDTH * 0.7) {
          Animated.timing(pan, {
            toValue: BUTTON_WIDTH - SLIDER_SIZE,
            duration: 200,
            useNativeDriver: false
          }).start(() => {
            onSwipeSuccess()
          })
        } else {
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false
          }).start()

          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: false
          }).start()
        }
      }
    })
  ).current

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[...COLORS.gradients.swipeTrack]}
        style={styles.track}
      >
        <Animated.Text style={[styles.text, { opacity: textOpacity }]}>
          Swipe to Begin
        </Animated.Text>

        <Animated.View
          style={[
            styles.slider,
            {
              transform: [{ translateX: pan }]
            }
          ]}
          {...panResponder.panHandlers}
        >
          <LinearGradient
            colors={[...COLORS.gradients.swipeSlider]}
            style={styles.sliderInner}
          >
            <Text style={styles.icon}>➜</Text>
          </LinearGradient>
        </Animated.View>
      </LinearGradient>
    </View>
  )
}

export default PremiumSwipeButton
