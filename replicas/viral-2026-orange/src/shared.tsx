import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT_UI, H, W} from './theme';
import {EASE, blurPop, humanStagger, tween, wiggle} from './motion';

/** Film grain: baked noise frames cycled at 10 fps in overlay blend, so the grain lives without per-frame filters. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const i = Math.floor(frame / 3) % 6;
  return (
    <AbsoluteFill style={{mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}}>
      <Img src={staticFile(`textures/grain_${i}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  );
};

/** Lens finish: vignette and a soft edge blur. */
export const LensFinish: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <>
    <AbsoluteFill
      style={{
        backdropFilter: 'blur(6px)',
        maskImage: 'radial-gradient(ellipse 72% 70% at 50% 50%, transparent 62%, #000 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 72% 70% at 50% 50%, transparent 62%, #000 100%)',
      }}
    />
    <AbsoluteFill
      style={{background: `radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, rgba(5,2,1,${strength}) 100%)`}}
    />
  </>
);

/**
 * The dark UI stage from the source: a near-black warm base with a big soft light pool that drifts slowly
 * (so holds never die), heavy vignette, and grain.
 */
export const DarkStage: React.FC<{pool?: (f: number) => {x: number; y: number}; children?: React.ReactNode}> = ({
  pool,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = pool ? pool(frame) : {x: 0.5 + wiggle(frame / 30, 0.05, 0.08, 1), y: 0.45 + wiggle(frame / 30, 0.04, 0.05, 2)};
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 55% 60% at ${p.x * 100}% ${p.y * 100}%, ${C.bgLift} 0%, rgba(58,29,10,.45) 40%, transparent 75%)`,
        }}
      />
      {/* a second, dimmer pool moving the other way, for depth */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 40% 45% at ${(1.15 - p.x) * 100}% ${(1.1 - p.y) * 100}%, rgba(80,38,10,.35) 0%, transparent 70%)`,
        }}
      />
      {children}
      <LensFinish />
      <Grain />
    </AbsoluteFill>
  );
};

/** A glowing tile: dark gradient body, light stroke, outer orange bloom, inner glow. Set `diamond` to rotate 45 deg. */
export const GlowTile: React.FC<{
  size: number;
  radius: number;
  diamond?: boolean;
  glow?: number;
  children?: React.ReactNode;
}> = ({size, radius, diamond, glow = 1, children}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: radius,
        transform: diamond ? 'rotate(45deg)' : undefined,
        background: `linear-gradient(160deg, ${C.tileTop} 0%, ${C.tileBottom} 100%)`,
        border: `${Math.max(3, size * 0.014)}px solid ${C.stroke}`,
        boxShadow: [
          `0 0 ${size * 0.06}px rgba(255,170,90,${0.75 * glow})`,
          `0 0 ${size * 0.22}px rgba(255,138,30,${0.35 * glow})`,
          `0 0 ${size * 0.5}px rgba(255,120,20,${0.12 * glow})`,
          `inset 0 0 ${size * 0.12}px rgba(255,150,60,${0.28 * glow})`,
        ].join(', '),
      }}
    />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {children}
    </div>
  </div>
);

/** Wraps an icon with the soft bloom the source puts on its glyphs. */
export const Glowing: React.FC<{children: React.ReactNode; amount?: number}> = ({children, amount = 1}) => (
  <div
    style={{
      filter: `drop-shadow(0 0 ${6 * amount}px rgba(255,190,120,.75)) drop-shadow(0 0 ${22 * amount}px rgba(255,130,30,.45))`,
    }}
  >
    {children}
  </div>
);

/** Word-by-word blur-pop label (each word rises, sharpens and brightens; irregular stagger). */
export const WordPop: React.FC<{
  text: string;
  start: number;
  size: number;
  stagger?: number;
  seed?: number;
  weight?: number;
  dist?: number;
  dur?: number;
  dimFirst?: boolean;
  style?: React.CSSProperties;
}> = ({text, start, size, stagger = 4, seed = 3, weight = 600, dist = 18, dur = 12, dimFirst = false, style}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const starts = humanStagger(words.length, start, stagger, seed);
  return (
    <div
      style={{
        fontFamily: FONT_UI,
        fontWeight: weight,
        fontSize: size,
        color: C.ink,
        whiteSpace: 'nowrap',
        textShadow: `0 0 ${size * 0.25}px rgba(255,140,40,.55), 0 0 ${size * 0.06}px rgba(255,210,160,.6)`,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const {p, style: s} = blurPop(frame, starts[i], dur, dist);
        // words arrive darker and brighten as they land (the source does this on its headline)
        const tone = dimFirst ? tween(frame, starts[i], dur + 6, 0.45, 1, EASE.settle) : 1;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: size * 0.26,
              ...s,
              transform: `translate(${(1 - p) * dist * 0.6}px, ${(1 - p) * dist}px) scale(${0.92 + 0.08 * p})`,
              filter: `blur(${(1 - p) * 8}px) brightness(${tone})`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Light-leak transition: big soft orange bokeh blobs that bloom and sweep, washing the frame. The source uses a
 * blue leak between the diamond scene and the magnifier scene.
 */
export const LightLeak: React.FC<{start: number; dur: number; direction?: 1 | -1}> = ({start, dur, direction = 1}) => {
  const frame = useCurrentFrame();
  const t = (frame - start) / dur;
  if (t < 0 || t > 1) return null;
  // up quickly, down slowly: a triangle shaped by the eases
  const amt = 0.8 * (t < 0.3 ? EASE.out(t / 0.3) : 1 - EASE.easy((t - 0.3) / 0.7));
  const sweep = direction * (t - 0.5) * W * 0.5;
  const blobs = [
    {x: 0.78, y: 0.7, r: 0.45, c: 'rgba(255,150,40,.95)'},
    {x: 0.3, y: 0.28, r: 0.32, c: 'rgba(255,110,20,.7)'},
    {x: 0.55, y: 0.5, r: 0.6, c: 'rgba(255,190,110,.45)'},
  ];
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: amt, pointerEvents: 'none'}}>
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: b.x * W - b.r * W + sweep * (1 + i * 0.3),
            top: b.y * H - b.r * W,
            width: b.r * W * 2,
            height: b.r * W * 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${b.c} 0%, transparent 65%)`,
            filter: 'blur(30px)',
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
