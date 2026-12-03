// TRELLIS.2 で 画像 → GLB
// 使い方: node gen2.mjs <入力画像> <出力GLB> [面の数=40000] [テクスチャ=2048] [seed=0]
import { Client, handle_file } from '@gradio/client';
import fs from 'fs';
// トークンは ファイルから 読む（画面にも ログにも 出さない）
const TOKEN_FILE = 'C:/Users/works/.hf_token';
const token = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, 'utf8').trim() : null;
const [inp, out, faces = '40000', tex = '2048', seed = '0'] = process.argv.slice(2);
const t0 = Date.now();
const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s]`, ...a);
try {
  const c = await Client.connect('microsoft/TRELLIS.2', token ? { hf_token: token } : {});
  await c.predict('/start_session', {});
  log('session');
  const img = handle_file(new Blob([fs.readFileSync(inp)], { type: 'image/png' }));
  const pre = await c.predict('/preprocess_image', { input: img });
  log('preprocessed');
  const api = await c.view_api();
  let g;
  if (api.named_endpoints['/generate_glb']) {
    // 2026-12 から：1回で GLB まで作る窓口
    g = await c.predict('/generate_glb', { image: pre.data[0], seed: Number(seed), resolution: process.env.RES || '1024', ...(process.env.STEPS ? { ss_sampling_steps: +process.env.STEPS, shape_slat_sampling_steps: +process.env.STEPS, tex_slat_sampling_steps: +process.env.STEPS } : {}), decimation_target: Number(faces), texture_size: Number(tex) });
    log('generated+extracted', JSON.stringify(g.data).slice(0, 300));
  } else {
    const r = await c.predict('/image_to_3d', { image: pre.data[0], seed: Number(seed), resolution: '1024' });
    log('generated', String(r.data[0]).slice(0, 80));
    g = await c.predict('/extract_glb', { decimation_target: Number(faces), texture_size: Number(tex) });
    log('extracted', JSON.stringify(g.data).slice(0, 300));
  }
  const f = g.data.find(x => x && (x.url || x.path) && /\.glb/i.test(x.url || x.path)) || g.data[1] || g.data[0];
  const url = f.url || f;
  const res = await fetch(url);
  if (!res.ok) throw new Error('download ' + res.status);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  log('saved', out, fs.statSync(out).size);
} catch (e) {
  const msg = e?.message || JSON.stringify(e);
  log('ERR', msg);
  // 2026-12-02 から 公式は GPU 360秒を 要求して 無料枠では 断られる → 予備の Space（gen3.mjs）で 作る
  if (/larger than the maximum allowed/i.test(msg) && !process.env.NO_FALLBACK) {
    log('fallback gen3.mjs');
    const { spawnSync } = await import('child_process');
    spawnSync(process.execPath, [new URL('./gen3.mjs', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), inp, out, faces, tex, seed], { stdio: 'inherit' });
  }
}
process.exit(0);
