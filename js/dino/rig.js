// AIで作った 恐竜の 3D（GLB）に、あとから 骨を 入れて 動かす
// 使い方：const dino = await loadGLBDino('assets/dino/trex.glb', TREX_RIG);
// cfg の 座標は「しっぽの先 x=0 → 頭の先 x=length、足の うら y=0、からだの まんなか z=0」に そろえた 単位
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DinoBase } from './dinoBase.js';
import { GrowthLook, addFluffWeights } from './look.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export async function loadGLBDino(url, cfg) {
  const gltf = await new GLTFLoader().loadAsync(url);
  return new GLBDino(gltf.scene, cfg);
}

// 点 p と 線分 a-b の いちばん 近い ところ（f：0〜1）と きょり
function segInfo(p, a, b) {
  const ab = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(ab) / ab.lengthSq()));
  return { f: t, d: a.clone().addScaledVector(ab, t).distanceTo(p) };
}
// 折れ線の どの 区間に いちばん 近いか
function polyInfo(p, pts) {
  let best = { i: 0, f: 0, d: Infinity };
  for (let i = 0; i < pts.length - 1; i++) { const s = segInfo(p, pts[i], pts[i + 1]); if (s.d < best.d) best = { i, f: s.f, d: s.d }; }
  return best;
}

// 愛嬌の ある 目（琥珀色・つやつや・白い光）。AIの 目は 小さく くらいので 上に かさねる
const EYE_MAT = { ball: null, pupil: null, hi: null };
function eyeMats() {
  EYE_MAT.ball ||= new THREE.MeshPhysicalMaterial({ color: 0xd8962a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  EYE_MAT.pupil ||= new THREE.MeshPhysicalMaterial({ color: 0x120b05, roughness: 0.08, clearcoat: 1 });
  EYE_MAT.hi ||= new THREE.MeshBasicMaterial({ color: 0xffffff });
  return EYE_MAT;
}
function makeEye(side, r) {
  const m = eyeMats(), k = r / 0.09;
  const inner = new THREE.Group(); inner.scale.setScalar(k);
  inner.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 16), m.ball));
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.058, 20, 14), m.pupil); pupil.position.set(0.024, 0.006, side * 0.05); inner.add(pupil);
  const hi = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), m.hi); hi.position.set(0.05, 0.042, side * 0.083); inner.add(hi);
  const hi2 = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), m.hi); hi2.position.set(0.0, -0.026, side * 0.094); inner.add(hi2);
  const eg = new THREE.Group(); eg.add(inner);
  return eg;
}

export class GLBDino extends DinoBase {
  constructor(scene, cfg) {
    super(cfg);
    this.cfgRig = cfg;
    const L = cfg.length || 10;
    // 1. 向きと 大きさを そろえる
    scene.updateMatrixWorld(true);
    const norm = new THREE.Matrix4().makeRotationY(cfg.yaw || 0);
    const box = new THREE.Box3();
    const parts = [];
    scene.traverse(o => {
      if (!o.isMesh) return;
      const g = o.geometry.clone();
      g.applyMatrix4(o.matrixWorld); g.applyMatrix4(norm);
      g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight');
      g.computeBoundingBox(); box.union(g.boundingBox);
      parts.push({ g, mat: o.material });
    });
    const s = L / (box.max.x - box.min.x);
    const fix = new THREE.Matrix4().makeScale(s, s, s).premultiply(new THREE.Matrix4().makeTranslation(-box.min.x * s, -box.min.y * s, -((box.min.z + box.max.z) / 2) * s));
    for (const p of parts) { p.g.applyMatrix4(fix); if (!p.g.attributes.normal) p.g.computeVertexNormals(); }

    // 2. 骨を つくる
    const sp = cfg.spine.map(q => V(q[0], q[1]));
    const H = cfg.hip, K = sp.length;
    const bones = sp.map(() => new THREE.Bone());
    sp.forEach((p, i) => {
      const par = i === H ? null : i < H ? i + 1 : i - 1;
      if (par === null) bones[i].position.copy(p);
      else { bones[i].position.copy(p).sub(sp[par]); bones[par].add(bones[i]); }
    });
    const all = [...bones];
    const addBone = (parentIdx, parentPos, pos) => { const b = new THREE.Bone(); b.position.copy(pos).sub(parentPos); (typeof parentIdx === 'number' ? all[parentIdx] : parentIdx).add(b); all.push(b); return all.length - 1; };
    // 足（左右）
    const legDefs = [];
    for (const side of [-1, 1]) {
      // cfg.legsLR = { L: {hip,knee,ankle,toe}, R: {...} }（z は +が L）／ cfg.legs = 左右おなじ
      const c = cfg.legsLR ? cfg.legsLR[side > 0 ? 'L' : 'R'] : cfg.legs;
      const zOf = q => (cfg.legsLR ? (q[2] ?? c.hip[2]) : c.hip[2] * side);
      const pts = [V(c.hip[0], c.hip[1], zOf(c.hip)), V(c.knee[0], c.knee[1], zOf(c.knee)), V(c.ankle[0], c.ankle[1], zOf(c.ankle)), V(c.toe[0], c.toe[1], zOf(c.toe))];
      const iHip = addBone(H, sp[H], pts[0]);
      const iKnee = addBone(all[iHip], pts[0], pts[1]);
      const iAnk = addBone(all[iKnee], pts[1], pts[2]);
      const iFoot = addBone(all[iAnk], pts[2], pts[3]);
      legDefs.push({ side, pts, idx: [iHip, iKnee, iAnk, iFoot] });
    }
    // まえ足（四本足の 恐竜）：cfg.frontLegsLR = { L: {hip（かた）, knee（ひじ）, ankle（てくび）, toe}, R: {...} }
    if (cfg.frontLegsLR) {
      const F = cfg.frontLegsLR, near = Math.min((cfg.neckFrom ?? K - 3) - 1, polyInfo(V(F.L.hip[0], F.L.hip[1]), sp).i + 1);
      for (const side of [-1, 1]) {
        const c = F[side > 0 ? 'L' : 'R'], zOf = q => (q[2] ?? c.hip[2]);
        const pts = [V(c.hip[0], c.hip[1], zOf(c.hip)), V(c.knee[0], c.knee[1], zOf(c.knee)), V(c.ankle[0], c.ankle[1], zOf(c.ankle)), V(c.toe[0], c.toe[1], zOf(c.toe))];
        const iHip = addBone(near, sp[near], pts[0]);
        const iKnee = addBone(all[iHip], pts[0], pts[1]);
        const iAnk = addBone(all[iKnee], pts[1], pts[2]);
        const iFoot = addBone(all[iAnk], pts[2], pts[3]);
        legDefs.push({ side, pts, idx: [iHip, iKnee, iAnk, iFoot], front: true });
      }
    }
    // うで（あれば）
    const armDefs = [];
    if (cfg.arms) {
      const c = cfg.arms, near = polyInfo(V(c.shoulder[0], c.shoulder[1]), sp).i + 1;
      for (const side of [-1, 1]) {
        const z = c.shoulder[2] * side;
        const pts = [V(c.shoulder[0], c.shoulder[1], z), V(c.hand[0], c.hand[1], z)];
        const iSh = addBone(near, sp[near], pts[0]);
        armDefs.push({ side, pts, idx: [iSh] });
      }
    }
    // あご（あれば）
    let jawIdx = -1;
    const headPos = sp[K - 1];
    if (cfg.jaw) jawIdx = addBone(K - 1, headPos, V(cfg.jaw.pivot[0], cfg.jaw.pivot[1]));

    // 3. 皮ふの どこが どの 骨に ついていくか（近い 骨ほど 強く）
    // こしが まんなか（原点）に くるように ずらす
    const inner = new THREE.Group(); inner.position.x = -sp[H].x; this.group.add(inner);
    inner.add(bones[H]);
    this.group.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(all);   // 骨の 位置が きまってから 作る
    this.meshes = [];
    for (const { g, mat } of parts) {
      const pos = g.attributes.position, n = pos.count;
      const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
      const v = new THREE.Vector3();
      for (let k = 0; k < n; k++) {
        v.fromBufferAttribute(pos, k);
        const flat = V(v.x, v.y);
        const spi = polyInfo(flat, sp);
        const ws = [];
        const f = sstep(0, 1, spi.f);
        let spineW = 1;
        if (cfg.headOver) {
          const h = cfg.headOver, w = sstep(h.x - 0.15, h.x + 0.25, v.x) * sstep(h.y - 0.15, h.y + 0.15, v.y);
          if (w > 0) { ws.push([K - 1, w]); spineW = 1 - w; }
        }
        // 足
        for (const L2 of legDefs) {
          if (v.z * L2.side < (cfg.legMinZ ?? -0.05) || v.y > L2.pts[0].y + (cfg.legTop ?? 0.25)) continue;   // legMinZ：まんなかの 小さな かけらを 足に つけない
          const li = polyInfo(v, L2.pts);
          const dSpine = spi.d;
          const w = sstep(0.9, 0.45, li.d / Math.max(0.001, dSpine));
          if (w <= 0) continue;
          const seg = li.i, lf = li.f;
          const a = L2.idx[seg], b = L2.idx[Math.min(3, seg + 1)];
          const blend = sstep(0.75, 1, lf);
          ws.push([a, w * (1 - blend)], [b, w * blend]);
          spineW = Math.min(spineW, 1 - w);
        }
        // うで
        for (const A of armDefs) {
          if (v.z * A.side < 0) continue;
          const ai = segInfo(v, A.pts[0], A.pts[1]);
          const w = sstep(0.8, 0.4, ai.d / Math.max(0.001, spi.d));
          if (w <= 0) continue;
          ws.push([A.idx[0], w]); spineW = Math.min(spineW, 1 - w);
        }
        // あご
        if (jawIdx >= 0) {
          const j = cfg.jaw, x0 = j.pivot[0], y0 = j.pivot[1], x1 = j.tip[0], y1 = j.tip[1];
          if (v.x > x0 - 0.05) {
            const lineY = y0 + (y1 - y0) * Math.min(1, Math.max(0, (v.x - x0) / (x1 - x0)));
            const w = sstep(0.04, -0.04, v.y - lineY) * sstep(x0 - 0.05, x0 + 0.15, v.x);
            if (w > 0) { ws.push([jawIdx, w * spineW]); spineW *= 1 - w; }
          }
        }
        ws.push([Math.min(K - 1, spi.i), spineW * (1 - f)], [Math.min(K - 1, spi.i + 1), spineW * f]);
        ws.sort((a, b) => b[1] - a[1]);
        const top = ws.slice(0, 4), sum = top.reduce((s2, x) => s2 + x[1], 0) || 1;
        top.forEach(([bi, w], m) => { si[k * 4 + m] = bi; sw[k * 4 + m] = w / sum; });
      }
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
      g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      const mm = mat.clone();
      if (mm.isMeshStandardMaterial) { mm.metalness = 0; mm.metalnessMap = null; mm.roughness = cfg.roughness ?? 0.85; mm.roughnessMap = null; if (cfg.tint) mm.color.setRGB(...cfg.tint); else mm.color.multiplyScalar(cfg.bright ?? 1); }
      const m = new THREE.SkinnedMesh(g, mm);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      inner.add(m);
      this.meshes.push(m);
    }
    this.group.updateMatrixWorld(true);
    for (const m of this.meshes) m.bind(skeleton, m.matrixWorld);

    // 4. 動きの 役わり（DinoBase が つかう）
    this.bones = bones;
    const neckFrom = cfg.neckFrom ?? K - 3;
    const neck = []; for (let i = neckFrom; i < K; i++) neck.push(i);
    const tail = []; for (let i = H - 1; i >= 0; i--) tail.push(i);
    this.rig = { hip: H, hipRestY: sp[H].y, neck, yaw: neck.slice(-2), tail };
    this.head = bones[K - 1];
    this.jaw = jawIdx >= 0 ? all[jawIdx] : null;
    this.jawMul = cfg.jawMul ?? 0.5;   // 1まいの 皮ふ なので、口は 大きく 開けすぎない
    this.legs = legDefs.map(d => ({ hip: all[d.idx[0]], knee: all[d.idx[1]], ank: all[d.idx[2]], foot: all[d.idx[3]], s: d.side, front: !!d.front }));
    this.quad = !!cfg.frontLegsLR;   // 四本足：からだを かたむけすぎない（まえ足が うく ため）
    this.arms = armDefs.map(d => ({ sh: all[d.idx[0]] }));
    this.snoutLocal = V(cfg.snout[0], cfg.snout[1]).sub(headPos);
    this.anchors = { head: this.head, neck: bones[cfg.neckFrom ?? K - 3], back: bones[Math.min(K - 1, H + 1)] };
    // 目（cfg.eyes = { pos: [x, y, z], r }）。DinoBase が まばたき・にっこりを する
    this.eyes = [];
    if (cfg.eyes) {
      const [ex, ey, ez] = cfg.eyes.pos;
      for (const side of [-1, 1]) {
        const eg = makeEye(side, cfg.eyes.r);
        eg.position.set(ex, ey, ez * side).sub(headPos);
        eg.traverse(o => { if (o.isMesh) o.castShadow = false; });
        this.head.add(eg);
        this.eyes.push(eg);
      }
    }
    this.accFit = cfg.acc || {};
    // 5. 産毛と 色
    if (cfg.fluff !== false) {
      // 毛は 大きな 部品（体・頭）だけに はやす（歯や つめには はやさない）
      const maxV = Math.max(...this.meshes.map(m => m.geometry.attributes.position.count));
      const big = this.meshes.filter(m => m.geometry.attributes.position.count >= maxV * 0.15);
      for (const m of big) addFluffWeights(m.geometry, { neckX: cfg.neckX ?? 0.75 });
      this.look = new GrowthLook({ colorShift: cfg.colorShift ?? false, skinMaterials: this.meshes.map(m => m.material), fluffMeshes: big, fluffLen: cfg.fluffLen ?? 0.14, density: cfg.fluffDensity ?? 46, spotScale: cfg.spotScale ?? 2.6, layers: 12 });
    }
  }
}

// ---------- プログラム製ティラノを「GLBのかわり」に使って 骨入れを ためす ----------
// （本物の GLB が とどくまでの テスト用）
export function bakeStatic(obj) {
  const scene = new THREE.Group();
  obj.updateMatrixWorld(true);
  obj.traverse(o => {
    if (!o.isMesh || o.userData.fluffShell) return;
    const g = o.geometry.clone();
    g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); g.deleteAttribute('fluffW');
    g.applyMatrix4(o.matrixWorld);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: !!g.attributes.color, color: g.attributes.color ? 0xffffff : (o.material.color?.getHex() ?? 0xffffff), roughness: 0.7 }));
    scene.add(m);
  });
  return scene;
}
// プログラム製ティラノの 骨の 位置（しっぽの先 x=0）
export const PROTO_TREX_RIG = {
  length: 10.29, hip: 7, neckFrom: 10,
  spine: [[0, 1.85], [0.9, 2.0], [1.8, 2.2], [2.7, 2.4], [3.6, 2.56], [4.5, 2.68], [5.4, 2.76], [6.2, 2.8], [7.0, 2.78], [7.75, 2.72], [8.35, 2.8], [8.75, 3.02], [9.05, 3.22]],
  legs: { hip: [6.25, 2.45, 0.5], knee: [6.63, 1.4], ankle: [6.13, 0.5], toe: [6.31, 0.08] },
  arms: { shoulder: [8.0, 2.37, 0.42], hand: [8.4, 1.95] },
  jaw: { pivot: [9.03, 2.99], tip: [10.15, 2.88] },
  snout: [10.15, 2.8],
  neckX: 0.9,
  scale: [0.17, 0.58], headScale: [1, 1], eyeScale: [1, 1],
};

// ---------- AIで 作った ティラノ（TRELLIS.2） ----------
export const TREX_ADULT_RIG = {
  length: 10.29, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.57], [1.0, 2.72], [2.0, 2.72], [3.0, 2.64], [4.0, 2.6], [5.1, 2.62], [6.4, 2.75], [7.3, 2.85], [8.0, 3.05], [8.45, 3.35], [8.85, 3.45]],
  legsLR: {
    L: { hip: [6.3, 2.4, 0.55], knee: [5.95, 1.55, 0.6], ankle: [5.3, 1.1, 0.6], toe: [5.25, 0.15, 0.62] },
    R: { hip: [6.6, 2.4, -0.5], knee: [6.75, 1.6, -0.55], ankle: [6.38, 0.95, -0.58], toe: [6.72, 0.15, -0.62] },
  },
  legTop: 0.15,
  arms: { shoulder: [7.85, 2.5, 0.42], hand: [8.25, 1.85] },
  jaw: { pivot: [8.9, 3.05], tip: [10.2, 3.02] }, jawMul: 0.45,
  snout: [10.25, 3.05],
  neckX: 0.8, fluffLen: 0.1, tint: [1.6, 1.45, 1.22],
  eyes: { pos: [9.4, 3.71, 0.22], r: 0.13 },
  scale: [0.17, 0.58], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.25, 0.0, 0], scale: 1.35 }, neck: { pos: [0, 0, 0], scale: 1.15 }, back: { pos: [0, 0.35, 0], scale: 1.1 } },
};
export const TREX_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 5, neckFrom: 7,
  spine: [[0.1, 2.78], [1.2, 2.86], [2.4, 2.74], [3.5, 2.66], [4.6, 2.62], [5.6, 2.75], [6.4, 3.1], [7.0, 3.6], [7.4, 4.0], [7.8, 4.3]],
  legsLR: {
    L: { hip: [5.5, 2.6, 0.8], knee: [5.3, 1.6, 0.85], ankle: [4.65, 0.9, 0.9], toe: [4.75, 0.15, 0.95] },
    R: { hip: [5.8, 2.6, -0.85], knee: [5.75, 1.6, -0.9], ankle: [5.4, 0.9, -0.95], toe: [5.7, 0.15, -1.0] },
  },
  legTop: 0.1,
  arms: { shoulder: [6.9, 3.2, 0.55], hand: [7.3, 2.3] },
  jaw: { pivot: [8.2, 3.9], tip: [9.9, 3.85] }, jawMul: 0.35,
  snout: [9.95, 3.9],
  neckX: 0.7, fluffLen: 0.14, tint: [1.3, 1.22, 1.1],
  eyes: { pos: [8.62, 4.57, 0.5], r: 0.27 },
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.5, 0.05, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};

// ---------- AIで 作った ヴェロキラプトル（TRELLIS.2・2026-12-01） ----------
// rig-auto.html で 出した 位置を もとに、せぼね（むね）と うでを 手で なおした
export const VELO_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.21], [0.95, 2.34], [1.8, 2.41], [2.65, 2.42], [3.5, 2.36], [4.34, 2.3], [5.19, 2.24], [6.07, 2.3], [6.95, 2.35], [7.82, 2.65], [8.7, 3.09]],
  legsLR: {
    L: { hip: [5.19, 1.9, 0.13], knee: [6.21, 1.06, 0.42], ankle: [6.27, 0.48, 0.39], toe: [6.35, 0.15, 0.18] },
    R: { hip: [5.19, 1.9, -0.16], knee: [5.04, 1.06, -0.22], ankle: [5.31, 0.48, -0.26], toe: [5.17, 0.15, -0.36] },
  },
  legTop: 0.15,
  arms: { shoulder: [6.55, 1.7, 0.45], hand: [6.92, 0.75] },
  jaw: { pivot: [8.85, 2.92], tip: [9.92, 2.73] }, jawMul: 0.35,
  snout: [9.95, 2.78],
  neckX: 0.8, fluffLen: 0.1,
  scale: [0.2, 0.5], headScale: [1.3, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.2, 0.05, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.0 }, back: { pos: [0, 0.3, 0], scale: 1.0 } },
};
// ---------- スピノサウルス（帆が あるので せぼねは 手で さげた） ----------
export const SPINO_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 1.62], [0.98, 1.77], [1.87, 1.77], [2.75, 1.75], [3.63, 1.85], [4.51, 2.0], [5.4, 2.1], [6.22, 2.12], [7.05, 2.12], [7.87, 2.23], [8.7, 2.55]],
  legsLR: {
    L: { hip: [5.4, 2.0, 0.35], knee: [5.54, 1.23, 0.32], ankle: [5.22, 0.55, 0.61], toe: [5.79, 0.15, 0.67] },
    R: { hip: [5.4, 2.0, -0.4], knee: [5.19, 1.23, -0.27], ankle: [4.61, 0.55, -0.55], toe: [4.84, 0.15, -0.64] },
  },
  legTop: 0.15,
  arms: { shoulder: [6.79, 1.9, 0.41], hand: [7.19, 0.6] },
  jaw: { pivot: [8.85, 2.39], tip: [9.92, 2.24] }, jawMul: 0.3,
  snout: [9.95, 2.29],
  neckX: 0.8, fluff: false,
  scale: [0.2, 0.6], headScale: [1.3, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.2, 0.05, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.1 }, back: { pos: [0, 0.6, 0], scale: 1.1 } },
};
// ---------- イグアノドン（rig-auto の まま） ----------
export const IGUANO_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.19], [1.08, 2.38], [2.05, 2.44], [3.03, 2.49], [4, 2.61], [4.98, 2.73], [5.95, 2.93], [6.64, 3.01], [7.33, 2.98], [8.01, 2.9], [8.7, 3.4]],
  legsLR: {
    L: { hip: [5.95, 2.56, 0.4], knee: [5.8, 1.43, 0.52], ankle: [5.31, 0.64, 0.42], toe: [5.64, 0.15, 0.46] },
    R: { hip: [5.95, 2.56, -0.42], knee: [5.98, 1.43, -0.38], ankle: [5.89, 0.64, -0.4], toe: [6.34, 0.15, -0.45] },
  },
  legTop: 0.15,
  arms: { shoulder: [7.4, 2.59, 0.34], hand: [7.8, 1.17] },
  jaw: { pivot: [8.85, 3.24], tip: [9.92, 3.0] }, jawMul: 0.3,
  snout: [9.95, 3.05],
  neckX: 0.8, fluff: false,
  scale: [0.2, 0.55], headScale: [1.3, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.2, 0.05, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.1 }, back: { pos: [0, 0.35, 0], scale: 1.1 } },
};
// ---------- ヴェロキラプトルの あかちゃん（2026-12-03・rig-auto の まま） ----------
export const VELO_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 3.21], [0.86, 3.32], [1.62, 3.33], [2.38, 3.22], [3.13, 3.01], [3.89, 2.82], [4.65, 2.91], [5.66, 2.83], [6.68, 3.46], [7.69, 4.23], [8.7, 4.73]],
  legsLR: {
    L: { hip: [4.65, 2.37, 0.8], knee: [4.37, 1.33, 0.53], ankle: [4.41, 0.59, 0.7], toe: [4.66, 0.15, 0.62] },
    R: { hip: [4.65, 2.37, -0.8], knee: [4.78, 1.33, -0.58], ankle: [5.74, 0.59, -0.82], toe: [5.64, 0.15, -0.84] },
  },
  legTop: 0.1,
  arms: { shoulder: [5.75, 2.11, 0.8], hand: [6.15, 1.17] },
  jaw: { pivot: [8.85, 4.56], tip: [9.92, 3.75] }, jawMul: 0.3,
  snout: [9.95, 3.8],
  neckX: 0.7, fluffLen: 0.14,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.5, 0.05, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
// ---------- スピノサウルスの あかちゃん（2026-12-06・こしと うで・あごを 手で なおした） ----------
export const SPINO_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 1.96], [0.74, 2.24], [1.37, 2.3], [2.01, 2.3], [2.64, 2.3], [3.55, 2.36], [4.5, 2.45], [5.3, 2.62], [6.1, 2.72], [6.9, 2.95], [7.6, 3.25]],
  legsLR: {
    L: { hip: [4.5, 1.95, 0.54], knee: [5.01, 1.09, 0.56], ankle: [5.18, 0.49, 0.58], toe: [5.13, 0.15, 0.74] },
    R: { hip: [4.5, 1.95, -0.5], knee: [4.04, 1.09, -0.52], ankle: [3.58, 0.49, -0.49], toe: [3.89, 0.15, -0.76] },
  },
  legTop: 0.12,
  arms: { shoulder: [6.6, 2.2, 0.5], hand: [7.0, 1.45] },
  jaw: { pivot: [8.2, 2.62], tip: [9.9, 2.85] }, jawMul: 0.3,
  snout: [9.95, 2.98],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.5, 0.05, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.8, 0], scale: 1.6 } },
};
// ---------- イグアノドンの あかちゃん（2026-12-06・rig-auto の まま） ----------
export const IGUANO_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.79], [0.96, 3.17], [1.81, 3.21], [2.67, 3.15], [3.53, 3.43], [4.38, 3.45], [5.24, 3.54], [6.1, 3.52], [6.97, 3.98], [7.83, 4.62], [8.7, 4.66]],
  legsLR: {
    L: { hip: [5.24, 3.01, 0.9], knee: [5.27, 1.69, 0.84], ankle: [4.67, 0.75, 1.0], toe: [4.96, 0.15, 0.97] },
    R: { hip: [5.24, 3.01, -0.95], knee: [5.09, 1.69, -0.64], ankle: [5.32, 0.75, -0.99], toe: [5.8, 0.15, -1.03] },
  },
  legTop: 0.15,
  arms: { shoulder: [6.81, 2.74, 0.57], hand: [7.21, 1.52] },
  jaw: { pivot: [8.85, 4.29], tip: [9.92, 3.91] }, jawMul: 0.3,
  snout: [9.95, 3.96],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.5, 0.05, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
// ---------- パラサウロロフス（2026-12-13・とさかは あたまと いっしょに うごく） ----------
export const PARA_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 1.76], [1.05, 1.93], [2.0, 2.0], [2.94, 2.17], [3.89, 2.4], [4.84, 2.62], [5.79, 2.77], [6.52, 2.75], [7.24, 2.5], [7.9, 2.5], [8.5, 3.2]],
  headOver: { x: 7.3, y: 3.3 },
  legsLR: {
    L: { hip: [5.79, 2.35, 0.43], knee: [5.82, 1.32, 0.54], ankle: [5.66, 0.59, 0.52], toe: [6.12, 0.15, 0.62] },
    R: { hip: [5.79, 2.35, -0.51], knee: [5.56, 1.32, -0.55], ankle: [5.32, 0.59, -0.5], toe: [5.54, 0.15, -0.65] },
  },
  legTop: 0.15,
  arms: { shoulder: [7.12, 2.1, 0.33], hand: [7.52, 1.21] },
  jaw: { pivot: [8.85, 3.25], tip: [9.92, 3.1] }, jawMul: 0.3,
  snout: [9.95, 3.23],
  neckX: 0.8, fluff: false,
  scale: [0.2, 0.55], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.1, 0.5, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.1 }, back: { pos: [0, 0.35, 0], scale: 1.1 } },
};
// あかちゃんは 四本足で 立っている
export const PARA_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.87], [0.78, 3.03], [1.46, 3.15], [2.14, 3.11], [2.82, 3.31], [3.51, 3.53], [4.19, 3.66], [5.32, 3.71], [6.2, 3.65], [6.9, 4.1], [7.5, 4.5]],
  headOver: { x: 6.9, y: 4.2 },
  legsLR: {
    L: { hip: [4.1, 2.6, 0.85], knee: [3.72, 1.4, 0.85], ankle: [3.7, 0.65, 0.9], toe: [4.15, 0.15, 1.05] },
    R: { hip: [4.1, 2.6, -0.85], knee: [3.75, 1.4, -0.87], ankle: [3.74, 0.65, -0.86], toe: [4.16, 0.15, -1.02] },
  },
  frontLegsLR: {
    L: { hip: [6.4, 2.6, 0.85], knee: [6.19, 1.4, 0.89], ankle: [6.22, 0.65, 0.85], toe: [6.75, 0.15, 1.03] },
    R: { hip: [6.4, 2.6, -0.85], knee: [6.2, 1.4, -0.92], ankle: [6.24, 0.65, -0.82], toe: [6.7, 0.15, -1.08] },
  },
  legTop: 0.15,
  jaw: { pivot: [8.85, 4.5], tip: [9.92, 4.1] }, jawMul: 0.3,
  snout: [9.95, 4.28],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.7, 0.85, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
// ---------- フクイラプトル（2026-12-13） ----------
export const FUKUI_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.08], [1.07, 2.22], [2.03, 2.26], [3, 2.23], [3.97, 2.21], [4.93, 2.29], [5.9, 2.42], [6.6, 2.39], [7.3, 2.3], [8, 2.4], [8.7, 2.8]],
  legsLR: {
    L: { hip: [5.9, 2.11, 0.32], knee: [5.49, 1.18, 0.49], ankle: [5.1, 0.53, 0.45], toe: [5.47, 0.15, 0.58] },
    R: { hip: [5.9, 2.11, -0.37], knee: [6.01, 1.18, -0.44], ankle: [5.89, 0.53, -0.46], toe: [6.38, 0.15, -0.57] },
  },
  legTop: 0.15,
  arms: { shoulder: [7.04, 2.05, 0.45], hand: [7.44, 0.82] },
  jaw: { pivot: [8.85, 2.65], tip: [9.92, 2.48] }, jawMul: 0.35,
  snout: [9.95, 2.53],
  neckX: 0.8, fluffLen: 0.07,
  scale: [0.2, 0.55], headScale: [1.3, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.2, 0.05, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.0 }, back: { pos: [0, 0.3, 0], scale: 1.0 } },
};
export const FUKUI_BABY_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.38], [0.93, 2.61], [1.77, 2.78], [2.6, 2.67], [3.44, 2.69], [4.27, 2.67], [5.1, 2.72], [6, 2.59], [6.9, 3.2], [7.8, 3.85], [8.7, 4.14]],
  legsLR: {
    L: { hip: [5.1, 2.25, 0.75], knee: [4.85, 1.26, 0.85], ankle: [4.46, 0.56, 0.75], toe: [4.89, 0.15, 0.9] },
    R: { hip: [5.3, 2.25, -0.75], knee: [5.5, 1.26, -0.85], ankle: [5.45, 0.56, -0.85], toe: [6.05, 0.15, -0.9] },
  },
  legTop: 0.12,
  arms: { shoulder: [7.01, 2.49, 0.6], hand: [7.41, 1.3] },
  jaw: { pivot: [8.85, 3.6], tip: [9.92, 3.2] }, jawMul: 0.3,
  snout: [9.95, 3.33],
  neckX: 0.7, fluffLen: 0.14,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.5, 0.05, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
// ---------- トリケラトプス（2026-12-13・はじめての 四本足。えりかざりと つのは あたまと いっしょに うごく） ----------
// あかちゃんの モデルは 足が 5本に なって しまったので つくりなおし。それまでは おとなを ちいさくして つかう
export const TRICERA_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 9,
  spine: [[0.1, 1.45], [0.6, 1.5], [1.1, 1.65], [1.6, 1.88], [2.1, 2.12], [2.65, 2.4], [3.3, 2.6], [4.5, 2.8], [5.7, 2.75], [6.7, 2.65], [7.5, 2.6]],
  headOver: { x: 7.15, y: 1.75 },
  legsLR: {
    L: { hip: [3.8, 2.0, 0.9], knee: [3.96, 1.2, 1.0], ankle: [3.91, 0.5, 1.02], toe: [4.1, 0.15, 1.01] },
    R: { hip: [2.8, 2.0, -0.55], knee: [2.5, 1.2, -0.54], ankle: [2.4, 0.5, -0.51], toe: [2.42, 0.15, -0.56] },
  },
  frontLegsLR: {
    L: { hip: [6.4, 2.1, 0.8], knee: [6.45, 1.2, 0.81], ankle: [6.63, 0.5, 0.81], toe: [6.87, 0.15, 0.76] },
    R: { hip: [5.8, 2.1, -0.82], knee: [5.5, 1.2, -0.85], ankle: [5.38, 0.5, -0.88], toe: [5.45, 0.15, -0.88] },
  },
  legTop: 0.1,
  snout: [9.45, 1.9],
  neckX: 0.8, fluff: false, tint: [1.35, 1.3, 1.2],
  scale: [0.2, 0.55], headScale: [1.2, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.6, 1.0, 0], scale: 1.1 }, neck: { pos: [0, 0, 0], scale: 1.3 }, back: { pos: [0, 0.6, 0], scale: 1.2 } },
};
// ---------- ステゴサウルス（2026-12-20・四本足。モデルの むきが ちがうので yaw 0。せなかの 板で せぼねが 上がるので 手で さげた） ----------
export const STEGO_ADULT_RIG = {
  length: 10, yaw: 0, hip: 6, neckFrom: 9,
  spine: [[0.1, 2.3], [0.73, 2.25], [1.35, 2.15], [1.98, 2.35], [2.61, 2.55], [3.23, 2.75], [3.86, 2.85], [5.07, 2.85], [6.28, 2.7], [7.49, 2.3], [8.5, 2.05]],
  legsLR: {
    L: { hip: [3.86, 2.3, 0.6], knee: [4.34, 1.62, 0.55], ankle: [3.9, 0.73, 0.81], toe: [4.14, 0.15, 0.95] },
    R: { hip: [3.86, 2.3, -0.6], knee: [3.83, 1.62, -0.49], ankle: [3.49, 0.73, -0.73], toe: [3.49, 0.15, -0.65] },
  },
  frontLegsLR: {
    L: { hip: [7.1, 2.1, 0.6], knee: [7.06, 1.43, 0.5], ankle: [6.53, 0.64, 0.72], toe: [6.52, 0.15, 0.75] },
    R: { hip: [7.1, 2.1, -0.6], knee: [7.01, 1.43, -0.5], ankle: [7.14, 0.64, -0.7], toe: [7.47, 0.15, -0.8] },
  },
  legTop: 0.1,
  jaw: { pivot: [8.85, 2.04], tip: [9.92, 1.77] }, jawMul: 0.25,
  snout: [9.95, 1.82],
  neckX: 0.8, fluff: false,
  scale: [0.2, 0.5], headScale: [1.2, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.3, 0.3, 0], scale: 1.0 }, neck: { pos: [0, 0, 0], scale: 1.1 }, back: { pos: [0, 0.9, 0], scale: 1.2 } },
};
export const STEGO_BABY_RIG = {
  length: 10, yaw: 0, hip: 6, neckFrom: 9,
  spine: [[0.1, 2.44], [0.58, 2.47], [1.07, 2.55], [1.55, 2.65], [2.03, 2.75], [2.52, 2.8], [3.0, 2.85], [4.43, 2.9], [5.85, 2.9], [7.0, 3.0], [8.0, 3.3]],
  legsLR: {
    L: { hip: [3.0, 2.4, 0.9], knee: [2.86, 1.6, 1.21], ankle: [2.83, 0.5, 1.19], toe: [2.95, 0.15, 1.36] },
    R: { hip: [3.0, 2.4, -0.9], knee: [2.89, 1.6, -1.26], ankle: [2.8, 0.5, -1.25], toe: [2.96, 0.15, -1.31] },
  },
  frontLegsLR: {
    L: { hip: [7.0, 2.4, 0.9], knee: [6.78, 1.6, 1.22], ankle: [7.04, 0.5, 1.29], toe: [7.12, 0.15, 1.35] },
    R: { hip: [7.0, 2.4, -0.9], knee: [6.85, 1.6, -1.29], ankle: [7.01, 0.5, -1.36], toe: [7.13, 0.15, -1.35] },
  },
  legTop: 0.1,
  jaw: { pivot: [8.85, 3.3], tip: [9.92, 2.65] }, jawMul: 0.25,
  snout: [9.95, 2.7],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.6, 0.6, 0], scale: 1.8 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.9, 0], scale: 1.6 } },
};
// ---------- ブラキオサウルス（2026-12-20・四本足・ながい くび） ----------
export const BRACHIO_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 8,
  spine: [[0.1, 2.07], [0.74, 2.41], [1.38, 2.41], [2.02, 2.5], [2.66, 2.67], [3.3, 2.83], [3.94, 3.01], [5.13, 3.23], [6.32, 3.78], [7.51, 4.87], [8.7, 7.5]],
  legsLR: {
    L: { hip: [3.94, 2.14, 0.36], knee: [3.77, 1.2, 0.77], ankle: [3.47, 0.54, 0.76], toe: [3.57, 0.15, 0.77] },
    R: { hip: [3.94, 2.14, -0.42], knee: [4.07, 1.2, -0.68], ankle: [4.32, 0.54, -0.69], toe: [4.49, 0.15, -0.66] },
  },
  frontLegsLR: {
    L: { hip: [6.96, 3.33, 0.73], knee: [6.7, 1.86, 0.63], ankle: [6.56, 0.83, 0.49], toe: [6.73, 0.15, 0.54] },
    R: { hip: [6.96, 3.33, -0.77], knee: [6.86, 1.86, -0.77], ankle: [7.17, 0.83, -0.76], toe: [7.48, 0.15, -0.84] },
  },
  legTop: 0.15,
  snout: [9.95, 8.2],
  neckX: 0.8, fluff: false,
  scale: [0.2, 0.6], headScale: [1.3, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0, 0.2, 0], scale: 0.9 }, neck: { pos: [0, 0, 0], scale: 1.0 }, back: { pos: [0, 0.4, 0], scale: 1.1 } },
};
export const BRACHIO_BABY_RIG = {
  length: 10, yaw: 0, hip: 6, neckFrom: 8,
  legMinZ: 0.25,   // おなかの 下の 地面に 小さな かけらが あり、足に ひっぱられて のびていた
  spine: [[0.1, 1.91], [0.52, 2.12], [0.94, 2.26], [1.36, 2.33], [1.77, 2.46], [2.19, 2.62], [3.2, 2.9], [4.13, 3.42], [5.66, 3.56], [7.18, 5.19], [8.7, 6.35]],
  legsLR: {
    L: { hip: [3.3, 2.1, 0.7], knee: [3.9, 1.2, 1.2], ankle: [3.96, 0.5, 1.2], toe: [4.15, 0.15, 1.27] },
    R: { hip: [3.3, 2.1, -0.7], knee: [2.38, 1.2, -0.57], ankle: [2.32, 0.5, -0.55], toe: [2.53, 0.15, -0.64] },
  },
  frontLegsLR: {
    L: { hip: [6.6, 3.2, 0.7], knee: [6.77, 1.9, 0.57], ankle: [7.0, 0.5, 0.5], toe: [7.2, 0.15, 0.57] },
    R: { hip: [6.3, 3.2, -0.8], knee: [5.48, 1.9, -1.11], ankle: [5.49, 0.5, -1.18], toe: [5.61, 0.15, -1.14] },
  },
  legTop: 0.12,
  jaw: { pivot: [8.85, 5.85], tip: [9.92, 5.14] }, jawMul: 0.25,
  snout: [9.95, 5.19],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.42], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [-0.3, 0.3, 0], scale: 1.8 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
// ---------- アンキロサウルス（2026-12-23・四本足。あかちゃんは モデルの 頭が はんたい向きなので yaw π） ----------
export const ANKYLO_ADULT_RIG = {
  length: 10, yaw: Math.PI / 2, hip: 6, neckFrom: 9,
  spine: [[0.1, 1.87], [0.75, 1.92], [1.4, 1.88], [2.05, 1.9], [2.7, 1.97], [3.4, 2.05], [4.1, 2.15], [5.2, 2.3], [6.3, 2.35], [7.5, 2.25], [8.4, 2.25]],
  headOver: { x: 8.25, y: 2.3 },
  legsLR: {
    L: { hip: [4.3, 1.8, 0.7], knee: [4.6, 1.05, 0.85], ankle: [4.56, 0.48, 0.84], toe: [4.8, 0.15, 0.98] },
    R: { hip: [4.0, 1.8, -0.7], knee: [3.85, 1.05, -0.77], ankle: [3.55, 0.48, -0.66], toe: [3.7, 0.15, -0.78] },
  },
  frontLegsLR: {
    L: { hip: [7.1, 1.8, 0.75], knee: [6.95, 1.1, 0.8], ankle: [6.81, 0.48, 0.82], toe: [7.05, 0.15, 0.83] },
    R: { hip: [7.2, 1.8, -0.75], knee: [7.38, 1.1, -0.85], ankle: [7.65, 0.48, -0.84], toe: [8.0, 0.15, -0.77] },
  },
  legTop: 0.1,
  jaw: { pivot: [8.95, 1.95], tip: [9.92, 1.75] }, jawMul: 0.25,
  snout: [9.95, 1.85],
  neckX: 0.8, fluff: false, tint: [1.3, 1.25, 1.2],
  scale: [0.2, 0.5], headScale: [1.2, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.15, -0.3, 0], scale: 1.5 }, neck: { pos: [0.45, 0, 0], scale: 1.5 }, back: { pos: [0, 0.1, 0], scale: 1.45 } },
};
export const ANKYLO_BABY_RIG = {
  length: 10, yaw: Math.PI, hip: 6, neckFrom: 9,
  spine: [[0.1, 2.45], [0.6, 2.5], [1.1, 2.57], [1.6, 2.68], [2.1, 2.8], [2.6, 2.9], [3.1, 2.95], [4.4, 3.0], [5.7, 3.05], [6.9, 3.15], [7.7, 3.4]],
  headOver: { x: 7.0, y: 3.5 },
  legsLR: {
    L: { hip: [3.0, 2.4, 0.9], knee: [2.7, 1.4, 1.2], ankle: [2.62, 0.5, 1.2], toe: [2.85, 0.15, 1.36] },
    R: { hip: [3.1, 2.4, -0.9], knee: [2.95, 1.4, -1.05], ankle: [2.87, 0.5, -1.02], toe: [3.25, 0.15, -1.08] },
  },
  frontLegsLR: {
    L: { hip: [7.0, 2.4, 0.8], knee: [7.05, 1.4, 0.8], ankle: [7.18, 0.5, 0.78], toe: [7.55, 0.15, 0.85] },
    R: { hip: [6.6, 2.4, -0.95], knee: [6.4, 1.4, -1.1], ankle: [6.36, 0.5, -1.2], toe: [6.65, 0.15, -1.26] },
  },
  legTop: 0.1,
  jaw: { pivot: [8.7, 2.95], tip: [9.88, 2.75] }, jawMul: 0.25,
  snout: [9.95, 2.95],
  neckX: 0.7, fluff: false,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.0, -0.45, 0], scale: 2.4 }, neck: { pos: [0.15, 0, 0], scale: 2.3 }, back: { pos: [0, 0.3, 0], scale: 1.6 } },
};
