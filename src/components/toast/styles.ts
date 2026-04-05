import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors/colors';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    top: '5%',
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    zIndex: 999,
    elevation: 10,

    // Glass effect feel
    shadowColor: COLORS.shadow.base,
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  text: {
    color: COLORS.text.inverse,
    fontSize: 14,
    fontWeight: '600',
  },
});
