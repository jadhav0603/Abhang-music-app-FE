import { Dimensions, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors/colors';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },

  backgroundOrbTop: {
    position: 'absolute',
    top: -width * 0.35,
    right: -width * 0.2,
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: width * 0.375,
    backgroundColor: 'rgba(79,70,229,0.10)',
  },

  backgroundOrbBottom: {
    position: 'absolute',
    bottom: -width * 0.3,
    left: -width * 0.15,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(66,133,244,0.08)',
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: COLORS.shadow.base,
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
    borderRadius: 999,
    backgroundColor: 'rgba(79,70,229,0.12)',
  },

  badgeText: {
    color: COLORS.brand.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    color: COLORS.text.primary,
  },

  subtitle: {
    marginBottom: 24,
    color: COLORS.text.secondary,
    fontSize: 15,
    lineHeight: 22,
  },

  fieldGroup: {
    marginBottom: 14,
  },

  fieldLabel: {
    marginBottom: 8,
    marginLeft: 4,
    color: COLORS.text.tertiary,
    fontSize: 13,
    fontWeight: '700',
  },

  input: {
    backgroundColor: COLORS.background.surface,
    borderRadius: 18,
    paddingVertical: 17,
    paddingHorizontal: 18,
    fontSize: 15,
    color: COLORS.text.primary,
    borderWidth: 1,
    borderColor: COLORS.border.subtle,
    shadowColor: COLORS.shadow.base,
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },

  inputError: {
    borderColor: COLORS.status.error,
    shadowOpacity: 0,
    elevation: 0,
  },

  errorText: {
    marginTop: 8,
    marginLeft: 4,
    color: COLORS.status.error,
    fontSize: 13,
  },

  formErrorBox: {
    marginBottom: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(239,68,68,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.18)',
  },

  formError: {
    color: COLORS.status.error,
    fontSize: 14,
    textAlign: 'left',
  },

  buttonWrapper: {
    width: '100%',
  },

  // 🔥 FACEBOOK STYLE BUTTON
  primaryButton: {
    backgroundColor: '#1409e1', // Facebook Blue
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',

    // subtle shadow like Facebook
    shadowColor: '#1877F2',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonLoader: {
    marginRight: 10,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600', // Facebook style
  },

  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 18,
  },

  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border.subtle,
  },

  separatorText: {
    marginHorizontal: 12,
    color: COLORS.text.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  googleButton: {
    backgroundColor: COLORS.background.surface,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border.subtle,
    shadowColor: COLORS.shadow.base,
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  googleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  googleIconBadge: {
    width: 34,
    height: 34,
    marginRight: 12,
    borderRadius: 17,
    backgroundColor: COLORS.common.white,
    borderWidth: 1,
    borderColor: COLORS.border.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },

  googleIconLetter: {
    color: COLORS.brand.google,
    fontSize: 18,
    fontWeight: '800',
  },

  googleText: {
    color: COLORS.text.secondary,
    fontWeight: '600',
    fontSize: 15,
  },

  googleIconImage: {
    width: 20,
    height: 20,
    marginEnd: 10,
  },

  linkButton: {
    marginTop: 26,
    alignItems: 'center',
  },

  linkText: {
    color: COLORS.brand.primary,
    fontWeight: '600',
    fontSize: 14,
  },

  disabledButton: {
    opacity: 0.6,
  },
});

export default styles;
