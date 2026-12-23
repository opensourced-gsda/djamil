import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Path, Pattern, Rect } from 'react-native-svg';

/** Islamic geometric pattern (interlaced 8-point stars) as a full-bleed background. */
export function GeometricPattern({ color, opacity = 0.12, size = 56 }: { color: string; opacity?: number; size?: number }) {
  const s = size;
  const h = s / 2;
  const q = s * 0.146; // offset giving a regular octagram
  const star = `M${h} 0 L${h + q} ${h - q} L${s} ${h} L${h + q} ${h + q} L${h} ${s} L${h - q} ${h + q} L0 ${h} L${h - q} ${h - q} Z`;
  const square = `M${q * 1.2} ${q * 1.2} H${s - q * 1.2} V${s - q * 1.2} H${q * 1.2} Z`;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id="geo" patternUnits="userSpaceOnUse" width={s} height={s}>
            <Path d={star} stroke={color} strokeWidth={1} fill="none" />
            <Path d={square} stroke={color} strokeWidth={1} fill="none" transform={`rotate(45 ${h} ${h})`} />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill="url(#geo)" />
      </Svg>
    </View>
  );
}
