// EDIT 4: Resource-card carousel ("Outreach Templates" -> "Sales call Frameworks" -> "Prompt Libraries / Claude Skill").
// Source breakdown (middle panel, 4.8-8.0 s; hard cut in from footage):
//  - App-icon tiles (rounded square, glowing stroke, icon plus a 2-line label). Each one rises into its slot
//    fast (~10 frames) with a blur-to-sharp fade.
//  - The ROW is a carousel: when a new tile arrives, the row pushes left by about one slot with a long
//    ease-out tail, so the old tiles slide off the left edge.
//  - Under the pushes, a constant slow linear drift keeps the row moving during holds.
// Measured: slot spacing 0.27 W; push 1 = 0.28 W over 30 f; push 2 = 0.17 W over 24 f; drift 0.04 W/s.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DarkStage, GlowTile, Glowing} from '../shared';
import {IconFramework, IconMail, IconRobot} from '../icons';
import {EASE, lerp, tween} from '../motion';
import {C, FONT_UI, H, W} from '../theme';

const TILES = [
  {Icon: IconMail, lines: ['Outreach', 'Templates'], enter: 1},
  {Icon: IconFramework, lines: ['Sales call', 'Frameworks'], enter: 20},
  {Icon: IconRobot, lines: ['Prompt Libraries', 'Claude Skill'], enter: 49},
];
const SLOT = W * 0.27;
const SIZE = 384; // ~0.2 W
const X0 = W * 0.48;
const CY = H * 0.53;

export const CardCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const push1 = tween(frame, 19, 30, 0, 0.28 * W, EASE.out);
  const push2 = tween(frame, 47, 24, 0, 0.17 * W, EASE.out);
  const drift = Math.max(0, frame - 19) * ((0.04 * W) / 30); // linear: constant motion, never a dead hold
  const rowX = -(push1 + push2 + drift);
  const push = tween(frame, 0, 120, 1, 1.03, (t) => t);

  return (
    <DarkStage pool={(f) => ({x: lerp(0.55, 0.3, f / 120), y: lerp(0.45, 0.55, f / 120)})}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        {TILES.map(({Icon, lines, enter}, i) => {
          if (frame < enter) return null;
          const p = tween(frame, enter, 11, 0, 1, EASE.out);
          const dy = (1 - p) * H * 0.11;
          const glow = 1 + 0.45 * tween(frame, enter + 4, 22, 1, 0, EASE.settle) * p;
          const x = X0 + i * SLOT + rowX;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - SIZE / 2,
                top: CY - SIZE / 2 + dy,
                opacity: Math.min(1, p * 1.4),
                filter: `blur(${(1 - p) * 10}px)`,
                transform: `scale(${0.94 + 0.06 * p})`,
              }}
            >
              <GlowTile size={SIZE} radius={48} glow={glow}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -6}}>
                  <Glowing>
                    <Icon size={168} cut={C.tileTop} />
                  </Glowing>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: FONT_UI,
                      fontWeight: 600,
                      fontSize: 38,
                      lineHeight: 1.02,
                      textAlign: 'center',
                      color: C.ink,
                      textShadow: '0 0 12px rgba(255,140,40,.6)',
                    }}
                  >
                    {lines.map((l) => (
                      <div key={l}>{l}</div>
                    ))}
                  </div>
                </div>
              </GlowTile>
            </div>
          );
        })}
      </AbsoluteFill>
    </DarkStage>
  );
};
