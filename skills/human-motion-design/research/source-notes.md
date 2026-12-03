# Source notes (raw research)

Per-video notes from the tutorials (transcripts) and frame-level watches of finished edits. Section headers give the YouTube video ID, so https://youtu.be/<id> opens the source. These notes are the evidence behind the skill files; read them only when you need the original context.

## A3pLnnTzmBY Joseph - UI animations AE
- 3-phase framework: DESIGN (break UI into individual layers) -> ANIMATE (each element) -> CAMERA (fly through, guide viewer)
- Design method A: rebuild (solid bg w/ Fill, shape layers, text layers, icons from Flaticon). Method B: screenshot + rectangle mask per section, duplicate layer, delete mask, new mask. Rename each.
- Pop-in recipe (as EFFECTS so copy-pasteable): Transform effect -> position keyframe end at 1s, start offset left; graph editor: start fast, slow down (ease-out heavy). Opacity 0->100. Gaussian blur 20->0. Copy/paste effects to other layers; vary direction (left, right, bottom). STAGGER layers one after another.
- Spotlight: adjustment layer + Hue/Sat (lightness -50, sat -40) keyframed at word cue; ellipse mask inverted, feather 150 -> isolates one reel.
- Move everything to 3D + camera; Dolly to zoom without quality loss (vector/3D).
- UI card: rect roundness 35; fill = linear gradient light gray -> dark blue; stroke 5px dark gray; Layer Style inner glow black, blend Normal, opacity 25 (= inner shadow). 
- Background: solid + Gradient Ramp black top -> gray-blue bottom, blend Screen; scale up; animate in from bottom.
- Cast shadow: duplicate shape, strip effects -> black, CC Radial Fast Blur, place behind.
- Text: SF UI Display (SF Pro), light gray, small label above big value (bold font, larger).
- Parent multi-layer card to NULL; animate null: position from slightly lower + speed graph fast->slow + opacity 0->100. Duplicate cards, sequential start.
- Graph card: 4-Color Gradient (dark blue + lighter/darker blues). Value text "pop": 4-color gradient + light sweep.
- Graph line: pen path stroke 4, 4-color gradient blue/white, Deep Glow exposure 0.4; Trim Paths End 0->100 eased. Dot follows line: position keyframes start/end, bend motion path, match speed via speed graph; deep glow.
- Order: base card first, then text, then line+dot.
- Camera: ONE-NODE camera; keyframe position per beat (slight zoom out at top -> move down -> zoom into reel -> pan to cards -> pan to graph). "every movement starts slow and ends slow so movements flow together" (easy-ease on camera, ease-out on elements).
- Planning: map script lines to visuals before animating (each sentence -> one visual beat).
## Zgf3Fcrnq4E Joseph - 17 design tips
- Fonts: 1 modern SANS main (~80% usage); secondary SCRIPT or SERIF for highlighted special words. Display fonts rare.
- Placement: 3x3 grid; center = focal point (speaker/main graphic); outer cells = secondary (subtitles, filler graphics).
- Balance: 2 elements -> one in each half (horizontal halves for 16:9 full-screen, vertical halves for 9:16), or diagonal (one big, one small; desaturate back element if front is focus).
- Contrast via color, texture, size, shape to direct attention.
- Color 60/30/10 (primary/secondary/accent). Palettes: analogous ("complementary" = neighbors), triadic (Y shape). Pick main color from brand or dominant footage color; extract vibrant, dark, light shades.
- Branding rules per client: colors, 2 fonts, placement rules, shape roundness (sharp/slight/very round), animation logic (smooth & slow vs rough & rigid fast).
- Scene logic from script: one-object scene -> focal zone, accent color on object, color contrast vs bg. Two-object -> balance, secondary color on both, contrast only when highlighting one.
- Horizontal: object one half + text other half, vertically aligned; asset scaled beyond screen edge taking a half; UI on-screen: subject one half, darken+blur other half, put text/icons there.
- Vertical: one object at focal point in accent; secondary zone elements on edges WITH BLUR for depth; garnish text around object (script for special word). Speaker upper third, captions lower third. Half/half split trendy.
- Short-form bg: thin GRID LINES or HALFTONE texture. Empty scene -> elements in top-left & bottom-right corners, blurred + faded.
- Long-form: light backgrounds + dark text look higher quality. UI focus ends in center box (button + cursor centered).
- Captions+UI: UI under captions, width <= captions; icon overlapping text bottom-center/side; long asset under text same width, fade bottom out.
- Side-by-side: icon above text, icon = half text size, gap = 2x line spacing. Smaller text looks more premium; 1-2 lines max. Top-down: blur+darken bottom edge.
- Breakdown formula: ASSETS -> EFFECTS -> ANIMATION.
- Plan edit: script -> inspiration reference per section before editing.
## mWQlt2YCzj4 Joseph - animation basics (Premiere)
- Keyframes + VELOCITY: linear = robotic; drag velocity handles -> spike (build up + slow down). Realism = acceleration/deceleration.
- Motion blur: use Transform effect, uncheck comp shutter, shutter angle max (360).
- Pop-in text: scale 50->100 + velocity spike + motion blur. Move-from-bottom: position offscreen-bottom -> center.
- Zooms: 100->130 slow push across whole clip; reverse for zoom out; short with velocity spike = rapid punch zoom for emphasis.
- Never let things just appear/disappear: always animate in.
## OISuCEn1s_0 Joseph - 3 high-quality animations
- BG recipe: solid + Gradient Ramp, type RADIAL, start center dark blue -> end darker blue (radial vignette bg). Variation: red -> darker red.
- 3D pillars: pen slanted rect, gradient ramp light->dark blue, 3D layer (Classic 3D), Layer Style Inner Glow light blue, big size. Use 2nd viewer Custom View 1 to place in Z.
- Numbers: Nexa Heavy, gradient ramp bright red->dark red, Drop Shadow dark red w/ distance, Light Sweep with CENTER keyframed across (shine pass). #1 red, #2 white->black, #3 white->gray (hierarchy by color).
- Post: Deep Glow radius 600 exposure 0.2 on numbers; copy-paste to all.
- Card: rect roundness 50, gradient ramp dark blue -> really dark blue; inner glow size up, range 100%, opacity 30%, light blue. Light sweep: rotate, widen, lower intensity, animate CENTER from top-left to bottom-right.
- Text: description bottom-right of card, white -> slightly gray (less contrast = premium).
- Animate number + card: position + orientation + scale (little orientation for 3D look). F9 easy ease, then speed graph smoothing.
- Camera: start slightly zoomed out, keyframe slight zoom into #1, move to next scene on right, end with subtle zoom out. F9 all, then "bring 2nd handle back and 1st forward" = smooth entries & exits (high influence).
- Boat scene: radial red bg; sea = big solids w/ gradient, TURBULENT DISPLACE (type Bulge, size 150, low amount) with offset keyframed L->R & down = waves; 3 duplicated layers, lighter/darker, keyframes offset (parallax). Boat icon (Flaticon origami boat) between sea layers (depth sandwich). Position 6s drift + motion path pen curves = bobbing. Text "don't be idle" first two words lighter weight.
- Transition: sea layers move up to fill screen, eased, staggered offset -> wipe into next scene.
- 3D cube: Advanced 3D renderer; build 6 faces from squares rotated 90deg; white top, red sides; parent chain; duplicate stacks scaled down; orientation keyframes each rotating further (stagger) + position from bottom, eased.
- Deep Glow exposure 0.3 on text; adjustment layer deep glow over PNG then precompose; glow on precomps.
- Pixel reveal: white solid slides in, logo track-matte to it; solid gets Turbulent Displace (amount 100, size 10, complexity 10) + Mosaic 80x80 -> pixelated edge reveal. Then Glass/displacement map/Colorama + Deep Glow for glitchy glow.
- Light-ring glow reveal: logo filled black, blend ADD (only whites); 3 Light Sweeps with different colors & directions, intensity 0, keyframe direction + multiple 2 -> they sweep around and meet. + Glow.
- Icon orbit: circles w/ gradient ramp blue->white behind icons (icons gray->light blue gradient); parent shape to icon; align icons on circle path; animate from center outward (position), offset timing slightly "for realism"; parent chain to adjustment-layer-as-null -> rotation keyframe start very slow then speeds up. Trim path circle stroke draws (start 0->100); icons precomp fade out as circle draws; scale down slightly. Deep Glow low exposure. Black circle blend ADD + light sweep = rim light.
## ucCO_QAHisk Joseph - 3 documentary animations (map, 3D parallax, Vox)
- Breakdown first: list elements (map, special country, text, camera, clouds).
- MAP: HD map; duplicate + pen mask the highlighted country; both 3D. Textures: rough cardboard texture blend MULTIPLY opacity 30%; Tint (white->paper color, amount 50%). Country: Tint dark red; HALFTONE texture track-matted to country; drop shadow as outline. Reveal via INK overlay (invert if black) used as LUMA matte.
- Map text: bold country name dark red blend OVERLAY; regular description smaller below; ink-transition matte reveal.
- Camera: TWO-NODE camera; start zoomed out -> end closer + lower Y (angled). Speed graph: start fast, smooth end. Parent camera to 3D NULL; keyframe null Z orientation -> adds rotation while it zooms/pans.
- DEPTH OF FIELD: camera DOF on, blur level 600, keyframe FOCUS DISTANCE so subject stays in focus as camera dollies (rack/follow focus) = "the real secret".
- Clouds: 3 cloud PNGs 3D, blend SCREEN, opacity 40%, scattered; another 3 HIGHER (closer to camera) for fly-through depth.
- 3D PARALLAX scene: mountain bg (3D) + cardboard multiply 30% + halftone 40%. Rock PNG color-keyed, Tint yellowish + Lumetri temperature warm to match grade; soldiers same Tint+Lumetri copied (color-match cutouts!). Contact shadows: duplicate figure, squash vertically, Fill black, Gaussian blur, lower opacity.
- Text animator: font Apple Garamond (serif) 3D; animator props Position (offset left), Blur 7, Rotation, Opacity 0; Advanced: Units=Index, Shape=Ramp Up, keyframe Start 0->full = per-character cascade write-on. Gradient ramp bright red->darker red + soft drop shadow. Secondary line white->gray, smaller.
- Ink transition on precomp of foreground, separate ink for bg.
- Transition line: 3D shape pen curve, stroke thick, blend MULTIPLY, trim paths end 0->100 fast-start; extends into next scene; camera pans along it.
- NULL STACKING camera: one-node camera parented to null1 parented to null2. Null1 = zoom in (fast start). Before it ends, null2 = lateral move to scene 2. Before that ends, null1 again = zoom out. OVERLAPPING moves = "buttery smooth".
- VOX style: white bg + rough white paper texture low opacity. Text animator cascade. Icon low opacity + gradient ramp blend multiply to fade. Paragraph regular left-aligned. HIGHLIGHTER: shape rect bright orange MULTIPLY; anchor to left; unlink scale; X scale 0->100 fast entry; halftone texture track-matted to highlight.
- Graph: 1-2px stroke lines, anchor left, scale X 0->100 eased; vertical axis rotate -90; tick marks = duplicates ending at 1-2% scale, staggered; numbers serif (Apple Garamond) dark orange, staggered.
- Data points: ellipse dark orange scale 0->100 fast entry ("pop"); duplicate ending bigger with opacity 100->0 = ECHO ripple; precomp, stagger. Line through points with trim paths.
- MACRO shot: two-node camera, point of interest at graph corner, angled, rotate around; DOF blur 400, focus tuned to corner = shallow macro.
- Final: one-node camera + 2 nulls zoom in left -> pan right -> zoom out.
- POSTERIZE TIME ~15fps on adjustment layer = Vox stop-motion feel.
## XXUefpkOY4o Joseph - Iman Gadzhi graph shatter + Google calendar UI
- Animated BG stack: solid + RADIO WAVES (expansion 7, lifespan 6s) + radial Gradient Ramp light yellow->darker yellow + Turbulent Displace (amount up, size down, complexity 1) + ECHO (thicken lines) + Deep Glow 0.3; on top solid radial ramp dark yellow -> BLACK (vignette).
- GRID OVERLAY: solid + Venetian Blinds transition 85%; duplicate rotated 90deg -> grid; feathered rect mask; invert to white; opacity 10%.
- GLOWING BORDER (signature): card (round rect, gray->darker gray gradient). Duplicate in BLACK, Light Sweep centered, width huge, color accent, sweep intensity 0 (edge only), blend ADD, keyframe DIRECTION rotating over whole duration -> light travels around the edge. + Deep Glow. Plus subtle light sweep on main card.
- Card pop: parent sweep layer to card; position from bottom, eased.
- Dashed connector: pen path, no fill, stroke + dashes, trim paths end 100->0 eased.
- Labels: thin font small ("value", "time") + thicker font title ("total value"); pop-in = position from left + opacity 0->100 eased.
- ICON look: Flaticon icon + gradient (light yellow->darker orange) + Light Sweep width 100, orange, EDGE THICKNESS 6, low intensity = edge highlight; 2nd light sweep moving center L->R = shine. Copy to all icons. Pop-in: position from slightly lower + opacity.
- Line through icons: stroke 7, trim paths start+end both animated (fast start slow end), gradient yellow->orange, precomp + feathered mask fade.
- SHATTER on adjustment layer per icon (pattern Glass, extrusion 0.1, force strength 2, viscosity 0.7, gravity 0, more repetitions), timed when line reaches icon; precomp each icon w/ its adjustment.
- Deep glow 0.3 icons and line.
- Camera as CUTS: multiple short camera moves split by cuts (scene 1 push in, scene 2 pan down, scene 3 lateral, scene 4 follow icons, scene 5 follow line) each smoothed.
- Google UI rebuild: eyedrop exact brand colors; per-letter colors; pill search bar max roundness; placeholder text thin 35% opacity; parent text->mic->bar, pop-in the bar; cut + swap typed text (bold, full opacity) + typewriter preset.
- Calendar: card + rotating border light; macOS traffic-light dots (light red/yellow/green) w/ deep glow. Grid lines = trim-path strokes offset (staggered) instead of grid effect; precomp + feathered mask. Month title text animation + Deep Glow 0.01. Day letters opacity stagger. Numbers duplicated rows; offset each by 1 FRAME = wave reveal.
- Event card: dark blue->light blue gradient, "new event" light blue text; pop.
- CURSOR: gradient white->gray, enters from offscreen with curved motion path, eased. CLICK: cursor scale 6->4->6 (press). Target scales slightly smaller then back (easy ease) simultaneously.
- Detail card: logo w/ light sweep light blue; title slide from left + fade; description thinner smaller; 1px divider lines; time/date lines; link blue; JOIN button gradient dark blue->color; deep glow 0.1 text, button glow.
- Everything 3D (calendar placed below Google search in space); one-node camera, cuts per scene: zoom out / angled focus on typed text / pan down to calendar / zoom-in + slight pan up / reuse first move extended.
## zWbLfFA9l8s Joseph - SaaS trailer (light/pastel motion design)
- BG: solid gradient ramp (white top -> light gray bottom). Pen blob shapes light purple / lighter purple / darker purple, precomp, GAUSSIAN BLUR 350, opacity 50% = soft color blobs (mesh-gradient look). Duplicate mirrored (Transform scale width -100), Hue/Sat shift hue, opacity 30%. TURBULENT DISPLACE evolution keyframed 0->4 = slow living morph; second copy offset.
- Word-by-word text: text animator Position (offset down), Advanced Based On=WORDS, Shape Ramp Up, Units Index, End keyframed 5->0 (reveal), + Blur 10, Opacity 30, Fill color purple (words arrive purple then settle). Font Medium.
- Text group on NULL; null position slides left as each new word arrives (slow-in slow-out, "start slow end slow") -> keeps sentence centered; repeat per word.
- App icon tile: white round rect roundness 60, logo track-matted inside; duplicate behind with white STROKE (border) + drop shadow dist 17 soft 40 opacity 25; inner drop shadow dist 20 soft 20 op 15. Logo inner glow white size 90 opacity 21.
- Icon entrance: position from below + scale small + rotated -> BOUNCE (Bounce It script/overshoot) on position, scale, rotation.
- New word "2.0" heavy weight; null recenters.
- Badge behind: max-roundness square, 4-color gradient blend 25 white/light purple; text gradient dark purple->lighter purple. Scale 0->100 + rotation -14->0, bounce.
- CONCENTRIC RIPPLE: duplicates of badge scaled up each in light pink -> lighter pink -> lighter -> white; scale keyframes fast start slow end, extended, DELAYED stagger => expanding layered rings.
- Transition OUT: shape scale up to fill screen (start slow end fast = accelerate out); text scale 100->110 (anticipation) -> 0 with bounce; opacity 0.
- Logo: round rect roundness 88, gradient white->very light pink, stroke 20, drop shadow dist 15 soft 45 opacity 7 (VERY subtle). Text "UE" Black weight, tight tracking, 4-color gradient pink/purple/orange/light blue. CC Light Sweep intensity 0, edge thickness 3, edge intensity 75 (rim highlight). Deep Glow threshold luminance 82 exposure 0.5.
- Logo morph: previous logo scales/moves into new logo (match position/rotation) while crossfading opacity => shape-to-shape morph handoff.
- GLASS UI: multi-stop light gradient pill, stroke 10, roundness high; mirrored copy + Linear Wipe (angle -90, completion 60, feather 95) -> gradient fades. Glass card = black shape + inner glow white; ADJUSTMENT LAYER with Gaussian blur 100 track-matted to card shape (blurs what's behind = backdrop-filter), Brightness down, DISPLACEMENT MAP using card shape (-30/-30) = refraction, Transform scale 120. Text drop "shadow" = blurred duplicate at 25% opacity w/ gradient. Icon with 4-color gradient + light sweep + deep glow; colored shadow copy blend DARKEN 30% orange.
- Glass anim: wipes completion 100->0 fast start; icon & shadow slide from opposite sides; placeholder slides from left + rotation, all bounced; delayed.
- CIRCLE REVEAL transition: big circle scale 0->fill (slow start fast end), track-matted to "2026" text; duplicates delayed in progressively lighter pinks to white = layered wipe; white layer holds into next scene.
- Next scene emerges through inverted text matte; blurred layer 130.
- Course grid: screenshot masked into cards; Roughen Edges (sharpness 10, low fractal influence, border 20) => rounded corners on images. Cards: position from below + scale up from small, bounced; search bar from top; opacity; staggered.
- CURSOR 3D: gradient light gray, drop shadow 100% dist 11 dark gray, 3D with slight tilt (Y 4, X -7), Z closer to camera (floats above UI). Parented to 3D null; animate both null position and cursor rotations, all slow-in slow-out => cursor drifts with organic tilt.
- HOVER: card scale up when cursor enters, hold, scale down when leaving; plus Y orientation tilt toward cursor then back to 0.
- Camera: one-node, cuts; orientation tilted up, close Z, drift L->R slow.
## 6fZJrQMIi4U Joseph - Houston Kold 3D short-form
- Prep: cut in Premiere with breathing room, J-cuts; 1-word captions (transcribe, lowest settings); upgrade to graphics; replace with AE comp. Plugins: Flow (one-click ease curves), Easy Tools, Un-precompose, Animation Composer, Deep Glow.
- Caption style: anchor centered, Gradient Ramp white->gray, Deep Glow 0.1. Emphasis words darker gradient; special word letter pop-up preset.
- FRACTAL NOISE TRANSITION: white solid + fractal noise, brightness keyframed -100 -> 100, used as track matte (luma) for layer -> organic noise dissolve into white bg.
- RED HIGHLIGHT BOX behind word: rect anchor left, unlinked X scale 0->100 w/ Flow curve; red; drop shadow + Roughen Edges (organic edge); Deep Glow on text and box.
- 3D: all layers 3D with Z distance between text and bg (parallax). Classic/basic 3D renderer to keep glows. Key word placed off to side; decorative question marks white->gray gradient duplicated as subtle bg; outline stroke rect around word in subtle red + light deep glow.
- Camera: TWO-NODE camera parented to null (with Transform effect) parented to 2nd null (null stacking). Start close, slight zoom out; 2nd null moves to next word; Flow smoothing. Words placed in 3D space (top, side) and camera travels between them like a set.
- Thin stroke rectangles low opacity as decoration.
- FINISH (precomp): VIGNETTE + FISHEYE WARP (Optics Compensation) + edge blur => lens feel.
- Rotoscope subject out of photo -> text placed BEHIND/ON subject (depth sandwich).
- Red fill-screen transition: shape with keyframed mask path sweeping points across screen from both sides.
- White round rect card w/ red gradient words, slight rotation; outline stroke rects (one bigger duplicate) layered. Box anchor bottom, scale Y grows + orientation rotates to upright (flow); word slides out from behind box; TINT keyframed (box changes color as it changes shape); SOURCE TEXT swap hidden mid-motion. Deep Glow 0.3 with CHROMATIC ABERRATION enabled.
- Circle graph: radial bg gray->black; white circle + RADIAL WIPE completion 100->90 (flow); thin font % red; duplicates red/blue/yellow at different start angles; gradient ramps bright->dark; outline circles. Two-node camera point of interest at circle center; camera orbits to each segment. Bg ramp tinted red.
- 3D set: white floor (solid rotated 90 X) + back wall; Advanced 3D: extruded cylinders (pedestals) white; 3D models (laptop, camera, house) on pedestals with slow idle rotation (floating); white SPOT LIGHTS pointing down per model, + PARALLEL light; later spots red => moody "Blade Runner" white room. Camera POI center, moves between models; motion path bent into circle (arc/orbit). Point lights in front of text so it's lit.
- Outro: null w/ transform scales/moves precomp to top (picture-in-picture). Triangle (polygon 3 pts) rotates 180->0 + fade, thin line X-scale grows, gray tick duplicates, radial bg gray->black, deep glow 0.2. Models slide in from left with flow. Words: filled red gradient + outline-stroke duplicates above and below (stacked outline text); fisheye on text precomp. Thin white lines X scale grow + deep glow + slight random rotation.
## y8QFlHni1bs yoar7 - Bootcamp Day 1 (animating a still design, talking-head insert)
- Design comp bigger than 16:9 (e.g. width 4000) so camera can travel; final frame is a camera window.
- 25 fps comps. "Never too short animations; LENGTHY animations with SHARP graphs": speed graph starts ~0, spikes early to max, long smooth decay -> "almost at its destination but still moving" (long ease-out tail). Then shift timing earlier.
- Plan sequence from meaning: headline first ("real insights" on brain), then children (arrows+labels) clockwise starting right (reading logic); first item = most important message.
- SYNC vs SEQUENTIAL: elements of the same idea animate synced; OPPOSITE MOVEMENT for synced pair (brain comes from top, text comes from bottom).
- Text animator: Position + Opacity 0, Range Selector Advanced Shape=Ramp Up, Offset -100 -> 100 keyframed, Ease Low 100%, Ease High ~-7; Based on WORDS (less busy than characters); reduce travel distance (90 -> 30px) to avoid "weird" big moves.
- Stock brush stroke footage behind text positioned to come from same direction as text.
- Arrows emerge FROM the central object (start position at center), start BEFORE previous animation finishes (overlap), easy ease then pull influence hard -> sharp out. 5-frame stagger clockwise. Labels pop at end of their arrow, synced with opposite movement from halfway.
- Background portal scales in as arrows begin (so arrows look like they come out of it).
- "Less dry": always something moving. Transform effect wiggle expression on position: wiggle(2,40) then lower to 20; rotation wiggle amplitude 5; POSTERIZE TIME 4 placed ABOVE the wiggle => laggy/stop-motion jitter (Ali Abdaal shaky look), subtle.
- Camera: one-node 50mm; "Create Orbit Null"; then add 3 more 3D nulls parented in chain (null4->3->2->1) for KEYFRAME OVERLAPPING. Start with zoom-out reveal over ~2-3s, F9 then drag influences (heavy ease-out).
- FOCAL POINTS: hard CAMERA CUTS to each item (item centered, slightly zoomed in) ~1s each, synced to arrow arriving; trim each item to appear right at its cut.
- Problem "scene died" during holds -> delay arrows a bit so something moves during each cut; add continuous slow zoom on another null across the cuts (constant drift) so held shots still breathe.
- Circle scaling continuously with value-graph made harsher (fast start, long slow tail).
- End: cut back to wide, zoom out to reveal all together = storytelling: overview -> details one by one -> overview.
## mnnrUB9dWDQ yoar7 - Bootcamp Day 4 (animate puzzle/eyes design)
- Asset cleanup: Linear Color Key to drop white bg + SIMPLE CHOKER to kill white fringe; colorize via Hue/Sat (lightness up, sat down -> solid color red); Add Grain + Curves for texture.
- Split one image into pieces (duplicate + mask each), anchor center (Motion Tools 4), slight overall rotation via temp null (nothing perfectly straight).
- Pieces fly in from 4 directions and join; F9 then pull influence hard left => sudden start, slow settle.
- Camera: 50mm one-node + ORBIT NULL + 3 chained 3D nulls; animate the null above the orbit null.
- THROUGH-THE-EYES transition: freeze frame face, ellipse mask on pupils set SUBTRACT (see through), push eyes layer in Z toward camera; camera starts through the eyeholes and dollies back => world behind revealed. Then eyes mask expansion animated -45 (blink closes) quickly.
- "Not a fan of pauses": add constant slow zoom-out on another null across the hold.
- Pop-outs shouldn't take long. Fix slow reveal with a hidden CUT: pre-zoom the layer more and cut, so the move feels snappier; also cut the camera slightly (illusion).
- ANTICIPATION: before moving right, pull back slightly (build-up) - "almost unnoticeable is the nicest"; use linear interpolation on the first key to avoid a pause at the reversal.
- More pieces appear in groups (from below, staggered) with heavy ease-out + opacity; sequence groups, never all at once.
- (Day4 cont.) Stagger offsets deliberately RANDOM (2,3,4 frames) "not algorithmic". Text animator Ease Low 100 to fix choppiness.
- Continuous life: wiggle(4,30) position + Z rotation wiggle w/ very low amplitude, POSTERIZE TIME 4 for shaky stop-motion. Big objects: no position shake, only rotation wiggle from a PIVOT anchor (magnifier pivots at its handle tip) wiggle(0.5..5, 2).
- Hidden BG pattern (maze) revealed through a black solid w/ Gradient Ramp in OVERLAY mode whose ramp points wiggle/animate -> light pockets drift across the pattern. Offset effect with wiggle + posterize time = jittery background drift.
- Deep Glow subtle (0.2, spread up) -> "almost unnoticeable".
- Final precomp: POSTERIZE TIME 12-18 fps for laggy hand-made feel; EDGE BLUR = adjustment layer Gaussian blur 20 with a subtracted, heavily feathered mask (center sharp, corners blurred).
- Philosophy: "I like when things are unnoticeable" - subtlety.
## SJ5rHa4ao_0 yoar7 - Apple-style UI (60 min)
- Everything 3D except bg. Camera + ORBIT NULL + 2 chained nulls. Start camera pushed in on MacBook screen (feels like we're inside the screen), pull out + pan; 2nd null takes camera up over ~2-2.5s. Speed graph influences set equal 75/75 ("middle graph" = symmetric S-curve) for camera.
- UI items: position+opacity ~20 frames, F9 + sharp front-loaded graph.
- Prep: give all 3D layers a very slow constant Z rotation (idle drift); opacity starting at 60.
- Text animator offset -100 -> 100, ease low 100, + BOUNCE expression (amplitude ~30 for position; 0.1 for scale so barely visible).
- "Silky" = sharp-start graphs + small bounce settles; sync graph PEAK to bounce timing (keyframes 5 frames apart).
- SHAPE MORPHING between UI scenes: a rectangle shape layer (the "morph layer") animates SIZE (and optionally roundness) from one element's bounds (e.g. a card/football) to the next container; next scene content is TRACK-MATTED into the morph shape and opacity goes 0->100 very fast; positions get Smart Bounce / bounce expression (amplitude ~30, freq 2) so the handoff feels connected; scale down when bounce hits. Trim paths used to retract strokes at end. "Bounces make everything look connected."
## N8-0qcBAGbw yoar7 - Dan Koe style (9:16 line-art graphics)
- 1080x1920, 24 fps. Recreate reference by tracing over a screenshot snippet; colors via 4-Color Gradient matching reference.
- Thick strokes (10, 55), shapes made 3D and tilted on X ~ -50..-60deg (perspective ground-plane look); circles/ellipses tilted -60 on X; dashed strokes (dash 10).
- Elements enter in ~10 frames from outside frame; sharp graph; MOTION BLUR on everything.
- Trim paths keyframe END 0->100; sequential: next element +2 frames after previous.
- Physics beats: ball hits pins 10 frames after arrival; pins scatter for ~20 frames - used a real screen recording as timing reference for realistic reaction. Very sharp graphs (left handle full).
- Captions/text loop: fade 50->100 over 20f, drop to 0 on a cue word, return to 50.
- Look: EXTREMELY heavy DEEP GLOW (exposure ~6?, spread 700) toned to match; motion blur everywhere; precompose and cover unwanted parts.
## b-40Wq0Kqfg yoar7 - ByMaximise match cuts
- 9:16, 24fps. Match cut = consecutive images whose main SHAPE sits at same position/size (eye -> earth -> etc.), found/generated (Midjourney variations) to match.
- Rapid cuts (trim by single frames). Each clip scale 110 -> 100 -> 110 (continuous breathing push) so motion carries through cuts.
- Images inside rounded-rect track matte; CC Vignette (angle of view high) darkens edges, focuses center; centered word ("focus") on top; same text across different environments with font changes.
- Sound: whoosh/"music" levels -10dB.
## Q49KAFjr7xM yoar7 - BartVfx 3D reel
- 9:16 1080x1920, 24fps; each animation ~3s. Talking-head footage made 3D; camera+null punch-in on face over ~20 frames, F9 graph.
- Text: ALL CAPS Montserrat Black, scaled; outline strokes 10-15 in brand color; Text Evo (or animator w/ randomize order) = random per-character opacity+blur(50) reveal; delay 5.
- Trim path lines: animate END 0->100, "start fast but not so sharp"; motion blur on strokes; trim synced to camera null movement with same 70/70 graph.
- Camera null: zoom out + move down so subject sits half off screen; symmetric influence 70/70; later move 80/80.
- PARALLAX via Z depth: a word placed closer to camera rises faster than the wall it sits on during camera move (depth = differential speed).
- Element 3D models (Instagram logo, crown) w/ shaders: rotate X -115->0, Y -91->0, position rising from far below (-5600), 80/80 graph. 
- Deep Glow on text & shapes but tuned per element (exposure 0.5 on some, removed on others) - "don't want it to look overspammed". Shine effect placed above deep glow to weaken.
- Adjustment layer S_Shake amplitude ~0.011-0.013 = micro camera shake. MOTION BLUR on everything (part of style).
## mQSYjBcosTs Joseph - White Minimal reels (2026)
- Scene recipe: BG = subtle gradient + light texture + cast shadows; MAIN OBJECT center w/ texture + cast shadow; supporting text light gradient; EDGE ELEMENTS with subtle blur.
- BG: 4-color gradient eyedropped from talking-head footage (palette continuity), duplicate layer below w/ white Fill, top at 50% (pastel wash). Rough paper texture blend COLOR BURN. "Shadow texture" overlay (window/leaf shadow) 35% opacity.
- Object (cutout PNG e.g. brain/dumbbell/skull/hand/mountain): Hue/Sat desaturate to blend; CAST SHADOW = duplicate, Fill black, precomp, CC RADIAL FAST BLUR (center offset toward light source, amount 69-94), opacity 50-65%. HALFTONE texture track-matted to object, MULTIPLY 50%. Layer Style INNER SHADOW (distance 0, size 20-73, opacity ~55%) -> volume.
- Text: Gradient Ramp per word (lighter brown->dark brown; dark gray->black), secondary words opacity 40-50%, some MULTIPLY; hero word with drop shadow (big distance & softness) + slight Gaussian blur + inner shadow 43 -> embossed/pressed look. Captions Helvetica Regular 80.
- Text pop: Transform effect + Gaussian blur: blur 15->0, position from lower, opacity 0->100, all fast-start/slow-end; copy-paste to other words; delay layers for smoother read.
- Decorative stroke: path stroke 292 thick w/ gradient, opacity 25%, MULTIPLY, trim paths, Gaussian blur => soft shadow streak.
- Objects enter: position + rotation from off-scene into place, fast-start slow-end; parent shadow+texture to object.
- SCENE TRANSITION via adjustment layer Transform + Gaussian blur: scale 140->110 with blur 30->0 (zoom-blur in), position eased slow-start fast-end, blur 30 on exit (whip/blur transition).
- FINISHING STACK (adjustment layers): CC VIGNETTE angle of view 30; Gaussian blur 30 with inverted ellipse mask feather 200 (edge blur); NOISE 10%; POSTERIZE TIME 12.
- Shapes w/ gradient, multiply, halftone matte; mirrored duplicate rotated 180 for depth.
## TxiP5B4TzTU / g9xoKm5DEeU / PaXuebdY75U Joseph - training Claude on editing styles
- Style = 5 FUNDAMENTALS held constant: layout, typography, colors, background, shape theory (e.g. corner radius ALWAYS 20px). Every animation type = these 5 in a different format.
- Ratio analysis: e.g. 28% A-roll+text, 72% full-screen animation; single focus object per scene.
- Backgrounds: dark = dark-gray DOTTED texture + vignette; light = off-white + subtle halftone + GRID that fades out toward middle.
- Scene-type TAXONOMY (17 types): iPhone/video showcase (text top, rounded video center, speaker bottom), script box, graphs & numbers, prompt box UI, documents w/ rounded corners, 3D brain w/ icons, calendar UI, artistic illustrations as metaphors, quote scenes (two quotation marks + cinematic text), side-profile character + text other side, half-circle w/ cloth texture + rotating text, graph scenes with flat dark bg + thin glowing white grid.
- Textures carry the brand: paper (rough white/blue), paint, cloth; darken + blur edges of b-roll so focal point reads.
- Workflow: inspiration wall (screenshots) -> extract design system -> per-phrase plan (big focus + design guide) -> CUE SHEET (every on-screen event, timestamp, assigned SFX) -> build -> critique pass.
- Critique examples: "paint texture was heavy and didn't move with the animation" (textures must move/boil with the scene), "spiral needed to stay on screen longer" (holds long enough to read), open on A-roll with captions to connect with speaker before graphics.
- Vox brain: rough paper, textures, serif fonts; graph with circle highlight around a year -> transition into micro (macro-lens) shot of that point; text write-out + highlight + hand icon popping from bottom.
## HQvV75kjblY Joseph - viral talking head (new style 2026)
- Hook: caption w/ subtle drop shadow; exit via text animator position right + blur + opacity 0; new text pops up BEHIND the character (roto/depth sandwich), fill gradient orange->black, blend SCREEN; speed graph spike timed to moment new text pops.
- Name super: light-weight font w/ variation, special word deep glow 0.2; name in bold blend DIFFERENCE.
- 3D heart scene: bg gradient ramp gray-orange -> darker orange + LIGHT LEAK texture blend OVERLAY; object subtle Gaussian blur, cast shadow via CC Radial Fast Blur 35%; SILK texture; depth duplicate (desaturated, more blur) offset behind; CC Sphere-ish "conversions" 25->0 + scale 125->100 fast start slow end.
- OUT-OF-SCREEN ZOOM OUT: adjustment layer Transform scale 100->70 eased (talking head shrinks to reveal surroundings), duplicate adjustment w/ Gaussian blur + brightness/contrast through inverted ellipse mask feather 200 (blur+darken edges). Text vibrant orange blend DIFFERENCE over b-roll.
- Interactive image: line from text running OFF SCREEN (stroke 10 white, round caps); halftone texture slides in from left.
- SOUND DESIGN: riser -> whoosh into animation -> clicks per word -> special SFX on key word (gear for "60 minutes") -> buzzer after punchline -> drone to signal new environment.
## j7KgapgFnEI yoar7 - Iman Gadzhi part 1
- Screenshot design split into N masks -> N layers; F9 + sharp graph; sync elements.
- Transform scale 130 -> 100 over ~40-50 frames (slow settle push).
- Photo slideshow: switch photos every 10-20 frames (1080x1080 squares), blurred low-opacity bg copy behind.
- Constant "turbulent scale": adjustment layer TURBULENT DISPLACE amount ~1 (constant organic wobble, no keyframes) + POSTERIZE TIME 14 fps (Iman stop-motion feel).
## bB_JZ6mRd1E Joseph - Apple-style UI masterclass (60 min)
- BG: radial gradient ramp center -> edge. UI panels: big round rect, 4-COLOR GRADIENT with high BLEND (soft mesh look); slightly grayer white for blending. 4-color gradient POINTS keyframed to move with the shape as it animates/resizes; blend keyframed too.
- Price "$497" with 4-color gradient; loading bar = trim paths; Deep Glow exposures: 0.5 hero numbers, 0.2 secondary text, loading line 0.4 with THRESHOLD raised so only bright line glows; stroke-only glow 0.15. Later REMOVE glows from text inside layers "to make them more natural" (restraint).
- OVERSHOOT done in VALUE GRAPH: drag 2nd keyframe handle so value overshoots target (e.g. rotation overshoots to -0.5deg) then settles. Separate dimensions for X/Y value graph control.
- Exits: elements fly off screen "start very quick, slow them down a lot" or accelerate out "start slow end fast".
- Button travels to center (7s->10s) with value-graph overshoot on rotation, overshoot "even further up".
- Shape ROUNDNESS keyframed: rect -> ball (max roundness) for bounce; ball BOUNCE: drop from off-screen bottom, up, bounce down, up to center; "first bounce very fast because a bounce is always fast"; COLOR CHANGE on impact (darker purple); then ball SCALES UP into full-screen background with roundness dropped near 0 => shape-to-background morph transition.
- Images w/ Roughen Edges (fractal influence low, edge sharpness max) for clean edges. Card drops from top; another flies in from right with -5/-6deg rotation settling.
- CLICK: button scale 100->40 slow press, then overshoot up/down/up, ends huge taking over screen (click -> transition).
- Exit with anticipation: "little offset at beginning so it launches itself up and then throws itself down" off screen with rotation.
- Final bg = 4-color gradient high blend. 3D phone rises from bottom; screen = precomp mapped as 3D layer onto phone screen w/ matching roundness; deep glow 0.2 on screen adjustment.
## c9624MX2Ssg Joseph - abstract animations (82 min)
- 4-color gradient bgs with high blend everywhere; dark palette: black TL, black BR, light gray BL, dark red TR.
- Glow control: adjustment layer with Deep Glow precomposed with the icon (contain glow), tone harsh glow down (0.1-0.5); CC Radial Fast Blur to soften harsh glow streaks; exposure keyframed (0->1) as a beat accent.
- Camera zooms THROUGH the center of the text/circle into the next screen (fly-through transition). Layers spaced in Z in front of text for depth of field.
- Shape gradient fill radial, one-sided gradient so only edge shows; duplicate with darker red second color for life.
- Black fill + blend SCREEN to drop blacks, then glow.
- Cast shadows: CC Radial Fast Blur on adjustment layer, source top-left (consistent light direction); rotating objects -> shadow rotates with them. Layer Style "Radial Shadow"/drop shadow from top-left, softness up.
- Bevel & Emboss + drop shadow to blend cutout images; gradient blend SOFT LIGHT.
- Posterize Time 12 on text pop-ups = old-school pop feel.
- Motion blur ON for everything moving ("the more motion blur, the more realistic").
- Exit transition: everything off screen, camera moves vertically up (slow start fast end), clouds from next scene come down from top to bridge scenes (transition element borrowed from next scene).
- Z-rotation entrances: fast start slow end. Vignette to blend at the end.
## VISUAL WATCH ucCO_QAHisk (finished documentary animations) - measured timings
- Showcase: 3D framed video display center-right ~50% width tilted on Y; big 3D numbers + titles stacked in LEFT third; deep indigo bg #0D0B1E->#1A153B, vignette, purple ambient glow; rounded corners w/ purple neon stroke; halftone + film grain over whole frame.
- Camera pans L->R between 3 positions, ~1.5s each, slow-in/slow-out; on settle, text pops w/ snappy overshoot scale ~0.3s.
- Map: corkboard #C49A6C env, polaroid cards, red thread; country red #8B2626; push-in ramps down + slight Y tilt; ink wipe ~1.5s snappy ease-out; fast zoom-out 0.8s WITH motion blur.
- Parallax: earth tones #A0522D/#CD853F; DOF heavy; slow push 3.0s slow-in/out with focus pull; book pops with bouncy overshoot ~0.4s; transition line draws R->L 0.6s; ink wipe.
- Vox: paper card #F5F5F5 w/ grain filling ~60% of screen; text #1A1A1A; highlight #FFB703 with halftone; highlights wipe L->R 0.4s snappy ease-out; text lines write down 0.8s; macro zoom 1.0s; data points stagger 0.15s scale bounce; trim line 1.2s slow-in/out; quick 0.3s camera moves with motion blur between cuts.
## VISUAL WATCH zWbLfFA9l8s (finished SaaS) - measured
- Dark intro: bg #0A0E1A, electric blue glow #2060FF; price pill deep blue #0A2050 -> cyan #2080FF semi-transparent glass, white border, blue glow under; slide up + overshoot ~0.5s.
- Glass card scales from center ease-out 0.4s; internal icons staggered bounce.
- Course grid dark cards #12121A radius ~12px, purple accent glows; 3D tilt on X/Y as cursor hovers; click -> scale pop.
- CTA button scales down on click 0.2s -> iris (circle) wipe reveal -> headline words pop with ~0.05s stagger.
- Light scene: pastel purple #EAE0F5 -> #FFFFFF; pill radius 60; Turbulent Displace evolution 0->4 over ~3s; icon/pills scale 0->100 overshoot staggered 2 frames.
- Container splits into two cards sliding apart opposite directions 0.6s exponential ease-out.
- Grid entrance: cards 130%->100% scale-down settle, staggered 3 frames, slow-in/out; hover scale 110% w/ overshoot spring, back on exit; cursor moves in a 3D arc pausing over items.
## VISUAL WATCH Z_spQZylG_s (Houston Kold 3D reels, yoar7) - measured
- 9:16; dark textured bg w/ vertical dashes/scanlines; CC Particle World dust/bokeh drifting toward camera in Z; word centered dead-center, red horizontal line slicing through text; red Deep Glow adjustment; vignette, radial blur, edge warp, film grain, lens blur on bg.
- Slow camera push-in Z; text pops with 3D scale/opacity spring overshoot; exponential ease-out (fast start, long tail); motion blur on all.
- Red header block top third (#FF0000), thick red bars framing a portrait cluster; three cutouts centered, white/red X over outer two; trim-path wipes open from center to edges.
- Two-line text: top line cyan gradient #00FFFF, bottom white; thin red audio waveform line between lines pulsing to audio; text drops from above w/ heavy overshoot; steep bell speed graph peak shifted left.
- Black bg, two profile cutouts left & right thirds facing each other, yellow #FFCC00 censor bars over eyes, red #FF0033 outline glow on bodies, text lower third between them (white line + red line); subtle parallax push-in between them; scanlines.
## VISUAL WATCH mQSYjBcosTs (white minimal) - measured
- 9:16; warm cardstock #E8E2D5, gradient #F4EFE6 -> #D4C8B8; halftone multiply 50%; window-blind shadow top-right #3A322B 35%; cast shadow CC radial fast blur toward bottom-right 50-65%; inner shadow size 55 opacity 55%; grain + vignette.
- Object ~40-45% frame width dead center; serif title above, small subtitle below; pen/notebook edge elements in lower corners.
- Pop: scale 110->100 + blur 15->0 over ~15 frames, fast start slow glide; stagger title -> object -> subtitle; text lines drop 20px with 3-frame stagger; text rise 15px over 12 frames expo ease-out.
- Text gradients warm brown #C49A45 -> charcoal #221E1B; light gold #E2C37A -> bronze #705524.
- Return to A-roll: global adjustment Transform 110->100 + Gaussian blur 30 fading over 10 frames.
