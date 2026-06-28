import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import Ionicons from '@react-native-vector-icons/ionicons';
import {HomeCard} from './HomeCard';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

export type InsightCardData = {
  id: string;
  title: string;
  description: string;
  icon?: string;
  iconColor?: string;
  iconBackground?: string;
  progress?: number;
  progressColor?: string;
};

type HomeInsightCardProps = {
  item: InsightCardData;
};

function ProgressRing({
  progress,
  color,
  size,
}: {
  progress: number;
  color: string;
  size: number;
}) {
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress / 100);

  return (
    <View style={{width: size, height: size, alignItems: 'center', justifyContent: 'center'}}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.gaugeTrack}
          strokeWidth={stroke}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <Text style={[styles.progressText, {fontSize: size * 0.27, position: 'absolute'}]}>
        {progress}%
      </Text>
    </View>
  );
}

export function HomeInsightCard({item}: HomeInsightCardProps) {
  const {rs} = useResponsive();
  const ringSize = rs(45);

  return (
    <HomeCard style={{paddingVertical: rs(12), paddingHorizontal: rs(16)}}>
      <View style={[styles.row, {gap: rs(12)}]}>
        {item.progress !== undefined ? (
          <ProgressRing
            progress={item.progress}
            color={item.progressColor ?? colors.utilisationGreen}
            size={ringSize}
          />
        ) : (
          <View
            style={[
              styles.iconCircle,
              {
                width: rs(44),
                height: rs(44),
                borderRadius: rs(22),
                backgroundColor: item.iconBackground,
              },
            ]}>
            <Ionicons
              name={(item.icon ?? 'information-circle-outline') as never}
              size={rs(22)}
              color={item.iconColor ?? colors.primary}
            />
          </View>
        )}

        <View style={[styles.content, {gap: rs(6)}]}>
          <Text style={[styles.title, {fontSize: rs(16), lineHeight: rs(19)}]}>
            {item.title}
          </Text>
          <Text
            style={[styles.description, {fontSize: rs(13), lineHeight: rs(16)}]}>
            {item.description}
          </Text>
        </View>
      </View>
    </HomeCard>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  progressText: {
    fontWeight: '600',
    color: colors.label,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    color: colors.label,
  },
  description: {
    fontWeight: '400',
    color: colors.bodyMuted,
  },
});
