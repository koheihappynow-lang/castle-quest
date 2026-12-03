// TRELLIS.2（別の Space：prithivMLmods/TRELLIS.2-Text-to-3D）で 画像 → GLB
// 公式 microsoft/TRELLIS.2 が 2026-12-02 から 無料枠では使えなくなった（GPU 360秒を要求）ための予備
// 使い方: node gen3.mjs <入力画像> <出力GLB> [面の数=100000] [テクスチャ=1024] [seed=0]
import { Client, handle_file } from '@gradio/client';
import fs from 'fs';
// トークンは ファイルから 読む（画面にも ログにも 出さない）
const TOKEN_FILE = 'C:/Users/works/.hf_token';
const token = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, 'utf8').trim() : null;
const [inp, out, faces = '100000', tex = '1024', seed = '0'] = process.argv.slice(2);
const SPACE = process.env.SPACE || 'prithivMLmods/TRELLIS.2-Text-to-3D';
const t0 = Date.now();
const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s]`, ...a);
try {
  const c = await Client.connect(SPACE, token ? { hf_token: token } : {});
  try { await c.predict('/start_session', {}); } catch (e) { log('start_session skip', e?.message); }
  log('session');
  const img = handle_file(new Blob([fs.readFileSync(inp)], { type: 'image/png' }));
  const pre = await c.predict('/preprocess_image', { input: img });
  log('preprocessed');
  const g = await c.predict('/generate_3d', { image: pre.data[0], seed: Number(seed), resolution: process.env.RES || '1024', decimation_target: Number(faces), texture_size: Number(tex) });
  log('generated', JSON.stringify(g.data).slice(0, 400));
  const flat = g.data.flat(3);
  const f = flat.find(x => x && (x.url || x.path) && /\.glb/i.test(x.url || x.path)) || g.data[1];
  const url = f.url || f;
  const res = await fetch(url, token ? { headers: { Authorization: 'Bearer ' + token } } : {});
  if (!res.ok) throw new Error('download ' + res.status);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  log('saved', out, fs.statSync(out).size);
} catch (e) { log('ERR', e?.message || JSON.stringify(e)); }
process.exit(0);
