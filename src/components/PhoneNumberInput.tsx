import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors } from '../theme/colors';
import { useResponsive } from '../utils/responsive';

type PhoneNumberInputProps = {
  label?: string;
  required?: boolean;
  value: string;
  error?: string;
  onChangeText: (text: string) => void;
  onBlurField?: () => void;
};

export function PhoneNumberInput({
  label = 'Phone Number',
  required = true,
  value,
  error,
  onChangeText,
  onBlurField,
}: PhoneNumberInputProps) {
  const { rs } = useResponsive();
  const hasError = Boolean(error);

  return (
    <View style={[styles.container, { marginBottom: rs(12) }]}>
      <Text
        style={[
          styles.label,
          {
            fontSize: rs(16),
            lineHeight: rs(19),
            marginBottom: rs(8),
          },
        ]}
      >
        {label}
        {required && <Text style={styles.required}>*</Text>}
      </Text>

      <View style={[styles.row, { gap: rs(8) }]}>
        <View
          style={[
            styles.countryBox,
            {
              width: rs(65),
              height: rs(50),
              borderRadius: rs(16),
              paddingHorizontal: rs(12),
            },
            hasError && styles.inputError,
          ]}
        >
          <Text style={{ fontSize: rs(18) }}>🇺🇸</Text>
          <Ionicons name="chevron-down" size={rs(20)} color={colors.primary} />
        </View>

        <View
          style={[
            styles.phoneBox,
            {
              height: rs(50),
              borderRadius: rs(16),
              paddingHorizontal: rs(20),
            },
            hasError && styles.inputError,
          ]}
        >
          <TextInput
            style={[styles.input, { fontSize: rs(13), lineHeight: rs(16) }]}
            placeholder="Enter Your Phone Number"
            placeholderTextColor={colors.placeholder}
            value={value}
            onChangeText={onChangeText}
            onBlur={onBlurField}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>
      </View>

      {hasError ? (
        <Text
          style={[styles.errorText, { fontSize: rs(12), marginTop: rs(6) }]}
        >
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
    color: colors.error,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
  },
  phoneBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    justifyContent: 'center',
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
