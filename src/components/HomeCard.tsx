import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type HomeCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export function HomeCard({children, style}: HomeCardProps) {
  const {rs} = useResponsive();

  return (
    <View
      style={[
        styles.card,
        {
          borderRadius: rs(25),
          padding: rs(16),
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    width: '100%',
  },
});
