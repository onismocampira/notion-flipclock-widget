---
name: human-motion-design
description: Use when creating, prompting, or critiquing motion graphics or edited video in code-to-video tools (Remotion, HyperFrames, GSAP, CSS/Canvas/WebGL, Motion Canvas, Manim, or any prompt-to-video tool), when animation looks robotic, linear, floaty, flat, "AI-made" or "PowerPoint-like", or when asked to break down a reference animation (After Effects, YouTube edit, reel, SaaS trailer, explainer) into how it was built and rebuild it.
---

# Human Motion Design

## Overview

Professional motion editors don't make "animations". They **design a still frame, then animate it, then
fly a camera through it**. Code-generated video looks machine-made because it skips the design pass,
moves everything linearly at once, and never lets the frame breathe.

This skill is distilled from step-by-step After Effects tutorials and finished edits by two top editors,
Joseph (video editing) and yoar7. Those sources cover Apple-style UI, SaaS trailers, Vox and documentary
work, Iman Gadzhi, Dan Koe, Houston Kold 3D, White Minimal reels, talking-head inserts, match cuts and
3D reels. Every AE technique is mapped here to a code equivalent.

**Core principle:** *Design → Animate → Camera.* Every element enters fast and settles slowly; every
move overlaps the next; nothing appears or disappears without motion; something is always moving;
the whole frame is finished with texture, depth and a lens.

## The workflow (do it in this order)

1. **Script → beats.** Each sentence or idea becomes one visual beat. Write a **cue sheet** with every
   on-screen event, its timestamp and its SFX ([breakdown-and-planning.md](breakdown-and-planning.md)).
2. **Pick a style = 5 constants.** Layout, typography, colors, background and shape theory (one corner
   radius everywhere). Hold them constant for the whole video ([styles.md](styles.md)).
3. **DESIGN each beat as a still frame.** Grid and focal point, balance, 60/30/10 color, depth layers.
   Build the canvas *larger* than the frame so a camera can travel
   ([layout-and-design.md](layout-and-design.md)).
4. **Add effects** for depth, texture and light: gradients, inner shadows, cast shadows, halftone and
   paper, subtle glow, light sweeps ([effects-to-code.md](effects-to-code.md)).
5. **ANIMATE each element.** Use a fast-start/long-tail ease, offset the direction, stagger, overlap,
   and settle with a bounce or overshoot ([easing-and-timing.md](easing-and-timing.md)).
6. **CAMERA.** Stack transform "nulls", give the camera slow-in/slow-out moves, cut to focal points, and
   keep a constant drift, parallax and depth of field ([camera.md](camera.md)).
7. **FINISH the whole frame** with motion blur, vignette, edge blur, grain, and posterize time where
   the style wants it.
8. **Critique pass.** Check the result against the Red Flags below. Then render frames and look at them.

To **analyze** a reference animation, run the same order backwards: ASSETS → EFFECTS → ANIMATION → CAMERA
→ FINISH. Use the template in [breakdown-and-planning.md](breakdown-and-planning.md).

## Quick reference: the numbers pros actually use

| Thing | Value |
|---|---|
| Default element ease | Fast start, long ease-out tail, "almost there but still moving": `cubic-bezier(0.16,1,0.3,1)` |
| Sharp yoar7 graph | `cubic-bezier(0.05,0.7,0.1,1)`: velocity spikes in the first frames |
| Camera ease | Symmetric slow-in/slow-out, AE influence 70/70–80/80: `cubic-bezier(0.7,0,0.3,1)` |
| Exit / transition out | Accelerate: `cubic-bezier(0.7,0,0.84,0)`, often after a tiny anticipation |
| Linear | Only for constant drifts (slow zoom, idle spin), never for an arrival |
| Pop-in | 0.3–0.5 s: translate 20–40 px + opacity 0→1 + blur 15→0 (+ scale 110→100 or 50→100) |
| Text drift-in | 12 frames, 15–20 px, expo ease-out |
| Stagger | Words 0.05 s; list items 2–5 frames, *deliberately irregular* (2, 3, 4f); data points 0.15 s; a wave of rows 1 frame each |
| Overlap | The next element starts *before* the previous one settles |
| Camera pan between beats | ~1.5 s; slow push 3 s; punch zoom 0.3–0.8 s with motion blur |
| Click | 0.2 s: cursor scale 1→0.67→1, target 1→0.95→1 |
| Bounce settle | Decaying sine, amplitude 0.1–0.3, frequency ~2; the first bounce is fastest |
| Overshoot | Small: scale 1.04–1.1, rotation 0.5°, then settle |
| Frame rate | 24–25 fps; Posterize Time 12–15 for a hand-made feel, 4 fps on wiggles |
| Motion blur | On everything that moves (shutter 180–360°) |
| Glow | Subtle: AE Deep Glow exposure 0.1–0.5 ≈ 1–3 stacked soft shadows at 20–40% alpha |
| Corner radius | Pick one value and never change it (e.g. 20 px) |

## Non-negotiables (what makes it look human)

- **Never linear on an arrival.** Real objects accelerate and decelerate. Linear = robotic.
- **Never pop on or off.** Every element animates in *and* out (position + opacity + blur at minimum).
- **No dead holds.** During a hold, something keeps moving: a slow camera drift (scale 1.00→1.04), a
  low wiggle, or texture that boils. "The scene died" is the most common critique.
- **Sequence by meaning, not all at once.** Headline first, then children in reading order (clockwise
  from the right, or top→bottom). Elements of *one* idea move in sync and in opposite directions
  (object from the top, its label from the bottom).
- **Imperfection on purpose.** Irregular stagger, nothing perfectly straight (±0.5–2° rotation),
  posterized jitter, grain. A perfectly uniform algorithmic offset looks generated.
- **Restraint.** Glow, shake and texture should be "almost unnoticeable". If you can clearly see the
  effect, turn it down. Pros *remove* glow from secondary text.
- **One focal point per beat.** Darken, blur and desaturate everything else.
- **Consistent light.** One light direction (usually top-left), so every cast shadow falls bottom-right.
- **Textures move.** A static grain or paper overlay over moving content looks pasted on. Boil it at 12 fps
  or move it with the camera.
- **Hold long enough to read.** Text stays on screen until it can be read twice.

## Tool mapping cheat sheet

| AE concept | Remotion | HyperFrames / GSAP | CSS / SVG |
|---|---|---|---|
| Keyframe + graph | `interpolate(f,[a,b],[x,y],{easing:Easing.bezier(...)})` | `tl.fromTo(el,{...},{ease:"expo.out"},t)` | `transition-timing-function: cubic-bezier()` |
| Bounce / overshoot | `spring({damping:12})` or the decaying-sine helper | `ease:"back.out(1.4)"`, `"elastic.out(1,0.5)"` | `linear()` easing with an overshoot |
| Null object / parenting | Nested `<div>`s, each with its own transform | Nested wrappers, one tween per wrapper | Nested transforms |
| 3D camera | `perspective` + `preserve-3d` world div, inverse transform | Same, or Three.js adapter | `perspective`, `translateZ` |
| Posterize Time | `<Freeze frame={Math.floor(f/s)*s}>` | `ease:"steps(n)"` or quantize the time | `steps()` |
| Wiggle | `noise2D` from `@remotion/noise` or sum of sines | Seeded noise function in `onUpdate` | — |
| Trim Paths | `evolvePath()` from `@remotion/paths` | `strokeDashoffset` tween / DrawSVG | `stroke-dashoffset` |
| Motion blur | `<CameraMotionBlur>` / `<Trail>` from `@remotion/motion-blur` | Velocity-scaled blur filter | Directional blur via SVG |
| Track matte | `mask-image` / `clip-path` / SVG `<mask>` | Same | Same |

Full effect-by-effect translation: [effects-to-code.md](effects-to-code.md).

## Red flags: stop and fix

- Every element starts at frame 0 or moves on the same frame → sequence it and stagger it.
- Equal, regular stagger (every 5 frames exactly) → make it irregular.
- `ease-in-out` on element entrances → use a fast-start ease-out instead (in-out is for camera moves).
- An element just *appears* → add a 6–15 frame entrance.
- A hold with zero motion → add a drift.
- Flat solid background → add a gradient, then texture, a grid or dots, and a vignette.
- An object floats with no contact or cast shadow → add one, falling away from the light.
- Bright, obvious glow everywhere → divide it by 3 and keep it on the hero element only.
- A cutout's color doesn't match the scene → tint or color-match it, or desaturate it.
- Text the same size as everything else → set a hierarchy: a small light label over a large bold value.
- Camera cuts with no movement inside → keep a continuous slow push across the cuts.

## Common mistakes

| Mistake | Fix |
|---|---|
| Animating the final layout directly | Design the still first, then animate *into* it |
| Big travel distances (100 px+) for text | 15–40 px; big moves look "weird" |
| Animating by characters for body text | Animate by words (less busy); characters are for hero words |
| Bounce on everything | Bounce for playful UI/SaaS; documentary and minimal styles use pure ease-out |
| Camera ease copied from elements | Camera = symmetric S-curve; elements = front-loaded ease-out |
| Effects without a light model | Decide the light direction first; shadows, sweeps and rim light all follow it |

## Working example

[examples/remotion/](examples/remotion/) contains a runnable Remotion scene in the White Minimal style,
and [examples/hyperframes/index.html](examples/hyperframes/index.html) contains the same ideas in HyperFrames/GSAP.
Both show:

- easing presets
- irregular stagger
- the blur-pop
- a highlighter wipe
- trim-path draws
- a null-stacked camera with constant drift
- a cast shadow, halftone, inner shadow and grain boil
- posterize time
- a finishing stack and a zoom-blur exit

Raw per-video research notes, with source video IDs: [research/source-notes.md](research/source-notes.md).
