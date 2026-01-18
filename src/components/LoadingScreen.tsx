import { ActivityIndicator, View, ViewStyle } from 'react-native';
import React, { FC } from 'react';

interface LoadingProps {
  styles?: ViewStyle;
}

const LoadingScreenComponent: FC<LoadingProps> = ({ styles }) => (
  <View
    style={{
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.0)',
      flex: 1,
      ...styles,
    }}
  >
    <ActivityIndicator size="large" />
  </View>
);

export default LoadingScreenComponent;
