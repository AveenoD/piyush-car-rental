import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const srcDir = path.resolve('public/static/images/Chatgpt_Images');
const outDir = path.resolve('public/static/images/cars');
fs.mkdirSync(outDir, { recursive: true });

const files = [
  ['Maruti Ertiga.png', 'ertiga.png'],
  ['Maruti XL6.png', 'xl6.png'],
  ['Maruti Swift Dzire.png', 'swift-dzire.png'],
  ['Maruti Baleno.png', 'baleno.png'],
  ['Hyundai Aura.png', 'aura.png'],
  ['Honda Amaze.png', 'honda-amaze.png'],
  ['Hyundai Creta.png', 'creta.png'],
  ['Kia Sonet.png', 'kia-sonet.png'],
  ['Kia Seltos.png', 'kia-seltos.png'],
  ['Kia Carens.png', 'kia-carens.png'],
  ['Mahindra Thar Roxx.png', 'thar-roxx.png'],
  ['Mahindra Thar.png', 'thar.png'],
  ['Mahindra Scorpio N.png', 'scorpio-n.png'],
  ['Toyota Innova Crysta.png', 'innova-crysta.png'],
  ['Jaguar.png', 'jaguar.png'],
  ['Mercedes-Benz.png', 'mercedes.png'],
];

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function markBackground(data, w, h, c, threshold = 24) {
  const bg = new Uint8Array(w * h);
  const q = [];
  const patch = Math.max(6, Math.floor(Math.min(w, h) * 0.04));
  const corners = [
    [0, 0],
    [w - patch, 0],
    [0, h - patch],
    [w - patch, h - patch],
  ];

  for (const [cx, cy] of corners) {
    for (let y = cy; y < cy + patch && y < h; y++) {
      for (let x = cx; x < cx + patch && x < w; x++) {
        q.push(y * w + x);
      }
    }
  }

  while (q.length) {
    const idx = q.pop();
    if (bg[idx]) continue;
    const i = idx * c;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (lum(r, g, b) > threshold) continue;
    bg[idx] = 1;
    const x = idx % w;
    const y = (idx / w) | 0;
    if (x > 0) q.push(idx - 1);
    if (x < w - 1) q.push(idx + 1);
    if (y > 0) q.push(idx - w);
    if (y < h - 1) q.push(idx + h);
  }
  return bg;
}

function qualityOk(data, w, h, c, bg) {
  const cx = (w / 2) | 0;
  const cy = (h / 2) | 0;
  const r = 0.22;
  let transparent = 0;
  let total = 0;
  for (let y = cy - h * r; y < cy + h * r; y++) {
    for (let x = cx - w * r; x < cx + w * r; x++) {
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      total++;
      const idx = (y | 0) * w + (x | 0);
      if (bg[idx] || data[idx * c + 3] === 0) transparent++;
    }
  }
  return total === 0 || transparent / total < 0.08;
}

async function saveOriginalOnWhite(src, dest) {
  await sharp(src)
    .resize(900, 675, { fit: 'inside', withoutEnlargement: true, background: { r: 255, g: 255, b: 255 } })
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .png({ compressionLevel: 6 })
    .toFile(dest);
}

for (const [srcName, outName] of files) {
  const src = path.join(srcDir, srcName);
  const dest = path.join(outDir, outName);
  if (!fs.existsSync(src)) {
    console.warn('skip missing', srcName);
    continue;
  }

  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  const bg = markBackground(out, info.width, info.height, info.channels, 24);

  if (!qualityOk(out, info.width, info.height, info.channels, bg)) {
    await saveOriginalOnWhite(src, dest);
    console.log('fallback original', outName);
    continue;
  }

  for (let i = 0; i < info.width * info.height; i++) {
    if (bg[i]) out[i * info.channels + 3] = 0;
  }

  const cutout = await sharp(out, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  })
    .resize(900, 675, { fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 900,
      height: 675,
      channels: 3,
      background: { r: 255, g: 255, b: 255 },
    },
  })
    .composite([{ input: cutout, gravity: 'center' }])
    .png({ compressionLevel: 6 })
    .toFile(dest);

  console.log('ok', outName, fs.statSync(dest).size);
}
