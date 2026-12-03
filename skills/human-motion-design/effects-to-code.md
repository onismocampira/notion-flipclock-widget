# After Effects → Code: Effect Dictionary

Each entry gives what it is for, the pro parameters, and a web/Remotion equivalent. The CSS works in
Remotion (Chromium) and HyperFrames (HTML/GSAP). Animate any number below via the timeline.

**Rule of restraint:** if the effect is obvious at first glance, it is too strong. Halve it.

---

## Gradients and backgrounds

**Gradient Ramp (linear or radial).** This is the base of every background and the fill of every shape and text.
```css
background: radial-gradient(120% 90% at 50% 40%, #1b2a6b 0%, #070b1f 100%); /* radial vignette bg */
background: linear-gradient(180deg, #ffffff 0%, #e9e9ee 100%);              /* light long-form */
```

**Gradient text** (white→gray, red→dark red):
```css
background: linear-gradient(180deg,#fff,#b9b9c0); -webkit-background-clip:text; color:transparent;
```

**4-Color Gradient with high blend** gives a soft mesh. Keyframe the points so the gradient drifts, and
keyframe the points along with the shape when it resizes.
```css
background:
  radial-gradient(60% 60% at 0% 0%,   #e9d8ff 0%, transparent 70%),
  radial-gradient(60% 60% at 100% 0%, #ffd6e8 0%, transparent 70%),
  radial-gradient(60% 60% at 0% 100%, #d6f0ff 0%, transparent 70%),
  radial-gradient(60% 60% at 100% 100%,#fff1d6 0%, transparent 70%), #f6f3fa;
```

**Soft color blobs** (pen shapes with Gaussian blur 350 at 50%, plus a mirrored hue-shifted copy at 30%):
large absolutely positioned circles with `filter: blur(120px); opacity:.5`, each drifting on slow
sines with different periods (8–14 s).

**Grid overlay** (Venetian Blinds ×2 at 10%, feathered): 
```css
background-image: linear-gradient(#0000 calc(100% - 1px), #fff 0), linear-gradient(90deg,#0000 calc(100% - 1px), #fff 0);
background-size: 80px 80px; opacity:.08;
mask-image: radial-gradient(closest-side, transparent 30%, #000 100%); /* fades toward the middle */
```

**Dotted background** (dark styles): `radial-gradient(#ffffff22 1.2px, transparent 1.6px) 0 0/22px 22px`.

**Radio Waves + Echo** (expanding rings): 5–7 concentric `border:2px` circles. Each scales 0→3 and
fades out over a 6 s lifespan, staggered, under a radial vignette.

---

## Light and glow

**Deep Glow** (soft bloom). Keep it subtle: exposure 0.1–0.5. Dan Koe line-art is the exception, with a
huge glow. Raise the *threshold* so only the brightest parts glow.
```css
filter: drop-shadow(0 0 6px rgb(255 255 255 / .35)) drop-shadow(0 0 24px rgb(90 140 255 / .25));
```
For a real bloom, put a blurred duplicate behind the element with `mix-blend-mode: screen`,
`filter: blur(20px) brightness(1.4)` and `opacity: .3–.6`.

- Keyframe the exposure as a beat accent (0 → 1 → 0.3).
- Remove glow from secondary text.
- **Contain** glow inside the element's group so it doesn't bleed over everything.

**Light Sweep (shine pass)** is a diagonal band crossing a card, number or icon once:
```css
.shine{position:absolute;inset:0;border-radius:inherit;overflow:hidden;mix-blend-mode:overlay}
.shine::after{content:"";position:absolute;inset:-50%;
  background:linear-gradient(115deg,transparent 40%,rgb(255 255 255/.55) 50%,transparent 60%);
  transform:translateX(var(--sweep)); }  /* animate --sweep -100% → 100%, ease-in-out, 0.8–1.2 s */
```

**Edge light / rim highlight** (Light Sweep with intensity 0 and edge thickness 3–6) is a thin bright
inner edge on one side:
```css
box-shadow: inset 2px 2px 0 rgb(255 255 255/.55), inset -1px -1px 0 rgb(0 0 0/.15);
```

**Rotating border light** (Joseph's signature). A black duplicate in ADD blend with a wide light sweep;
the sweep *direction* is keyframed so light travels around the edge.
```css
.card{position:relative;border-radius:20px}
.card::before{content:"";position:absolute;inset:-2px;border-radius:inherit;padding:2px;
  background:conic-gradient(from var(--a), transparent 0 70%, #ffb347 85%, transparent 100%);
  -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite:xor; mask-composite:exclude; filter:drop-shadow(0 0 6px #ffb347)}
/* animate --a 0deg → 360deg linearly over the whole scene (register with @property for CSS anim) */
```

**Light-ring reveal**: 2–3 rotating border lights of different colors start apart and converge.

**Light leak** (OVERLAY): a big warm radial gradient (orange→transparent) with
`mix-blend-mode: overlay` at 40–60%, drifting slowly.

---

## Shadows and volume

**Drop shadow (cards, logos).** Very subtle: distance 15–17, softness 40–45, opacity 7–25%.
```css
box-shadow: 0 15px 45px rgb(20 10 40 / .08), 0 2px 6px rgb(20 10 40 / .06);
```

**Inner shadow / inner glow** gives volume (AE inner glow black at 25%, or inner shadow size 55 at 55%):
```css
box-shadow: inset 0 0 40px rgb(0 0 0 / .25);                 /* inner glow black = soft inner shadow */
box-shadow: inset 0 -18px 40px rgb(0 0 0 / .18), inset 0 10px 30px rgb(255 255 255 / .5); /* volume */
```

**Cast shadow (the White Minimal signature).** Duplicate the object, fill it black, then apply CC Radial Fast Blur
toward the side away from the light (amount 69–94) at 35–65% opacity. In code, put a silhouette copy
behind the object, offset away from the light, blurred, and smeared with several decaying copies:
```tsx
{[0,1,2,3,4,5].map(i => (
  <Obj key={i} style={{position:'absolute', filter:`brightness(0) blur(${6+i*4}px)`,
    transform:`translate(${12+i*10}px, ${14+i*12}px) scale(${1+i*0.02})`,
    opacity: 0.5*(1-i/6), mixBlendMode:'multiply'}}/>
))}
```
- Keep **one light direction** for the whole piece (top-left light, bottom-right shadow).
- Rotating objects' shadows rotate with them (parent the shadow to the object).

**Contact shadow.** A squashed black ellipse under the object: `scaleY(.15)`, `blur(10px)`, 30–40%.
It grounds cutouts so they don't float.

**Bevel / emboss** on cutouts: an inner highlight top-left plus an inner shadow bottom-right
(two inset box-shadows, or an SVG `feSpecularLighting` for images).

---

## Texture (the "human" grain)

**Halftone, matted to an object** (MULTIPLY 40–50%):
```css
.halftone{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.45;
  background:radial-gradient(#000 30%, transparent 32%) 0 0/7px 7px;
  -webkit-mask: var(--objectMask) center/contain no-repeat;}  /* or clip to the shape's border-radius */
```
On a highlighter rect, the halftone is matted to the rect.

**Paper or cardboard**: a texture image in `mix-blend-mode: multiply` at 30% (or color-burn), plus a
paper Tint. Procedurally, use SVG turbulence:
```html
<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="4" seed="3"/>
  <feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".18"/></feComponentTransfer></filter>
```

**Film grain / noise (10%), boiled.** Change the `seed` every 2 frames (12 fps) so it lives:
```tsx
const seed = Math.floor(frame / 2);
<svg style={{position:'absolute',inset:0,mixBlendMode:'overlay',opacity:.12}}>
  <filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed={seed}/></filter>
  <rect width="100%" height="100%" filter={`url(#g${seed})`}/></svg>
```

**Window or leaf shadow** (35%): a `repeating-linear-gradient` of dark bars rotated −20°, blurred
6–10 px, `mix-blend-mode:multiply`, drifting a few px.

**Scanlines** (aggressive 3D styles): `repeating-linear-gradient(0deg, #0000 0 3px, #0003 3px 4px)`.

---

## Distortion and organic motion

**Turbulent Displace** has three uses:
- waves (Bulge, low amount, the offset animated)
- living blobs (evolution 0→4 over the scene)
- a constant wobble at amount ~1 + Posterize 14 (the Iman Gadzhi look)

In code, apply an SVG displacement filter to a group and animate the seed or `baseFrequency` slowly, at
a posterized rate:
```html
<filter id="wobble"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="{s}"/>
  <feDisplacementMap in="SourceGraphic" scale="6"/></filter>   <!-- scale 2–8 = subtle -->
```

**Roughen Edges**: an organic edge on highlight boxes, or rounded image corners. In code, use the same
filter with a tiny `scale` (2–3) on the box. For clean rounded image corners, just use `border-radius`.

**Shatter (Glass)**: split the element into a grid of clipped tiles and fly each tile out with a random
rotation and velocity at the trigger frame (seeded random).

**Fisheye**: see [camera.md](camera.md). Use it only on 3D-text styles.

---

## Mattes and reveals (track mattes = masks)

| AE | Code |
|---|---|
| Alpha matte (content inside a shape) | `overflow:hidden` + `border-radius`, `clip-path`, or `mask-image` |
| Luma matte | `mask-image` with `mask-mode: luminance` (SVG `<mask>` is luminance by default) |
| Inverted matte | `mask-composite: exclude` or invert the luminance |
| Ink overlay luma reveal | An SVG mask: a circle grown from 0 with an `feTurbulence`+`feDisplacementMap` edge, or an ink video as `mask-image` |
| Fractal Noise brightness −100→100 dissolve | An SVG mask: `feTurbulence` → `feComponentTransfer` (`feFuncA type="linear" slope="8" intercept={p*9-8}`) animating `p` 0→1 |
| Linear Wipe (feather 95) | `mask-image: linear-gradient(...)` with an animated stop position |
| Radial Wipe (ring chart) | `conic-gradient` mask, or an SVG circle with `stroke-dasharray`, rotated −90° |
| Mask path sweep fill-screen | `clip-path: polygon()` with animated points from both sides |
| Circle / iris reveal | `clip-path: circle(r at x y)`, r from 0 to the frame diagonal (accelerating ease) |
| Through-the-eyes / through-text | The next scene inside a mask shaped like the text or holes; scale the mask up to cover the frame |

Layered circle wipes: 3–4 circles in progressively lighter tints of the accent, each delayed ~3 frames.
The last (white or next-scene background) holds into the next scene.

**Highlighter** (Vox): a rect in bright orange (#FFB703), `mix-blend-mode:multiply`, anchored left,
`scaleX 0→1` in 0.4 s with a snappy ease-out, with halftone matted inside. Text stays readable on top.

**Red highlight box behind a word**: the same, plus a drop shadow and a roughened edge.

---

## Lines and shapes

**Trim Paths** draw a stroke: `pathLength="1"` + `stroke-dasharray:1` + `stroke-dashoffset: 1→0`.
- Animate both *start* and *end* for a traveling segment.
- Round caps.
- Strokes: 1–2 px for graphs, 4–10 px for connectors, very thick for streaks.
- A gradient stroke via `<linearGradient>` plus a subtle glow.
- A dot follows the line with `getPointAtLength()` at the same eased progress (Remotion:
  `getPointAtLength` from `@remotion/paths`).
- Dashed connectors: `stroke-dasharray="10 10"`; animate the offset.

**Line-art ground-plane look** (Dan Koe): shapes in 3D tilted `rotateX(-55deg)`, thick strokes (10+),
dashed circles, everything entering in ~10f with motion blur and a big glow.

**Graph build**:
1. Axes scale X 0→1 (anchored left).
2. The vertical axis is a rotated copy.
3. Tick marks stagger in.
4. Serif numbers stagger in.
5. Data points pop with an **echo ripple**: a duplicate scales to 2× while fading 1→0.
6. The line draws through the points.

**Echo ripple / concentric pastel rings**: 3–5 duplicates of a badge, each larger and lighter (pink →
lighter → white), scaling with a fast-start ease and staggered delays.

**Morph layer** (shape morphing between UI scenes):
1. One rectangle animates its `left/top/width/height/border-radius` from element A's bounds to
   container B's bounds, symmetric ease, with a bounce on arrival.
2. Scene B's content is clipped inside it (`overflow:hidden`) and fades 0→1 *very* fast (3–5 frames)
   once the morph is underway.

Other morph moves:
- **Rect → ball → background**:
  1. The rect's radius goes to 50% (ball).
  2. The ball drops and bounces; the first bounce is fastest, and the color changes on impact.
  3. It scales up to fill the screen while the radius → 0. It *becomes* the next background.
- **Logo → logo**: match the position, scale and rotation of A to B while crossfading.
- **Box changes shape**: tween the size plus a color tint, and swap the text content at the
  fastest-moving frame (hidden swap).
- **SVG path morphs**: `interpolatePath` (`@remotion/paths`) or flubber. Keep point counts compatible.

---

## Glass UI (frosted card)

```css
.glass{background:linear-gradient(135deg,rgb(255 255 255/.35),rgb(255 255 255/.08));
  backdrop-filter: blur(40px) brightness(.92) saturate(1.3);
  border:1px solid rgb(255 255 255/.45); border-radius:28px;
  box-shadow: inset 0 1px 0 rgb(255 255 255/.6), 0 20px 50px rgb(0 0 0/.12);}
```
AE adds a *displacement map* (refraction, −30) and a Transform scale of 120 on the blurred backdrop.
Optional: an SVG displacement on a blurred copy of the background.

Text shadow: a blurred duplicate at 25% with a gradient. A colored icon shadow uses DARKEN at 30%.

---

## Color and selective focus

- **Spotlight** (Hue/Sat lightness −50, saturation −40 with an inverted feathered ellipse): use an
  overlay with `backdrop-filter: brightness(.5) saturate(.6)` and
  `mask-image: radial-gradient(circle at X Y, transparent 18%, #000 32%)`. Keyframe it on the word cue.
- **Darken and blur the other half**: an overlay with `backdrop-filter: blur(12px) brightness(.6)`
  on half the frame.
- **Desaturate the back element**: `filter: saturate(.3) blur(2px)`.
- **Tint/Lumetri color match for cutouts**: `filter: sepia(.25) saturate(.8) hue-rotate(-8deg)`
  toward the scene's grade.
- **Simple Choker** (remove a white fringe): in code, prefer clean PNGs or SVG, or use an
  `feMorphology erode radius=1` on the alpha.

---

## Blend modes cheat sheet

| Mode | Used for |
|---|---|
| `screen` / `plus-lighter` (ADD) | Drop black backgrounds (clouds, glows, light rays), light-only layers |
| `multiply` | Paper, halftone, highlighter, shadow streaks, darkening textures |
| `overlay` / `soft-light` | Light leaks, grain, gradient color washes over textures |
| `difference` | Vibrant text over b-roll, bold name supers |
| `color-burn` | Rough paper on light backgrounds |
| `darken` | Colored drop shadows |

---

## Finishing stack (applied over the whole frame, in this order)

1. Optional color wash: a gradient in overlay or soft-light at 10–20%.
2. Vignette: `radial-gradient(ellipse at center, transparent 55%, rgb(0 0 0/.35) 100%)`.
   On light styles use a warm dark tint at .15–.25.
3. Edge blur: `backdrop-filter: blur(14px)` with `mask-image: radial-gradient(ellipse, transparent 55%, #000 100%)`.
4. Grain: 8–12% overlay, boiled at 12 fps.
5. Posterize time: 12 fps on the whole precomp (minimal and Vox looks) or only on the jitter layers.
6. Optional micro shake: 1–2 px wiggle at 2–4 Hz, posterized.

## Text animator → code

AE text animator settings:
- Position offset, Blur 7–10 and Opacity 0, with Range Selector Advanced: Units = Index,
  Shape = Ramp Up, Based on Words (or Characters for hero words), Ease Low 100.
- Animate Offset −100→100 or End.

In code, split the text into spans. Each unit gets its own eased progress:

```ts
const unitProgress = (frame: number, i: number, start: number, stagger: number, dur: number, ease) =>
  ease(Math.min(1, Math.max(0, (frame - start - i * stagger) / dur)));
// per unit: translateY((1-p)*20px), filter: blur((1-p)*8px), opacity p
```

Variants:
- **Random order** (Text Evo): shuffle the indices with a seeded RNG; opacity + blur(50)→0.
- **Words arrive colored, then settle**: color interpolates from the accent to the base as each word lands.
- **Recentering sentence**: the text group's container slides (symmetric ease) to keep the growing
  sentence centered as each word appears.
- **Typewriter**: characters appear with a 1–2 frame stagger, no blur, and a blinking caret posterized at 2 Hz.

## Cursor and UI interaction

- **Cursor**:
  - a white→light-gray gradient arrow with a 1 px darker stroke
  - a drop shadow (distance 11, 100% opacity in AE ≈ `0 6px 10px rgb(0 0 0/.35)`)
  - a slight 3D tilt (`rotateX(-7deg) rotateY(4deg)`), floating above the UI
- **Path**: enters from off-screen on a **curved** path (a quadratic bezier), slow-in/slow-out, with a
  short pause over each target.
- **Click** (0.2 s): cursor scale 1 → 0.67 → 1. The target simultaneously goes 1 → 0.95 → 1 (or
  100 → 40 → overshoot when the click *becomes* the transition).
- **Hover**: the card scales to 1.05–1.1 with an overshoot spring and tilts toward the cursor
  (`rotateY` a few degrees), then returns.
- **UI from a screenshot**: crop it into sections (one `<div>` per section with
  `background-position`), name each one, animate each in as a separate layer.
