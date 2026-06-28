import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type QuickActionButtonProps = {
  image: ImageSourcePropType;
  label: string;
  backgroundColor: string;
  onPress: () => void;
};

export function QuickActionButton({
  image,
  label,
  backgroundColor,
  onPress,
}: QuickActionButtonProps) {
  const {rs} = useResponsive();
  const containerSize = rs(44);
  const iconSize = rs(22);

  return (
    <TouchableOpacity
      style={[styles.container, {gap: rs(5)}]}
      onPress={onPress}
      activeOpacity={0.7}>
      <View
        style={[
          styles.iconBackground,
          {
            width: containerSize,
            height: containerSize,
            borderRadius: containerSize / 2,
            backgroundColor,
          },
        ]}>
        <Image
          source={image}
          style={{width: iconSize, height: iconSize}}
          resizeMode="contain"
          accessibilityLabel={label}
        />
      </View>
      <Text style={[styles.label, {fontSize: rs(12), lineHeight: rs(16)}]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  iconBackground: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    color: colors.quickActionLabel,
    textAlign: 'center',
    fontWeight: '400',
  },
});
