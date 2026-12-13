// まなモンの 絵の とりこみ：ChatGPT の シート（3列×2段・背景は透明）を 6体に 切り分ける
// 使い方: node tools/manamon-import.cjs <何枚目 1〜12> <画像ファイル>
//        node tools/manamon-import.cjs 73,74,75,76,-,- <画像ファイル>   … 番号を じかに きめる（左上から。- は つかわない マス）
//   → cards/manamon/01.webp … を つくり、js/manamon.js の ART（絵が ある 番号）を 書きかえる
const fs = require('fs'), path = require('path');
const sharp = require(path.join(__dirname, 'hf3d/node_modules/sharp'));
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'cards/manamon'), SIZE = 512, PAD = 10;
const file = process.argv[3], arg = process.argv[2] || '', no = Number(arg);
const IDS = arg.includes(',') ? arg.split(',').map(x => parseInt(x, 10) || 0) : [...Array(6)].map((_, c) => (no - 1) * 6 + c + 1);
if (IDS.length !== 6 || IDS.some(i => !(i >= 0 && i < 1000)) || !file) { console.log('node tools/manamon-import.cjs <1-12> <image>'); process.exit(1); }
(async () => {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H, A = i => data[i * 4 + 3];
  let clear = 0; for (let i = 0; i < N; i++) if (A(i) < 8) clear++;
  if (clear < N * 0.15) throw new Error('背景が 透明では ありません');
  const cellOf = (x, y) => Math.min(2, Math.floor(x / (W / 3))) + 3 * Math.min(1, Math.floor(y / (H / 2)));
  // つながった かたまりごとに、まんなかが ある マスへ わりあてる（はねが マスから はみ出しても 切れない）
  const own = new Int8Array(N).fill(-1), seen = new Uint8Array(N), stack = new Int32Array(N);
  for (let s = 0; s < N; s++) {
    if (seen[s] || A(s) < 60) continue;
    let sp = 0, n = 0, sx = 0, sy = 0, x0 = W, x1 = 0; const px = []; stack[sp++] = s; seen[s] = 1;
    while (sp) {
      const i = stack[--sp], x = i % W, y = (i / W) | 0; px.push(i); n++; sx += x; sy += y; x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && !seen[j] && A(j) >= 60) { seen[j] = 1; stack[sp++] = j; }
    }
    if (x1 - x0 > W * 0.5) console.warn('⚠ となりの子と くっついて いるかも');
    const c = cellOf(sx / n, sy / n); for (const i of px) own[i] = c;
  }
  // うすい ところ（光・毛さき）は、ちかくの かたまりの ものに する
  let q = []; for (let i = 0; i < N; i++) if (own[i] >= 0) q.push(i);
  for (let step = 0; step < 40 && q.length; step++) {
    const nx = [];
    for (const i of q) { const x = i % W; for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && own[j] < 0 && A(j) >= 8) { own[j] = own[i]; nx.push(j); } }
    q = nx;
  }
  const box = [...Array(6)].map(() => [W, H, 0, 0]);
  for (let i = 0; i < N; i++) if (own[i] >= 0 && A(i) >= 40) { const b = box[own[i]], x = i % W, y = (i / W) | 0; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  fs.mkdirSync(OUT, { recursive: true });
  for (let c = 0; c < 6; c++) {
    const [x0, y0, x1, y1] = box[c], w = x1 - x0 + 1, h = y1 - y0 + 1, id = IDS[c];
    if (!id) continue;
    if (w < 50 || h < 50) throw new Error(`${id}番が 見つかりません`);
    const buf = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y + y0) * W + x + x0; if (own[i] === c) { const o = (y * w + x) * 4; data.copy(buf, o, i * 4, i * 4 + 4); buf[o + 3] = Math.max(0, Math.round((A(i) - 40) * 255 / 215)); } }  // うすい もやは けす（くらい 背景で 四角く 見える）
    // 正方形の まんなか・足は 下に そろえる
    const k = (SIZE - PAD * 2) / Math.max(w, h), rw = Math.round(w * k), rh = Math.round(h * k);
    const img = await sharp(buf, { raw: { width: w, height: h, channels: 4 } }).resize(rw, rh).png().toBuffer();
    const out = path.join(OUT, String(id).padStart(2, '0') + '.webp');
    await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: img, left: Math.round((SIZE - rw) / 2), top: SIZE - PAD - rh }]).webp({ quality: 86, alphaQuality: 95, effort: 6 }).toFile(out);
    console.log(path.basename(out), `${w}x${h}`, Math.round(fs.statSync(out).size / 1024) + 'KB');
  }
  const ids = fs.readdirSync(OUT).filter(f => /^\d{2,3}\.webp$/.test(f)).map(f => parseInt(f, 10)).sort((a, b) => a - b);
  const js = path.join(ROOT, 'js/manamon.js'), s = fs.readFileSync(js, 'utf8');
  if (!/export const ART = \[[^\]]*\];/.test(s)) throw new Error('ART が ない');
  fs.writeFileSync(js, s.replace(/export const ART = \[[^\]]*\];/, `export const ART = [${ids.join(', ')}];`));
})().catch(e => { console.error(e.message); process.exit(1); });
