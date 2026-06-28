import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type SettingRowProps = {
  icon?: string;
  image?: ImageSourcePropType;
  title: string;
  subtitle?: string;
  value?: string;
  showToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
};

export function SettingRow({
  icon,
  image,
  title,
  subtitle,
  value,
  showToggle = false,
  toggleValue = false,
  onToggle,
}: SettingRowProps) {
  const {rs} = useResponsive();
  const iconContainerSize = rs(41);
  const iconImageSize = rs(20);
  const detail = subtitle ?? value;

  return (
    <View style={[styles.container, {gap: rs(16), minHeight: rs(43)}]}>
      <View
        style={[
          styles.iconWrapper,
          {
            width: iconContainerSize,
            height: iconContainerSize,
            borderRadius: rs(30),
          },
        ]}>
        {image ? (
          <Image
            source={image}
            style={{width: iconImageSize, height: iconImageSize}}
            resizeMode="contain"
            accessibilityLabel={title}
          />
        ) : (
          <Ionicons
            name={(icon ?? 'ellipse-outline') as never}
            size={iconImageSize}
            color={colors.primary}
          />
        )}
      </View>

      <View style={[styles.content, {gap: rs(8)}]}>
        <Text
          style={[
            styles.title,
            {fontSize: rs(16), lineHeight: rs(19)},
          ]}>
          {title}
        </Text>
        {detail ? (
          <Text
            style={[
              styles.detail,
              {fontSize: rs(13), lineHeight: rs(16)},
            ]}>
            {detail}
          </Text>
        ) : null}
      </View>

      {showToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{false: colors.toggleTrack, true: colors.primary}}
          thumbColor={colors.white}
          ios_backgroundColor={colors.toggleTrack}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: colors.iconTintBg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: '400',
    color: colors.label,
    letterSpacing: 0.01,
  },
  detail: {
    color: colors.textMuted,
    letterSpacing: 0.01,
  },
});
