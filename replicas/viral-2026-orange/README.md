# Viral animation 2026: orange recreations

These are four motion-graphic scenes recreated from the reference reel "Viral animation in 2026 (3)",
with the palette moved from cold navy/ice-blue to warm amber/orange. The breakdowns follow
`skills/human-motion-design/breakdown-and-planning.md`.

The reference is a 370×630 vertical stack of **three 16:9 panels** that loops an 8 s cycle twice. Across
the panels it has six scenes. Two of them are live-action footage: a man studying under "90 DAYS FROM NOW",
and a hand holding a phone. The four pure motion-graphic scenes are rebuilt here, each as its own
1920×1080, 30 fps edit:

| Edit | Composition | Length | Source |
|---|---|---|---|
| 1 | `Edit1-PlaybookBook` | 8.0 s | top panel, 0–8 s |
| 2 | `Edit2-DiamondSteps` | 4.0 s | bottom panel, 0–3.5 s |
| 3 | `Edit3-MagnifierReveal` | 5.0 s | bottom panel, 3.5–8 s |
| 4 | `Edit4-CardCarousel` | 4.0 s | middle panel, 4.8–8 s |

## Shared design system (edits 2–4)

| Constant | Source | Orange |
|---|---|---|
| Background | Near-black navy, one soft light pool drifting, heavy vignette, grain | `#1e1008` base, `#4d2810` pool |
| Tiles | Dark gradient body, ~3 px pale stroke, outer bloom + inner glow | Stroke `#ffcf9e`, bloom `#ff8a1e` |
| Icons | Solid light glyphs with background-colored cut lines, soft glow | `#fff2e3` + orange glow |
| Type | Rounded geometric sans (UI), glow on text | Outfit 500–600 |
| Motion | Front-loaded ease-out arrivals with a long tail, blur→sharp, irregular stagger | `cubic-bezier(.16,1,.3,1)` |

## Edit 1: Playbook book (top-down desk)

- **Assets**:
  - a wood desk with planks (texture baked in `scripts/make-textures.cjs`)
  - blurred edge props (ink bottles, books, a pen, a cup)
  - one warm lamp-light pool and a heavy vignette
  - an embossed metal-leather cover (diffuse-lit noise) with an engraved "3 / START PLAYBOOK" and a spine with raised bands
  - paper pages with an ornamental frame, an uncial numeral and Cinzel caps
- **Effects**:
  - a cast shadow on the desk plane: its offset and blur grow with the book's height, so the drop reads physically
  - a page-block thickness on the side away from the light
  - turn shading on leaves, darkest at 90°, plus a gutter shadow
  - a monochrome orange grade (`mix-blend-mode: color`), mirroring the source's monochrome blue
  - edge blur, vignette and grain
- **Animation**:

  | Element | Property | Frames | Graph |
  |---|---|---|---|
  | Book drop | pos (0.63 W, 0.98 H)→center; rot −34°→−9°; scale 1.8→0.95; blur 10→0 | 0–72 | expo-out (lands ~18 f, drifts to ~70 f) |
  | Cover | rotateY 0→−180° around the spine | 68–83 | easy ease |
  | Spread | re-center (spine to frame center); rot −9°→0 | 70–150 | 70/70 camera |
  | Book push | scale +0.12 | 80–200 | 70/70 camera |
  | Leaf 1 / leaf 2 | rotateY 0→−180° | 134–147 / 176–189 | easy ease |
  | Desk camera | scale 1.00→1.07, x 10→−14 px | 0–240 | linear drift |

## Edit 2: Diamond steps

- Three 45° rounded tiles: "Picking Niches", "Finding Problems", "Landing Clients".
- Each tile lands blurred, 16% oversize and offset (+70 px x, +48 px y) over 18 f with an expo-out.
  Its glow peaks as it settles.
- **The row recenters** with every arrival: each new tile shifts the group left by half a slot (0.27 W)
  over 22 f, ease-out. Arrivals are at 0, 36 and 63 f.
- Labels write on word by word: blur-pop, 4 f irregular stagger, darker words brighten as they land.
- The light pool drifts and the camera pushes slowly (linear). Exit on an orange light leak (102–122 f).

## Edit 3: Magnifier reveal

- Enters on the tail of a light leak. "What you don't know is" writes on word by word (~7 f stagger,
  each word 14 f, rising 26 px, blur 8→0, darker→bright).
- **Lens path**:
  1. Enters from the bottom-right corner over 40 f with an expo-out.
  2. Parks over a hidden icon with a hand-held micro drift.
  3. At 72 f, makes a 48 f arc move to the left (slow-in/slow-out). It lifts by 0.125 H mid-travel,
     then settles onto the money icon.
- **Handle angle = (x − 0.5) × 170°**, so the grip always points to an imaginary hand below the frame.
- **Hidden layer**: the icons are matted to the lens circle (`clip-path: circle()` at the lens center) and
  magnified 1.12×, so they exist only through the glass.
- The glass has a pale rim, a dark bezel ring, an inner shadow, a specular crescent at the top-right and a
  faint bounce light at the bottom-left.

## Edit 4: Card carousel

- App-icon tiles: "Outreach Templates", "Sales call Frameworks", "Prompt Libraries / Claude Skill". Each
  rises 0.11 H into its slot in 11 f (blur→sharp, glow peak on landing).
- **Carousel**: the row pushes left as each tile arrives (push 1: 0.28 W over 30 f at 19 f; push 2:
  0.17 W over 24 f at 47 f, both expo-out). Underneath, a **constant linear drift** of 0.04 W/s
  starts at 19 f. The old tiles slide out the left edge.

## Build

```bash
npm install
npm run textures        # bakes public/textures (needs Playwright + Chromium)
npx remotion studio src/index.ts
npm run render:all      # -> out/*.mp4
```
