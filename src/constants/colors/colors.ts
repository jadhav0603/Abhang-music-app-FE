const PALETTE = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#FDFDFD',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1E293B',
  gray850: '#172033',
  gray900: '#0F172A',
  slate50: '#F8FAFC',
  slate100: '#E5E7EB',
  slate800: '#1E293B',
  slate900: '#192F6A',
  slate950: '#020617',
  indigo500: '#6366F1',
  indigo600: '#4F46E5',
  blue500: '#4285F4',
  blue700: '#3B5998',
  blue800: '#4C669F',
  orange400: '#FF7E5F',
  orange500: '#FF7A00',
  amber300: '#FEB47B',
} as const;

const LIGHT_OVERLAY = {
  modal: 'rgba(15,23,42,0.5)',
  splash: 'rgba(0,0,0,0.45)',
  getStarted: 'rgba(0,0,0,0.4)',
  tabBar: 'rgba(20,20,20,0.9)',
  activeTab: 'rgba(255,255,255,0.1)',
  glass: 'rgba(255,255,255,0.2)',
  glassBorder: 'rgba(255,255,255,0.4)',
} as const;

const DARK_OVERLAY = {
  modal: 'rgba(2,6,23,0.72)',
  splash: 'rgba(0,0,0,0.55)',
  getStarted: 'rgba(15,23,42,0.5)',
  tabBar: 'rgba(2,6,23,0.92)',
  activeTab: 'rgba(129,140,248,0.16)',
  glass: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.18)',
} as const;

const STATUS = {
  success: 'rgba(34,197,94,0.92)',
  error: 'rgba(239,68,68,0.92)',
  info: 'rgba(59,130,246,0.92)',
} as const;

const LIGHT_COLORS = {
  palette: PALETTE,
  brand: {
    primary: PALETTE.indigo600,
    primaryDark: PALETTE.slate900,
    google: PALETTE.blue500,
    facebook: PALETTE.blue700,
  },
  background: {
    app: PALETTE.slate50,
    screen: PALETTE.gray50,
    surface: PALETTE.white,
    surfaceMuted: PALETTE.gray100,
    dark: PALETTE.slate950,
    darkElevated: PALETTE.slate800,
  },
  text: {
    primary: PALETTE.gray900,
    secondary: PALETTE.gray700,
    tertiary: PALETTE.gray800,
    heading: PALETTE.gray850,
    muted: PALETTE.gray500,
    subtle: PALETTE.gray600,
    inverse: PALETTE.white,
    softInverse: PALETTE.gray200,
    tabInactive: PALETTE.gray400,
  },
  border: {
    subtle: PALETTE.slate100,
    default: PALETTE.gray300,
    glass: LIGHT_OVERLAY.glassBorder,
  },
  shadow: {
    base: PALETTE.black,
    primary: PALETTE.indigo600,
  },
  overlay: LIGHT_OVERLAY,
  status: STATUS,
  gradients: {
    authButton: [PALETTE.blue800, PALETTE.blue700, PALETTE.slate900],
    swipeTrack: [PALETTE.orange400, PALETTE.amber300],
    swipeSlider: [PALETTE.white, PALETTE.gray100],
    profileHero: ['#EEF2FF', '#F8FAFC'],
    profileAvatar: [PALETTE.indigo600, '#7C3AED'],
  },
  common: {
    white: PALETTE.white,
    black: PALETTE.black,
  },
  primary: PALETTE.orange500,
  secondary: '#FFA94D',
  card: '#1C1C1E',
  subText: '#A1A1A1',
  gray: '#8E8E93',
  success: '#4CAF50',
  error: '#FF3B30',
  warning: '#FFC107',
} as const;

const DARK_COLORS = {
  palette: PALETTE,
  brand: {
    primary: '#818CF8',
    primaryDark: '#312E81',
    google: PALETTE.blue500,
    facebook: PALETTE.blue700,
  },
  background: {
    app: PALETTE.slate950,
    screen: '#081120',
    surface: '#0F172A',
    surfaceMuted: '#162033',
    dark: PALETTE.slate950,
    darkElevated: '#1E293B',
  },
  text: {
    primary: '#F8FAFC',
    secondary: '#CBD5E1',
    tertiary: '#E2E8F0',
    heading: PALETTE.white,
    muted: '#94A3B8',
    subtle: '#CBD5E1',
    inverse: PALETTE.white,
    softInverse: '#E2E8F0',
    tabInactive: '#94A3B8',
  },
  border: {
    subtle: '#223149',
    default: '#334155',
    glass: DARK_OVERLAY.glassBorder,
  },
  shadow: {
    base: PALETTE.black,
    primary: '#818CF8',
  },
  overlay: DARK_OVERLAY,
  status: STATUS,
  gradients: {
    authButton: ['#1E3A8A', '#1D4ED8', '#0F172A'],
    swipeTrack: ['#FB923C', '#F59E0B'],
    swipeSlider: ['#1F2937', '#334155'],
    profileHero: ['#172554', '#0F172A'],
    profileAvatar: ['#818CF8', '#4F46E5'],
  },
  common: {
    white: PALETTE.white,
    black: PALETTE.black,
  },
  primary: '#FF9B45',
  secondary: '#FFC57A',
  card: '#111827',
  subText: '#94A3B8',
  gray: '#64748B',
  success: '#4ADE80',
  error: '#F87171',
  warning: '#FBBF24',
} as const;

export const COLOR_SCHEMES = {
  light: LIGHT_COLORS,
  dark: DARK_COLORS,
} as const;

export const COLORS = COLOR_SCHEMES.light;

export type ColorScheme = keyof typeof COLOR_SCHEMES;
export type AppColors = (typeof COLOR_SCHEMES)[ColorScheme];
