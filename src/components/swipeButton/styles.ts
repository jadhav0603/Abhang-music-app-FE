import { StyleSheet, Dimensions } from 'react-native'
import { COLORS } from '../../constants/colors/colors'

const { width, height } = Dimensions.get('window')

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: height * 0.05
  },

  track: {
    width: width * 0.85,
    height: 70,
    borderRadius: 40,
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 10
  },

  text: {
    position: 'absolute',
    alignSelf: 'center',
    color: COLORS.text.inverse,
    fontSize: width * 0.045,
    fontWeight: '600'
  },

  slider: {
    width: 65,
    height: 65,
    borderRadius: 35,
    position: 'absolute',
    left: 3,
    top: 2,
    elevation: 8
  },

  sliderInner: {
    flex: 1,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center'
  },

  icon: {
    fontSize: 22,
    color: COLORS.text.tertiary
  }
})

export default styles
