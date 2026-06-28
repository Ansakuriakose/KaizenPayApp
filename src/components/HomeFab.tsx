import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type HomeFabProps = {
  onPress: () => void;
};

export function HomeFab({onPress}: HomeFabProps) {
  const {rs} = useResponsive();
  const size = rs(48);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.fab,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}>
      <Ionicons name="add" size={rs(24)} color={colors.white} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
});
