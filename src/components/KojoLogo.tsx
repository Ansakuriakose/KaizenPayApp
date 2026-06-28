import React from 'react';
import {Image, StyleSheet, Text, View, ViewStyle} from 'react-native';
import {images} from '../assets/images';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type KojoLogoProps = {
  style?: ViewStyle;
};

export function KojoLogo({style}: KojoLogoProps) {
  const {rs} = useResponsive();

  return (
    <View style={[styles.container, {gap: rs(12), width: rs(163)}, style]}>
      <Image
        source={images.kojoLogo}
        style={{width: rs(163), height: rs(86)}}
        resizeMode="contain"
        accessibilityLabel="KOJO logo"
      />
      <Text
        style={[
          styles.tagline,
          {
            fontSize: rs(24),
            lineHeight: rs(22),
          },
        ]}>
        Ally in Debt
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
  },
  tagline: {
    color: colors.primary,
    fontWeight: '400',
    textAlign: 'center',
    width: '100%',
  },
});
