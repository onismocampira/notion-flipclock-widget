# Examples

Both examples build the same White Minimal reel shot (1080×1920, 25 fps, 6 s), so the two toolchains
can be compared side by side.

| What | Where in the code |
|---|---|
| Easing presets mapped from AE speed graphs | `remotion/motion.ts` → `EASE`; GSAP equivalents in the `hyperframes/index.html` comments |
| Irregular, human stagger | `humanStagger()` |
| Blur-pop entrance (scale 110→100, blur→0, rise) | `blurPop()` |
| Highlighter X-wipe in MULTIPLY with halftone | `Title` / `#hl` |
| Trim-path draw, split back/front around the object (depth sandwich) | `OrbitRing` / `.ring` |
| Volume: gradient fill + inner shadow + rim light + halftone matte | `FocalObject` / `.obj` |
| Cast shadow (radial-blur smear away from the light) + contact shadow | `FocalObject` / `[data-shadow]` |
| Null-stacked camera: reveal zoom, Z-rotation + pan, linear drift, posterized shake | `Camera` / `#cam-*` |
| Living textures: paper grain, drifting window light, grain boiling at 12.5 fps | `Background`, `Finish` / `#grain-noise` |
| Posterize Time on the whole precomp | `<Freeze frame={posterize(...)}>` |
| Finishing stack: edge blur, vignette, grain | `Finish` / `.edgeblur .vignette .grain` |
| Exit: blur-zoom, accelerating | `exitP` / `#exit` |

## Run

**Remotion** (in a project with `remotion` and `@remotion/cli` 4.x):
```bash
cp -r remotion src
npx remotion studio src/Root.tsx                     # preview
npx remotion render src/Root.tsx WhiteMinimal out.mp4
```

**HyperFrames**: put `hyperframes/index.html` at a project root, then:
```bash
npx hyperframes check && npx hyperframes preview
```
