import React, { useCallback, useMemo, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  BannerAd as GoogleBannerAd,
  BannerAdSize,
} from 'react-native-google-mobile-ads';
import { AppColors } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';
import {
  BannerPlacement,
  BANNER_REQUEST_OPTIONS,
  getBannerAdUnitId,
  IS_TEST_ADS_ENABLED,
} from '../../services/adService';
import { useAppTheme } from '../../hooks/useAppTheme';

type BannerAdProps = {
  placement: BannerPlacement;
  style?: StyleProp<ViewStyle>;
};

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      gap: 10,
      borderRadius: 22,
      paddingHorizontal: 14,
      paddingVertical: 10,
      backgroundColor: colors.background.surface,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      shadowColor: colors.shadow.base,
      shadowOpacity: 0.1,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 4,
    },
    fallbackCopy: {
      color: colors.text.secondary,
      fontFamily: FONTS.regular,
      fontSize: 13,
      lineHeight: 20,
    },
    fallbackWrap: {
      gap: 6,
      paddingTop: 4,
    },
    frame: {
      minHeight: 58,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 18,
      overflow: 'hidden',
      backgroundColor: colors.background.surfaceMuted,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    metaText: {
      color: colors.text.heading,
      fontFamily: FONTS.medium,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
    },
    modePill: {
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 4,
      backgroundColor: colors.brand.primary,
    },
    modePillText: {
      color: colors.text.inverse,
      fontFamily: FONTS.medium,
      fontSize: 11,
    },
  });

const BannerAd = ({ placement, style }: BannerAdProps) => {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [hasFailedToLoad, setHasFailedToLoad] = useState(false);
  const unitId = getBannerAdUnitId();

  const handleAdLoaded = useCallback(() => {
    setHasFailedToLoad(false);
    console.log(`[AdMob Banner][${placement}] loaded (${unitId}).`);
  }, [placement, unitId]);

  const handleAdFailedToLoad = useCallback(
    (error: Error) => {
      setHasFailedToLoad(true);
      console.warn(`[AdMob Banner][${placement}] failed to load.`, error);
    },
    [placement],
  );

  return (
    <View style={[styles.card, style]}>
      <View style={styles.metaRow}>
        <Text style={styles.metaText}>Sponsored</Text>
        <View style={styles.modePill}>
          <Text style={styles.modePillText}>
            {IS_TEST_ADS_ENABLED ? 'Test Ad' : 'Live Ad'}
          </Text>
        </View>
      </View>

      <View style={styles.frame}>
        <GoogleBannerAd
          key={`${placement}-${unitId}`}
          unitId={unitId}
          size={BannerAdSize.BANNER}
          requestOptions={BANNER_REQUEST_OPTIONS}
          onAdLoaded={handleAdLoaded}
          onAdFailedToLoad={handleAdFailedToLoad}
        />
      </View>

      {hasFailedToLoad ? (
        <View style={styles.fallbackWrap}>
          <Text style={styles.fallbackCopy}>
            Banner ad unavailable right now for {placement}.
          </Text>
          <Text style={styles.fallbackCopy}>
            Check internet, confirm the ad unit ID, and keep test ads enabled in
            development.
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default BannerAd;
