# Easing & Timing

The single biggest difference between human and machine motion. Pros look at the **speed graph**:
how fast a property changes over time.

## Reading AE graphs → code

AE keyframes have *influence* (how long the handle pulls, 0–100%) and *speed* (velocity at the key).
With speed 0 at both keys, outgoing influence `a` on the first key and incoming influence `b` on the
second key give:

```
cubic-bezier(a/100, 0, 1 - b/100, 1)
```

| AE description | Speed graph shape | cubic-bezier | GSAP |
|---|---|---|---|
| Linear | Flat line | `linear` | `none` |
| F9 Easy Ease (33/33) | Gentle hill | `0.33,0,0.67,1` | `power1.inOut` |
| Camera "middle graph" 70/70 | Tall symmetric bell | `0.7,0,0.3,1` | `power3.inOut` |
| Camera 75/75 | Taller bell | `0.75,0,0.25,1` | `power4.inOut` |
| Camera 80/80 | Very tall bell, near-instant middle | `0.8,0,0.2,1` | `expo.inOut` |
| **Element ease-out** ("start fast, slow down a lot") | Spike at the start, long decay | `0.16,1,0.3,1` | `expo.out` |
| **Sharp / silky** (yoar7: "pull influence hard left") | Spike in the first 2–3 frames, very long tail | `0.05,0.7,0.1,1` | `expo.out` / `power4.out` |
| Gentle settle (documentary) | Moderate decay | `0.22,1,0.36,1` | `power3.out` |
| Accelerate out ("start slow end fast") | Ramp up to the end | `0.7,0,0.84,0` | `expo.in` / `power3.in` |
| Overshoot (value graph past the target) | Goes past 100% and comes back | `0.2,1.3,0.3,1` (subtle) · `0.34,1.56,0.64,1` (strong) | `back.out(1.2)` |

**The human signature is the long tail.** In yoar7's words, the graph "starts at 0, spikes early to max,
then decays smoothly: almost at its destination but still moving". Make animations *lengthy* with
*sharp* graphs (e.g. 20–40 frames), then shift them earlier so the readable part lands on the beat.

## Which ease where

- **Element entrances**: front-loaded ease-out (`expo.out`). Never ease-in-out.
- **Element exits**: accelerate out (`expo.in`), shorter than the entrance (~60–70% of its length).
- **Camera, nulls, reframes, panning a sentence to keep it centered**: symmetric slow-in/slow-out.
  "Every movement starts slow and ends slow so movements flow together."
- **Constant drifts** (slow zoom across a hold, idle 3D rotation, background pan): linear.
- **Anticipation turnaround**: the reversal key itself is linear, so there is no dead pause at the
  pull-back.
- **Physics** (bounce, impact): the first bounce is the fastest. Look at real footage for timing, for
  example pins scattering ~10 frames after the ball hits and settling over ~20 frames.

## Springs and bounce

Pros use *Bounce It*, *Smart Bounce* or the inertial bounce expression on position, scale and rotation.
In yoar7's words, "Bounces make everything look connected." Apply them to playful UI, SaaS, icon pops and
badges. Leave them off documentary, minimal and Vox work.

Inertial bounce (AE expression ported). It applies *after* a keyframed arrival, using the arrival
velocity:

```ts
// t = seconds since arrival, v = velocity at arrival (units/s)
const bounce = (t: number, v: number, amp = 0.05, freq = 2.5, decay = 6) =>
  t < 0 ? 0 : (v * amp * Math.sin(freq * t * 2 * Math.PI)) / Math.exp(decay * t);
```

Remotion springs that read as "pro":

| Feel | `spring({ config })` |
|---|---|
| Snappy pop, slight overshoot | `{ damping: 14, stiffness: 180, mass: 0.8 }` |
| Bouncy icon / badge | `{ damping: 9, stiffness: 140, mass: 1 }` |
| Heavy, no overshoot (settle) | `{ damping: 30, stiffness: 120, mass: 1 }` |

Sync the graph's peak to the bounce: put keys ~5 frames apart so the overshoot lands where the speed
spike ends.

## Overshoot without springs

Use a value-graph overshoot. Drag the target past its value, then settle: rotation −5° → +0.5° → 0°, or
scale 0 → 1.06 → 1. Keep it small. The overshoot should be *felt*, not seen.

## Anticipation

Before a big move, pull back slightly in the opposite direction (5–10% of the distance, 4–8 frames).
"Almost unnoticeable is the nicest." Example exit: y +12 px over 6f (linear), then y −1400 px over
12f (`expo.in`) with a rotation.

Text anticipation before an exit: scale 100 → 110 (anticipation) → 0, with a bounce.

## Stagger and overlap

- **Irregular stagger**: offsets like 2, 3, 4, 2, 5 frames, never a perfect constant. Use a seeded
  random `base + rand(-1..+2)` frames.
- **Overlap**: start the next element at ~50–70% of the previous one's duration. Arrows start
  "before the previous animation finishes".
- **Group, don't flood**: bring pieces in by groups (all icons on the left, then the right), never all at once.
- **Wave**: rows or digits offset by exactly 1 frame each give a ripple. This is the one place a
  regular offset is right.
- **Opposite directions for a synced pair**: an object comes from the top, its label from the bottom.
- **Direction variety**: copy one recipe, then vary the entrance side per element (left, right, bottom).

## Measured timings from finished edits

| Event | Duration | Ease |
|---|---|---|
| Card or text pop with overshoot | 0.3–0.5 s | Ease-out + overshoot |
| Highlighter wipe (X-scale 0→1, anchored left) | 0.4 s | Snappy ease-out |
| Text lines writing down | 0.8 s total | Ease-out, 3f stagger |
| Camera pan between 3 positions | ~1.5 s each | Slow-in/slow-out |
| Slow push with focus pull | 3.0 s | Slow-in/slow-out |
| Fast zoom-out reveal | 0.8 s | Ease-out + motion blur |
| Ink wipe transition | ~1.5 s | Snappy ease-out |
| Trim-path connecting line | 1.2 s | Slow-in/slow-out |
| Transition line draw | 0.6 s | Fast start |
| Data points | 0.15 s stagger | Scale bounce |
| Split container (cards slide apart) | 0.6 s | Exponential ease-out |
| Words of a headline | 0.05 s stagger | Pop |
| Blur-pop (White Minimal) | ~15 frames | Scale 110→100, blur 15→0 |
| Return from graphic to A-roll | 10 frames | Scale 110→100 + blur 30→0 |
| Punch-in on a face | ~20 frames | Sharp ease-out |
| Settle push on a photo | 40–50 frames | Scale 130→100 |
| Dan Koe element entrance | ~10 frames | Sharp + motion blur |
| Click | 0.2 s | — |
| UI element (position + opacity) | ~20 frames | Sharp front-loaded |
| Caption loop | Fade 50→100 % over 20f, dip to 0 on a cue | — |

## Frame rate and Posterize Time

- Comps are 24 or 25 fps. 30 is fine for UI work, but 24 reads more "film".
- **Posterize Time** on the final precomp gives a deliberately choppy, hand-made look:
  - 12–18 fps for yoar7 work
  - 15 for Vox
  - 14 for Iman Gadzhi
  - 12 for White Minimal and old-school text pops
- Posterize Time **4 fps applied to a wiggle** gives a jittery stop-motion shake (the Ali Abdaal look).
- Posterize the *time input* and keep the render at full fps. In Remotion, use
  `<Freeze frame={Math.floor(frame/step)*step}>` or quantize `frame` before computing.

## Wiggle (constant life)

AE `wiggle(freq, amp)` is smooth noise. Typical values:

- Position: `wiggle(2–4, 20–40 px)` with Posterize 4, for jitter.
- Rotation: amplitude 0.5–5°, around a meaningful pivot (a magnifier pivots at its handle tip).
- Big objects: rotation wiggle only, with no position shake.
- Micro camera shake (S_Shake): amplitude ~0.011–0.013, barely visible.

```ts
// smooth deterministic wiggle (sum of incommensurate sines; or use @remotion/noise noise2D)
const wiggle = (t: number, freq: number, amp: number, seed = 0) =>
  amp * (0.6 * Math.sin(2*Math.PI*freq*t + seed*1.7) + 0.4 * Math.sin(2*Math.PI*freq*1.618*t + seed*3.1));
```

## Motion blur

Motion blur goes on *everything that moves*, at shutter angle 180–360°. "The more motion blur, the more
realistic." In code:

- **Remotion**: wrap fast-moving layers in `<CameraMotionBlur shutterAngle={180} samples={10}>` from
  `@remotion/motion-blur`. It is real accumulation but costs render time.
- **Cheap**: compute per-frame velocity `|x(f) - x(f-1)|`. For fast-moving text, add
  `filter: blur(min(v*0.15, 12)px)` *only during the fast part*.
- **Directional**: an SVG `feGaussianBlur stdDeviation="v*k 0"` on a rotated group, aligned to the motion.
