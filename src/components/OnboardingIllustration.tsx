import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { images } from '../assets/images';
import { FIGMA_FRAME, useResponsive } from '../utils/responsive';

const ILLUSTRATION = {
  width: 501.31,
  height: 577,
  top: 108,
  leftOffset: 3,
  statusBarHeight: 54,
  widthBleed: 1.025,
};

export function OnboardingIllustration() {
  const { width } = useResponsive();
  const scale = width / FIGMA_FRAME.width;

  const imageWidth = ILLUSTRATION.width * scale * ILLUSTRATION.widthBleed;
  const imageHeight = ILLUSTRATION.height * scale * ILLUSTRATION.widthBleed;
  const top = (ILLUSTRATION.top - ILLUSTRATION.statusBarHeight) * scale;
  const left = width / 2 - imageWidth / 2 - ILLUSTRATION.leftOffset * scale;

  return (
    <View style={styles.container}>
      <Image
        source={images.onboardingIllustration}
        style={{
          position: 'absolute',
          top,
          left,
          width: imageWidth,
          height: imageHeight,
        }}
        resizeMode="contain"
        accessibilityLabel="Person on a rocket illustration"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    minHeight: 0,
    overflow: 'hidden',
  },
});
