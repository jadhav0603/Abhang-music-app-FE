import React from 'react';
import { View } from 'react-native';

const SkeletonLoader = () => {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ height: 180, backgroundColor: '#ccc', borderRadius: 12 }} />
      <View style={{ height: 20, marginTop: 20, backgroundColor: '#ccc' }} />
    </View>
  );
};

export default SkeletonLoader;