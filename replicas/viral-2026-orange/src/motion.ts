// Human-motion helpers for Remotion. Pure functions of the frame, so renders are deterministic.
import {Easing, interpolate} from 'remotion';

// AE speed-graph shapes as cubic-beziers. See ../../easing-and-timing.md.
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // element arrival: fast start, long tail
  sharp: Easing.bezier(0.05, 0.7, 0.1, 1), // yoar7 "pull influence hard left"
  settle: Easing.bezier(0.22, 1, 0.36, 1), // gentle documentary settle
  overshoot: Easing.bezier(0.2, 1.3, 0.3, 1), // value-graph overshoot, felt not seen
  camera: Easing.bezier(0.7, 0, 0.3, 1), // symmetric 70/70 slow-in / slow-out
  exit: Easing.bezier(0.7, 0, 0.84, 0), // accelerate out
  easy: Easing.bezier(0.33, 0, 0.67, 1), // F9 easy ease
};

/** One keyframe pair. Clamped, so the value holds before the start and after the end. */
export const tween = (
  frame: number,
  start: number,
  dur: number,
  from: number,
  to: number,
  ease: (t: number) => number = EASE.out,
) =>
  interpolate(frame, [start, start + dur], [from, to], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Seeded RNG (mulberry32). Never use Math.random in a render. */
export const rng = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Irregular stagger: start frames for n items. The spacing is base +/- jitter, so it never looks
 * algorithmic (e.g. 2,3,4,2 frames instead of 3,3,3,3).
 */
export const humanStagger = (n: number, start: number, base = 3, seed = 1) => {
  const r = rng(seed);
  const out: number[] = [];
  let t = start;
  for (let i = 0; i < n; i++) {
    out.push(t);
    t += Math.max(1, base + Math.round(r() * 3 - 1)); // base-1 .. base+2
  }
  return out;
};

/** Smooth deterministic wiggle, like AE wiggle(freq, amp). t is in seconds. */
export const wiggle = (t: number, freq: number, amp: number, seed = 0) =>
  amp *
  (0.6 * Math.sin(2 * Math.PI * freq * t + seed * 1.7) +
    0.4 * Math.sin(2 * Math.PI * freq * 1.618 * t + seed * 3.1));

/** Posterize Time: quantize a frame to a lower rate (25 -> 12.5 fps when step = 2). */
export const posterize = (frame: number, fps: number, targetFps: number) => {
  const step = Math.max(1, Math.round(fps / targetFps));
  return Math.floor(frame / step) * step;
};

/** Inertial bounce added after an arrival (AE bounce expression). t = seconds since arrival. */
export const bounce = (t: number, velocity: number, amp = 0.05, freq = 2.5, decay = 6) =>
  t < 0 ? 0 : (velocity * amp * Math.sin(freq * t * 2 * Math.PI)) / Math.exp(decay * t);

/**
 * The blur-pop entrance: position, blur, opacity and scale together. Returns the progress so callers
 * can drive extra properties from the same ease.
 */
export const blurPop = (frame: number, start: number, dur = 15, dist = 20, ease = EASE.out) => {
  const p = tween(frame, start, dur, 0, 1, ease);
  return {
    p,
    style: {
      opacity: Math.min(1, p * 1.6), // opacity arrives a bit before the position settles
      filter: `blur(${(1 - p) * 10}px)`,
      transform: `translateY(${(1 - p) * dist}px) scale(${1.1 - 0.1 * p})`,
    } as const,
  };
};

/** Linear interpolation. */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Keyframed path: [frame, value] pairs, eased per segment. */
export const keys = (frame: number, kf: Array<[number, number]>, ease: (t: number) => number = EASE.camera) => {
  if (frame <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) {
    const [f0, v0] = kf[i];
    const [f1, v1] = kf[i + 1];
    if (frame <= f1) return tween(frame, f0, f1 - f0, v0, v1, ease);
  }
  return kf[kf.length - 1][1];
};
