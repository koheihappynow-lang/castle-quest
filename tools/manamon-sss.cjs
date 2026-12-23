// シークレット（SSS）の 絵の とりこみ：1まい 1たい・背景 透明の 絵 6まい → cards/manamon/901.webp …
// 使い方: node tools/manamon-sss.cjs <1.webp〜6.webp が ある フォルダ>   （いちばん 大きい かたまりだけ のこし、よごれは けす）
const fs = require('fs'), path = require('path'), sharp = require(path.join(__dirname, 'hf3d/node_modules/sharp'));
const ROOT = path.join(__dirname, '..'), SIZE = 768, PAD = 14, dir = process.argv[2];
(async () => {
  const ids = [];
  await Promise.all([1, 2, 3, 4, 5, 6].map(async n => {
    const src = path.join(dir, n + '.webp'); if (!fs.existsSync(src)) return;
    const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height, N = W * H, lab = new Int32Array(N), st = new Int32Array(N); let best = 0, bn = 0, L = 0;
    for (let s = 0; s < N; s++) { if (lab[s] || data[s * 4 + 3] < 24) continue; let sp = 0, c = 0; L++; st[sp++] = s; lab[s] = L;
      while (sp) { const i = st[--sp], x = i % W; c++; for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && !lab[j] && data[j * 4 + 3] >= 24) { lab[j] = L; st[sp++] = j; } }
      if (c > bn) { bn = c; best = L; } }
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let i = 0; i < N; i++) { const x = i % W, y = (i / W) | 0; if (lab[i] === best) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } else data[i * 4 + 3] = 0; }
    const body = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }).resize(SIZE - PAD * 2, SIZE - PAD * 2, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
    const w = body.info.width, h = body.info.height, id = 900 + n;
    await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: body.data, left: (SIZE - w) >> 1, top: SIZE - PAD - h }]).webp({ quality: 88, alphaQuality: 90 }).toFile(path.join(ROOT, `cards/manamon/${id}.webp`));
    ids.push(id); console.log(id, w, h, 'dropped parts', L - 1, Math.round(fs.statSync(path.join(ROOT, `cards/manamon/${id}.webp`)).size / 1024) + 'KB');
  }));
  const js = path.join(ROOT, 'js/manamon.js'), s = fs.readFileSync(js, 'utf8'), m = s.match(/export const ART = \[([^\]]*)\];/);
  fs.writeFileSync(js, s.replace(m[0], `export const ART = [${[...new Set([...m[1].split(',').map(Number), ...ids])].sort((a, b) => a - b).join(', ')}];`));
})();
