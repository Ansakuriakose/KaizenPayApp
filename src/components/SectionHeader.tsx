import React from 'react';
import {StyleSheet, Text, View, ViewStyle} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type SectionHeaderProps = {
  title: string;
  variant?: 'default' | 'danger';
  style?: ViewStyle;
};

export function SectionHeader({
  title,
  variant = 'default',
  style,
}: SectionHeaderProps) {
  const {rs} = useResponsive();
  const isDanger = variant === 'danger';

  return (
    <View style={[styles.container, style]}>
      <Text
        style={[
          styles.title,
          {
            fontSize: rs(18),
            lineHeight: rs(21),
          },
          isDanger && styles.dangerTitle,
        ]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  title: {
    fontWeight: '500',
    color: colors.sectionTitle,
    letterSpacing: 0.01,
  },
  dangerTitle: {
    color: colors.dangerRed,
  },
});
