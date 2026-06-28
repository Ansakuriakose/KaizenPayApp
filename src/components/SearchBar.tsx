import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search Your messages',
}: SearchBarProps) {
  const {rs} = useResponsive();

  return (
    <View
      style={[
        styles.container,
        {
          height: rs(53),
          borderRadius: rs(30),
          paddingHorizontal: rs(22),
        },
      ]}>
      <TextInput
        style={[styles.input, {fontSize: rs(13), lineHeight: rs(16)}]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
      />
      <Ionicons name="search" size={rs(24)} color={colors.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    padding: 0,
    marginRight: 12,
  },
});
