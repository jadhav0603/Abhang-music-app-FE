import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { COLORS } from '../../constants/colors/colors';
import FONTS from '../../constants/fonts/font';

interface RatingModalProps {
  visible: boolean;
  onClose: () => void;
}

const RatingModal = ({ visible, onClose }: RatingModalProps) => {
  const handleRate = () => {
    Linking.openURL(
      'https://play.google.com/store/apps/details?id=com.nd.mp3bhajan',
    );
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: COLORS.overlay.modal,
        }}
      >
        <View
          style={{
            width: '85%',
            borderRadius: 20,
            padding: 24,
            backgroundColor: COLORS.background.surface,

            shadowColor: COLORS.shadow.base,
            shadowOpacity: 0.2,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 10 },
            elevation: 10,
          }}
        >
          {/* Title */}
          <Text
            style={{
              fontFamily: FONTS.bold,
              fontSize: 18,
              color: COLORS.text.primary,
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            Enjoying the app?
          </Text>

          {/* Subtitle */}
          <Text
            style={{
              fontFamily: FONTS.regular,
              fontSize: 14,
              color: COLORS.text.secondary,
              textAlign: 'center',
              marginBottom: 20,
            }}
          >
            Tap a star to rate it on Play Store
          </Text>

          {/* Stars (simple UI) */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginBottom: 24,
            }}
          >
            {['⭐', '⭐', '⭐', '⭐', '⭐'].map((star, index) => (
              <Text key={index} style={{ fontSize: 24, marginHorizontal: 4 }}>
                {star}
              </Text>
            ))}
          </View>

          {/* Buttons */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            {/* Later Button */}
            <TouchableOpacity
              onPress={onClose}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: COLORS.border.subtle,
                marginRight: 8,
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.medium,
                  color: COLORS.text.secondary,
                  fontSize: 14,
                }}
              >
                Later
              </Text>
            </TouchableOpacity>

            {/* Rate Now Button */}
            <TouchableOpacity
              onPress={handleRate}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 10,
                backgroundColor: 'black',
                marginLeft: 8,
                alignItems: 'center',

                shadowColor: COLORS.brand.primary,
                shadowOpacity: 0.3,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
                elevation: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.text.inverse,
                  fontSize: 14,
                }}
              >
                Rate Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RatingModal;