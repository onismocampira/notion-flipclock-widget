// White Minimal reel scene (1080x1920, 25 fps, 150 frames).
// It demonstrates DESIGN -> EFFECTS -> ANIMATION -> CAMERA -> FINISH as described in ../../SKILL.md.
import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, blurPop, humanStagger, posterize, tween, wiggle} from './motion';

const PAPER_A = '#F4EFE6';
const PAPER_B = '#D4C8B8';
const INK_GRAD = 'linear-gradient(180deg,#C49A45 0%,#221E1B 100%)';
const ACCENT = '#FFB703';
const SERIF = '"Playfair Display", Georgia, "Times New Roman", serif';
const SANS = 'Inter, "Helvetica Neue", Helvetica, Arial, sans-serif';

// ---------- BACKGROUND: gradient + paper texture + window-blind light (never a flat solid) ----------
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg, ${PAPER_A} 0%, #E8E2D5 55%, ${PAPER_B} 100%)`}}>
      {/* paper grain, MULTIPLY at a low strength */}
      <svg width="100%" height="100%" style={{position: 'absolute', mixBlendMode: 'multiply', opacity: 0.35}}>
        <filter id="paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#paper)" />
      </svg>
      {/* window-blind shadow from the top-right at ~30%, drifting slowly so the light feels alive */}
      <AbsoluteFill
        style={{
          inset: -300,
          transform: `rotate(-24deg) translateX(${frame * 0.15}px)`,
          background: 'repeating-linear-gradient(90deg, #3A322B 0 70px, transparent 70px 150px)',
          filter: 'blur(14px)',
          opacity: 0.18,
          mixBlendMode: 'multiply',
          maskImage: 'radial-gradient(70% 60% at 85% 10%, #000 0%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(70% 60% at 85% 10%, #000 0%, transparent 70%)',
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- FOCAL OBJECT: volume + texture + cast shadow + contact shadow ----------
const SIZE = 460; // ~42% of frame width, dead center
const Sphere: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <div
    style={{
      width: SIZE,
      height: SIZE,
      borderRadius: '50%',
      position: 'absolute',
      // the gradient fill is lit from the top-left
      background: 'radial-gradient(circle at 32% 28%, #F6E2B0 0%, #D9A85A 38%, #8A5A22 78%, #4A2E12 100%)',
      ...style,
    }}
  />
);

const FocalObject: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {p, style} = blurPop(frame, start, 18, 50);
  // value-graph overshoot on rotation: -6deg -> slightly past 0 -> 0
  const rot = tween(frame, start, 22, -6, 0, EASE.overshoot);
  // constant life: rotation-only wiggle for a big object (no position shake)
  const idle = wiggle(frame / fps, 0.35, 1.2, 3) * p;

  return (
    <div
      style={{
        position: 'absolute',
        left: 540 - SIZE / 2,
        top: 960 - SIZE / 2 + 40,
        width: SIZE,
        height: SIZE,
        ...style,
        transform: `${style.transform} rotate(${rot + idle}deg)`,
      }}
    >
      {/* CAST SHADOW: black silhouette copies smeared away from the top-left light (CC Radial Fast Blur) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sphere
          key={i}
          style={{
            background: '#2a2018',
            filter: `blur(${10 + i * 6}px)`,
            transform: `translate(${18 + i * 16}px, ${22 + i * 20}px) scale(${1 + i * 0.015})`,
            opacity: 0.42 * (1 - i / 6) * p,
            mixBlendMode: 'multiply',
          }}
        />
      ))}
      {/* CONTACT SHADOW: grounds the object */}
      <div
        style={{
          position: 'absolute',
          left: SIZE * 0.15,
          top: SIZE * 0.92,
          width: SIZE * 0.7,
          height: SIZE * 0.14,
          borderRadius: '50%',
          background: '#1d160f',
          filter: 'blur(14px)',
          opacity: 0.35 * p,
        }}
      />
      <Sphere />
      {/* HALFTONE matted to the object, MULTIPLY */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          mixBlendMode: 'multiply',
          opacity: 0.35,
          background: 'radial-gradient(#3b2a14 32%, transparent 36%) 0 0 / 9px 9px',
          maskImage: 'radial-gradient(circle at 70% 75%, #000 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 70% 75%, #000 0%, transparent 75%)',
        }}
      />
      {/* INNER SHADOW + rim light: volume */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          boxShadow: 'inset -30px -40px 70px rgba(30,18,6,.55), inset 10px 12px 24px rgba(255,245,220,.55)',
        }}
      />
    </div>
  );
};

// ---------- ORBIT RING: trim-path draw (stroke-dashoffset), tilted, split into a back and a front half ----------
// The back half renders behind the sphere and the front half in front of it (a depth sandwich), so the ring
// reads as wrapping around the object instead of being pasted on top.
const OrbitRing: React.FC<{start: number; half: 'back' | 'front'}> = ({start, half}) => {
  const frame = useCurrentFrame();
  const draw = tween(frame, start, 30, 0, 1, EASE.settle);
  const clipId = `ring-${half}`;
  return (
    <svg
      width={1080}
      height={1920}
      style={{position: 'absolute', inset: 0, transform: 'rotate(-14deg)', transformOrigin: '540px 1000px'}}
    >
      <clipPath id={clipId}>
        <rect x={0} y={half === 'back' ? 0 : 1000} width={1080} height={half === 'back' ? 1000 : 920} />
      </clipPath>
      <ellipse
        clipPath={`url(#${clipId})`}
        cx={540}
        cy={1000}
        rx={360}
        ry={92}
        fill="none"
        stroke="#5a3d1c"
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - draw}
        opacity={0.55}
      />
    </svg>
  );
};

// ---------- TITLE: word-by-word blur-pop with irregular stagger + highlighter wipe ----------
const Title: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame();
  const words = ['Focus', 'compounds.'];
  const starts = humanStagger(words.length, start, 4, 11);
  const hl = tween(frame, starts[1] + 14, 10, 0, 1, EASE.sharp); // ~0.4 s snappy X-wipe

  return (
    <div
      style={{
        position: 'absolute',
        top: 430,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        gap: 26,
        fontFamily: SERIF,
        fontSize: 118,
        fontWeight: 700,
        letterSpacing: -2,
      }}
    >
      {words.map((w, i) => {
        const {style} = blurPop(frame, starts[i], 15, 22);
        return (
          <span key={w} style={{position: 'relative', display: 'inline-block', ...style}}>
            {i === 1 && (
              // HIGHLIGHTER: anchored left, scaleX 0 -> 1, MULTIPLY, halftone inside
              <span
                style={{
                  position: 'absolute',
                  left: -10,
                  right: -10,
                  top: '52%',
                  height: '40%',
                  background: `radial-gradient(#b86b00 30%, transparent 34%) 0 0 / 7px 7px, ${ACCENT}`,
                  mixBlendMode: 'multiply',
                  opacity: 0.75,
                  transformOrigin: 'left center',
                  transform: `scaleX(${hl}) rotate(-1.2deg)`,
                  borderRadius: 6,
                }}
              />
            )}
            <span style={{position: 'relative', background: INK_GRAD, WebkitBackgroundClip: 'text', color: 'transparent'}}>
              {w}
            </span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- SUBTITLE: small, low-contrast (premium), rises 15 px over 12 frames ----------
const Subtitle: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame();
  const words = 'Small daily reps. Unfair long-term results.'.split(' ');
  const starts = humanStagger(words.length, start, 2, 5);
  return (
    <div
      style={{
        position: 'absolute',
        top: 1420,
        width: '100%',
        textAlign: 'center',
        fontFamily: SANS,
        fontSize: 40,
        color: '#3A322B',
        opacity: 0.6,
      }}
    >
      {words.map((w, i) => {
        const {style} = blurPop(frame, starts[i], 12, 15, EASE.out);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: 12, ...style}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

// ---------- EDGE ELEMENTS: blurred, low-contrast corners for depth (foreground layer) ----------
const EdgeElements: React.FC = () => {
  const frame = useCurrentFrame();
  const inP = tween(frame, 30, 40, 0, 1, EASE.settle);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: -120,
          top: 1640 + (1 - inP) * 80,
          width: 420,
          height: 300,
          borderRadius: 20,
          background: 'linear-gradient(160deg,#c9b89c,#a8916f)',
          transform: 'rotate(-9deg)',
          filter: 'blur(9px)',
          opacity: 0.7 * inP,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 70,
          top: 1560 + (1 - inP) * 60,
          width: 14,
          height: 380,
          borderRadius: 7,
          background: '#3A322B',
          transform: 'rotate(28deg)',
          filter: 'blur(7px)',
          opacity: 0.35 * inP,
        }}
      />
    </>
  );
};

// ---------- CAMERA: null stacking (each wrapper owns one move; the moves overlap) ----------
const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  // null1: opening zoom-out reveal, heavy ease-out
  const reveal = tween(frame, 0, 60, 1.16, 1, EASE.out);
  // null2: Z-rotation during the reveal plus a small lateral settle (symmetric camera ease, overlapping)
  const rot = tween(frame, 0, 55, 1.6, 0, EASE.camera);
  const panX = tween(frame, 20, 50, -24, 0, EASE.camera);
  // drift: constant linear push so the hold never dies
  const drift = tween(frame, 0, durationInFrames, 1, 1.04, (t) => t);
  // micro handheld shake, posterized to 8 fps for a stop-motion feel
  const t = posterize(frame, fps, 8) / fps;
  const shakeX = wiggle(t, 3, 2, 1);
  const shakeY = wiggle(t, 3, 2, 2);

  return (
    <AbsoluteFill style={{transform: `translate(${panX + shakeX}px, ${shakeY}px) rotate(${rot}deg)`}}>
      <AbsoluteFill style={{transform: `scale(${reveal})`, transformOrigin: '540px 1000px'}}>
        <AbsoluteFill style={{transform: `scale(${drift})`, transformOrigin: '540px 1000px'}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- FINISH: vignette + edge blur + boiling grain ----------
const Finish: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2); // the grain boils at ~12 fps, never static
  return (
    <>
      <AbsoluteFill
        style={{
          backdropFilter: 'blur(10px)',
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 60%, #000 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 60%, #000 100%)',
        }}
      />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, transparent 55%, rgba(58,40,22,.28) 100%)'}} />
      <svg width="100%" height="100%" style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.14}}>
        <filter id={`grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
      </svg>
    </>
  );
};

// ---------- SCENE ----------
export const WhiteMinimalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  // EXIT transition: whole frame scale 1 -> 1.1 + blur 0 -> 30, accelerating (blur-zoom into the next shot)
  const exitStart = durationInFrames - 12;
  const exitP = tween(frame, exitStart, 12, 0, 1, EASE.exit);

  return (
    <AbsoluteFill style={{background: PAPER_B, overflow: 'hidden'}}>
      {/* POSTERIZE TIME 12.5 fps on the whole precomp = hand-made feel */}
      <Freeze frame={posterize(frame, fps, 12)}>
        <AbsoluteFill style={{transform: `scale(${1 + 0.1 * exitP})`, filter: `blur(${exitP * 30}px)`}}>
          <Camera>
            <Background />
            {/* order of meaning: title -> object -> ring -> subtitle, overlapping, never all at once */}
            <OrbitRing start={34} half="back" />
            <FocalObject start={14} />
            <OrbitRing start={34} half="front" />
            <Title start={6} />
            <Subtitle start={40} />
            <EdgeElements />
          </Camera>
          <Finish />
        </AbsoluteFill>
      </Freeze>
    </AbsoluteFill>
  );
};
