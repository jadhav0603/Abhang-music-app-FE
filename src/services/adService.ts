import mobileAds, {
  MaxAdContentRating,
  TestIds,
} from 'react-native-google-mobile-ads';

export type BannerPlacement = 'home' | 'abhang' | 'songs';
export type InterstitialPlacement = 'profile';

export const ADMOB_APP_IDS = {
  android: 'ca-app-pub-4990566082385266~3709992985',
  iosTest: 'ca-app-pub-3940256099942544~1458002511',
} as const;

const ADMOB_BANNER_UNIT_ID = 'ca-app-pub-4990566082385266/6877812881';
const ADMOB_INTERSTITIAL_UNIT_ID = 'ca-app-pub-4990566082385266/7424607797';

export const IS_TEST_ADS_ENABLED = __DEV__;

export const BANNER_REQUEST_OPTIONS = {
  requestNonPersonalizedAdsOnly: true,
} as const;

export const INTERSTITIAL_REQUEST_OPTIONS = {
  requestNonPersonalizedAdsOnly: true,
} as const;

let initializationPromise: Promise<void> | null = null;

export const getBannerAdUnitId = () => {
  return IS_TEST_ADS_ENABLED
    ? TestIds.ADAPTIVE_BANNER
    : ADMOB_BANNER_UNIT_ID;
};

export const getInterstitialAdUnitId = () => {
  return IS_TEST_ADS_ENABLED
    ? TestIds.INTERSTITIAL
    : ADMOB_INTERSTITIAL_UNIT_ID;
};

export const initializeAds = async () => {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    await mobileAds().setRequestConfiguration({
      maxAdContentRating: MaxAdContentRating.PG,
      tagForChildDirectedTreatment: false,
      tagForUnderAgeOfConsent: false,
    });

    await mobileAds().initialize();
  })();

  return initializationPromise;
};
