// Vectoriza assets-fuente/logo-original.png (fondo blanco) en capas de color y genera SVG transparentes del logo:
//   public/logo-fondo-claro.svg   → logo para FONDOS CLAROS (colores originales)
//   public/logo-fondo-oscuro.svg  → para fondos oscuros (letras azules en blanco; el resto igual)
// Cada capa (azul, amarillo, hielo y texto blanco de la barra) se traza por separado con potrace.
// Uso: node scripts/vectorizar-logo.mjs
import sharp from 'sharp';
import { Potrace } from 'potrace';
import { writeFileSync } from 'node:fs';

const { data, info } = await sharp('assets-fuente/logo-original.png').removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const dist = (i, c) => Math.hypot(data[i * 3] - c[0], data[i * 3 + 1] - c[1], data[i * 3 + 2] - c[2]);
const AZUL = [13, 76, 147], AMARILLO = [255, 198, 11];
const BARRA_Y = 738;

const capa = (nombre, f) => {
  const m = Buffer.alloc(N, 255); let n = 0;
  for (let p = 0; p < N; p++) if (f(p, Math.floor(p / W), p % W)) { m[p] = 0; n++; }
  return { nombre, m, n };
};
const capas = [
  capa('azul-letras', (p, y) => y < BARRA_Y && dist(p, AZUL) < 75),
  capa('azul-barra', (p, y) => y >= BARRA_Y && dist(p, AZUL) < 75),
  capa('amarillo', (p) => dist(p, AMARILLO) < 85),
  capa('hielo', (p, y) => {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    return y < 620 && b - r >= 12 && b - r <= 46 && r >= 150 && dist(p, AZUL) > 110 && dist(p, AMARILLO) > 120;
  }),
  // texto blanco de la barra: píxeles casi blancos dentro de la barra azul
  capa('texto-barra', (p, y, x) => y >= BARRA_Y + 12 && y <= 835 && x > 80 && x < 960 && data[p * 3] > 205 && data[p * 3 + 1] > 205 && data[p * 3 + 2] > 205),
];

const trazar = (m) => new Promise((ok, fallo) => {
  sharp(m, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer().then((png) => {
    const t = new Potrace({ turdSize: 6, optTolerance: 0.45, alphaMax: 1.1, blackOnWhite: true });
    t.loadImage(png, (e) => (e ? fallo(e) : ok(t.getPathTag('currentColor').match(/ d="([^"]+)"/)[1])));
  }).catch(fallo);
});
const paths = {};
for (const c of capas) { paths[c.nombre] = await trazar(c.m); console.log(c.nombre.padEnd(12), c.n, 'px →', Math.round(paths[c.nombre].length / 1024) + ' KB de trazo'); }

// recorte al contenido (el logo ocupa ~ x 70-970, y 125-840)
const trim = await sharp('assets-fuente/logo-original.png').trim({ threshold: 12 }).toBuffer({ resolveWithObject: true });
const vx = -trim.info.trimOffsetLeft, vy = -trim.info.trimOffsetTop, vw = trim.info.width, vh = trim.info.height;
const marco = 6;
const vb = `${vx - marco} ${vy - marco} ${vw + marco * 2} ${vh + marco * 2}`;
const svg = (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="PRS Electrics, electricidad y climatización">
  <path fill="${c.letras}" fill-rule="evenodd" d="${paths['azul-letras']}"/>
  <path fill="#ffc60b" fill-rule="evenodd" d="${paths['amarillo']}"/>
  <path fill="#dfe2f6" fill-rule="evenodd" d="${paths['hielo']}"/>
  <path fill="${c.barra}" fill-rule="evenodd" d="${paths['azul-barra']}"/>
  <path fill="#ffffff" fill-rule="evenodd" d="${paths['texto-barra']}"/>
</svg>
`;
writeFileSync('public/logo-fondo-claro.svg', svg({ letras: '#0d4c93', barra: '#0d4c93' }));
writeFileSync('public/logo-fondo-oscuro.svg', svg({ letras: '#ffffff', barra: '#0d4c93' }));
console.log('viewBox', vb);

// Favicon y icono de la app: solo las letras PRS sobre azul noche, en vector.
const letras = (c) => `<path fill="${c}" fill-rule="evenodd" d="${paths['azul-letras']}"/><path fill="#ffc60b" fill-rule="evenodd" d="${paths['amarillo']}"/><path fill="#dfe2f6" fill-rule="evenodd" d="${paths['hielo']}"/>`;
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#061f3f"/><svg x="9" y="21" width="82" height="58" viewBox="58 112 924 460">${letras('#ffffff')}</svg></svg>
`;
writeFileSync('public/favicon.svg', icono);
await sharp(Buffer.from(icono)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icono)).resize(64, 64).png().toFile('public/favicon.png');
console.log('favicon.svg, favicon.png y apple-touch-icon.png generados');
