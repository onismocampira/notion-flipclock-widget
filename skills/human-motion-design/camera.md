# Camera

"The camera guides the viewer." The design is a *set* larger than the frame. The camera travels
through it, focusing one idea at a time.

## Build the set bigger than the frame

- Make the design canvas bigger than the output, e.g. 4000 px wide for a 1920 output. The final frame
  is a window onto it.
- Place elements in 3D space: the headline at Z 0, cards behind, the key word off to the side, decorative
  elements closer to the camera. The camera visits them like stops on a tour.
- Vector or DOM content stays crisp under zoom. Dolly in rather than scaling up bitmaps.

## Null stacking (the "buttery smooth" secret)

In AE, the camera is parented to null 1, null 1 to null 2, and so on (yoar7 uses an orbit null plus 3
chained nulls). Each null owns *one* move, and moves on different nulls **overlap in time**:

```
null2: lateral move to scene 2  ─────────────╮
null1: zoom in ──────╮      zoom out ──────╮
drift: constant slow push (linear) across everything ────────────────
```

Start the lateral move *before* the zoom-in ends, and start the zoom-out before the lateral move ends.
Overlap on separate transforms gives the continuous, organic feel that a single keyframed transform
cannot.

**In code:** use nested wrappers, each with its own transform, from outermost to innermost:

```tsx
<div style={{transform:`translate(${pan.x}px,${pan.y}px)`}}>      {/* null2: lateral */}
  <div style={{transform:`scale(${zoom})`}}>                        {/* null1: zoom   */}
    <div style={{transform:`scale(${drift}) rotate(${orbit}deg)`}}> {/* drift + orbit */}
      <World/>
    </div>
  </div>
</div>
```

Set `transform-origin` deliberately. Zoom toward the focal point, not the canvas center.

For true 3D, the stage gets `perspective: 1200–2000px`. The world gets `transform-style: preserve-3d`
and the *inverse* camera transform `translate3d(-camX,-camY,-camZ)`. Layers get `translateZ(z)`.
Parallax then comes for free.

## Camera move vocabulary

| Move | How | Timing |
|---|---|---|
| Zoom-out reveal (opening) | Start pushed in (scale 1.15–1.3, or "inside the screen"), pull out | 2–3 s, heavy ease-out |
| Push-in on focal point | Scale 1→1.1–1.3 toward the subject | 3 s slow-in/out, or 0.3–0.5 s punch |
| Pan to next beat | Translate on the outer null | ~1.5 s symmetric 70/70 |
| Orbit | Two-node camera with point of interest on the subject; arc motion path (bend the path into a circle) | 2–4 s |
| Rotation during a zoom | Keyframe the null's Z rotation 0→2–4° while zooming | Same as the zoom |
| Angled / tilt | Orientation X tilt 10–20°, camera lower on Y | Static or slow |
| Vertical exit | Camera moves up (slow start, fast end) while the next scene's element (e.g. clouds) comes down | 0.6–1 s |
| Fly-through | Zoom through the center of a word, circle or eye-hole into the next scene | 0.5–1 s, accelerate then decelerate |
| Out-of-screen zoom | Talking head scales 100→70 to reveal surroundings; edges blurred and darkened | 0.6–1 s ease |
| Picture-in-picture | Null scales and moves the whole precomp to the top of the frame | 0.6 s |

## Focal-point cuts plus drift

Instead of one long camera move, yoar7 makes **hard cuts** to each focal item. Each item is centered,
slightly zoomed in and held ~1 s, synced to its arrow or label arriving. Then:

- Delay the element animations slightly so *something moves in every cut*.
- Keep a **continuous slow zoom on another null across all the cuts**, so held shots breathe.
- Storytelling shape: **overview → details one by one → overview** (cut back wide, zoom out).

Joseph does the same with "camera as cuts": scene 1 pushes in, scene 2 pans down, scene 3 moves
laterally, and each short move is individually eased.

A **hidden cut** speeds up a slow reveal: pre-zoom the layer further and cut, so the move feels
snappier.

## Depth of field ("the real secret")

Turn DOF on with a high blur level (AE 400–600). **Keyframe the focus distance** so the subject stays
sharp while the camera dollies (follow focus), or rack focus between subjects.

In code, blur each layer by its distance from the focal plane:

```ts
const dofBlur = (z: number, focusZ: number, strength = 0.012, max = 14) =>
  Math.min(max, Math.abs(z - focusZ) * strength); // px for filter: blur()
```

**Macro shot:** angle the camera onto a corner of a graph, shallow DOF focused on that corner, slight
rotation around it. It reads as a macro lens.

## Parallax

Layers spaced in Z move at different speeds during camera moves. A word placed closer to the camera
rises faster than the wall it sits on.

- **3 depth layers minimum**:
  - foreground: blurred, close, e.g. clouds at 40% opacity in SCREEN blend, or edge elements
  - midground: the subject
  - background: textured, maybe blurred
- Without 3D, fake it: multiply the camera's translation by a factor per layer
  (bg 0.3, mid 1.0, fg 1.6).
- The **depth sandwich** goes background → text → cut-out subject, so the text sits *behind* the person.

## Continuous life on the camera

- A constant slow push: 1.00 → 1.04 (linear) over any hold.
- A micro shake: wiggle amplitude ~0.1–0.3% of scale, or 1–3 px at 2–4 Hz. Posterize it to 4–8 fps
  for the handheld or stop-motion feel.
- A breathing push across match cuts: each clip scales 110 → 100 → 110, so motion carries through
  rapid cuts.

## Lens finish (applied on top of everything)

- Vignette: CC Vignette with a wide angle of view, or a radial gradient
  `transparent 55% → rgba(0,0,0,.35–.5)`.
- Edge blur: blur 20–30 px through an inverted ellipse mask with a very soft feather (~200 px).
  The center stays sharp and the corners soften.
- Fisheye or barrel (Optics Compensation) for 3D-text styles. In code, use slight extra scale on the
  edges via an SVG displacement map or WebGL. Optional.
- Chromatic aberration (Deep Glow option) only on aggressive styles. In code, use red/blue channel
  offset copies at 1–2 px.
