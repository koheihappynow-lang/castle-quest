// シークレット（SSS）まなモンの とうじょうシーン
// ながれ：おや？ → くらく なる・けむり → かみなり 3かい（ひかる たびに かげが みえる） → だいばくはつで すがたを あらわす → SSS
// ひかりの てんめつは 1びょうに 1かい までに して、まっしろには しない（こどもの 目の ため）
import { sfx } from './sfx.js';

const PAL = {   // [ひかり, こい いろ, かみなり]
  901: ['#ffd65a', '#ff4a2a', '#fff0b0'], 902: ['#8fd0ff', '#3a5cff', '#d8ecff'], 903: ['#9dffb0', '#12b35a', '#eaffd8'],
  904: ['#ffd65a', '#a04bff', '#ecd4ff'], 905: ['#ffffff', '#9fc4ff', '#ffffff'], 906: ['#7dffd6', '#a45bff', '#e4d8ff'],
};
const CSS = `
.ov:has(.sssin){background:none;padding:0;overflow:hidden}
.sssin{position:absolute;inset:0;overflow:hidden;color:#fff;text-align:center;font-weight:900;--c1:#ffd65a;--c2:#ff4a2a}
.sssin .dark{position:absolute;inset:0;opacity:0;transition:opacity 1.3s;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--c2) 26%,#0a0620),#06030f 72%)}
.sssin[data-p="1"] .dark{opacity:.62}.sssin[data-p="2"] .dark,.sssin[data-p="3"] .dark,.sssin[data-p="4"] .dark{opacity:1}
.sssin canvas{position:absolute;inset:0;width:100%;height:100%}
.sssin .rays{position:absolute;left:50%;top:44%;width:220vmax;height:220vmax;margin:-110vmax 0 0 -110vmax;opacity:0;border-radius:50%;
  background:repeating-conic-gradient(color-mix(in srgb,var(--c1) 60%,transparent) 0 6deg,transparent 6deg 15deg,color-mix(in srgb,var(--c2) 55%,transparent) 15deg 21deg,transparent 21deg 30deg);
  -webkit-mask:radial-gradient(closest-side,#000 5%,transparent 60%);mask:radial-gradient(closest-side,#000 5%,transparent 60%)}
.sssin[data-p="4"] .rays{opacity:1;transition:opacity .8s;animation:sssSpin 46s linear infinite}
.sssin .who{position:absolute;left:50%;top:44%;width:min(84vw,56dvh);transform:translate(-50%,-50%);opacity:0}
.sssin .who .mm-svg{width:100%}
.sssin .who::after{content:"";position:absolute;inset:0;background:#05020c;-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat}
.sssin .who .holo,.sssin .who .star{display:none}
.sssin[data-p="3"] .who{opacity:var(--sh,0);transition:opacity .5s}
.sssin[data-p="3"] .who.hit{transition:none}
.sssin[data-p="4"] .who{opacity:1;animation:sssPop .9s cubic-bezier(.15,1.5,.4,1) both}
.sssin[data-p="4"] .who::after{opacity:0;transition:opacity .35s}
.sssin[data-p="4"] .who .holo,.sssin[data-p="4"] .who .star{display:block}
.sssin .flash{position:absolute;inset:0;background:var(--c1);opacity:0;pointer-events:none}
.sssin .say{position:absolute;left:0;right:0;bottom:15%;font-size:clamp(24px,5.6vw,44px);text-shadow:0 3px 0 rgba(0,0,0,.6),0 0 18px rgba(0,0,0,.8);padding:0 16px}
.sssin .say b{display:inline-block;background:rgba(8,4,22,.72);border-radius:20px;padding:.35em .9em;border:2px solid rgba(255,255,255,.35)}
.sssin .txt{position:absolute;left:0;right:0;bottom:max(5%,env(safe-area-inset-bottom,0px));display:none;flex-direction:column;align-items:center;gap:.6dvh}
.sssin[data-p="4"] .txt{display:flex}
.sssin .big3{display:flex;gap:0;font-size:clamp(64px,min(20vw,14dvh),150px);line-height:.95;font-style:italic;letter-spacing:-.02em}
.sssin .big3 i{opacity:0;background:linear-gradient(180deg,#fff 12%,#ffe98a 38%,#ff9d00 60%,#fff3b0 78%,#ffb300);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #6b2c00) drop-shadow(0 0 14px var(--c2));padding:0 .06em;animation:sssSlam .42s cubic-bezier(.2,1.4,.4,1) forwards}
.sssin .big3 i:nth-child(1){animation-delay:.75s}.sssin .big3 i:nth-child(2){animation-delay:1.05s}.sssin .big3 i:nth-child(3){animation-delay:1.35s}
.sssin .nm3{font-size:clamp(28px,7vw,60px);line-height:1.2;text-shadow:0 3px 0 #000,0 0 22px var(--c2);opacity:0;animation:sssSlam .5s 1.8s forwards}
.sssin .sub3{font-size:clamp(15px,3.4vw,24px);text-shadow:0 2px 0 #000;opacity:0;animation:sssFade .5s 2.3s forwards}
.sssin.quake{animation:sssQuake .5s linear}
@keyframes sssSpin{to{rotate:360deg}}
@keyframes sssPop{from{transform:translate(-50%,-50%) scale(1.7)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes sssSlam{from{transform:scale(3.4);opacity:0}to{transform:none;opacity:1}}
@keyframes sssFade{to{opacity:1}}
@keyframes sssQuake{0%,100%{transform:none}15%{transform:translate(-10px,6px)}30%{transform:translate(9px,-7px)}45%{transform:translate(-7px,-5px)}60%{transform:translate(6px,5px)}80%{transform:translate(-3px,2px)}}
@media (prefers-reduced-motion:reduce){.sssin.quake{animation:none}.sssin[data-p="4"] .rays{animation:none}}
`;
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);

// けむりの つぶ（いちど かいて つかいまわす）
function puff(col, edge) {
  const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d');
  const dot = (x, y, r, k, o, m) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, k + o); d.addColorStop(.5, k + m); d.addColorStop(1, k + '00'); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
  for (let i = 0; i < 16; i++) { const a = rnd(0, 6.283), d = rnd(10, 54), x = 96 + Math.cos(a) * d, y = 96 + Math.sin(a) * d, r = rnd(20, 36); dot(x, y, r * 1.25, col, 'aa', '50'); if (edge) dot(x - r * .2, y - r * .35, r * .95, edge, '30', '12'); }
  return c;
}

// alive() が false に なったら とちゅうで やめる。short＝2かいめ からの みじかい ばん
export async function sssIntro({ ov, sp, art, svg, say, alive, short = false }) {
  if (!document.getElementById('sssCss')) { const s = document.createElement('style'); s.id = 'sssCss'; s.textContent = CSS; document.head.appendChild(s); }
  const [c1, c2, cb] = PAL[sp.id] || PAL[901], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  ov.innerHTML = `<div class="sssin" data-p="0" style="--c1:${c1};--c2:${c2}"><div class="dark"></div><div class="rays"></div><canvas></canvas>
    <div class="who" style="--m:${art}">${svg}</div><div class="flash"></div><div class="say"></div>
    <div class="txt"><div class="big3"><i>S</i><i>S</i><i>S</i></div><div class="nm3">${sp.name}</div><div class="sub3">まぼろしの シークレット まなモンが あらわれた！</div></div></div>`;
  ov.hidden = false;
  const box = ov.firstElementChild, q = s => box.querySelector(s), who = q('.who'), cv = q('canvas'), g = cv.getContext('2d');
  const img = who.querySelector('img'); try { await Promise.race([img?.decode?.(), wait(1500)]); } catch (e) {}
  if (!alive()) return false;
  let W = 0, H = 0; const fit = () => { W = cv.width = Math.round(box.clientWidth); H = cv.height = Math.round(box.clientHeight); }; fit();
  addEventListener('resize', fit);
  const smokeA = puff(c2, c1), smokeB = puff('#8d86a8', '#ffffff'), smokeC = puff('#3a3158', '#b9aee0'), glow = document.createElement('canvas');
  glow.width = glow.height = 64; { const k = glow.getContext('2d'), r = k.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, c1 + 'cc'); r.addColorStop(1, c1 + '00'); k.fillStyle = r; k.fillRect(0, 0, 64, 64); }
  let smoke = [], sparks = [], bolts = [], rings = [], fog = 0, last = performance.now(), run = true;
  const addSmoke = (n, x, y, vx, vy, s, life) => { for (let i = 0; i < n && smoke.length < 110; i++) smoke.push({ x: x + rnd(-40, 40), y: y + rnd(-30, 30), vx: vx * rnd(.4, 1.3), vy: vy * rnd(.4, 1.3), s: s * rnd(.7, 1.4), t: 0, r: rnd(0, 6.283), w: rnd(-.35, .35), life: life * rnd(.7, 1.2), im: [smokeA, smokeB, smokeC][Math.floor(Math.random() * 3)] }); };
  // いなずま：ジグザグと えだわかれ
  const bolt = (x1, y1, w) => {
    const mk = (x, y, tx, ty, n, w) => { const p = [[x, y]]; for (let i = 1; i <= n; i++) { const u = i / n; p.push([x + (tx - x) * u + (i < n ? rnd(-1, 1) * W * .055 : 0), y + (ty - y) * u]); } bolts.push({ p, w, t: 0, life: .55 }); return p; };
    const m = mk(x1 + rnd(-.15, .15) * W, -20, x1, y1, 13, w);
    for (let k = 0; k < 4; k++) { const a = m[Math.floor(rnd(2, 10))]; mk(a[0], a[1], a[0] + rnd(-.28, .28) * W, a[1] + rnd(.12, .3) * H, 6, w * .4); }
  };
  const boom = (n, sp0) => { const x = W / 2, y = H * .44; for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), v = rnd(.25, 1) * sp0; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rnd(.8, 2), s: rnd(3, 9), c: [c1, c2, '#fff'][i % 3] }); } };
  const frame = now => {
    if (!run) return; const dt = Math.min(.05, (now - last) / 1000); last = now; g.clearRect(0, 0, W, H);
    if (fog && Math.random() < dt * fog) { const sd = Math.random() < .5; addSmoke(1, sd ? -60 : W + 60, rnd(H * .5, H), (sd ? 1 : -1) * W * .22, -H * .03, Math.max(W, H) * .24, 4); }
    smoke = smoke.filter(p => (p.t += dt) < p.life);
    for (const p of smoke) { p.x += p.vx * dt; p.y += p.vy * dt; const u = p.t / p.life, s = p.s * (1 + u); g.globalAlpha = Math.sin(Math.PI * Math.min(1, u * 1.05)) * .6; p.r += p.w * dt; g.setTransform(Math.cos(p.r), Math.sin(p.r), -Math.sin(p.r), Math.cos(p.r), p.x, p.y); g.drawImage(p.im, -s / 2, -s / 2, s, s); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'lighter';
    rings = rings.filter(r => (r.t += dt) < r.life);
    for (const r of rings) { if (r.t < 0) continue; const u = r.t / r.life; g.globalAlpha = (1 - u) * .9; g.strokeStyle = r.c; g.lineWidth = 26 * (1 - u) + 2; g.beginPath(); g.arc(W / 2, H * .44, Math.max(W, H) * .75 * (1 - (1 - u) ** 3), 0, 6.283); g.stroke(); }
    bolts = bolts.filter(b => (b.t += dt) < b.life);
    for (const b of bolts) { const a = 1 - b.t / b.life; g.lineJoin = 'round'; for (const [w, c, o] of [[b.w * 5, c2, .3], [b.w * 2.2, cb, .65], [b.w, '#fff', 1]]) { g.globalAlpha = a * o; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); b.p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); } }
    sparks = sparks.filter(p => (p.t += dt) < p.life);
    for (const p of sparks) { p.vx *= 1 - 1.4 * dt; p.vy = p.vy * (1 - 1.4 * dt) + 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const a = 1 - p.t / p.life; g.globalAlpha = a * .5; g.drawImage(glow, p.x - p.s * 3, p.y - p.s * 3, p.s * 6, p.s * 6); g.globalAlpha = a; g.fillStyle = p.c; g.beginPath(); g.moveTo(p.x, p.y - p.s); g.lineTo(p.x + p.s * .3, p.y); g.lineTo(p.x, p.y + p.s); g.lineTo(p.x - p.s * .3, p.y); g.fill(); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  const stage = n => { box.dataset.p = n; }, talk = t => { q('.say').innerHTML = t ? `<b>${t}</b>` : ''; };
  const flash = o => q('.flash').animate([{ opacity: calm ? .1 : o }, { opacity: 0 }], { duration: 620, easing: 'ease-out' });
  const quake = () => { box.classList.remove('quake'); void box.offsetWidth; box.classList.add('quake'); };
  const end = () => { run = false; removeEventListener('resize', fit); };
  // つぎの ばめんへ。やめて いたら false
  const step = async ms => { await wait(ms); if (alive()) return true; end(); return false; };

  if (!short) {
    if (!await step(500)) return false;
    talk('…… おや？'); say('おや？'); if (!await step(1500)) return false;
    stage(1); fog = 7; sfx.rumble(2.6); talk('ようすが おかしいぞ……'); say('ようすが、おかしいぞ'); if (!await step(2300)) return false;
  }
  stage(2); fog = 16; sfx.rumble(3.4); addSmoke(14, W / 2, H * .8, W * .1, -H * .08, Math.max(W, H) * .27, 4); talk('なにか くる……！'); say('なにか、くる'); if (!await step(1500)) return false;
  // かみなりが おちる たびに、かげが はっきり みえる
  stage(3); talk('');
  const hits = short ? [[.5, .7]] : [[.24, .35], [.77, .6], [.5, .9]];
  for (const [x, sh] of hits) {
    bolt(W * x, H * .66, 6); flash(.4); sfx.thunder(); quake(); who.classList.add('hit'); who.style.setProperty('--sh', Math.min(1, sh + .25)); addSmoke(8, W * x, H * .68, W * .12, -H * .1, Math.max(W, H) * .22, 2.4);
    setTimeout(() => { who.classList.remove('hit'); who.style.setProperty('--sh', sh * .7); }, 260);
    if (!await step(1050)) return false;
  }
  fog = 0; sfx.charge(); if (!await step(850)) return false;
  // すがたを あらわす
  stage(4); for (const x of [.2, .5, .8]) bolt(W * x, H * .6, 7); flash(.62); sfx.thunder(1.4); quake();
  boom(calm ? 40 : 130, Math.max(W, H) * .75); rings.push({ t: 0, life: 1.1, c: c1 }, { t: -.18, life: 1.3, c: c2 }); addSmoke(16, W / 2, H * .6, W * .35, -H * .12, Math.max(W, H) * .3, 2);
  for (const t of [750, 1050, 1350]) setTimeout(() => { if (run && alive()) sfx.slam(); }, t);
  setTimeout(() => { if (run && alive()) { sfx.fanfare(); boom(60, Math.max(W, H) * .5); say(`エスエスエス、レア！まぼろしの、${sp.name}があらわれた！`); } }, 1800);
  if (!await step(2600)) return false;
  // すこし 見せて から、さわると すすむ（さわらなくても すすむ）
  await Promise.race([wait(3600), new Promise(r => box.addEventListener('pointerdown', r, { once: true }))]);
  end(); return alive();
}
