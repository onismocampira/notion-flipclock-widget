# Style Catalogue

Each style is the 5 constants (layout, type, color, background, shape) plus a motion signature and a
finishing stack. Colors marked *measured* were sampled from finished edits; the others come from
tutorial settings.

---

### Apple / premium UI (dark or light)

- **Background**: radial gradient center→edge (dark navy `#1b2a6b → #070b1f`, or white → light gray).
- **Panels**:
  - large rounded rects, 4-color mesh gradient with high blend, slightly grayish white
  - inner glow black 25% (soft inner shadow), 5 px stroke slightly darker
- **Type**: SF Pro / Inter; a small light-gray label over a bold large value.
- **Effects**:
  - Deep Glow 0.5 on hero numbers, 0.2 on secondary text, then *removed* where unnatural
  - shine pass on values
  - a loading bar drawn with trim paths, with a high-threshold glow
- **Motion**:
  - sharp front-loaded pops (~20f)
  - value-graph overshoot (rotation overshoots by 0.5°)
  - exits that launch up after an anticipation offset, then throw down
  - clicks shrink the button (100 → 40) and overshoot into a full-screen transition
  - the rect → ball → bounce → background morph
- **Camera**:
  - everything 3D except the background
  - the camera starts inside a laptop screen, pulls out and pans
  - the orbit null plus 2 chained nulls get symmetric 75/75 eases
  - every layer has a very slow idle Z rotation
- **Finish**: subtle vignette; motion blur.

### SaaS pastel / glass trailer

- **Measured colors**:
  - light scene: `#EAE0F5 → #FFFFFF`
  - dark intro: `#0A0E1A` with electric-blue glow `#2060FF`
  - glass pill: `#0A2050 → #2080FF`
  - grid cards: `#12121A`, radius ~12
- **Background**:
  - white → light gray
  - soft purple, pink and lilac blobs (blur 350 at 50%, plus a mirrored hue-shifted copy at 30%)
  - turbulent morph, evolution 0→4 over ~3 s
- **Shapes**: very round (pill radius 60–88); 4-color gradient text (pink, purple, orange, light blue);
  a very subtle drop shadow (opacity 7%); a rim light via an edge light sweep.
- **Glass**: backdrop blur, inner white glow, refraction, a multi-stop gradient pill with a fading
  linear wipe.
- **Motion**:
  - **everything bounces**: icons enter from below, small and rotated, then bounce
  - word-by-word headlines arrive purple and settle; the container recenters with a symmetric ease
  - concentric pastel ripples
  - circle and iris layered wipes in lighter pinks
  - cards split apart (0.6 s expo out)
  - grid cards settle from 130% → 100% with a 3f stagger
  - a 3D cursor follows an arc, with hover tilts and click pops
- **Camera**: one-node; cuts; tilted up; slow drift left→right.

### Documentary: map (corkboard)

- **Measured colors**: corkboard `#C49A6C`, country red `#8B2626`.
- **Map**:
  - an HD map plus a cardboard texture in MULTIPLY 30%
  - a paper tint at 50%
  - the highlighted country is a raised duplicate with a dark-red tint, halftone matte and an outline
    shadow
- **Text**: the country name bold in dark red, OVERLAY blend; the description smaller and regular.
- **Reveals**: an ink overlay as a luma matte (~1.5 s).
- **Camera**:
  - two-node; starts zoomed out, ends close, lower and angled
  - the null's Z rotation turns during the push
  - DOF at 600 with a keyframed focus distance
  - clouds in SCREEN at 40% in two depth layers (fly-through)
  - a fast 0.8 s zoom-out with motion blur

### Documentary: 3D parallax diorama

- **Measured colors**: earth tones `#A0522D / #CD853F`.
- **Layers**: a mountain background, cutout rocks and figures, cardboard at 30% and halftone at 40%.
  Every cutout is **color-matched** with a yellowish tint and warm temperature. Contact shadows sit
  under the figures.
- **Text**: a serif with a per-character cascade (position, blur 7, rotation, opacity); a red gradient
  with a soft shadow; a secondary line in white → gray.
- **Motion**: a slow 3 s push with a focus pull; the book pops with an overshoot (~0.4 s); a
  transition line draws right→left in 0.6 s and the camera pans along it; ink wipes.

### Vox explainer

- **Measured colors**: paper card `#F5F5F5` filling ~60% of the frame; text `#1A1A1A`; highlight
  `#FFB703`.
- **Background**: white with rough paper at low opacity.
- **Type**: serif (Apple Garamond) for numbers; a regular left-aligned paragraph.
- **Effects**: an orange highlighter in MULTIPLY with halftone matted inside; icons at low opacity with
  a multiply gradient fade.
- **Motion**:
  - highlights wipe left→right (0.4 s)
  - text lines write down (0.8 s)
  - graph axes grow, ticks stagger, data points pop with a 0.15 s stagger and echo ripples
  - a trim line draws (1.2 s)
  - a macro zoom onto a corner with shallow DOF (1.0 s)
  - quick 0.3 s camera moves with motion blur
- **Finish**: **Posterize Time ~15 fps**.

### Iman Gadzhi

- **Palette**: warm yellow / orange / black.
- **Background**:
  - radial yellow → dark yellow
  - radio-wave rings with echo, turbulence and glow 0.3
  - a radial dark-yellow → black vignette solid
  - a grid overlay at 10%
- **Signature**: a **rotating border light** on cards; icons with a yellow → orange gradient, an edge
  light sweep (thickness 6) and a shine pass; a connecting line that hits icons and shatters them.
- **Motion**:
  - a scale 130 → 100 settle push over 40–50f
  - photo slideshows switching every 10–20f over a blurred copy of the same photo
  - **constant Turbulent Displace wobble (amount ~1) + Posterize 14**
- **Camera**: short eased moves split by cuts.

### Houston Kold 3D (short form, dark and red)

- **Measured colors**: black/dark textured background, red `#FF0000` / `#FF0033`, cyan `#00FFFF`,
  censor yellow `#FFCC00`.
- **Captions**: one word at a time, gradient white → gray, glow 0.1. Emphasis words get a red
  highlight box (X-scale wipe), a roughened edge and a glow with chromatic aberration.
- **Layout**:
  - words placed in 3D space like a set, with decorative question marks and thin outline rectangles
  - cutouts (roto) with text behind them
  - profile cutouts facing each other in the left and right thirds
- **Effects**: CC Particle World bokeh drifting in Z, scanlines, a red waveform line pulsing to the audio.
- **Motion**:
  - pops with a 3D scale overshoot (steep bell graph, peak early)
  - a box grows in Y while rotating upright, the color tints and the text swaps mid-motion
  - a fractal-noise dissolve into a white background
  - a red mask-path sweep fills the screen
- **Camera**:
  - a two-node null stack
  - a slow push in Z
  - orbits around a ring chart
  - a white-room 3D set with pedestals, spotlights turning red and an arc orbit
- **Finish**: vignette, **fisheye**, edge blur, radial blur, film grain, motion blur.

### White Minimal reels (2026)

- **Measured colors**:
  - cardstock `#E8E2D5`, gradient `#F4EFE6 → #D4C8B8`
  - text gradients `#C49A45 → #221E1B` and gold `#E2C37A → bronze #705524`
  - window shadow `#3A322B` at 35% from the top-right
- **Background**: a 4-color gradient eyedropped from the A-roll at 50% over white; rough paper in
  COLOR BURN; window-blind shadows.
- **Object**:
  - a cutout dead center at ~40–45% width, desaturated
  - halftone matted in MULTIPLY 50%
  - an inner shadow (size 55, 55%)
  - a **radial-blur cast shadow** toward the bottom-right at 50–65%
  - a serif title above and a small subtitle below
  - a pen or notebook blurred at the edges
- **Motion**:
  - **blur-pop**: scale 110 → 100 + blur 15 → 0 over ~15f, fast start and slow glide
  - the stagger goes title → object → subtitle
  - lines drop 20 px with a 3f stagger
  - objects enter with position + rotation from off-scene
  - a decorative thick gradient stroke (25%, multiply, blurred) draws with trim paths
- **Transitions**: a global adjustment from 140 → 110 with blur 30 → 0 in; back to the A-roll from
  110 → 100 with blur 30 → 0 over 10f; hard cuts between the A-roll and full-screen graphics.
- **Finish**: CC Vignette angle 30, edge blur 30 (feather 200), noise 10%, **Posterize Time 12**.

### Dan Koe line art (9:16)

- **Format**: black background, 1080×1920 at 24 fps.
- **Shapes**: thick white strokes (10–55) and dashed strokes, tilted in 3D −50 to −60° on X (a
  ground-plane perspective), colored by a 4-color gradient.
- **Motion**:
  - elements enter from outside the frame in ~10f with very sharp graphs
  - trim paths draw with +2f sequencing
  - physics beats timed from real footage
  - captions fade 50 → 100%, dipping to 0 on a cue word
- **Effects**: **very heavy glow** (the exception to the restraint rule) and motion blur on everything.

### ByMaximise match cuts

- **Format**: 9:16 at 24 fps.
- **Sequence**: consecutive images whose main shape is at the same position and size (eye → earth →
  …), cut every few frames.
- **Treatment**: each clip breathes from scale 110 → 100 → 110; images sit inside a rounded-rect
  matte; CC Vignette darkens the edges; a centered word stays on top while its font changes.
- **Sound**: whooshes around −10 dB.

### BartVfx 3D reel

- **Format**: talking head made 3D, 9:16 at 24 fps, with ~3 s per animation.
- **Camera**: the null punches in on the face (~20f), then zooms out and moves down so the subject sits
  half off-screen, with a symmetric 70/70 then 80/80 ease.
- **Text**: Montserrat Black in all caps; an outline stroke of 10–15 in the brand color; a random
  per-character opacity + blur(50) reveal.
- **Elements**:
  - trim lines synced to the camera with the same ease
  - 3D logos rising from far below while rotating from X −115° / Y −91° to 0
  - parallax words at a different depth
- **Effects**: glow tuned per element ("don't overspam"); micro camera shake at 0.011; motion blur.

### Talking-head insert (yoar7 bootcamp)

- **Canvas**: the design canvas is bigger than the frame.
- **Sequence**:
  - the headline first
  - arrows emerge *from* the central object clockwise from the right, with a 5f stagger, each starting
    before the previous one ends
  - labels pop at each arrow tip with opposite movement
  - a background portal scales in as the arrows begin
  - a stock brush stroke behind the text arrives from the same direction
- **Life**: a wiggle(2, 20–40) with Posterize 4 for jitter.
- **Camera**: a zoom-out reveal (2–3 s), then hard cuts to each focal point (~1 s) over a continuous
  slow zoom, then back to wide.
- **Finish**: Posterize 12–18; edge blur.

### Viral talking head (2026)

- **Captions**: a subtle drop shadow; the exit goes right with blur.
- **Depth**: new text pops *behind* the speaker (roto), gradient orange → black in SCREEN.
- **Supers**: the name in bold with DIFFERENCE blend; special words with glow 0.2.
- **Out-of-screen zoom**: the frame scales 100 → 70 to reveal a b-roll world; the edges are blurred
  and darkened; text in vibrant orange uses DIFFERENCE.
- **3D object scenes**: an orange gradient with a light leak in OVERLAY, silk texture, a radial cast
  shadow at 35%, and a desaturated, blurred depth duplicate behind.
- **Sound**: a riser, then a whoosh, then clicks per word, then a special SFX, then a buzzer, then a drone.
