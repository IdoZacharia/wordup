// Generates the app icons (SVG + PNG) with no dependencies:  node tools/gen-icons.mjs
// A white "W" on an indigo rounded square. Re-run after changing the design below.
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const BG = [79, 70, 229];
const PTS = [[24, 32], [38, 70], [50, 45], [62, 70], [76, 32]]; // in a 100x100 box (inside the maskable safe zone)
const STROKE = 9;

function distSeg(px, py, [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function inRounded(x, y, r) { // 100x100 box, corner radius r
  const cx = Math.min(Math.max(x, r), 100 - r), cy = Math.min(Math.max(y, r), 100 - r);
  return Math.hypot(x - cx, y - cy) <= r;
}

function render(size, { rounded }) {
  const px = Buffer.alloc(size * size * 4);
  const SS = 3;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sj = 0; sj < SS; sj++) for (let si = 0; si < SS; si++) {
      const x = ((i + (si + 0.5) / SS) / size) * 100, y = ((j + (sj + 0.5) / SS) / size) * 100;
      if (rounded && !inRounded(x, y, 22)) continue;
      a += 1;
      let white = false;
      for (let k = 0; k < PTS.length - 1 && !white; k++) white = distSeg(x, y, PTS[k], PTS[k + 1]) <= STROKE / 2;
      if (white) { r += 255; g += 255; b += 255; } else { r += BG[0]; g += BG[1]; b += BG[2]; }
    }
    const o = (j * size + i) * 4, n = SS * SS;
    px[o] = a ? Math.round(r / a) : 0; px[o + 1] = a ? Math.round(g / a) : 0; px[o + 2] = a ? Math.round(b / a) : 0; px[o + 3] = Math.round((a / n) * 255);
  }
  return px;
}

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, opts) {
  const raw = render(size, opts);
  const rows = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) { rows[y * (size * 4 + 1)] = 0; raw.copy(rows, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync('icons', { recursive: true });
const path = 'M' + PTS.map((p) => p.join(' ')).join(' L');
const svg = (rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${rx}" fill="rgb(${BG})"/><path d="${path}" fill="none" stroke="#fff" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round"/></svg>\n`;
writeFileSync('icons/icon.svg', svg(22));
writeFileSync('icons/icon-maskable.svg', svg(0));
writeFileSync('icons/icon-192.png', png(192, { rounded: true }));
writeFileSync('icons/icon-512.png', png(512, { rounded: true }));
writeFileSync('icons/icon-maskable-512.png', png(512, { rounded: false }));
writeFileSync('icons/apple-touch-icon.png', png(180, { rounded: false })); // iOS applies its own rounding
console.log('icons written');
