// EDIT 3: Magnifier reveal ("What you don't know is ...").
// Source breakdown (bottom panel, 3.5-8.0 s):
//  - Enters on a light leak. The headline writes on word by word; each word arrives blurred, low and darker,
//    then settles and brightens.
//  - A magnifying glass slides in from the bottom-right with a long ease-out and parks over a hidden icon
//    (a group with 3 stars). The icon exists ONLY inside the lens: it's matted to the glass.
//  - The lens lifts slightly (anticipation), then travels left in an arc and lands over a second hidden icon
//    (money).
//  - The handle angle follows the lens position, as if someone is holding it from below.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DarkStage, Glowing, LightLeak, WordPop} from '../shared';
import {IconMoney, IconPeopleStars} from '../icons';
import {EASE, lerp, tween, wiggle} from '../motion';
import {C, H, W} from '../theme';

const R = 240; // lens radius (lens diameter ~0.25 W in the source)
const HIDDEN = [
  {Icon: IconPeopleStars, x: 0.715, y: 0.47},
  {Icon: IconMoney, x: 0.29, y: 0.52},
];

/** Lens center over time, in frame fractions. */
const lensPath = (f: number) => {
  // 1) entrance from the bottom-right corner, with a long ease-out tail
  const a = tween(f, 0, 40, 0, 1, EASE.out);
  let x = lerp(1.0, 0.715, a);
  let y = lerp(1.02, 0.47, a);
  // 2) the arc to the left: lifts first, travels, then settles lower onto the money icon
  const b = tween(f, 72, 48, 0, 1, EASE.camera);
  x = lerp(x, 0.29, b);
  y = lerp(y, 0.52, b) - 0.125 * Math.pow(Math.sin(Math.PI * Math.min(1, b * 1.08)), 0.9);
  // 3) hand-held life: a tiny drift while parked
  const t = f / 30;
  x += wiggle(t, 0.4, 0.004, 1);
  y += wiggle(t, 0.35, 0.005, 2);
  return {x, y};
};

const Lens: React.FC<{cx: number; cy: number; angle: number}> = ({cx, cy, angle}) => (
  <>
    {/* HANDLE: a metal collar, then a glossy black grip running out of the frame. It rotates around the lens center. */}
    <div
      style={{
        position: 'absolute',
        left: cx - 36,
        top: cy,
        width: 72,
        height: R + 700,
        transformOrigin: '36px 0px',
        transform: `rotate(${-angle}deg)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 14,
          top: R - 6,
          width: 44,
          height: 70,
          borderRadius: 6,
          background: 'linear-gradient(90deg,#3a2414 0%,#d9a676 35%,#fff0dc 50%,#a66d3e 70%,#2a170a 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 6,
          top: R + 58,
          width: 60,
          height: 700,
          borderRadius: 30,
          background: 'linear-gradient(90deg,#050302 0%,#2a1a10 30%,#6b4a33 42%,#1a0f08 55%,#020100 100%)',
          boxShadow: '0 0 20px rgba(0,0,0,.6)',
        }}
      />
    </div>
    {/* GLASS RIM + highlights */}
    <div
      style={{
        position: 'absolute',
        left: cx - R,
        top: cy - R,
        width: R * 2,
        height: R * 2,
        borderRadius: '50%',
        boxShadow: [
          `0 0 0 5px rgba(255,214,170,.85)`,
          `0 0 0 13px rgba(40,22,10,.85)`,
          `0 0 0 15px rgba(255,190,130,.35)`,
          `0 0 30px 14px rgba(255,138,30,.25)`,
          `inset 0 0 60px rgba(0,0,0,.55)`,
          `inset 0 0 14px rgba(255,200,150,.35)`,
        ].join(', '),
        background: 'radial-gradient(circle at 45% 45%, rgba(255,190,120,.10) 0%, rgba(255,150,60,.05) 55%, rgba(0,0,0,.28) 100%)',
      }}
    />
    {/* specular crescent at the top-right and a dim bounce at the bottom-left: this is what sells "glass" */}
    <svg
      width={R * 2}
      height={R * 2}
      style={{position: 'absolute', left: cx - R, top: cy - R, overflow: 'visible', filter: 'blur(1.5px)'}}
    >
      <path
        d={describeArc(R, R, R - 30, -62, 8)}
        stroke="rgba(255,246,235,.75)"
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      <path d={describeArc(R, R, R - 26, 150, 205)} stroke="rgba(255,220,180,.22)" strokeWidth={10} strokeLinecap="round" fill="none" />
    </svg>
  </>
);

function describeArc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.cos(((a - 90) * Math.PI) / 180), cy + r * Math.sin(((a - 90) * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

export const MagnifierReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {x, y} = lensPath(frame);
  const cx = x * W;
  const cy = y * H;
  // handle angle follows the lens position (pivot = a hand below the frame)
  const angle = (x - 0.5) * 170;
  const push = tween(frame, 0, 150, 1.0, 1.035, (t) => t);

  return (
    <AbsoluteFill>
      <DarkStage pool={(f) => ({x: lerp(0.62, 0.4, f / 150), y: lerp(0.55, 0.62, f / 150)})}>
        <AbsoluteFill style={{transform: `scale(${push})`}}>
          {/* HEADLINE */}
          <div style={{position: 'absolute', top: H * 0.1, width: '100%', display: 'flex', justifyContent: 'center'}}>
            <WordPop text="What you don’t know is" start={4} size={94} stagger={7} seed={4} dist={26} dur={14} dimFirst />
          </div>

          {/* HIDDEN LAYER: icons visible only through the glass (track matte = lens circle), slightly magnified */}
          <AbsoluteFill style={{clipPath: `circle(${R - 8}px at ${cx}px ${cy}px)`}}>
            <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,150,60,.06), transparent 70%)'}} />
            {HIDDEN.map(({Icon, x: ix, y: iy}, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: ix * W - 115,
                  top: iy * H - 115,
                  transformOrigin: `${cx - (ix * W - 115)}px ${cy - (iy * H - 115)}px`,
                  transform: 'scale(1.12)',
                }}
              >
                <Glowing amount={1.2}>
                  <Icon size={230} cut={C.bg} />
                </Glowing>
              </div>
            ))}
          </AbsoluteFill>

          <Lens cx={cx} cy={cy} angle={angle} />
        </AbsoluteFill>
      </DarkStage>
      {/* enter on the tail of a light leak (the source's flash from the diamond scene) */}
      <LightLeak start={-7} dur={22} direction={-1} />
    </AbsoluteFill>
  );
};
