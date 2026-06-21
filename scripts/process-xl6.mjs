import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetDir = 'C:/Users/anees/.cursor/projects/c-Users-anees-Desktop-e55f16bb-0c12-4c90-bae8-d076cc94d130-webapp/assets';
const candidates = fs.readdirSync(assetDir).filter(f => f.includes('4d28aff9') || f.includes('b67e6651'));
const src = path.join(assetDir, candidates[0]);
const dest = path.resolve('public/static/images/cars/xl6.png');
fs.mkdirSync(path.dirname(dest), { recursive: true });

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function removeBlackBg(data, w, h, c, threshold = 35) {
  const visited = new Uint8Array(w * h);
  const q = [];
  for (let x = 0; x < w; x++) {
    q.push(x);
    q.push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    q.push(y * w);
    q.push(y * w + w - 1);
  }
  while (q.length) {
    const idx = q.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const i = idx * c;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (lum(r, g, b) > threshold) continue;
    data[i + 3] = 0;
    const x = idx % w;
    const y = (idx / w) | 0;
    if (x > 0) q.push(idx - 1);
    if (x < w - 1) q.push(idx + 1);
    if (y > 0) q.push(idx - w);
    if (y < h - 1) q.push(idx + h);
  }
}

console.log('source', src);
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.from(data);
removeBlackBg(out, info.width, info.height, info.channels);
await sharp(out, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .trim({ threshold: 8 })
  .png()
  .toFile(dest);
console.log('saved', dest, fs.statSync(dest).size);
