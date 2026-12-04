// EDIT 1: "3-Start Playbook" book on a desk.
// Source breakdown (top panel, 0-8 s, top-down camera):
//  - DROP (0-70 f): the book falls in from off-frame bottom-right, close to the camera (big, blurred, rotated
//    about -34 deg). It lands on the desk by about 18 f, then keeps drifting and straightening with a very long
//    ease-out tail (still moving at 60 f).
//  - OPEN (68-84 f): the cover swings 180 deg around the spine. The spread re-centers in frame over about 40 f
//    and the rotation straightens out.
//  - FLIPS: the right page turns at 134 f and 176 f; the back of a turned page shows the previous page's ink
//    mirrored through the paper.
//  - CAMERA: a slow push over the whole desk, plus a slight push on the book. The desk is dark and
//    vignetted, lit by one warm pool of lamp light, with props blurred around the edges.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Grain, LensFinish} from '../shared';
import {EASE, lerp, tween} from '../motion';
import {FONT_HAND, FONT_SERIF, H, W} from '../theme';

const PW = 380; // page / cover width
const PH = 500;

const PAGES = [
  {n: '1', lines: ['FIND A PROBLEM', 'BUSINESSES', 'PAY TO SOLVE']},
  {n: '2', lines: ['BUILD THE WHOLE', 'SOLUTION', 'WITH CLAUDE']},
  {n: '3', lines: ['AND SELL IT TO', 'THE RIGHT', 'BUSINESSES']},
];

// ---------------------------------------------------------------- desk
const Prop: React.FC<{x: number; y: number; w: number; h: number; r: number; round?: boolean; color?: string; blur?: number; children?: React.ReactNode}> = ({
  x,
  y,
  w,
  h,
  r,
  round,
  color = '#1a0d05',
  blur = 4,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x * W - w / 2,
      top: y * H - h / 2,
      width: w,
      height: h,
      transform: `rotate(${r}deg)`,
      borderRadius: round ? '50%' : 10,
      background: `linear-gradient(135deg, rgba(255,160,80,.16), rgba(0,0,0,0) 40%), ${color}`,
      boxShadow: `18px 22px 40px rgba(0,0,0,.75), inset 2px 2px 0 rgba(255,170,90,.22), inset -3px -3px 8px rgba(0,0,0,.6)`,
      filter: `blur(${blur}px)`,
    }}
  >
    {children}
  </div>
);

const Desk: React.FC = () => (
  <AbsoluteFill>
    {/* wood, graded warm and dark */}
    <Img
      src={staticFile('textures/wood.jpg')}
      style={{
        position: 'absolute',
        left: -340,
        top: -260,
        width: 2600,
        height: 1600,
        filter: 'sepia(.6) saturate(1.5) hue-rotate(-10deg) brightness(.42) contrast(1.2)',
      }}
    />
    {/* props around the edges, out of focus (depth) */}
    <Prop x={0.43} y={0.04} w={170} h={120} r={6} color="#3b1d0b" />
    <Prop x={0.555} y={0.07} w={92} h={92} r={0} round color="#120904">
      <div style={{position: 'absolute', inset: 18, borderRadius: '50%', background: '#2b160a', boxShadow: 'inset 0 0 10px rgba(255,160,80,.3)'}} />
    </Prop>
    <Prop x={0.625} y={0.07} w={88} h={88} r={0} round color="#120904">
      <div style={{position: 'absolute', inset: 18, borderRadius: '50%', background: '#2b160a', boxShadow: 'inset 0 0 10px rgba(255,160,80,.3)'}} />
    </Prop>
    <Prop x={0.83} y={0.12} w={300} h={230} r={-14} color="#160a04" blur={5} />
    <Prop x={0.95} y={0.6} w={200} h={420} r={18} color="#120803" blur={6} />
    <Prop x={0.07} y={0.55} w={320} h={460} r={32} color="#140903" blur={6} />
    <Prop x={0.13} y={0.18} w={190} h={260} r={-38} color="#1d0e05" blur={6} />
    <Prop x={0.78} y={0.86} w={14} h={300} r={-42} color="#0e0603" blur={3} />
    <Prop x={0.68} y={0.97} w={170} h={170} r={0} round color="#130904" blur={5} />
    <Prop x={0.22} y={0.95} w={260} h={170} r={12} color="#170a04" blur={6} />
    {/* lamp light: one warm pool, strong falloff (this is the grade) */}
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 34% 44% at 50% 47%, rgba(255,140,50,.30) 0%, rgba(200,90,20,.10) 50%, rgba(0,0,0,0) 72%)',
        mixBlendMode: 'screen',
      }}
    />
    <AbsoluteFill
      style={{background: 'radial-gradient(ellipse 62% 68% at 50% 47%, rgba(0,0,0,0) 22%, rgba(6,2,0,.93) 100%)'}}
    />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- book parts
const Paper: React.FC<{children?: React.ReactNode; tone?: number}> = ({children, tone = 1}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 3, background: '#c9ad8a'}}>
    <Img
      src={staticFile('textures/paper.jpg')}
      style={{width: '100%', height: '100%', objectFit: 'cover', filter: `sepia(.45) saturate(1.2) brightness(${0.84 * tone})`}}
    />
    {/* ornamental frame */}
    <svg width={PW} height={PH} style={{position: 'absolute', inset: 0}}>
      <rect x={20} y={20} width={PW - 40} height={PH - 40} fill="none" stroke="#7a4a24" strokeWidth={2} opacity={0.55} />
      <rect x={28} y={28} width={PW - 56} height={PH - 56} fill="none" stroke="#7a4a24" strokeWidth={1} opacity={0.45} />
      {[
        [28, 28],
        [PW - 28, 28],
        [28, PH - 28],
        [PW - 28, PH - 28],
      ].map(([x, y], i) => (
        <g key={i} opacity={0.6} stroke="#7a4a24" fill="none" strokeWidth={1.4}>
          <circle cx={x} cy={y} r={7} />
          <path d={`M${x} ${y} q ${x < PW / 2 ? 18 : -18} ${y < PH / 2 ? 2 : -2} ${x < PW / 2 ? 26 : -26} ${y < PH / 2 ? 14 : -14}`} />
        </g>
      ))}
    </svg>
    {children}
  </div>
);

const PageFace: React.FC<{n: string; lines: string[]; mirrored?: boolean}> = ({n, lines, mirrored}) => (
  <Paper tone={mirrored ? 0.93 : 1}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 64,
        color: '#2a160a',
        transform: mirrored ? 'scaleX(-1)' : undefined,
        opacity: mirrored ? 0.55 : 1, // ink showing through the paper
      }}
    >
      <div style={{fontFamily: FONT_HAND, fontSize: 168, lineHeight: 1}}>{n}</div>
      <div style={{marginTop: 46, fontFamily: FONT_SERIF, fontWeight: 600, fontSize: 27, letterSpacing: 1.5, lineHeight: 1.18, textAlign: 'center'}}>
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  </Paper>
);

const Leather: React.FC<{children?: React.ReactNode; dim?: number}> = ({children, dim = 1}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 6, overflow: 'hidden'}}>
    <Img
      src={staticFile('textures/leather.jpg')}
      style={{width: '100%', height: '100%', objectFit: 'cover', filter: `sepia(.7) saturate(1.2) hue-rotate(-12deg) brightness(${0.58 * dim}) contrast(1.45)`}}
    />
    {/* light from the top-left lamp, plus a bevel */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(255,215,160,.34) 0%, rgba(255,170,90,.06) 30%, rgba(0,0,0,0) 50%, rgba(0,0,0,.42) 100%)',
        boxShadow: 'inset 3px 3px 0 rgba(255,225,190,.45), inset -4px -4px 0 rgba(40,15,0,.55), inset 0 0 30px rgba(0,0,0,.35)',
      }}
    />
    {children}
  </div>
);

const CoverArt: React.FC<{mirrored?: boolean}> = ({mirrored}) => (
  <>
    {/* spine with raised bands */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 40,
        background: 'linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,.1) 70%, rgba(255,210,160,.25) 85%, rgba(0,0,0,.3))',
        transform: mirrored ? 'translateX(340px)' : undefined,
      }}
    >
      {[0.18, 0.36, 0.64, 0.82].map((t) => (
        <div
          key={t}
          style={{
            position: 'absolute',
            left: 4,
            right: 4,
            top: t * PH - 7,
            height: 14,
            borderRadius: 4,
            background: 'linear-gradient(180deg, rgba(255,220,180,.55), rgba(90,45,15,.8))',
          }}
        />
      ))}
    </div>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        paddingLeft: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: mirrored ? 'scaleX(-1)' : 'rotate(-4deg)',
        opacity: mirrored ? 0.5 : 1,
        color: '#f7dcb6',
        // engraved: dark top-left, light bottom-right
        textShadow: '-2px -2px 1px rgba(40,15,0,.75), 2px 2px 2px rgba(255,235,205,.35), 0 0 18px rgba(255,170,80,.35)',
      }}
    >
      <div style={{fontFamily: FONT_HAND, fontSize: 200, lineHeight: 1, marginTop: -40}}>3</div>
      <div style={{fontFamily: FONT_SERIF, fontWeight: 600, fontSize: 42, lineHeight: 1.05, textAlign: 'center', marginTop: 20, letterSpacing: 1}}>
        START
        <br />
        PLAYBOOK
      </div>
    </div>
  </>
);

/** A leaf turning on the spine (rotateY from 0 to -180), with separate front and back faces and turn shading. */
const Leaf: React.FC<{angle: number; z: number; front: React.ReactNode; back: React.ReactNode}> = ({angle, z, front, back}) => {
  const shade = Math.sin((Math.abs(angle) * Math.PI) / 180); // darkest at 90 deg (edge-on to the lamp)
  const face: React.CSSProperties = {position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'};
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: -PH / 2,
        width: PW,
        height: PH,
        transformOrigin: '0 50%',
        transformStyle: 'preserve-3d',
        transform: `rotateY(${angle}deg) translateZ(${z}px)`,
      }}
    >
      <div style={face}>
        {front}
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(0,0,0,${0.15 + shade * 0.45}), rgba(0,0,0,${shade * 0.3}))`}} />
      </div>
      <div style={{...face, transform: 'rotateY(180deg)'}}>
        {back}
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(270deg, rgba(0,0,0,${0.15 + shade * 0.45}), rgba(0,0,0,${shade * 0.25}))`}} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- scene
export const PlaybookBook: React.FC = () => {
  const frame = useCurrentFrame();

  // DROP: one long ease-out from close to the camera onto the desk (lands by about 18 f, drifts until about 70 f)
  const d = tween(frame, 0, 72, 0, 1, EASE.out);
  // OPEN and re-center: symmetric camera eases, overlapping the drop's tail
  const coverA = tween(frame, 68, 15, 0, -180, EASE.easy);
  const center = tween(frame, 70, 42, 0, 1, EASE.camera);
  const flip1 = tween(frame, 134, 13, 0, -180, EASE.easy);
  const flip2 = tween(frame, 176, 13, 0, -180, EASE.easy);

  const cx = lerp(0.63 * W, 0.5 * W, d);
  const cy = lerp(0.98 * H, 0.52 * H, d) + lerp(0, -0.02 * H, center);
  const rot = lerp(-34, -9, d) + tween(frame, 70, 80, 0, 9, EASE.camera);
  const scale = lerp(1.8, 0.95, d) + tween(frame, 80, 120, 0, 0.12, EASE.camera);
  const height = Math.max(0, lerp(1.8, 0.95, d) - 0.95); // how far above the desk the book is
  const blur = Math.min(10, height * 12);
  const offset = lerp(PW / 2, 0, center); // closed: book centered on cx; open: spine on cx

  // desk camera: a constant slow push and drift
  const deskScale = tween(frame, 0, 240, 1.0, 1.07, (t) => t);
  const deskX = tween(frame, 0, 240, 10, -14, (t) => t);

  // the shadow lives on the desk plane: bigger offset and softer while the book is high
  const shadow = (
    <div
      style={{
        position: 'absolute',
        left: cx + 18 + height * 160,
        top: cy + 24 + height * 170,
        width: 0,
        height: 0,
        transform: `rotate(${rot}deg) scale(${0.95 + height * 0.35})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: -offset - (center > 0.02 ? PW * center : 0) - 6,
          top: -PH / 2 - 6,
          width: PW + PW * center + 12,
          height: PH + 12,
          background: '#000',
          borderRadius: 8,
          filter: `blur(${16 + height * 50}px)`,
          opacity: 0.75 - height * 0.35,
        }}
      />
    </div>
  );

  return (
    <AbsoluteFill style={{background: '#070301', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${deskX}px) scale(${deskScale})`}}>
        <Desk />
        {shadow}
        {/* BOOK SPACE: the origin is the spine, at the vertical center of the book */}
        <div
          style={{
            position: 'absolute',
            left: cx,
            top: cy,
            width: 0,
            height: 0,
            perspective: 2600,
            transform: `rotate(${rot}deg) scale(${scale}) translateX(${-offset}px)`,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
          }}
        >
          <div style={{position: 'absolute', transformStyle: 'preserve-3d'}}>
            {/* page block thickness (bottom-right, away from the light) */}
            {[10, 6].map((o) => (
              <div
                key={o}
                style={{
                  position: 'absolute',
                  left: o * 0.6,
                  top: -PH / 2 + o,
                  width: PW,
                  height: PH,
                  borderRadius: 4,
                  background: o === 10 ? '#5a3418' : '#d8b98f',
                  boxShadow: o === 10 ? undefined : 'inset -2px -2px 0 rgba(120,70,30,.6)',
                }}
              />
            ))}
            {/* last right page (3), always underneath */}
            <div style={{position: 'absolute', left: 0, top: -PH / 2, width: PW, height: PH}}>
              <PageFace {...PAGES[2]} />
              {/* the shadow cast by a turning leaf, plus the gutter shadow at the spine */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(90deg, rgba(0,0,0,${0.35 + 0.3 * Math.sin((-flip2 * Math.PI) / 180)}) 0%, rgba(0,0,0,0) ${18 + 30 * Math.sin((-flip2 * Math.PI) / 180)}%)`,
                }}
              />
            </div>
            <Leaf angle={flip2} z={1} front={<PageFace {...PAGES[1]} />} back={<PageFace {...PAGES[1]} mirrored />} />
            <Leaf angle={flip1} z={2} front={<PageFace {...PAGES[0]} />} back={<PageFace {...PAGES[0]} mirrored />} />
            <Leaf
              angle={coverA}
              z={3}
              front={
                <Leather>
                  <CoverArt />
                </Leather>
              }
              back={
                <Leather dim={0.7}>
                  <CoverArt mirrored />
                </Leather>
              }
            />
          </div>
        </div>
      </AbsoluteFill>
      {/* warm grade over everything, then the lens finish */}
      <AbsoluteFill style={{background: '#d4691f', mixBlendMode: 'color', opacity: 0.6}} />
      <AbsoluteFill style={{background: 'rgba(255,120,30,.08)', mixBlendMode: 'overlay'}} />
      <LensFinish strength={0.55} />
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
