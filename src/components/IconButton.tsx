import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '../theme/colors';

type IconButtonProps = {
  icon: string;
  onPress: () => void;
  size?: number;
  color?: string;
  variant?: 'filled' | 'outline' | 'ghost' | 'sheet';
  style?: ViewStyle;
};

export function IconButton({
  icon,
  onPress,
  size = 20,
  color = colors.textPrimary,
  variant = 'ghost',
  style,
}: IconButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.base, variantStyles[variant], style]}
      onPress={onPress}
      activeOpacity={0.7}>
      <Ionicons name={icon as never} size={size} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const variantStyles = StyleSheet.create({
  filled: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
  },
  outline: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ghost: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.inputBackground,
  },
  sheet: {
    width: 41,
    height: 41,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
});
