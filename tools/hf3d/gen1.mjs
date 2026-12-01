// TRELLIS (v1, trellis-community) で 画像 → GLB
// 使い方: node gen1.mjs <入力画像> <出力GLB> [simplify=0.95] [テクスチャ=1024] [seed=0]
import { Client, handle_file } from '@gradio/client';
import fs from 'fs';
// トークンは ファイルから 読む（画面にも ログにも 出さない）
const TOKEN_FILE = 'C:/Users/works/.hf_token';
const token = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, 'utf8').trim() : null;
const [inp, out, simp = '0.95', tex = '1024', seed = '0'] = process.argv.slice(2);
const t0 = Date.now();
const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s]`, ...a);
try {
  const opts = token ? { hf_token: token } : {};
  const c = await Client.connect('trellis-community/TRELLIS', opts);
  await c.predict('/start_session', {});
  log('session');
  const img = handle_file(new Blob([fs.readFileSync(inp)], { type: 'image/png' }));
  const pre = await c.predict('/preprocess_image', { image: img });
  log('preprocessed');
  const r = await c.predict('/generate_and_extract_glb', {
    image: pre.data[0], multiimages: [], seed: Number(seed),
    ss_guidance_strength: 7.5, ss_sampling_steps: 12, slat_guidance_strength: 3, slat_sampling_steps: 12,
    multiimage_algo: 'stochastic', mesh_simplify: Number(simp), texture_size: Number(tex),
  });
  log('done', JSON.stringify(r.data).slice(0, 300));
  const f = r.data.find(x => x && (x.url || x.path) && /\.glb/i.test(x.url || x.path)) || r.data[1];
  const res = await fetch(f.url);
  if (!res.ok) throw new Error('download ' + res.status);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  log('saved', out, fs.statSync(out).size);
} catch (e) { log('ERR', e?.message || JSON.stringify(e)); }
process.exit(0);
