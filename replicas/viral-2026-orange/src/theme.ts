// Orange version of the source's design system. The source was cold navy with icy-white glow; every
// hue moves to warm amber, and the values (darkness, glow strength, contrast) stay the same.
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/uncial-antiqua/400.css';

export const C = {
  bgDeep: '#0d0704', // corners / vignette
  bg: '#1e1008', // base
  bgLift: '#4d2810', // the drifting light pool
  glow: '#ff8a1e', // glow color (was ice blue)
  glowSoft: 'rgba(255,138,30,.35)',
  stroke: '#ffcf9e', // tile outline (was pale blue-white)
  ink: '#fff2e3', // icon and text fill
  inkDim: '#d9b895',
  tileTop: '#2b1608',
  tileBottom: '#140a04',
};

export const FONT_UI = '"Outfit", "Helvetica Neue", Arial, sans-serif';
export const FONT_SERIF = '"Cinzel", Georgia, serif';
export const FONT_HAND = '"Uncial Antiqua", Georgia, serif';

export const W = 1920;
export const H = 1080;
export const FPS = 30;
