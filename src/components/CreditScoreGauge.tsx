import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from 'react-native-svg';
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors } from '../theme/colors';
import { useResponsive } from '../utils/responsive';

type CreditScoreGaugeProps = {
  score: number;
  minScore?: number;
  maxScore?: number;
  status: string;
  change: string;
  updateDate: string;
};

export function CreditScoreGauge({
  score,
  minScore = 400,
  maxScore = 850,
  status,
  change,
  updateDate,
}: CreditScoreGaugeProps) {
  const { rs } = useResponsive();
  const progress = (score - minScore) / (maxScore - minScore);
  const arcRadius = 90;
  const strokeWidth = 14;
  const circumference = Math.PI * arcRadius;
  const dashOffset = circumference * (1 - progress);

  return (
    <View style={styles.container}>
      <View style={[styles.gaugeWrapper, { height: rs(130), width: rs(275) }]}>
        <Svg width="100%" height={rs(150)} viewBox="0 0 275 130">
          <Defs>
            <LinearGradient
              id="gaugeGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <Stop offset="0%" stopColor="#FD3434" />
              <Stop offset="35%" stopColor="#FFB143" />
              <Stop offset="70%" stopColor="#CEFD34" />
              <Stop offset="100%" stopColor="#95FD34" />
            </LinearGradient>
          </Defs>
          <Path
            d="M 25 110 A 90 90 0 0 1 250 110"
            fill="none"
            stroke={colors.gaugeTrack}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <Path
            d="M 25 110 A 90 90 0 0 1 250 110"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={dashOffset}
          />
        </Svg>
        <View style={styles.scoreOverlay}>
          <Text
            style={[styles.status, { fontSize: rs(14), lineHeight: rs(20) }]}
          >
            {status}
          </Text>
          <Text
            style={[styles.score, { fontSize: rs(48), lineHeight: rs(58) }]}
          >
            {score}
          </Text>
          <Text
            style={[styles.change, { fontSize: rs(14), lineHeight: rs(20) }]}
          >
            {change}
          </Text>
        </View>
      </View>

      <View style={[styles.rangeRow, { width: rs(250), marginTop: rs(-4) }]}>
        <Text
          style={[styles.rangeText, { fontSize: rs(14), lineHeight: rs(20) }]}
        >
          {minScore}
        </Text>
        <Text
          style={[styles.rangeText, { fontSize: rs(14), lineHeight: rs(20) }]}
        >
          {maxScore}
        </Text>
      </View>

      <View style={[styles.updateRow, { gap: rs(4), marginTop: rs(8) }]}>
        <Ionicons
          name="calendar-outline"
          size={rs(22)}
          color={colors.mutedText}
        />
        <Text
          style={[styles.updateText, { fontSize: rs(14), lineHeight: rs(20) }]}
        >
          update on {updateDate}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  gaugeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreOverlay: {
    position: 'absolute',
    bottom: 8,
    alignItems: 'center',
  },
  status: {
    color: colors.scoreStatus,
    fontWeight: '400',
    marginBottom: 2,
  },
  score: {
    fontWeight: '700',
    color: colors.scoreText,
  },
  change: {
    color: colors.success,
    fontWeight: '400',
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: {
    color: colors.label,
    fontWeight: '400',
    textAlign: 'center',
  },
  updateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  updateText: {
    color: colors.mutedText,
    fontWeight: '400',
  },
});
