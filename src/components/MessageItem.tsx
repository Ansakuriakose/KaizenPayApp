import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

export type MessageStatus = 'active' | 'pending' | 'read';

export type MessageItemData = {
  id: string;
  title: string;
  preview: string;
  time: string;
  status: MessageStatus;
  avatarUri?: string;
};

type MessageItemProps = {
  item: MessageItemData;
};

const statusColors: Record<MessageStatus, string> = {
  active: colors.statusDotGreen,
  pending: colors.warning,
  read: colors.statusDotGray,
};

export function MessageItem({item}: MessageItemProps) {
  const {rs} = useResponsive();
  const avatarSize = rs(44);
  const dotSize = rs(13);

  return (
    <View
      style={[
        styles.card,
        {
          borderRadius: rs(30),
          padding: rs(16),
          minHeight: rs(116),
        },
      ]}>
      <View style={[styles.row, {gap: rs(12)}]}>
        <View
          style={[
            styles.avatar,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius: avatarSize / 2,
            },
          ]}>
          {item.avatarUri ? (
            <Image
              source={{uri: item.avatarUri}}
              style={[
                styles.avatarImage,
                {
                  width: avatarSize,
                  height: avatarSize,
                  borderRadius: avatarSize / 2,
                },
              ]}
            />
          ) : (
            <View
              style={[
                styles.avatarPlaceholder,
                {
                  width: avatarSize,
                  height: avatarSize,
                  borderRadius: avatarSize / 2,
                },
              ]}>
              <Text style={[styles.avatarText, {fontSize: rs(16)}]}>
                {item.title.charAt(0)}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.content, {gap: rs(8)}]}>
          <View style={[styles.titleRow, {gap: rs(7)}]}>
            <Text
              style={[
                styles.title,
                {fontSize: rs(16), lineHeight: rs(19)},
              ]}
              numberOfLines={1}>
              {item.title}
            </Text>
            <View
              style={[
                styles.statusDot,
                {
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                  backgroundColor: statusColors[item.status],
                },
              ]}
            />
          </View>

          <Text
            style={[
              styles.preview,
              {fontSize: rs(13), lineHeight: rs(16)},
            ]}
            numberOfLines={2}>
            {item.preview}
          </Text>

          <Text
            style={[
              styles.time,
              {fontSize: rs(13), lineHeight: rs(16)},
            ]}>
            {item.time}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    overflow: 'hidden',
  },
  avatarImage: {
    resizeMode: 'cover',
  },
  avatarPlaceholder: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.white,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontWeight: '400',
    color: colors.textPrimary,
    letterSpacing: 0.01,
  },
  statusDot: {
    flexShrink: 0,
  },
  preview: {
    color: colors.textMuted,
    fontWeight: '400',
  },
  time: {
    alignSelf: 'flex-end',
    color: colors.timeMuted,
    letterSpacing: 0.01,
  },
});
