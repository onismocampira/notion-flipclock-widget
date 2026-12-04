// Solid glyph icons in the source's style: one light fill, with "cut" lines in the tile's background
// color separating the shapes. Each uses a 24-unit grid.
import React from 'react';
import {C} from './theme';

type P = {size: number; color?: string; cut?: string};

const Svg: React.FC<P & {children: React.ReactNode}> = ({size, color = C.ink, children}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{overflow: 'visible', display: 'block'}}>
    {children}
  </svg>
);

const star = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
  }
  return pts.join(' ');
};

/** Group of people: two behind, one in front, separated by cut strokes. */
const People: React.FC<{cut: string; y?: number; s?: number}> = ({cut, y = 0, s = 1}) => (
  <g transform={`translate(12 ${y}) scale(${s}) translate(-12 0)`}>
    <circle cx={5.6} cy={10.2} r={2.3} />
    <path d="M1.4 19.6a4.2 4.4 0 0 1 8.4 0z" />
    <circle cx={18.4} cy={10.2} r={2.3} />
    <path d="M14.2 19.6a4.2 4.4 0 0 1 8.4 0z" />
    <circle cx={12} cy={9.2} r={3.1} stroke={cut} strokeWidth={1.2} />
    <path d="M6.3 20.6a5.7 6 0 0 1 11.4 0z" stroke={cut} strokeWidth={1.2} />
  </g>
);

export const IconNiches: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  // stairs rising with an arrow: "picking a direction"
  <Svg size={size} color={color} cut={cut}>
    <path d="M2 21h5v-4h5v-4h5V9h5v12H2z" />
    <path d="M3.5 12.5 11 5" stroke={color ?? C.ink} strokeWidth={2.2} strokeLinecap="round" fill="none" />
    <path d="M7.2 4.2h4.6v4.6z" />
  </Svg>
);

export const IconProblems: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <circle cx={10} cy={10} r={7.2} />
    <circle cx={10} cy={10} r={5} fill={cut} />
    <rect x={9} y={6.6} width={2} height={4.2} rx={1} />
    <circle cx={10} cy={12.9} r={1.15} />
    <rect x={15.1} y={14.2} width={3.4} height={8.4} rx={1.5} transform="rotate(-45 16.8 18.4)" />
  </Svg>
);

export const IconClients: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <polygon points={star(12, 2.8, 2.6)} />
    <People cut={cut} y={1.2} s={0.95} />
  </Svg>
);

export const IconMail: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <rect x={1.5} y={4.5} width={21} height={15} rx={2.6} />
    <path d="M2.6 6.2 12 13.4l9.4-7.2" stroke={cut} strokeWidth={1.5} fill="none" strokeLinejoin="round" />
  </Svg>
);

export const IconFramework: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <rect x={3.5} y={1.5} width={13} height={18} rx={2} />
    <rect x={6.2} y={5} width={7.6} height={1.6} rx={0.8} fill={cut} />
    <rect x={6.2} y={8.2} width={7.6} height={1.6} rx={0.8} fill={cut} />
    <rect x={6.2} y={11.4} width={4.6} height={1.6} rx={0.8} fill={cut} />
    <path d="M14.2 19.5v4l2.6-1.6 2.6 1.6v-4z" stroke={cut} strokeWidth={0.8} />
    <circle cx={16.8} cy={16.4} r={4.4} stroke={cut} strokeWidth={1.2} />
    <path d="m14.8 16.5 1.4 1.4 2.8-2.9" stroke={cut} strokeWidth={1.3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const IconRobot: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <circle cx={12} cy={2.4} r={1.5} />
    <rect x={11.2} y={2.8} width={1.6} height={3} />
    <rect x={1.6} y={9} width={2.4} height={5} rx={1.1} />
    <rect x={20} y={9} width={2.4} height={5} rx={1.1} />
    <rect x={3.4} y={5.4} width={17.2} height={12.4} rx={5.6} />
    <circle cx={8.6} cy={11.2} r={1.9} fill={cut} />
    <circle cx={15.4} cy={11.2} r={1.9} fill={cut} />
    <rect x={9.4} y={14.3} width={5.2} height={1.3} rx={0.65} fill={cut} />
    <rect x={7.5} y={18.6} width={9} height={4} rx={1.6} />
  </Svg>
);

export const IconPeopleStars: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <polygon points={star(5.6, 3.2, 2.2)} />
    <polygon points={star(12, 2.2, 2.5)} />
    <polygon points={star(18.4, 3.2, 2.2)} />
    <People cut={cut} y={2.4} s={0.95} />
  </Svg>
);

export const IconMoney: React.FC<P> = ({size, color, cut = C.tileBottom}) => (
  <Svg size={size} color={color} cut={cut}>
    <rect x={4.2} y={3.4} width={16} height={10.5} rx={1.4} transform="rotate(-14 12 8.6)" stroke={cut} strokeWidth={1} />
    <rect x={3.2} y={5.6} width={16} height={10.5} rx={1.4} transform="rotate(-6 11 10.8)" stroke={cut} strokeWidth={1} />
    <rect x={1.5} y={9} width={21} height={12.5} rx={1.6} stroke={cut} strokeWidth={1.1} />
    <rect x={3.6} y={11} width={16.8} height={8.5} rx={1} fill="none" stroke={cut} strokeWidth={1} />
    <circle cx={12} cy={15.25} r={2.8} fill="none" stroke={cut} strokeWidth={1.3} />
  </Svg>
);
