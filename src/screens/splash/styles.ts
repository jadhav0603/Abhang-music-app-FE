import { StyleSheet, Dimensions } from 'react-native'
import { COLORS } from '../../constants/colors/colors'

const { width, height } = Dimensions.get('window')

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center'
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay.splash // dark devotional overlay
  }
})

export default styles
