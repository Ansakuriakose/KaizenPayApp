import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { IconButton } from './IconButton';
import { colors } from '../theme/colors';
import { useResponsive } from '../utils/responsive';

type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
  onForward?: () => void;
  variant?: 'default' | 'sheet';
};

export function ScreenHeader({
  title,
  onBack,
  onForward,
  variant = 'default',
}: ScreenHeaderProps) {
  const { rs, horizontalPadding } = useResponsive();
  const isSheet = variant === 'sheet';
  const buttonSize = isSheet ? rs(41) : 40;

  const buttonStyle = isSheet
    ? {
        width: buttonSize,
        height: buttonSize,
        borderRadius: rs(12),
        ...styles.sheetButtonShadow,
      }
    : undefined;

  return (
    <View
      style={[
        styles.container,
        isSheet && {
          paddingHorizontal: horizontalPadding,
          paddingTop: rs(20),
          paddingBottom: rs(28),
          minHeight: rs(90),
        },
      ]}
    >
      <View style={[styles.sideSlot, { minWidth: buttonSize }]}>
        {onBack ? (
          <IconButton
            icon="chevron-back"
            onPress={onBack}
            variant={isSheet ? 'sheet' : 'outline'}
            size={isSheet ? rs(22) : 18}
            color={colors.label}
            style={buttonStyle}
          />
        ) : (
          <View style={{ width: buttonSize, height: buttonSize }} />
        )}
      </View>

      <View style={styles.titleWrap} pointerEvents="none">
        <Text
          style={[
            styles.title,
            isSheet && {
              fontSize: rs(24),
              lineHeight: rs(29),
              letterSpacing: 0.01,
            },
          ]}
        >
          {title}
        </Text>
      </View>

      <View
        style={[
          styles.sideSlot,
          styles.sideSlotRight,
          { minWidth: buttonSize },
        ]}
      >
        {onForward ? (
          <IconButton
            icon="chevron-forward"
            onPress={onForward}
            variant={isSheet ? 'sheet' : 'outline'}
            size={isSheet ? rs(22) : 18}
            color={colors.label}
            style={buttonStyle}
          />
        ) : (
          <View style={{ width: buttonSize, height: buttonSize }} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    position: 'relative',
  },
  sideSlot: {
    zIndex: 1,
  },
  sideSlotRight: {
    alignItems: 'flex-end',
  },
  titleWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.black,
  },
  sheetButtonShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
});
