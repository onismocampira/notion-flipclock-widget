# Layout & Design (the still frame comes first)

Every animation type is the same 5 fundamentals in a different format: **layout, typography, colors,
background, shape theory**. Decide them before animating.

## Placement grid

- **3×3 grid.** The **center cell is the focal point** (the speaker or the main graphic). The outer cells
  are secondary zones (subtitles, filler graphics, decorative edge elements).
- **One focal object per beat**, in the accent color, contrasting with the background.
- **Two objects need balance:**
  - one per half: left/right halves for 16:9 full-screen, top/bottom halves for 9:16
  - or diagonal: one big and one small, with the back element desaturated and blurred if the front one
    is the focus
- **Contrast directs attention**: through color, texture, size and shape. Use it only on the thing
  being talked about.

### 16:9

- Object in one half, text in the other, vertically aligned.
- Scale an asset *past the screen edge* so it owns a half.
- UI on screen: subject in one half; darken and blur the other half, then put the text or icons there.
- UI focus ends in a centered box (button plus cursor centered).
- Light backgrounds with dark text read as higher quality in long-form.

### 9:16

- Speaker in the upper third, captions in the lower third. A half/half split (graphic top, face bottom)
  is a common trend.
- Focal object dead center at ~40–45% of frame width, with a serif title above and a small subtitle below.
- Secondary elements on the edges *with blur* for depth (e.g. a pen or notebook in the lower corners).
- Garnish text around the object, with a script or serif font for the one special word.
- Empty scene: put elements in the top-left and bottom-right corners, blurred and faded.
- UI with captions: UI under the captions, no wider than them. An icon overlaps the text at
  bottom-center or the side. A long asset goes under the text at the same width, fading out at the bottom.
- A showcase screen gets text on top, a rounded video in the center and the speaker at the bottom.

## Typography

- **One modern sans for ~80% of text** (SF Pro, Inter, Helvetica, Montserrat, Nexa).
- **One accent**: serif (Apple Garamond, Playfair, Times-like) or script, for highlighted words only.
  Display fonts are rare.
- Hierarchy:
  - a small, light, low-contrast label ("total value") above a large bold value ("$497")
  - secondary text in white → slightly gray (less contrast reads as premium)
- **Smaller text looks more premium.** Use 1–2 lines max.
- Mix weights within a line: the first words light, the key word bold or black ("don't be **idle**").
- Text fills are gradients, not flat colors:
  - white → light gray
  - bright red → dark red
  - warm brown → charcoal
  - gold → bronze
- Secondary words sit at 40–50% opacity, sometimes in MULTIPLY blend.
- Hero-word treatments:
  - **Embossed**: big soft drop shadow, slight blur and an inner shadow.
  - **Stacked outline**: a filled word with outline-stroke duplicates above and below.
  - **Knockout**: DIFFERENCE blend over b-roll.
- Captions: 1–3 words per line, centered anchor, gradient white→gray with a subtle glow. Emphasis words
  get a darker gradient or the brand color, plus a highlight box behind them.

## Side-by-side spacing

- An icon goes above the text, at **half the text size**, with a gap of **2× the line spacing**.
- A top-down layout gets a blurred, darkened bottom edge.

## Color

- **60/30/10**: primary (background family) / secondary / accent (the focal object only).
- Start from the brand color or the dominant color of the footage. Eyedrop it, then derive a vibrant,
  a dark and a light shade. Background gradients eyedropped from the talking-head footage give
  continuity between the A-roll and the graphics.
- Palettes:
  - analogous (neighbors on the wheel) for calm
  - triadic for energetic
- Hierarchy by color: #1 in red, #2 white→black, #3 white→gray.
- Cutouts must be **color-matched**: tint toward the scene color, warm or cool the temperature, desaturate.

## Background (never a flat solid)

Build it from the bottom up:

1. A base gradient:
   - linear (white → light gray, or black top → gray-blue bottom)
   - or radial (center lighter → edges darker = built-in vignette)
   - or a 4-corner mesh gradient with high blend
2. A texture:
   - halftone dots (5–15%)
   - a thin grid (8–10% opacity, fading toward the middle)
   - a dotted pattern on dark backgrounds
   - paper or cardboard in MULTIPLY 30% or COLOR BURN
   - cloth or silk
   - a light leak in OVERLAY
3. Light: a window or leaf shadow overlay at ~35%, soft colored blobs (blurred 300+ px at 30–50%),
   or slow radio-wave rings.
4. Life: blobs morph slowly (turbulent displacement), gradient points drift, textures boil.
5. A vignette on top.

## Shape theory

- **Pick one corner radius and never change it** (e.g. 20 px everywhere). Very round = friendly/SaaS;
  slightly round = Apple; sharp = aggressive/news.
- Cards: a rounded rect, a gradient fill (light→dark of one hue), a 1–5 px stroke slightly darker or
  lighter than the fill, an inner shadow or inner glow for volume, a soft drop shadow (distance 15–17,
  softness 40–45, opacity **7–25%**).
- Thin decorative strokes (1–2 px rectangles or lines at low opacity) add structure.
- App tile: a white rounded rect with the logo clipped inside, a white border copy behind, a soft drop shadow and an inner shadow.

## Depth checklist (every scene)

- [ ] Background gradient + texture + vignette
- [ ] Focal object with volume: gradient + inner shadow/glow + rim light (edge-only light sweep)
- [ ] A cast shadow falling away from the light (top-left light, bottom-right shadow) and a contact
      shadow at the base
- [ ] At least 3 Z layers (blurred foreground/edge elements, sharp subject, softer background)
- [ ] A texture on the object matching the background (halftone matted to the object)
- [ ] Text hierarchy (label + value) with gradient fills
- [ ] Nothing perfectly straight: a 0.5–2° rotation on some elements

## Scene-type library (pick a format per beat)

- iPhone/video showcase: text top, rounded video center, speaker bottom
- Script or quote box: two big quotation marks and cinematic text
- Graphs and numbers: thin grid, glowing line drawn with trim paths, a dot following the line, pop-in
  values, an echo ripple on data points
- Prompt-box or search-bar UI: a pill bar, placeholder at 35% opacity, typewriter text, cursor click
- Documents with rounded corners, stacked and slightly rotated
- 3D object (brain, heart, laptop) with orbiting icons
- Calendar or app UI rebuilt from a screenshot: masked into sections, brand colors eyedropped,
  macOS traffic-light dots
- Artistic illustration as a metaphor (a boat on waves for "don't be idle")
- Side-profile character on one side, text on the other
- A half-circle with cloth texture and rotating text
- A map with the highlighted country raised, halftone, ink reveal and a camera tilt
- Numbered list (#1, #2, #3) as 3D pillars or cards with a shine pass
- A ring chart (radial wipe) with the % in a thin font
- A match-cut sequence: images whose main shape sits at the same position and size
