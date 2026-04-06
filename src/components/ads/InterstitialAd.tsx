import { useEffect, useMemo, useRef } from 'react';
import { useInterstitialAd } from 'react-native-google-mobile-ads';
import {
  getInterstitialAdUnitId,
  INTERSTITIAL_REQUEST_OPTIONS,
  InterstitialPlacement,
  IS_TEST_ADS_ENABLED,
} from '../../services/adService';

type InterstitialAdProps = {
  active: boolean;
  placement: InterstitialPlacement;
};

const InterstitialAd = ({ active, placement }: InterstitialAdProps) => {
  const unitId = useMemo(() => getInterstitialAdUnitId(), []);
  const hasShownForFocusRef = useRef(false);
  const { error, isClosed, isLoaded, isOpened, load, show } =
    useInterstitialAd(active ? unitId : null, INTERSTITIAL_REQUEST_OPTIONS);

  useEffect(() => {
    if (!active) {
      hasShownForFocusRef.current = false;
      return;
    }

    hasShownForFocusRef.current = false;
    load();
  }, [active, load]);

  useEffect(() => {
    if (!active || !isLoaded || hasShownForFocusRef.current) {
      return;
    }

    hasShownForFocusRef.current = true;
    console.log(
      `[AdMob Interstitial][${placement}] showing (${IS_TEST_ADS_ENABLED ? 'test' : 'live'} unit).`,
    );
    show();
  }, [active, isLoaded, placement, show]);

  useEffect(() => {
    if (error) {
      console.warn(
        `[AdMob Interstitial][${placement}] failed to load.`,
        error,
      );
    }
  }, [error, placement]);

  useEffect(() => {
    if (isOpened) {
      console.log(`[AdMob Interstitial][${placement}] opened.`);
    }
  }, [isOpened, placement]);

  useEffect(() => {
    if (isClosed) {
      console.log(`[AdMob Interstitial][${placement}] closed.`);
    }
  }, [isClosed, placement]);

  return null;
};

export default InterstitialAd;
