// EDIT 2: Diamond steps ("Picking Niches" -> "Finding Problems" -> "Landing Clients").
// Source breakdown (bottom panel, 0.0-3.5 s):
//  - Glowing diamond tiles arrive one at a time. Each lands blurred, slightly large and offset, then sharpens.
//  - The row RECENTERS as each new diamond arrives (an ease-out shift of the group), so the composition
//    always stays balanced.
//  - The label under each diamond writes on word by word.
//  - A soft light pool drifts across the dark background; a light-leak flash exits into the next scene.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DarkStage, GlowTile, Glowing, LightLeak, WordPop} from '../shared';
import {IconClients, IconNiches, IconProblems} from '../icons';
import {EASE, lerp, tween} from '../motion';
import {H, W} from '../theme';

const ITEMS = [
  {Icon: IconNiches, label: 'Picking Niches', start: -2},
  {Icon: IconProblems, label: 'Finding Problems', start: 36},
  {Icon: IconClients, label: 'Landing Clients', start: 63},
];
const SPACING = W * 0.27; // measured: 0.27 of frame width between centers
const TILE = 232; // diamond side; the diagonal is about 0.17 W, as in the source
const CY = H * 0.47;

export const DiamondSteps: React.FC = () => {
  const frame = useCurrentFrame();

  // Group recentering: every new item shifts the whole row left by half a slot.
  const shift = ITEMS.slice(1).reduce((acc, it) => acc + tween(frame, it.start, 22, 0, 1, EASE.out), 0) * -(SPACING / 2);

  // Camera: constant slow push and drift, so the holds breathe.
  const push = tween(frame, 0, 120, 1, 1.045, (t) => t);
  const driftX = tween(frame, 0, 120, 12, -12, (t) => t);

  return (
    <AbsoluteFill>
      <DarkStage pool={(f) => ({x: lerp(0.42, 0.64, f / 120), y: lerp(0.38, 0.56, f / 120)})}>
        <AbsoluteFill style={{transform: `translateX(${driftX}px) scale(${push})`}}>
          {ITEMS.map(({Icon, label, start}, i) => {
            const p = tween(frame, start, 18, 0, 1, EASE.out);
            if (frame < start) return null;
            const dx = (i === 0 ? -34 : 70) * (1 - p);
            const dy = 48 * (1 - p);
            const scale = 1.16 - 0.16 * p;
            // a glow bump on landing: the tile "charges up" as it settles
            const glow = 1 + 0.5 * tween(frame, start + 6, 20, 1, 0, EASE.settle) * p;
            const x = W / 2 + i * SPACING + shift + dx;
            return (
              <React.Fragment key={label}>
                <div
                  style={{
                    position: 'absolute',
                    left: x - TILE / 2,
                    top: CY - TILE / 2 + dy,
                    opacity: Math.min(1, p * 1.5),
                    filter: `blur(${(1 - p) * 12}px)`,
                    transform: `scale(${scale})`,
                  }}
                >
                  <GlowTile size={TILE} radius={38} diamond glow={glow}>
                    <Glowing>
                      <Icon size={112} />
                    </Glowing>
                  </GlowTile>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: x - 300,
                    width: 600,
                    top: CY + 196 + dy * 0.6,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <WordPop text={label} start={start + 3} size={34} stagger={4} seed={i + 2} dist={14} dimFirst weight={500} />
                </div>
              </React.Fragment>
            );
          })}
        </AbsoluteFill>
      </DarkStage>
      {/* exit: an orange light leak, as in the source's flash into the magnifier scene */}
      <LightLeak start={102} dur={20} />
    </AbsoluteFill>
  );
};
