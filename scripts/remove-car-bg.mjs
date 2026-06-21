import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const root = 'public/static/images';
const outDir = path.join(root, 'cars');
fs.mkdirSync(outDir, { recursive: true });

const files = [
  ['Ertica.jpeg', 'ertiga.png'],
  ['Ertica xl6.jpeg', 'xl6.png'],
  ['Baleno.jpeg', 'baleno.png'],
  ['Aura.jpeg', 'aura.png'],
  ['Honda amaze.jpeg', 'honda-amaze.png'],
  ['Creta.jpeg', 'creta.png'],
  ['Premium-Innova.jpeg', 'carens.png'],
  ['Premium-thar roxx.jpeg', 'thar-roxx.png'],
  ['Premium - thar.jpeg', 'thar.png'],
  ['Premium-Scorpio N.jpeg', 'scorpio-n.png'],
  ['Premium-Innova crysta.jpeg', 'innova-crysta.png'],
  ['dzire.png', 'swift-dzire.png'],
  ['fortuner.png', 'premium-fallback.png'],
];

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function sat(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function isLightBg(r, g, b) {
  return lum(r, g, b) > 210 && sat(r, g, b) < 0.12;
}

function isDarkBg(r, g, b) {
  return lum(r, g, b) < 42 && sat(r, g, b) < 0.18;
}

function floodTransparent(data, width, height, channels, matchFn) {
  const visited = new Uint8Array(width * height);
  const queue = [];

  for (let x = 0; x < width; x++) {
    queue.push(x);
    queue.push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    queue.push(y * width);
    queue.push(y * width + width - 1);
  }

  while (queue.length) {
    const idx = queue.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;

    const i = idx * channels;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (!matchFn(r, g, b)) continue;

    data[i + 3] = 0;

    const x = idx % width;
    const y = (idx / width) | 0;
    if (x > 0) queue.push(idx - 1);
    if (x < width - 1) queue.push(idx + 1);
    if (y > 0) queue.push(idx - width);
    if (y < height - 1) queue.push(idx + height);
  }
}

function softenEdges(data, width, height, channels) {
  const alpha = new Uint8Array(width * height);
  for (let p = 0; p < width * height; p++) alpha[p] = data[p * channels + 3];

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (alpha[p] === 0) continue;
      let transparentNeighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (alpha[p + dy * width + dx] === 0) transparentNeighbors++;
        }
      }
      if (transparentNeighbors >= 3 && alpha[p] === 255) {
        data[p * channels + 3] = 210;
      }
    }
  }
}

for (const [srcName, outName] of files) {
  const src = path.join(root, srcName);
  if (!fs.existsSync(src)) {
    console.warn('skip missing', srcName);
    continue;
  }

  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);

  floodTransparent(out, info.width, info.height, info.channels, isLightBg);
  floodTransparent(out, info.width, info.height, info.channels, isDarkBg);
  softenEdges(out, info.width, info.height, info.channels);

  const dest = path.join(outDir, outName);
  await sharp(out, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .trim({ threshold: 12 })
    .png()
    .toFile(dest);

  console.log('ok', outName, fs.statSync(dest).size);
}
