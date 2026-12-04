// Bakes the static textures once (wood desk, leather cover, paper, film grain) by rendering SVG filters in
// Chromium and saving them as images. A live SVG turbulence filter on every frame is slow and can shimmer
// under transforms; a baked texture is fast and stays stable.
// Run: NODE_PATH=$(npm root -g) node scripts/make-textures.cjs
const {chromium} = require('playwright');
const path = require('path');
const out = (f) => path.join(__dirname, '..', 'public', 'textures', f);

const page = (w, h, svg) => `<!doctype html><html><body style="margin:0;background:#000">
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${svg}</svg></body></html>`;

// Seeded RNG so the textures are reproducible.
let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

// Wood desk: horizontal planks, stretched grain noise, per-plank tint, dark gaps. Neutral brown; the
// scene grades it orange.
function wood(w, h) {
  const plank = 118; let rects = '';
  for (let y = 0, i = 0; y < h; y += plank, i++) {
    const tint = rnd() * 0.22 - 0.08;
    rects += `<rect x="0" y="${y}" width="${w}" height="${plank}" fill="${tint > 0 ? '#fff' : '#000'}" opacity="${Math.abs(tint)}"/>`;
    // butt joints at random x, so the planks aren't endless
    const jx = 200 + rnd() * (w - 400);
    rects += `<rect x="${jx}" y="${y}" width="3" height="${plank}" fill="#120802" opacity=".85"/>`;
    rects += `<rect x="0" y="${y}" width="${w}" height="4" fill="#0c0502" opacity=".9"/>`;
    rects += `<rect x="0" y="${y + 4}" width="${w}" height="2" fill="#fff" opacity=".06"/>`;
  }
  return `<defs><filter id="g" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.09" numOctaves="5" seed="4"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.25  0 0 0 0 0.12  1.4 0 0 0 -0.35"/>
    </filter>
    <filter id="g2" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.01 0.35" numOctaves="2" seed="9"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 0.55"/>
    </filter></defs>
    <rect width="${w}" height="${h}" fill="#5a3315"/>
    <rect width="${w}" height="${h}" filter="url(#g)"/>
    <rect width="${w}" height="${h}" filter="url(#g2)"/>
    ${rects}`;
}

// Embossed leather or metal cover: the noise height-map is lit from the top-left (feDiffuseLighting).
const leather = (w, h) => `<defs><filter id="l" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="5" seed="12" result="n"/>
    <feDiffuseLighting in="n" surfaceScale="5" lighting-color="#fff" result="d">
      <feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting>
    <feColorMatrix in="d" type="matrix" values="0.86 0 0 0 0.02  0 0.6 0 0 0.0  0 0 0.36 0 0  0 0 0 0 1"/>
  </filter></defs><rect width="${w}" height="${h}" filter="url(#l)"/>`;

// Paper: warm off-white with soft fibers and blotches.
const paper = (w, h) => `<defs>
  <filter id="p1" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="2"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.28 0"/></filter>
  <filter id="p2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="5"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.15  0 0 0 0.5 -0.1"/></filter></defs>
  <rect width="${w}" height="${h}" fill="#f4ead9"/>
  <rect width="${w}" height="${h}" filter="url(#p2)"/>
  <rect width="${w}" height="${h}" filter="url(#p1)"/>`;

// Film grain frames: neutral gray noise, cycled at ~12 fps and used in overlay blend.
const grain = (w, h, seed) => `<defs><filter id="n" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed}"/>
  <feColorMatrix type="saturate" values="0"/></filter></defs><rect width="${w}" height="${h}" filter="url(#n)"/>`;

(async () => {
  const b = await chromium.launch();
  const shot = async (w, h, svg, file, type = 'jpeg') => {
    const p = await b.newPage({viewport: {width: w, height: h}});
    await p.setContent(page(w, h, svg));
    await p.screenshot({path: out(file), type, ...(type === 'jpeg' ? {quality: 88} : {})});
    await p.close();
    console.log('wrote', file);
  };
  await shot(2600, 1600, wood(2600, 1600), 'wood.jpg');
  await shot(700, 900, leather(700, 900), 'leather.jpg');
  await shot(700, 900, paper(700, 900), 'paper.jpg');
  for (let i = 0; i < 6; i++) await shot(960, 540, grain(960, 540, i + 1), `grain_${i}.jpg`);
  await b.close();
})();
