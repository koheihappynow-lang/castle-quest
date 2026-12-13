// さんすうの もんだい（4〜8さい）
// 学習指導要領（2017年版）の 小1〜小3 と、ようちえんの「かず・かたち」を もとに 5だんかいに わけた
//  M1（4さい）：かぞえる・どっちが おおい・かたち・つぎの かず・とけい（なんじ）
//  M2（5さい）：20まで かぞえる・えで たしざん／ひきざん（10まで）・とけい（なんじはん）
//  M3（6さい／小1）：たしざん ひきざん（くりあがり・くりさがり 20まで）・100までの かず・とけい（5ふん）・おかね
//  M4（7さい／小2）：2けたの たしざん ひきざん・かけざん（九九）・とけい（1ぷん・なんぷんご）・ぶんすう（1/2 1/3 1/4）・ながさ／かさ
//  M5（8さい／小3）：わりざん（あまり なし／あり）・2けた×1けた・ぶんすうの たしざん ひきざん・じかんの けいさん・おもさ
// もんだいは その場で つくるので、なんかい あそんでも ちがう もんだいに なる

export const MATH_LEVELS = {
  1: { name: '🔢 4さい', sub: 'かぞえる・かたち・とけい（なんじ）' },
  2: { name: '🔢 5さい', sub: '10までの たしざん ひきざん・とけい（はん）' },
  3: { name: '🔢 6さい（1ねんせい）', sub: 'くりあがり・100までの かず・おかね' },
  4: { name: '🔢 7さい（2ねんせい）', sub: 'かけざん・2けたの けいさん・ぶんすう' },
  5: { name: '🔢 8さい（3ねんせい）', sub: 'わりざん・ぶんすうの けいさん・じかん' },
};
export const mathLevelForAge = age => Math.max(1, Math.min(5, age - 3));

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- 英語の かず（こたえの あとに 英語で いう） ----------
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function numEn(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numEn(n % 100) : '');
  return String(n);
}
const timeEn = (h, m) => m === 0 ? `${numEn(h)} o'clock` : m === 30 ? `half past ${numEn(h)}` : `${numEn(h)} ${m < 10 ? 'oh ' + numEn(m) : numEn(m)}`;

// ---------- かずの かぞえかた（1ぴき・2ひき・3びき …） ----------
// hi = 1,6,8,10 の とき／mi = 3 と「なん」の とき／ka = よみあげ用の 漢字
const CNT = {
  こ: { ka: '個' }, わ: { ka: '羽' }, だい: { ka: '台' }, とう: { ka: '頭' }, さら: { ka: '皿' }, ふくろ: { ka: '袋' }, はこ: { ka: '箱' },
  にん: { ka: '人', one: 'ひとり', two: 'ふたり' },
  ひき: { ka: '匹', hi: 'ぴき', mi: 'びき' }, ほん: { ka: '本', hi: 'ぽん', mi: 'ぼん' },
  ふん: { ka: '分', hi: 'ぷん', mi: 'ぷん', four: 'ぷん' },
};
function cnt(n, c) {
  const k = CNT[c], d = n % 10;
  if (n === 1 && k.one) return k.one;
  if (n === 2 && k.two) return k.two;
  if (k.hi && (d === 1 || d === 6 || d === 8 || d === 0)) return n + k.hi;
  if (k.mi && d === 3) return n + k.mi;
  if (k.four && d === 4) return n + k.four;
  return n + c;
}
const howMany = c => 'なん' + (CNT[c].mi || c);
// おなじ 文を「がめん用（ひらがな）」と「よみあげ用（漢字の たんい）」の 2つ つくる
const both = f => ({ text: f(cnt, howMany), ja: f((n, c) => n + CNT[c].ka, c => '何' + CNT[c].ka) });

// ---------- 絵（SVG） ----------
// 絵は かげ あて と おなじ 絵（cards/shadow/<id>.png）。id: [なまえ, たんい, いきもの なら 1]
const NAMES = {
  apple: ['りんご', 'こ'], strawberry: ['いちご', 'こ'], donut: ['ドーナツ', 'こ'], riceball: ['おにぎり', 'こ'], cupcake: ['カップケーキ', 'こ'], banana: ['バナナ', 'ほん'],
  star: ['ほし', 'こ'], car: ['くるま', 'だい'], bus: ['バス', 'だい'], sunflower: ['ひまわり', 'ほん'],
  dog: ['いぬ', 'ひき', 1], cat: ['ねこ', 'ひき', 1], fish: ['さかな', 'ひき', 1], frog: ['かえる', 'ひき', 1], ladybug: ['てんとうむし', 'ひき', 1], chick: ['ひよこ', 'わ', 1], penguin: ['ペンギン', 'わ', 1], trex: ['きょうりゅう', 'とう', 1],
};
const ITEMS = Object.keys(NAMES), FOODS = ['apple', 'strawberry', 'donut', 'riceball', 'cupcake'];
export const artHTML = id => `<img class="m-i" src="cards/shadow/${id}.png" alt="" draggable="false">`;
// 5こずつ ならべる（かぞえやすい）。r1〜r3 は 何だんか（大きさを きめる）
function itemsHTML(n, id, cls = '', cols = 5, gone = 0) {
  const c = Math.min(n, cols), rows = Math.ceil(n / cols);
  return `<div class="m-items r${rows} ${cls}" style="--c:${c}">${Array.from({ length: n }, (_, i) => `<span${i >= n - gone ? ' class="gone"' : ''}>${artHTML(id)}</span>`).join('')}</div>`;
}
// 2つの なかま（たしざん）。op が なければ しきの きごうを 出さない
function pairHTML(a, e1, b, e2, op) {
  const k = 'p' + Math.ceil(Math.max(a, b) / 3);
  return `<div class="m-eq ${k}"><div class="m-box">${itemsHTML(a, e1, 'sm', 3)}</div>${op ? `<span class="m-op">${op}</span>` : ''}<div class="m-box">${itemsHTML(b, e2, 'sm', 3)}</div></div>`;
}
// かずが おおい とき：絵と かずの ふだ
const tagHTML = list => `<div class="m-tags">${list.map(([id, t]) => `<div class="m-tag">${artHTML(id)}<b>${t}</b></div>`).join('')}</div>`;
// おなじ かずずつ の なかま
const groupsHTML = (groups, each, id) => `<div class="m-groups g${groups <= 3 ? 1 : groups <= 5 ? 2 : 3}">${Array.from({ length: groups }, () => `<div class="m-grp" style="--c:${Math.min(3, each)}">${Array.from({ length: each }, () => artHTML(id)).join('')}</div>`).join('')}</div>`;
// 10を ひとまとまりにした ならべ方（11〜20 を かぞえやすく）
function tenFrameHTML(n, emoji) {
  const rows = [];
  for (let i = 0; i < n; i += 5) rows.push(`<div class="m-row">${Array.from({ length: Math.min(5, n - i) }, () => `<span>${artHTML(emoji)}</span>`).join('')}</div>`);
  const groups = [];
  for (let i = 0; i < rows.length; i += 2) groups.push(`<div class="m-ten">${rows.slice(i, i + 2).join('')}</div>`);
  return `<div class="m-tens">${groups.join('')}</div>`;
}
export function clockSVG(h, m, size = 200) {
  const hourA = ((h % 12) + m / 60) * 30, minA = m * 6;
  const hand = (a, len, w, col) => { const r = (a - 90) * Math.PI / 180; return `<line x1="100" y1="100" x2="${100 + Math.cos(r) * len}" y2="${100 + Math.sin(r) * len}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
  let ticks = '', nums = '';
  for (let i = 0; i < 60; i++) { const r = (i * 6 - 90) * Math.PI / 180, big = i % 5 === 0; ticks += `<line x1="${100 + Math.cos(r) * (big ? 80 : 85)}" y1="${100 + Math.sin(r) * (big ? 80 : 85)}" x2="${100 + Math.cos(r) * 90}" y2="${100 + Math.sin(r) * 90}" stroke="#5b4a3a" stroke-width="${big ? 3 : 1.2}"/>`; }
  for (let i = 1; i <= 12; i++) { const r = (i * 30 - 90) * Math.PI / 180; nums += `<text x="${100 + Math.cos(r) * 66}" y="${100 + Math.sin(r) * 66 + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#3a2a1a">${i}</text>`; }
  return `<svg class="m-clock" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="とけい">
    <circle cx="100" cy="100" r="96" fill="#ffd36a"/><circle cx="100" cy="100" r="90" fill="#fffaf0" stroke="#e0a526" stroke-width="4"/>
    ${ticks}${nums}${hand(hourA, 44, 9, '#d9343a')}${hand(minA, 70, 6, '#2f6fd8')}<circle cx="100" cy="100" r="7" fill="#3a2a1a"/></svg>`;
}
// ぶんすう：円を n こに わけて k こ ぬる
function fractionSVG(k, n, size = 170, col = '#ff8a3a') {
  let parts = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
    const x0 = 100 + Math.cos(a0) * 88, y0 = 100 + Math.sin(a0) * 88, x1 = 100 + Math.cos(a1) * 88, y1 = 100 + Math.sin(a1) * 88;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    parts += n === 1 ? `<circle cx="100" cy="100" r="88" fill="${i < k ? col : '#fff'}" stroke="#5b4a3a" stroke-width="3"/>`
      : `<path d="M100 100 L${x0} ${y0} A88 88 0 ${large} 1 ${x1} ${y1} Z" fill="${i < k ? col : '#fff'}" stroke="#5b4a3a" stroke-width="3"/>`;
  }
  return `<svg class="m-frac" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="ぶんすうの え">${parts}</svg>`;
}
function shapeSVG(kind, col) {
  const s = { circle: '<circle cx="60" cy="60" r="48"/>', triangle: '<polygon points="60,10 112,104 8,104"/>', square: '<rect x="14" y="14" width="92" height="92"/>', rect: '<rect x="4" y="30" width="112" height="60"/>', star: '<polygon points="60,6 74,44 114,44 82,68 94,108 60,84 26,108 38,68 6,44 46,44"/>', heart: '<path d="M60 104 C10 70 4 40 26 24 C42 12 56 22 60 34 C64 22 78 12 94 24 C116 40 110 70 60 104 Z"/>' }[kind];
  return `<svg class="m-shape" viewBox="0 0 120 120" width="150" height="150" role="img" aria-label="かたち"><g fill="${col}" stroke="#3a2a1a" stroke-width="4" stroke-linejoin="round">${s}</g></svg>`;
}
const COINS = { 1: ['#d8dde3', '#9aa3ad', ''], 5: ['#e8c25a', '#b8902a', 'hole'], 10: ['#c98a5a', '#8a5a34', ''], 50: ['#e3e6ea', '#9aa3ad', 'hole'], 100: ['#e3e6ea', '#8a939d', ''], 500: ['#f0d27a', '#b8962e', ''] };
function coinSVG(v) {
  const [f, s, hole] = COINS[v], r = { 1: 20, 5: 22, 10: 23, 50: 21, 100: 23, 500: 26 }[v];
  return `<svg class="m-coin" viewBox="0 0 60 60" width="${r * 2.4}" height="${r * 2.4}" role="img" aria-label="${v}えん"><circle cx="30" cy="30" r="${r}" fill="${f}" stroke="${s}" stroke-width="3"/>${hole ? `<circle cx="30" cy="30" r="5" fill="#fff" stroke="${s}" stroke-width="2"/>` : ''}<text x="30" y="${hole ? 23 : 36}" text-anchor="middle" font-size="${v >= 100 ? 13 : 15}" font-weight="900" fill="#3a2a1a">${v}</text></svg>`;
}

// ---------- 選択肢 ----------
// こたえ ＋ まちがいやすい ちかい かず で 4つ
function numOptions(ans, { min = 0, max = 999, near = [1, 2, 10, -1, -2, -10], extra = [] } = {}) {
  const set = new Set([ans]);
  for (const e of shuffle([...extra])) if (set.size < 4 && e !== ans && e >= min && e <= max) set.add(e);
  for (const d of shuffle([...near])) if (set.size < 4 && ans + d >= min && ans + d <= max) set.add(ans + d);
  let g = 0; while (set.size < 4 && g++ < 50) { const v = ans + R(-5, 5); if (v >= min && v <= max) set.add(v); }
  return shuffle([...set]).map(v => `txt:${v}`);
}
function textOptions(ans, others) {
  const set = new Set([ans]);
  for (const o of shuffle([...others])) if (set.size < 4 && o !== ans) set.add(o);
  return shuffle([...set]).map(v => `txt:${v}`);
}
function Q(mtype, { html, text, ja, options, answer, after, explain }) {
  return { type: 'math', math: true, mtype, wid: null, prompt: { html, text }, options, answer: `txt:${answer}`, say: [{ t: ja || text, l: 'ja' }], after, explain };
}

// ---------- もんだいの つくりかた ----------
const GEN = {
  // かぞえる（絵）
  count: (max = 10) => {
    const n = R(max > 10 ? 8 : 1, max), e = pick(ITEMS), [nm, c, live] = NAMES[e];
    return Q('count', { html: n > 10 ? tenFrameHTML(n, e) : itemsHTML(n, e), ...both((_, q) => `${nm}は ${q(c)} ${live ? 'いる' : 'ある'}かな？`), options: numOptions(n, { min: 1, max: 20, near: [1, -1, 2, -2] }), answer: n, after: `${numEn(n)}!`, explain: cnt(n, c) });
  },
  // どっちが おおい
  compare: () => {
    let a = R(1, 9), b = R(1, 9); while (a === b) b = R(1, 9);
    const e1 = pick(ITEMS), e2 = pick(ITEMS.filter(x => x !== e1));
    const ans = a > b ? 'うえ' : 'した';
    return Q('compare', { html: `<div class="m-cmp"><div class="m-cmp-row"><b>うえ</b>${itemsHTML(a, e1, 'sm', 9)}</div><div class="m-cmp-row"><b>した</b>${itemsHTML(b, e2, 'sm', 9)}</div></div>`, text: 'おおいのは どっち？', options: textOptions(ans, ['うえ', 'した', 'おなじ']).slice(0, 3), answer: ans, after: `${numEn(Math.max(a, b))} is more than ${numEn(Math.min(a, b))}.`, explain: `うえは ${cnt(a, NAMES[e1][1])}、したは ${cnt(b, NAMES[e2][1])}` });
  },
  // かたち
  shape: () => {
    const S = [['circle', 'まる', 'circle'], ['triangle', 'さんかく', 'triangle'], ['square', 'しかく', 'square'], ['star', 'ほし', 'star'], ['heart', 'ハート', 'heart']];
    const [k, ja, en] = pick(S);
    return Q('shape', { html: shapeSVG(k, pick(['#ff8a3a', '#4da3ff', '#3ddc84', '#ff5d8f', '#ffd23f'])), text: 'この かたちは なに？', options: textOptions(ja, S.map(x => x[1])), answer: ja, after: `It's a ${en}.`, explain: ja });
  },
  // つぎの かず／まえの かず
  next: (max = 10) => {
    const before = max > 20 && Math.random() < 0.4, n = R(1, max - 1);
    const ans = before ? n - 1 : n + 1;
    if (ans < 0) return GEN.next(max);
    return Q('next', { html: `<div class="m-big">${before ? `？ ・ ${n}` : `${n} ・ ？`}</div>`, text: before ? `${n} の まえの かずは？` : `${n} の つぎの かずは？`, options: numOptions(ans, { min: 0, max: max + 1, near: [1, -1, 2, -2] }), answer: ans, after: `${numEn(ans)}!`, explain: `${before ? ans + ' → ' + n : n + ' → ' + ans}` });
  },
  // えで たしざん
  addPic: (max = 10) => {
    const a = R(1, max - 1), b = R(1, max - a), e = pick(ITEMS);
    return Q('addPic', { html: pairHTML(a, e, b, e, '＋'), text: 'あわせて いくつ？', options: numOptions(a + b, { min: 1, max: 20, near: [1, -1, 2] }), answer: a + b, after: `${numEn(a)} plus ${numEn(b)} is ${numEn(a + b)}.`, explain: `${a} ＋ ${b} ＝ ${a + b}` });
  },
  // えで ひきざん（たべると のこりは？）
  subPic: (max = 10) => {
    const a = R(2, max), b = R(1, a - 1), e = pick(FOODS), [nm, c] = NAMES[e];
    return Q('subPic', { html: itemsHTML(a, e, '', 5, b), ...both((n, q) => `${nm}が ${n(a, c)} あります。${n(b, c)} たべると、のこりは ${q(c)}？`), options: numOptions(a - b, { min: 0, max: 20, near: [1, -1, 2] }), answer: a - b, after: `${numEn(a)} minus ${numEn(b)} is ${numEn(a - b)}.`, explain: `${a} − ${b} ＝ ${a - b}` });
  },
  // しきの たしざん
  add: (lo, hi, carry = null) => {
    let a, b, g = 0;
    do { a = R(lo, hi); b = R(lo, hi); g++; } while (g < 100 && carry !== null && ((a % 10) + (b % 10) >= 10) !== carry);
    return Q('add', { html: `<div class="m-big">${a} ＋ ${b} ＝ ？</div>`, text: 'けいさん しよう', ja: `${a}たす${b}は？`, options: numOptions(a + b, { min: 0, max: 999, extra: [a + b + 10, a + b - 10, Math.abs(a - b)] }), answer: a + b, after: `${numEn(a)} plus ${numEn(b)} is ${numEn(a + b)}.`, explain: `${a} ＋ ${b} ＝ ${a + b}` });
  },
  sub: (lo, hi, borrow = null) => {
    let a, b, g = 0;
    do { a = R(lo, hi); b = R(lo, hi); if (b > a) [a, b] = [b, a]; g++; } while (g < 100 && (a === b || (borrow !== null && ((a % 10) < (b % 10)) !== borrow)));
    return Q('sub', { html: `<div class="m-big">${a} − ${b} ＝ ？</div>`, text: 'けいさん しよう', ja: `${a}ひく${b}は？`, options: numOptions(a - b, { min: 0, max: 999, extra: [a + b, a - b + 10, a - b - 10] }), answer: a - b, after: `${numEn(a)} minus ${numEn(b)} is ${numEn(a - b)}.`, explain: `${a} − ${b} ＝ ${a - b}` });
  },
  // なんじゅう ＋ なん
  tens: () => {
    const t = R(1, 9) * 10, o = R(1, 9);
    return Q('tens', { html: `<div class="m-big">${t} ＋ ${o} ＝ ？</div>`, text: 'けいさん しよう', ja: `${t}たす${o}は？`, options: numOptions(t + o, { extra: [t * 10 + o, o * 10 + t / 10, t + o + 10] }), answer: t + o, after: `${numEn(t)} plus ${numEn(o)} is ${numEn(t + o)}.`, explain: `${t} ＋ ${o} ＝ ${t + o}` });
  },
  // 100までの かずの ならび
  seq: () => {
    const step = pick([1, 2, 5, 10]), start = step === 10 ? R(0, 5) * 10 : R(1, 80);
    const arr = [0, 1, 2, 3].map(i => start + i * step), hole = R(1, 3), ans = arr[hole];
    return Q('seq', { html: `<div class="m-big md">${arr.map((v, i) => i === hole ? '？' : v).join(' ・ ')}</div>`, text: '？に はいる かずは？', options: numOptions(ans, { near: [step, -step, 1, -1] }), answer: ans, after: `${numEn(ans)}!`, explain: `${step}ずつ ふえているよ` });
  },
  // とけい
  clock: (mode) => {
    const h = R(1, 12);
    const m = mode === 'hour' ? 0 : mode === 'half' ? pick([0, 30]) : mode === 'five' ? R(0, 11) * 5 : R(0, 59);
    const label = (hh, mm) => mm === 0 ? `${hh}じ` : (mode === 'half' && mm === 30) ? `${hh}じはん` : `${hh}じ${cnt(mm, 'ふん')}`;
    const ans = label(h, m);
    const wrongs = new Set();
    const hp = h === 12 ? 1 : h + 1, hm = h === 1 ? 12 : h - 1;
    wrongs.add(label(hp, m)); wrongs.add(label(hm, m));
    if (mode === 'hour') { wrongs.add(label(R(1, 12), 0)); wrongs.add(label(m === 0 ? (h + 5) % 12 + 1 : h, 0)); }
    else if (mode === 'half') wrongs.add(label(h, m === 0 ? 30 : 0));
    else { wrongs.add(label(h, (m + 30) % 60)); wrongs.add(label(Math.round(m / 5) % 12 || 12, (h * 5) % 60)); wrongs.add(label(h, (m + (mode === 'five' ? 5 : 1)) % 60)); }
    wrongs.delete(ans);
    return Q('clock', { html: clockSVG(h, m), text: mode === 'hour' || mode === 'half' ? 'なんじ かな？' : 'なんじ なんぷん かな？', ja: mode === 'hour' || mode === 'half' ? 'とけいは 何時かな？' : 'とけいは 何時何分かな？', options: textOptions(ans, [...wrongs]), answer: ans, after: `It's ${timeEn(h, m)}.`, explain: `みじかい はり（あか）が じ、ながい はり（あお）が ふんを さすよ → ${ans}` });
  },
  // なんぷんご
  later: () => {
    const h = R(1, 11), m = R(0, 10) * 5, add = pick([10, 15, 20, 30, 40]);
    let mm = m + add, hh = h; if (mm >= 60) { mm -= 60; hh += 1; }
    const fmt = (a, b) => b === 0 ? `${a}じ` : `${a}じ${cnt(b, 'ふん')}`;
    const ans = fmt(hh, mm);
    return Q('later', { html: clockSVG(h, m), text: `この とけいの ${add}ぷんごは なんじ なんぷん？`, ja: `この とけいの ${add}分後は 何時何分かな？`, options: textOptions(ans, [fmt(h, (m + add) % 60), fmt(hh, (mm + 10) % 60), fmt(hh + 1 > 12 ? 1 : hh + 1, mm), fmt(hh, Math.max(0, mm - 5))]), answer: ans, after: `It's ${timeEn(hh, mm)}.`, explain: `${fmt(h, m)} から ${add}ぷん たつと ${ans}` });
  },
  // おかね
  money: (coins) => {
    const n = R(2, 4), list = Array.from({ length: n }, () => pick(coins)).sort((a, b) => b - a), sum = list.reduce((s, v) => s + v, 0);
    return Q('money', { html: `<div class="m-coins">${list.map(coinSVG).join('')}</div>`, text: 'ぜんぶで なんえん？', ja: 'ぜんぶで なんえん かな？', options: numOptions(sum, { near: [1, 5, 10, -5, -10, 50], extra: [sum + 10, sum - 10, sum + 5] }).map(o => o + 'えん'), answer: sum + 'えん', after: `${numEn(sum)} yen.`, explain: list.join(' ＋ ') + ` ＝ ${sum}えん` });
  },
  // かけざん（九九）
  mul: (pic = false) => {
    const a = R(2, 9), b = R(pic ? 2 : 1, 9), e = pick(FOODS), [nm, c] = NAMES[e];
    const html = pic && a * b <= 30
      ? `${groupsHTML(a, b, e)}<div class="m-big sm">${b} × ${a} ＝ ？</div>`
      : `<div class="m-big">${a} × ${b} ＝ ？</div>`;
    const ans = a * b, [x, y] = pic && a * b <= 30 ? [b, a] : [a, b];
    const words = pic && a * b <= 30 ? both((n, q) => `${nm}が 1さらに ${n(b, c)}ずつ、${n(a, 'さら')} あります。ぜんぶで ${q(c)}？`) : { text: 'かけざん しよう', ja: `${x}かける${y}は？` };
    return Q('mul', { html, ...words, options: numOptions(ans, { extra: [a * (b + 1), a * (b - 1), (a + 1) * b, a + b] }), answer: ans, after: `${numEn(x)} times ${numEn(y)} is ${numEn(ans)}.`, explain: `${x} × ${y} ＝ ${ans}` });
  },
  mul2: () => {
    const a = R(11, 40), b = R(2, 9), ans = a * b;
    return Q('mul2', { html: `<div class="m-big">${a} × ${b} ＝ ？</div>`, text: 'かけざん しよう', ja: `${a}かける${b}は？`, options: numOptions(ans, { extra: [ans + 10, ans - 10, ans + b, a * (b + 1)] }), answer: ans, after: `${numEn(a)} times ${numEn(b)} is ${numEn(ans)}.`, explain: `${a} × ${b} ＝ ${ans}` });
  },
  // わりざん
  div: (rem = false) => {
    const b = R(2, 9), q = R(1, 9), r = rem ? R(1, b - 1) : 0, a = b * q + r;
    const ans = rem ? `${q} あまり ${r}` : String(q);
    const opts = rem ? textOptions(ans, [`${q} あまり ${r + 1 < b ? r + 1 : r - 1}`, `${q + 1} あまり ${r}`, `${Math.max(1, q - 1)} あまり ${r + b < 10 ? r : r}`, `${q}`]) : numOptions(q, { min: 1, max: 81, extra: [q + 1, q - 1, b] });
    return Q('div', { html: `<div class="m-big">${a} ÷ ${b} ＝ ？</div>`, text: rem ? 'わりざん（あまりも こたえよう）' : 'わりざん しよう', ja: `${a}わる${b}は？`, options: opts, answer: ans, after: `${numEn(a)} divided by ${numEn(b)} is ${numEn(q)}${rem ? `, remainder ${numEn(r)}` : ''}.`, explain: rem ? `${b} × ${q} ＝ ${b * q}、のこり ${r}` : `${b} × ${q} ＝ ${a} だから ${q}` });
  },
  // ぶんすう（え）
  frac: (dens = [2, 3, 4]) => {
    const n = pick(dens), k = R(1, n - 1 || 1);
    const ans = `${k}/${n}`;
    const others = []; for (const d of [2, 3, 4, 5, 6, 8]) for (let j = 1; j < d; j++) others.push(`${j}/${d}`);
    return Q('frac', { html: fractionSVG(k, n), text: 'いろを ぬった ところは ぜんたいの どれだけ？', ja: '色をぬったところは、全体のどれだけかな？', options: textOptions(ans, [`${n - k || 1}/${n}`, `${k}/${n + 1}`, `${n}/${k}`.replace(/^(\d+)\/1$/, `1/${n}`), ...shuffle(others)].filter(o => { const [p, q] = o.split('/').map(Number); return p * n !== k * q; }).slice(0, 5)), answer: ans, after: n === 2 ? 'One half.' : `${numEn(k)} over ${numEn(n)}.`, explain: `${n}つに わけた ${k}こ ぶん ＝ ${n}ぶんの${k}` });
  },
  fracAdd: () => {
    const n = pick([3, 4, 5, 6, 7, 8]), sub = Math.random() < 0.4;
    let a = R(1, n - 1), b = R(1, n - 1);
    if (!sub) { while (a + b > n) b = R(1, n - a); } else { if (b > a) [a, b] = [b, a]; if (a === b) { if (b > 1) b--; else a++; } }
    const k = sub ? a - b : a + b, ans = k === n ? '1' : `${k}/${n}`;
    return Q('fracAdd', { html: `<div class="m-big">${a}/${n} ${sub ? '−' : '＋'} ${b}/${n} ＝ ？</div>`, text: 'ぶんすうの けいさん', ja: `${n}ぶんの${a} ${sub ? 'ひく' : 'たす'} ${n}ぶんの${b}は？`, options: textOptions(ans, [`${k}/${n * 2}`, `${sub ? a + b : Math.abs(a - b)}/${n}`, `${k + 1}/${n}`, `${k}/${n + 1}`]), answer: ans, after: `The answer is ${ans === '1' ? 'one' : `${numEn(k)} over ${numEn(n)}`}.`, explain: `ぶんぼは そのまま、ぶんしだけ ${sub ? 'ひく' : 'たす'}よ` });
  },
  // たんい
  unit: (lv) => {
    const U = lv >= 5
      ? [['1kg は なんg？', '1000g', ['100g', '10g', '10000g']], ['1km は なんm？', '1000m', ['100m', '10m', '10000m']], ['1ぷんは なんびょう？', '60びょう', ['100びょう', '10びょう', '30びょう']], ['1じかんは なんぷん？', '60ぷん', ['100ぷん', '30ぷん', '24ぷん']]]
      : [['1cm は なんmm？', '10mm', ['100mm', '1mm', '5mm']], ['1m は なんcm？', '100cm', ['10cm', '1000cm', '50cm']], ['1L は なんdL？', '10dL', ['100dL', '1dL', '5dL']], ['1じかんは なんぷん？', '60ぷん', ['100ぷん', '30ぷん', '24ぷん']], ['1にちは なんじかん？', '24じかん', ['12じかん', '60じかん', '10じかん']]];
    const [q, ans, wr] = pick(U);
    return Q('unit', { html: `<div class="m-big sm">${q}</div>`, text: 'たんいの もんだい', ja: q.replace('？', 'かな？'), options: textOptions(ans, wr), answer: ans, after: 'Great!', explain: q.replace('？', ` ${ans}`) });
  },
  // おはなしの もんだい（したの STORY から えらぶ）
  story: (max = 10) => storyQ(pick(max > 20 ? [...STORY.add, ...STORY.sub].filter(s => s.big) : max > 10 ? [...STORY.add, ...STORY.sub, ...STORY.diff] : [...STORY.add, ...STORY.sub]), max),
  storyMul: () => {
    const s = pick(STORY.mul), a = s.each || R(2, 9), b = R(2, 9), ans = a * b;
    return Q('story', { html: s.each ? itemsHTML(b, s.e) : a * b <= 30 ? groupsHTML(b, a, s.e) : tagHTML([[s.e, cnt(a, s.c) + 'ずつ']]), ...both((n, q) => s.f(a, b, n, q)), options: numOptions(ans, { min: 1, extra: [a + b, a * (b + 1), a * (b - 1), (a + 1) * b] }), answer: ans, after: `${numEn(a)} times ${numEn(b)} is ${numEn(ans)}.`, explain: `${a} × ${b} ＝ ${ans}` });
  },
  storyDiv: () => {
    const s = pick(STORY.div), b = R(2, 9), q0 = R(2, 9), a = b * q0;
    return Q('story', { html: a <= 15 ? itemsHTML(a, s.e) : tagHTML([[s.e, cnt(a, s.c)]]), ...both((n, q) => s.f(a, b, n, q)), options: numOptions(q0, { min: 1, max: 81, extra: [q0 + 1, q0 - 1, b, a - b] }), answer: q0, after: `${numEn(a)} divided by ${numEn(b)} is ${numEn(q0)}.`, explain: `${a} ÷ ${b} ＝ ${q0}` });
  },
};

// ---------- おはなしの もんだいの ぶん ----------
// ものに あった ことば（あります／います、もらう／くる、1ぴき／1わ）で ひとつずつ かく。
// n(かず, たんい) と q(たんい)＝「なんこ」。big = 2けたの かずでも しぜんな もの
const STORY = {
  add: [
    { e: 'strawberry', c: 'こ', big: 1, f: (a, b, n, q) => `いちごを きのう ${n(a, 'こ')}、きょう ${n(b, 'こ')} つみました。あわせて ${q('こ')}？` },
    { e: 'chick', c: 'わ', f: (a, b, n, q) => `ひよこが ${n(a, 'わ')} います。あとから ${n(b, 'わ')} きました。みんなで ${q('わ')}？` },
    { e: 'fish', c: 'ひき', f: (a, b, n, q) => `すいそうに さかなが ${n(a, 'ひき')} います。${n(b, 'ひき')} いれると、ぜんぶで ${q('ひき')}？` },
    { e: 'car', c: 'だい', big: 1, f: (a, b, n, q) => `くるまが ${n(a, 'だい')} とまっています。${n(b, 'だい')} きました。ぜんぶで ${q('だい')}？` },
    { e: 'donut', c: 'こ', f: (a, b, n, q) => `ドーナツが ${n(a, 'こ')} あります。${n(b, 'こ')} かってきました。ぜんぶで ${q('こ')}？` },
    { e: 'sunflower', c: 'ほん', big: 1, f: (a, b, n, q) => `ひまわりが きのう ${n(a, 'ほん')}、きょう ${n(b, 'ほん')} さきました。あわせて ${q('ほん')}？` },
    { e: 'ladybug', c: 'ひき', f: (a, b, n, q) => `はっぱの うえに てんとうむしが ${n(a, 'ひき')}、したに ${n(b, 'ひき')} います。あわせて ${q('ひき')}？` },
    { e: 'penguin', c: 'わ', big: 1, f: (a, b, n, q) => `ペンギンが こおりの うえに ${n(a, 'わ')}、うみに ${n(b, 'わ')} います。みんなで ${q('わ')}？` },
    { e: 'riceball', c: 'こ', f: (a, b, n, q) => `おにぎりを ママが ${n(a, 'こ')}、パパが ${n(b, 'こ')} つくりました。あわせて ${q('こ')}？` },
    { e: 'apple', c: 'こ', big: 1, f: (a, b, n, q) => `りんごが かごに ${n(a, 'こ')}、はこに ${n(b, 'こ')} はいっています。あわせて ${q('こ')}？` },
  ],
  sub: [
    { e: 'donut', c: 'こ', f: (a, b, n, q) => `ドーナツが ${n(a, 'こ')} あります。${n(b, 'こ')} たべました。のこりは ${q('こ')}？` },
    { e: 'bird', c: 'わ', f: (a, b, n, q) => `きに とりが ${n(a, 'わ')} います。${n(b, 'わ')} とんでいきました。のこりは ${q('わ')}？` },
    { e: 'car', c: 'だい', big: 1, f: (a, b, n, q) => `くるまが ${n(a, 'だい')} とまっています。${n(b, 'だい')} でていきました。のこりは ${q('だい')}？` },
    { e: 'strawberry', c: 'こ', big: 1, f: (a, b, n, q) => `いちごを ${n(a, 'こ')} もっています。ともだちに ${n(b, 'こ')} あげました。のこりは ${q('こ')}？` },
    { e: 'frog', c: 'ひき', f: (a, b, n, q) => `かえるが ${n(a, 'ひき')} います。${n(b, 'ひき')} いけに とびこみました。のこりは ${q('ひき')}？` },
    { e: 'banana', c: 'ほん', f: (a, b, n, q) => `バナナが ${n(a, 'ほん')} あります。さるが ${n(b, 'ほん')} たべました。のこりは ${q('ほん')}？` },
    { e: 'apple', c: 'こ', big: 1, f: (a, b, n, q) => `おみせに りんごが ${n(a, 'こ')} あります。${n(b, 'こ')} うれました。のこりは ${q('こ')}？` },
    { e: 'penguin', c: 'わ', big: 1, f: (a, b, n, q) => `ペンギンが ${n(a, 'わ')} います。${n(b, 'わ')} うみに とびこみました。のこりは ${q('わ')}？` },
  ],
  diff: [
    { e: 'apple', c: 'こ', e2: 'pear', f: (a, b, n, q) => `りんごが ${n(a, 'こ')}、なしが ${n(b, 'こ')} あります。りんごは なしより ${q('こ')} おおい？` },
    { e: 'dog', c: 'ひき', e2: 'cat', f: (a, b, n, q) => `いぬが ${n(a, 'ひき')}、ねこが ${n(b, 'ひき')} います。いぬは ねこより ${q('ひき')} おおい？` },
    { e: 'car', c: 'だい', e2: 'bus', f: (a, b, n, q) => `くるまが ${n(a, 'だい')}、バスが ${n(b, 'だい')} あります。くるまは バスより ${q('だい')} おおい？` },
  ],
  mul: [
    { e: 'donut', c: 'こ', f: (a, b, n, q) => `ドーナツが 1はこに ${n(a, 'こ')}ずつ はいっています。${n(b, 'はこ')}では、ぜんぶで ${q('こ')}？` },
    { e: 'strawberry', c: 'こ', f: (a, b, n, q) => `ケーキ 1こに いちごを ${n(a, 'こ')}ずつ のせます。ケーキ ${n(b, 'こ')}では、いちごは ぜんぶで ${q('こ')}？` },
    { e: 'apple', c: 'こ', f: (a, b, n, q) => `りんごが 1ふくろに ${n(a, 'こ')}ずつ はいっています。${n(b, 'ふくろ')}では、ぜんぶで ${q('こ')}？` },
    { e: 'car', c: 'にん', each: 4, f: (a, b, n, q) => `くるま 1だいに ${n(a, 'にん')}ずつ のります。${n(b, 'だい')}では、みんなで ${q('にん')}？` },
    { e: 'octopus', c: 'ほん', each: 8, f: (a, b, n, q) => `たこの あしは ${n(a, 'ほん')}です。たこ ${n(b, 'ひき')}では、あしは ぜんぶで ${q('ほん')}？` },
    { e: 'beetle', c: 'ほん', each: 6, f: (a, b, n, q) => `かぶとむしの あしは ${n(a, 'ほん')}です。かぶとむし ${n(b, 'ひき')}では、あしは ぜんぶで ${q('ほん')}？` },
  ],
  div: [
    { e: 'strawberry', c: 'こ', f: (a, b, n, q) => `いちごが ${n(a, 'こ')} あります。${n(b, 'にん')}で おなじ かずずつ わけます。ひとりぶんは ${q('こ')}？` },
    { e: 'donut', c: 'こ', f: (a, b, n, q) => `ドーナツが ${n(a, 'こ')} あります。1はこに ${n(b, 'こ')}ずつ いれると、${q('はこ')} できる？` },
    { e: 'carrot', c: 'ほん', f: (a, b, n, q) => `にんじんが ${n(a, 'ほん')} あります。うさぎ ${n(b, 'ひき')}に おなじ かずずつ あげます。1ぴきぶんは ${q('ほん')}？` },
    { e: 'apple', c: 'こ', f: (a, b, n, q) => `りんごが ${n(a, 'こ')} あります。1ふくろに ${n(b, 'こ')}ずつ いれると、${q('ふくろ')} できる？` },
    { e: 'riceball', c: 'こ', f: (a, b, n, q) => `おにぎりが ${n(a, 'こ')} あります。${n(b, 'にん')}で おなじ かずずつ わけます。ひとりぶんは ${q('こ')}？` },
  ],
};
function storyQ(s, max) {
  const add = STORY.add.includes(s), lo = max > 20 ? 11 : 1;
  const a = add ? R(Math.max(2, lo), max - Math.max(2, lo)) : R(Math.max(3, lo + 5), max), b = add ? R(lo, max - a) : R(lo, a - 1), ans = add ? a + b : a - b;
  // かずが ちいさい ときは、かぞえて たしかめられる ように 絵を ならべる
  const pic = s.e2 ? (a <= 9 ? pairHTML(a, s.e, b, s.e2) : tagHTML([[s.e, cnt(a, s.c)], [s.e2, cnt(b, s.c)]]))
    : add ? (a <= 9 && b <= 9 ? pairHTML(a, s.e, b, s.e, '＋') : tagHTML([[s.e, cnt(a, s.c)], [s.e, cnt(b, s.c)]]))
      : a <= 15 ? itemsHTML(a, s.e, `k${b}`) : tagHTML([[s.e, cnt(a, s.c)]]);
  return Q('story', { html: pic, ...both((n, q) => s.f(a, b, n, q)), options: numOptions(ans, { min: 0, max: max + 10, extra: [add ? a - b : a + b] }), answer: ans, after: `${numEn(a)} ${add ? 'plus' : 'minus'} ${numEn(b)} is ${numEn(ans)}.`, explain: `${a} ${add ? '＋' : '−'} ${b} ＝ ${ans}` });
}

// レベルごとの もんだいの まぜかた（[作り方, おもさ]）
const PLAN = {
  1: [[() => GEN.count(10), 4], [() => GEN.compare(), 2], [() => GEN.shape(), 2], [() => GEN.next(10), 2], [() => GEN.clock('hour'), 2], [() => GEN.addPic(5), 1]],
  2: [[() => GEN.count(20), 2], [() => GEN.addPic(10), 3], [() => GEN.subPic(10), 3], [() => GEN.next(20), 1], [() => GEN.clock('half'), 2], [() => GEN.story(10), 2], [() => GEN.compare(), 1], [() => GEN.add(1, 5), 2]],
  3: [[() => GEN.add(1, 9), 2], [() => GEN.add(2, 9, true), 3], [() => GEN.sub(1, 10), 2], [() => GEN.sub(11, 18, true), 2], [() => GEN.tens(), 1], [() => GEN.seq(), 2], [() => GEN.clock('five'), 2], [() => GEN.money([1, 5, 10, 50, 100]), 2], [() => GEN.story(20), 2]],
  4: [[() => GEN.add(10, 99), 2], [() => GEN.sub(10, 99), 2], [() => GEN.mul(true), 2], [() => GEN.mul(false), 4], [() => GEN.clock('min'), 2], [() => GEN.later(), 1], [() => GEN.frac([2, 3, 4]), 2], [() => GEN.unit(4), 1], [() => GEN.money([10, 50, 100, 500]), 1], [() => GEN.story(99), 1], [() => GEN.storyMul(), 2]],
  5: [[() => GEN.div(false), 3], [() => GEN.div(true), 2], [() => GEN.mul2(), 2], [() => GEN.mul(false), 1], [() => GEN.fracAdd(), 2], [() => GEN.frac([2, 3, 4, 5, 6, 8]), 1], [() => GEN.later(), 2], [() => GEN.unit(5), 1], [() => GEN.add(100, 999), 1], [() => GEN.sub(100, 999), 1], [() => GEN.storyMul(), 1], [() => GEN.storyDiv(), 2]],
};
function pickPlan(level) {
  const plan = PLAN[level] || PLAN[1], total = plan.reduce((s, x) => s + x[1], 0);
  let r = Math.random() * total;
  for (const [fn, w] of plan) { r -= w; if (r <= 0) return fn; }
  return plan[0][0];
}
export function makeMathQuestion(level) {
  for (let i = 0; i < 20; i++) {
    const q = pickPlan(level)();
    if (q.options.length >= 3 && q.options.includes(q.answer) && new Set(q.options).size === q.options.length) { q.mlevel = level; return q; }
  }
  return GEN.count(10);
}
// 1回の さんすう（10もん）。ときどき ひとつ うえの レベルを まぜる（ちょっと むずかしい）
export function buildMathSession(level, n = 10) {
  const qs = [];
  const seen = new Set();
  let g = 0;
  while (qs.length < n && g++ < 200) {
    const challenge = level < 5 && Math.random() < 0.12;
    const q = makeMathQuestion(challenge ? level + 1 : level);
    const key = q.mtype + '|' + q.prompt.html;
    if (seen.has(key)) continue;
    seen.add(key);
    if (challenge) q.challenge = true;
    qs.push(q);
  }
  return qs;
}
// まちがえたら、おなじ しゅるいの べつの もんだい
export function mathRetry(q) {
  if (q.retryFn) return q.retryFn();   // パズルなど
  for (let i = 0; i < 30; i++) { const r = makeMathQuestion(q.mlevel || 1); if (r.mtype === q.mtype) { r.retry = true; return r; } }
  const r = makeMathQuestion(q.mlevel || 1); r.retry = true; return r;
}
export const MATH_TYPE_NAMES = {
  count: 'かぞえよう', compare: 'どっちが おおい？', shape: 'かたち', next: 'かずの じゅんばん', addPic: 'たしざん', subPic: 'ひきざん',
  add: 'たしざん', sub: 'ひきざん', tens: 'たしざん', seq: 'かずの ならび', clock: 'とけい', later: 'じかん', money: 'おかね',
  mul: 'かけざん', mul2: 'かけざん', div: 'わりざん', frac: 'ぶんすう', fracAdd: 'ぶんすうの けいさん', unit: 'たんい', story: 'おはなし もんだい',
};
