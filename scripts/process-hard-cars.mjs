import { removeBackground } from '@imgly/background-removal-node';
import fs from 'fs';
import path from 'path';

const srcDir = path.resolve('public/static/images/Chatgpt_Images');
const outDir = path.resolve('public/static/images/cars');

const hardFiles = [
  ['Hyundai Creta.png', 'creta.png'],
  ['Kia Sonet.png', 'kia-sonet.png'],
  ['Mahindra Thar Roxx.png', 'thar-roxx.png'],
  ['Mahindra Thar.png', 'thar.png'],
];

for (const [srcName, outName] of hardFiles) {
  const src = path.join(srcDir, srcName);
  const dest = path.join(outDir, outName);
  console.log('processing', outName);

  const input = new Blob([fs.readFileSync(src)], { type: 'image/png' });

  const blob = await removeBackground(input, {
    output: { format: 'image/png', quality: 1 },
  });

  const buf = Buffer.from(await blob.arrayBuffer());
  fs.writeFileSync(dest, buf);
  console.log('ok', outName, buf.length);
}
