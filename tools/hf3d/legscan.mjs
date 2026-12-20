// 足の 位置を 数字で しらべる：高さの 帯ごとに、左(z>0)・右(z<0)の かたまりの x・z を 出す
// 使い方: node legscan.mjs <models の 名前> …   （座標は rig.js と おなじ：しっぽ x=0、長さ 10、足 y=0）
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const name of process.argv.slice(2)) {
  const doc = await io.read(new URL(`../../models/${name}.glb`, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  const P = [];
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh(); if (!mesh) continue;
    const m = node.getWorldMatrix();
    for (const pr of mesh.listPrimitives()) {
      const a = pr.getAttribute('POSITION'), v = [];
      for (let i = 0; i < a.getCount(); i++) {
        a.getElement(i, v);
        const x = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], y = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], z = m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14];
        P.push(process.env.YAW0 ? [x, y, z] : [z, y, -x]);   // ふつうは yaw 90°（YAW0=1 で yaw 0）
      }
    }
  }
  const mm = k => P.reduce((r, p) => [Math.min(r[0], p[k]), Math.max(r[1], p[k])], [1e9, -1e9]);
  const [x0, x1] = mm(0), [y0, y1] = mm(1), [z0, z1] = mm(2), s = 10 / (x1 - x0);
  const Q = P.map(p => [(p[0] - x0) * s, (p[1] - y0) * s, (p[2] - (z0 + z1) / 2) * s]);
  console.log(`== ${name}  高さ ${((y1 - y0) * s).toFixed(2)}  はば ${((z1 - z0) * s).toFixed(2)}`);
  for (const [a, b] of [[0, 0.2], [0.4, 0.6], [0.8, 1.0], [1.2, 1.4]]) for (const sg of [1, -1]) {
    const q = Q.filter(p => p[1] >= a && p[1] < b && p[2] * sg > 0.05).sort((u, v) => u[0] - v[0]);
    const cl = []; for (const p of q) { const c = cl.at(-1); if (c && p[0] - c.at(-1)[0] < 0.22) c.push(p); else cl.push([p]); }
    const avg = (c, k) => (c.reduce((t, p) => t + p[k], 0) / c.length).toFixed(2);
    console.log(`  y ${a}-${b} ${sg > 0 ? 'L' : 'R'}: ` + cl.filter(c => c.length > 12).map(c => `x ${avg(c, 0)} [${c[0][0].toFixed(1)}-${c.at(-1)[0].toFixed(1)}] z ${avg(c, 2)}`).join(' | '));
  }
}
