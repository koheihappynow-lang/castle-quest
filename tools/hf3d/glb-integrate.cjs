const fs = require('fs');
const ROOT = 'C:/Users/works/Documents/castle-quest/js/dino/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(ROOT + file, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(file + ' missing: ' + a.slice(0, 70)); s = s.replace(a, b); }
  fs.writeFileSync(ROOT + file, s);
};

// ---------- rig.js ----------
edit('rig.js', [
  // 左右で ちがう 足の 位置（AIの モデルは 歩いている ポーズの ことが ある）
  [`    for (const side of [-1, 1]) {
      const c = cfg.legs, z = c.hip[2] * side;
      const pts = [V(c.hip[0], c.hip[1], z), V(c.knee[0], c.knee[1], z), V(c.ankle[0], c.ankle[1], z), V(c.toe[0], c.toe[1], z)];`,
   `    for (const side of [-1, 1]) {
      // cfg.legsLR = { L: {hip,knee,ankle,toe}, R: {...} }（z は +が L）／ cfg.legs = 左右おなじ
      const c = cfg.legsLR ? cfg.legsLR[side > 0 ? 'L' : 'R'] : cfg.legs;
      const zOf = q => (cfg.legsLR ? (q[2] ?? c.hip[2]) : c.hip[2] * side);
      const pts = [V(c.hip[0], c.hip[1], zOf(c.hip)), V(c.knee[0], c.knee[1], zOf(c.knee)), V(c.ankle[0], c.ankle[1], zOf(c.ankle)), V(c.toe[0], c.toe[1], zOf(c.toe))];`],
  [`          if (v.z * L2.side < -0.05 || v.y > L2.pts[0].y + 0.25) continue;`, `          if (v.z * L2.side < -0.05 || v.y > L2.pts[0].y + (cfg.legTop ?? 0.25)) continue;`],
  // 金属っぽさを なくす（AIの テクスチャは 金属の 値が 入っていて くらく 見える）
  [`      const m = new THREE.SkinnedMesh(g, mat.clone());`, `      const mm = mat.clone();
      if (mm.isMeshStandardMaterial) { mm.metalness = 0; mm.metalnessMap = null; mm.roughness = cfg.roughness ?? 0.85; mm.roughnessMap = null; }
      const m = new THREE.SkinnedMesh(g, mm);`],
  [`      this.look = new GrowthLook({ skinMaterials: this.meshes.map(m => m.material), fluffMeshes: big,`,
   `      this.look = new GrowthLook({ colorShift: cfg.colorShift ?? false, skinMaterials: this.meshes.map(m => m.material), fluffMeshes: big,`],
  // かざりを つける 場所（頭・首・せなか）
  [`    this.snoutLocal = V(cfg.snout[0], cfg.snout[1]).sub(headPos);`, `    this.snoutLocal = V(cfg.snout[0], cfg.snout[1]).sub(headPos);
    this.anchors = { head: this.head, neck: bones[cfg.neckFrom ?? K - 3], back: bones[Math.min(K - 1, H + 1)] };
    this.accFit = cfg.acc || {};`],
]);

// ティラノの AIモデルの 骨の 位置（model-check.html で はかった 値。しっぽの先 x=0、足の うら y=0）
fs.appendFileSync(ROOT + 'rig.js', `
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
  neckX: 0.8, fluffLen: 0.1,
  scale: [0.17, 0.58], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.15, 0.62, 0], scale: 1.35 }, neck: { pos: [0, 0, 0], scale: 1.15 }, back: { pos: [0, 0.35, 0], scale: 1.1 } },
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
  neckX: 0.7, fluffLen: 0.14,
  scale: [0.2, 0.4], headScale: [1, 1], eyeScale: [1, 1],
  acc: { head: { pos: [0.1, 1.2, 0], scale: 2.1 }, neck: { pos: [0, -0.1, 0], scale: 1.8 }, back: { pos: [0, 0.6, 0], scale: 1.6 } },
};
`);

// ---------- look.js：色の 変化を つけない ことも できる ----------
edit('look.js', [
  [`  constructor({ skinMaterials = [], fluffMeshes = [], fluffLen = 0.12, density = 26, spotScale = 3, layers = 10 }) {`,
   `  constructor({ skinMaterials = [], fluffMeshes = [], fluffLen = 0.12, density = 26, spotScale = 3, layers = 10, colorShift = true }) {`],
  [`    for (const m of skinMaterials) lookMaterial(m, this.u);`, `    if (colorShift) for (const m of skinMaterials) lookMaterial(m, this.u);`],
]);

// ---------- view.js：AIの モデルを 読みこんで、あかちゃん／おとなで 入れかえる ----------
edit('view.js', [
  [`import { TRex } from './trex.js';`, `import { TRex } from './trex.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLBDino, TREX_ADULT_RIG, TREX_BABY_RIG } from './rig.js';

// AIで 作った 3Dモデル（ある 恐竜だけ）。swapAt：この そだち（0〜1）から おとなの モデルに かわる
const GLB_MODELS = { trex: { baby: ['models/trex-baby.glb', TREX_BABY_RIG], adult: ['models/trex-adult.glb', TREX_ADULT_RIG], swapAt: 0.55 } };
const glbCache = {};
const loadGLB = url => (glbCache[url] ||= new GLTFLoader().loadAsync(url));`],
  // setDino を 非同期に（AIモデルを 読みこむ）
  [`  setDino(id, { growth = 0, accessories = [], name = '' } = {}) {
    if (this.dino) this.world.remove(this.dino.group);
    // いまは ティラノだけ（ほかの 恐竜は 3Dが できたら ここで 切りかえる）
    this.dino = new TRex();
    this.dino.group.rotation.y = -0.45;
    this.dino.onEvent = ev => {`, `  async setDino(id, { growth = 0, accessories = [], name = '' } = {}) {
    if (this.dino) this.world.remove(this.dino.group);
    this.models = null;
    const G = GLB_MODELS[id];
    if (G && !this.noGLB) {
      try {
        const [b, a] = await Promise.all([loadGLB(G.baby[0]), loadGLB(G.adult[0])]);
        this.models = { baby: new GLBDino(b.scene, G.baby[1]), adult: new GLBDino(a.scene, G.adult[1]), swapAt: G.swapAt };
      } catch (e) { console.warn('GLB', e); this.models = null; }
    }
    // AIモデルが ないときは プログラム製の ティラノ
    this.dino = this.models ? (growth / 100 >= this.models.swapAt ? this.models.adult : this.models.baby) : new TRex();
    this.wireDino();
    this.world.add(this.dino.group);
    this.growth = this.shown = growth / 100;
    this.dino.setGrowth(this.shown);
    this.lastStage = this.dino.stage();
    this.setAccessories(accessories);
    if (name) this.setSign(name);
    this.walkA = 0;
  }
  // あかちゃんの モデル ⇔ おとなの モデル を 入れかえる
  swapModel(next) {
    const cur = this.dino;
    if (!next || next === cur) return;
    next.group.position.copy(cur.group.position); next.group.rotation.copy(cur.group.rotation);
    next.walking = cur.walking; next.walkPhase = cur.walkPhase;
    this.world.remove(cur.group); this.world.add(next.group);
    this.dino = next; this.wireDino();
    next.setGrowth(this.shown);
    this.setAccessories(this.accList || []);
  }
  wireDino() {
    this.dino.group.rotation.y = this.dino.group.rotation.y || -0.45;
    this.dino.onEvent = ev => {`],
  [`    this.dino.setGrowth(this.shown);
    this.lastStage = this.dino.stage();
    this.setAccessories(accessories);
    if (name) this.setSign(name);
    this.walkA = 0;
  }
  setGrowth(g100)`, `  }
  setGrowth(g100)`],
  // かざり：AIモデルは つける 場所と 大きさを 合わせる
  [`    const anchors = { head: d.head, neck: d.bones[11], back: d.bones[8] };
    this.accMeshes = list.map(id => { const m = accessoryMesh(id); m.traverse(o => { o.castShadow = true; }); anchors[ACC_ANCHOR[id]].add(m); return m; });`,
   `    this.accList = [...list];
    const anchors = d.anchors || { head: d.head, neck: d.bones[11], back: d.bones[8] };
    this.accMeshes = list.map(id => {
      const m = accessoryMesh(id); m.traverse(o => { o.castShadow = true; });
      const where = ACC_ANCHOR[id], fit = d.accFit?.[where];
      if (fit) { const w = new THREE.Group(); w.position.set(...fit.pos); w.scale.setScalar(fit.scale); w.add(m); anchors[where].add(w); return w; }
      anchors[where].add(m); return m;
    });`],
  // そだちが かわったら モデルを 入れかえる（ひかる 演出の とき）
  [`      if (Math.abs(this.shown - this.growth) > 0.0005) { this.shown += (this.growth - this.shown) * Math.min(1, dt * 1.5); d.setGrowth(this.shown); }`,
   `      if (Math.abs(this.shown - this.growth) > 0.0005) { this.shown += (this.growth - this.shown) * Math.min(1, dt * 1.5); d.setGrowth(this.shown); }
      if (this.models) { const want = this.shown >= this.models.swapAt ? this.models.adult : this.models.baby; if (want !== d && !d.busy()) { this.swapModel(want); return; } }`],
  [`d.look.flash(`, `d.look?.flash(`],
  [`if (this.flashT > 1.2) { this.flashT = -1; d.look.flash(0); }`, `if (this.flashT > 1.2) { this.flashT = -1; d.look?.flash(0); }`],
]);
console.log('ok');
