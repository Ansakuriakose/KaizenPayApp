import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Svg, {Circle, Line, Path} from 'react-native-svg';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

type CreditScoreChartProps = {
  data: {month: string; score: number}[];
  minY?: number;
  maxY?: number;
};

export function CreditScoreChart({
  data,
  minY = 650,
  maxY = 750,
}: CreditScoreChartProps) {
  const {rs} = useResponsive();
  const width = 310;
  const height = 200;
  const yAxisWidth = rs(32);
  const paddingLeft = yAxisWidth + 4;
  const paddingRight = 12;
  const paddingTop = 12;
  const paddingBottom = 28;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const yLabels = [maxY, maxY - 25, maxY - 50, maxY - 75, minY];

  const points = data.map((item, index) => {
    const x = paddingLeft + (index / (data.length - 1)) * chartWidth;
    const normalized = (item.score - minY) / (maxY - minY);
    const y = paddingTop + chartHeight - normalized * chartHeight;
    return {x, y, ...item};
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const getYPosition = (index: number) =>
    paddingTop + (index / (yLabels.length - 1)) * chartHeight;

  return (
    <View style={styles.container}>
      <View style={[styles.chartArea, {height}]}>
        {yLabels.map((label, i) => (
          <Text
            key={label}
            style={[
              styles.yLabel,
              {
                fontSize: rs(11),
                lineHeight: rs(16),
                top: getYPosition(i) - rs(8),
                width: yAxisWidth,
              },
            ]}>
            {label}
          </Text>
        ))}

        <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
          {yLabels.map((_, i) => {
            const y = getYPosition(i);
            return (
              <Line
                key={i}
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                stroke={colors.chartGrid}
                strokeWidth={1.25}
              />
            );
          })}

          <Path
            d={linePath}
            fill="none"
            stroke={colors.chartLine}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map(p => (
            <Circle
              key={p.month}
              cx={p.x}
              cy={p.y}
              r={3}
              fill={colors.chartLine}
            />
          ))}
        </Svg>
      </View>

      <View
        style={[
          styles.monthLabels,
          {paddingLeft: paddingLeft - rs(4), paddingRight: rs(4)},
        ]}>
        {data.map(item => (
          <Text key={item.month} style={[styles.monthLabel, {fontSize: rs(12)}]}>
            {item.month}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  chartArea: {
    position: 'relative',
    width: '100%',
  },
  yLabel: {
    position: 'absolute',
    left: 0,
    color: 'rgba(102, 102, 102, 0.85)',
    fontWeight: '500',
    textAlign: 'right',
    zIndex: 1,
  },
  monthLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -4,
  },
  monthLabel: {
    color: 'rgba(102, 102, 102, 0.85)',
    textAlign: 'center',
  },
});
