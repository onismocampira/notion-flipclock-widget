# Skills

## human-motion-design

This skill teaches Claude to design, animate and "camera" motion graphics the way professional After
Effects editors do, and to translate that into code-to-video tools: Remotion, HyperFrames/GSAP,
CSS/SVG/Canvas and other prompt-to-video tools. It also teaches Claude to break down a reference animation into
its assets, effects, animation and camera.

The material is distilled from ~41 step-by-step tutorials (transcripts) and 4 frame-level breakdowns of
finished edits from the YouTube channels **Joseph | Video Editing** and **yoar7**.

| File | Contents |
|---|---|
| `SKILL.md` | Workflow, the numbers pros use, non-negotiables, red flags, tool mapping |
| `easing-and-timing.md` | AE speed/value graphs → cubic-bezier/GSAP/springs, measured timings, stagger, wiggle, posterize, motion blur |
| `camera.md` | Null stacking, focal-point cuts plus drift, depth of field, parallax, lens finish |
| `layout-and-design.md` | Grid and focal point, balance, typography, color, backgrounds, shape theory, scene library |
| `effects-to-code.md` | AE effects (Deep Glow, Light Sweep, CC Radial Fast Blur, halftone, Turbulent Displace, mattes, trim paths, glass, text animators…) with CSS/SVG/Remotion code |
| `styles.md` | 12 catalogued styles with palettes and motion signatures |
| `breakdown-and-planning.md` | Reference-breakdown template, cue sheet, sound design, prompt template |
| `examples/` | Render-tested Remotion and HyperFrames scenes |

### Install

```bash
cp -r skills/human-motion-design ~/.claude/skills/      # personal
# or keep it in a project at .claude/skills/human-motion-design
```
