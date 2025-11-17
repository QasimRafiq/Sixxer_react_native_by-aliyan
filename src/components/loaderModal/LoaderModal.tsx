import React from 'react';
import { View, StyleSheet } from 'react-native';
import LoaderKit from 'react-native-loader-kit';
import { colors } from '../../constants/colors';

interface LoadingModalProps {
  loadinModal: boolean;
  name?: string;
  color?: string;
  size?: number;
}

const LoadingModal: React.FC<LoadingModalProps> = ({ 
  loadinModal, 
  name = 'BallBeat', 
  color = colors.secondaryColor, 
  size = 50 
}) => {
  if (!loadinModal) return null;

  return (
    <View style={styles.loaderContainer}>
      <LoaderKit
        style={{ width: size, height: size }}
        name={name}
        color={color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: colors.loaderModalBackground,
  },
});

export default LoadingModal;
