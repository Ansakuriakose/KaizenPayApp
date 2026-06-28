import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type OnboardingNextButtonProps = {
  onPress: () => void;
};

export function OnboardingNextButton({onPress}: OnboardingNextButtonProps) {
  const {rs} = useResponsive();
  const outerSize = rs(75);
  const innerSize = rs(60);
  const borderWidth = rs(3);
  const iconSize = rs(22);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={{width: outerSize, height: outerSize}}
      accessibilityLabel="Continue"
      accessibilityRole="button">
      <View
        style={[
          styles.outerRing,
          {
            width: outerSize,
            height: outerSize,
            borderRadius: outerSize / 2,
            borderWidth,
          },
        ]}>
        <View
          style={[
            styles.innerCircle,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
            },
          ]}>
          <Ionicons name="chevron-forward" size={iconSize} color={colors.white} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outerRing: {
    borderColor: 'rgba(52, 106, 253, 0.35)',
    backgroundColor: 'rgba(52, 106, 253, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
