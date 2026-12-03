# Breakdown & Planning

Use this to analyze a reference animation, or to plan one from a script before writing code.

## A. Breaking down a reference (see it → know how it's made)

Watch it at 0.25× or step frame by frame. Fill in the template top to bottom. **Don't guess "it's an
effect"**. Name each part as the layer and property that produces it.

```
REFERENCE: <name / timestamp>      FORMAT: 16:9 | 9:16   FPS feel: 24 | 30 | posterized ~12
STYLE CONSTANTS
  layout: <focal zone, balance type, grid>
  type:   <main sans + accent; weights; sizes; gradient fills?>
  color:  <60 / 30 / 10 hex>
  bg:     <gradient type + texture + light + vignette>
  shape:  <corner radius, stroke, shadow recipe>

1. ASSETS (back → front, with Z depth)
   L0 background:  ...
   L1 texture:     ... (blend mode, opacity)
   L2 subject:     ... (cutout? color-matched? shadow?)
   L3 text:        ... (font, hierarchy)
   L4 fg / edge:   ... (blurred? closer to camera?)
   overlays:       grain / vignette / edge blur / posterize

2. EFFECTS per layer (what gives depth, texture, light)
   e.g. "card: gradient #1b2a6b→#0a1030, inner glow black 25%, rim light top-left, cast shadow
        bottom-right 40%, shine pass at 1.2s"

3. ANIMATION per layer (one row per moving property)
   | layer | property | from → to | start f | dur f | graph shape | overshoot/bounce | stagger |
   e.g. | title words | y, blur, opacity | 20px,8px,0 → 0,0,1 | 12 | 15 | sharp ease-out | none | 2-3-2f |

4. CAMERA
   nulls: <what each one does>   moves: <list with timing + ease>   cuts: <frames>
   drift: <yes/no>   DOF: <focus subject, how blurred>   parallax: <layers & depths>

5. TRANSITIONS in / out
   <type: blur-zoom, iris, morph layer, ink matte, fly-through, match cut, mask sweep>

6. SOUND cues
   <riser / whoosh / click / impact / buzzer / drone at frames>
```

How to read motion from frames:

- **Speed graph shape**: step through frames and measure the distance between positions. Big gaps at
  first that shrink to tiny gaps mean an ease-out with a long tail. Equal gaps mean linear (a red flag
  unless it's a drift). Small → big → small means a symmetric camera ease.
- **Overshoot**: the element passes its final position for a few frames.
- **Posterized**: the same pose repeats for 2 frames in a 24 fps render.
- **Motion blur**: smeared edges on fast frames.
- **DOF**: blur amount varies with depth.
- **Null stack**: two motions with different timing combine (a zoom that keeps going while a pan begins).
- **Hidden morph**: one shape's bounds become the next container.

## B. Planning from a script

1. **Beat map.** Split the script into sentences or ideas, and give each one a visual. The first item
   is the most important message. Open on the A-roll with captions so the viewer connects with the
   speaker before the graphics.
2. **Ratio.** Decide the mix, e.g. 28% A-roll + captions and 72% full-screen graphics for heavy styles,
   or the reverse for talking-head reels.
3. **Inspiration.** Pick a reference scene per section from the [style catalogue](styles.md) or the
   scene library in [layout-and-design.md](layout-and-design.md).
4. **Per-beat design guide.** For each beat, write down its one focal object, the zone layout, and which
   scene type it uses.
5. **Cue sheet.** List every on-screen event with its timestamp and SFX.

Cue sheet format:

```
| t (s) | spoken word / beat      | visual event                                   | ease / dur          | SFX            |
|-------|-------------------------|-----------------------------------------------|---------------------|----------------|
| 0.00  | (pre-roll)              | riser starts                                  |                     | riser          |
| 0.40  | "Most people"           | camera zoom-out reveal 1.15→1                  | expo.out 2.5s        | whoosh         |
| 0.55  | "Most"                  | headline word 1 blur-pop                      | expo.out 0.4s        | click          |
| 0.62  | "people"                | word 2 (stagger 2f)                           |                     | click          |
| 1.30  | "fail"                  | red highlight box X-wipe behind "fail"        | 0.4s snappy          | impact         |
| 2.10  | "because"               | cut to focal item 1, drift continues           | cut                 |                |
| 3.80  | punchline               | everything exits, blur-zoom to A-roll 110→100 | expo.in 0.3s / 10f  | buzzer         |
| 4.10  | new topic               | new environment                               |                     | drone          |
```

6. **Build order.** Make the design stills first, then the effects, then animate each element, then
   the camera, then the finishing stack, then the sound.
7. **Critique pass.** Render frames at the beat points and at the midpoints of holds, then check:
   - Is anything dead?
   - Is the effect heavy and static (e.g. a texture that doesn't move with the animation)?
   - Does any hold need to stay on screen longer?
   - Is there one focal point per frame?
   - Is the glow too strong?
   - Is everything straight and uniform?

## C. Sound design pattern

The sequence goes:

1. a riser into the moment
2. a whoosh as the animation enters (−10 dB under the voice)
3. soft clicks or pops per word or element
4. one *special* SFX on the key word (a gear for "60 minutes", a cash register for money)
5. an impact or buzzer after the punchline
6. a low drone to signal a new environment or scene

Sync the speed-graph *peak* of each move to its SFX transient.

## D. Prompting a code-to-video tool (template)

When you hand this to another model or tool, write the prompt as a spec. Don't describe vibes.

```
Format 1080x1920, 25fps, 6s. Style: White Minimal (cardstock #E8E2D5→#D4C8B8, serif title, Inter body,
radius 20, top-left light).
Scene: 3D brain cutout centered at 42% width; halftone multiply 45% matted to it; inner shadow; cast
shadow bottom-right blurred 50%; window-blind shadow 30% top-right; grain 10% boiling at 12fps;
vignette; edge blur; posterize 12fps.
Motion: 0.0s camera zoom-out 1.15→1.0 expo.out 2.5s, then constant linear drift 1.0→1.04.
0.3s title words blur-pop (y 20px→0, blur 8→0, opacity 0→1, 15 frames, cubic-bezier(.16,1,.3,1)),
stagger 2,3,2 frames. 0.7s object scale 1.1→1 + blur 15→0, rotate -4°→0 with 0.5° overshoot.
1.1s subtitle rises 15px over 12 frames. 1.6s highlighter (#FFB703 multiply) X-wipe 0.4s behind
"compounds". 5.5s exit: whole frame scale 1→1.1, blur 0→30, expo.in 10 frames.
Never linear except the drift; nothing appears without motion; motion blur on fast moves.
```
