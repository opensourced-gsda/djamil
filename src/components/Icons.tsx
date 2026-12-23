import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

type P = { color: string; size?: number };

export const MosqueIcon = ({ color, size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M12 3c-1.5 1.6-4.5 3-4.5 6.5h9C16.5 6 13.5 4.6 12 3Z" />
    <Path d="M6 21V11.5h12V21" />
    <Path d="M10 21v-3.5a2 2 0 0 1 4 0V21" />
    <Path d="M3 21V9.5M3 9.5 2.2 8M3 9.5 3.8 8M21 21V9.5M21 9.5l-.8-1.5M21 9.5l.8-1.5" />
    <Path d="M2 21h20" />
  </Svg>
);

export const CompassIcon = ({ color, size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx={12} cy={12} r={9} />
    <Path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </Svg>
);

export const BookIcon = ({ color, size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
    <Path d="M12 6.5v13" />
  </Svg>
);

export const BeadsIcon = ({ color, size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx={12} cy={4.5} r={1.6} />
    <Circle cx={16.8} cy={6.5} r={1.6} />
    <Circle cx={18.8} cy={11.3} r={1.6} />
    <Circle cx={16.8} cy={16} r={1.6} />
    <Circle cx={7.2} cy={6.5} r={1.6} />
    <Circle cx={5.2} cy={11.3} r={1.6} />
    <Circle cx={7.2} cy={16} r={1.6} />
    <Path d="M12 18v3.5M10.5 21.5h3" />
  </Svg>
);

export const GearIcon = ({ color, size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx={12} cy={12} r={3} />
    <Path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </Svg>
);

export const BellIcon = ({ color, size = 20 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <Path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </Svg>
);

export const BellOffIcon = ({ color, size = 20 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M13.7 21a2 2 0 0 1-3.4 0M18.6 13A17.9 17.9 0 0 1 18 8M6.3 6.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14M18 8a6 6 0 0 0-9.3-5M2 2l20 20" />
  </Svg>
);

export const PinIcon = ({ color, size = 16 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <Circle cx={12} cy={10} r={3} />
  </Svg>
);

export const SearchIcon = ({ color, size = 18 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx={11} cy={11} r={7} />
    <Path d="m20 20-3.5-3.5" />
  </Svg>
);

export const ChevronIcon = ({ color, size = 18, flip = false }: P & { flip?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
    <Path d="m9 18 6-6-6-6" />
  </Svg>
);

export const StarOctagon = ({ color, size = 40 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    <Path d="M20 2 25.3 7.2H32.8V14.7L38 20 32.8 25.3V32.8H25.3L20 38 14.7 32.8H7.2V25.3L2 20 7.2 14.7V7.2H14.7Z" fill="none" stroke={color} strokeWidth={1.6} />
  </Svg>
);

const base = (color: string, size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: color,
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const DropIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />
  </Svg>
);
export const SunIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Circle cx={12} cy={12} r={4} />
    <Path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
);
export const SunriseIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4" />
  </Svg>
);
export const SunsetIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M17 18a5 5 0 0 0-10 0M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 5l-4 4-4-4" />
  </Svg>
);
export const MoonIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </Svg>
);
export const CrescentIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M15 3.5A8.5 8.5 0 1 0 20.5 17 7 7 0 0 1 15 3.5Z" />
    <Path d="m18 6 .6 1.4L20 8l-1.4.6L18 10l-.6-1.4L16 8l1.4-.6Z" />
  </Svg>
);
export const PlaneIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
  </Svg>
);
export const HeartIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
  </Svg>
);
export const LeafIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
    <Path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
  </Svg>
);
export const FamilyIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Circle cx={9} cy={7} r={3.5} />
    <Path d="M2.5 21v-1.5A5.5 5.5 0 0 1 8 14h2a5.5 5.5 0 0 1 5.5 5.5V21" />
    <Circle cx={17.5} cy={9.5} r={2.5} />
    <Path d="M18 14.2a4 4 0 0 1 3.5 4V21" />
  </Svg>
);
export const CloudIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M17.5 17H7a5 5 0 1 1 1-9.9A6 6 0 0 1 19.4 9 4 4 0 0 1 17.5 17Z" />
    <Path d="M8 20.5v1M12 20.5v1M16 20.5v1" />
  </Svg>
);
export const StarIcon = ({ color, size = 22, filled = false }: P & { filled?: boolean }) => (
  <Svg {...base(color, size)} fill={filled ? color : 'none'}>
    <Path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.5 6.3-.9Z" />
  </Svg>
);
export const ShareIcon = ({ color, size = 20 }: P) => (
  <Svg {...base(color, size)}>
    <Circle cx={18} cy={5} r={3} />
    <Circle cx={6} cy={12} r={3} />
    <Circle cx={18} cy={19} r={3} />
    <Path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </Svg>
);
export const SpeakerIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
  </Svg>
);
export const NamesIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M12 2 14.9 4.9H19.1V9.1L22 12 19.1 14.9V19.1H14.9L12 22 9.1 19.1H4.9V14.9L2 12 4.9 9.1V4.9H9.1Z" />
    <Path d="M9 13.5c1.5 1 4.5 1 6-1M12 8.5v2" />
  </Svg>
);
export const ClockIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Circle cx={12} cy={12} r={9} />
    <Path d="M12 7v5l3 2" />
  </Svg>
);
export const ShieldIcon = ({ color, size = 24 }: P) => (
  <Svg {...base(color, size)}>
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <Path d="m9 12 2 2 4-4" />
  </Svg>
);

const CATEGORY_ICONS: Record<string, (p: P) => React.JSX.Element> = {
  mosque: MosqueIcon,
  drop: DropIcon,
  sun: SunIcon,
  plane: PlaneIcon,
  heart: HeartIcon,
  leaf: LeafIcon,
  moon: MoonIcon,
  crescent: CrescentIcon,
  family: FamilyIcon,
  cloud: CloudIcon,
  star: (p: P) => <StarIcon {...p} />,
  book: BookIcon,
  sunrise: SunriseIcon,
  sunset: SunsetIcon,
};

export function CategoryIcon({ name, color, size = 24 }: P & { name: string }) {
  const Cmp = CATEGORY_ICONS[name] ?? StarOctagon;
  return <Cmp color={color} size={size} />;
}
