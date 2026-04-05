import { StyleSheet, Dimensions } from 'react-native'
import { COLORS } from '../../constants/colors/colors'

const { width, height } = Dimensions.get('window')

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    justifyContent: 'center'
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay.getStarted
  },

  content: {
    flex: 1,
    gap: 140,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: height * 0.1,
    paddingHorizontal: width * 0.08
  },

  title: {
    fontSize: width * 0.10,
    fontFamily: 'Poppins-Bold',
    display: 'flex',
    alignItems: 'center',
    textAlign: 'center',
    color: COLORS.text.inverse,
    fontWeight: '700',
    marginBottom: height * 0.02
  },

  subtitle: {
    fontSize: width * 0.045,
    color: COLORS.text.softInverse,
    textAlign: 'center',
    marginBottom: height * 0.08
  },

  buttonWrapper: {
    width: '100%',
    alignItems: 'center'
  },

  button: {
    width: '80%',
    paddingVertical: height * 0.018,
    borderRadius: 30,
    backgroundColor: COLORS.overlay.glass, // transparent glass effect
    borderWidth: 1,
    borderColor: COLORS.border.glass,
    alignItems: 'center',

  },

  buttonText: {
    color: COLORS.text.inverse,
    fontSize: width * 0.045,
    fontWeight: '600'
  }
})

export default styles
