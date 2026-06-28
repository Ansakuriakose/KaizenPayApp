import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type CustomTextInputProps = TextInputProps & {
  label: string;
  required?: boolean;
  containerStyle?: ViewStyle;
  error?: string;
  onBlurField?: () => void;
};

export function CustomTextInput({
  label,
  required = false,
  containerStyle,
  error,
  onBlurField,
  style,
  onBlur,
  ...props
}: CustomTextInputProps) {
  const {rs} = useResponsive();
  const hasError = Boolean(error);

  return (
    <View style={[styles.container, {marginBottom: rs(12)}, containerStyle]}>
      <Text
        style={[
          styles.label,
          {
            fontSize: rs(16),
            lineHeight: rs(19),
            marginBottom: rs(8),
          },
        ]}>
        {label}
        {required && <Text style={styles.required}>*</Text>}
      </Text>
      <View
        style={[
          styles.inputWrapper,
          {
            height: rs(50),
            borderRadius: rs(16),
            paddingHorizontal: rs(20),
          },
          hasError && styles.inputError,
        ]}>
        <TextInput
          style={[
            styles.input,
            {fontSize: rs(13), lineHeight: rs(16)},
            style,
          ]}
          placeholderTextColor={colors.placeholder}
          onBlur={e => {
            onBlur?.(e);
            onBlurField?.();
          }}
          {...props}
        />
      </View>
      {hasError ? (
        <Text style={[styles.errorText, {fontSize: rs(12), marginTop: rs(6)}]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  label: {
    fontWeight: '400',
    color: colors.label,
    letterSpacing: 0.16,
  },
  required: {
    color: colors.label,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    padding: 0,
    color: colors.label,
    letterSpacing: 0.13,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    color: colors.error,
    fontWeight: '400',
  },
});
