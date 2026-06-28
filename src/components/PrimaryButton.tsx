import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'pill' | 'login' | 'danger';
};

export function PrimaryButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
  variant = 'pill',
}: PrimaryButtonProps) {
  const {rs} = useResponsive();
  const isLogin = variant === 'login';
  const isDanger = variant === 'danger';
  const isCompact = isLogin || isDanger;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isCompact && {
          height: rs(50),
          borderRadius: rs(12),
          paddingVertical: rs(12),
          paddingHorizontal: rs(16),
        },
        isDanger && {backgroundColor: colors.dangerRed},
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}>
      {loading ? (
        <ActivityIndicator color={colors.buttonText} />
      ) : (
        <Text
          style={[
            styles.text,
            isCompact && {
              fontSize: rs(16),
              lineHeight: rs(21),
              letterSpacing: -0.31,
              fontWeight: '500',
            },
          ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '500',
  },
});
