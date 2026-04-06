import { useEffect, useMemo, useRef } from 'react';
import { useInterstitialAd } from 'react-native-google-mobile-ads';
import {
  getInterstitialAdUnitId,
  INTERSTITIAL_REQUEST_OPTIONS,
  InterstitialPlacement,
} from '../../services/adService';

type InterstitialAdProps = {
  active: boolean;
  placement: InterstitialPlacement;
};

const InterstitialAd = ({ active }: InterstitialAdProps) => {
  const unitId = useMemo(() => getInterstitialAdUnitId(), []);
  const hasShownForFocusRef = useRef(false);
  const { isLoaded, load, show } = useInterstitialAd(
    active ? unitId : null,
    INTERSTITIAL_REQUEST_OPTIONS,
  );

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
    show();
  }, [active, isLoaded, show]);

  return null;
};

export default InterstitialAd;
