// まなモン バトルの おまけ もんだい：かんじ・りか しゃかい・しりとり・なぞなぞ
// おもな もんだいは EndoGame 本体の さんすう（math.js）・えいご（quiz.js）・パズル（puzzle.js）を つかう。これは 8もんに 1もん くらい
// レベルは さんすうと おなじ 5だんかい（1＝4さい … 3＝小1 … 5＝小3）。絵は かげあて と おなじ（cards/shadow/<id>.png）
import { SHADOW_ITEMS } from './shadowItems.js';

const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const NAME = { ...Object.fromEntries(SHADOW_ITEMS.map(x => [x.id, x.n])), clock: 'とけい', moon: 'つき' };
const img = id => `<img class="m-i" src="cards/shadow/${id}.png" alt="" draggable="false">`;
export const MIX_NAMES = { first: 'さいしょの もじ', riddle: 'なぞなぞ', shiri: 'しりとり', kanji: 'かんじ', know: 'りか・しゃかい' };
const ICON = { first: '💬', riddle: '💡', shiri: '💬', kanji: '✏️', know: '🌏' };

// right・wrongs：こたえの なかみ。pics＝こたえが 絵（id）。say を かかないと text を よむ
function Q(kind, { text = '', html = '', right, wrongs, pics = false, say, explain, slow = false }) {
  const all = shuffle([right, ...wrongs]);
  return {
    mix: true, mtype: kind, label: `${ICON[kind]} ${MIX_NAMES[kind]}`, slow, pics,
    prompt: { text, html }, options: all.map(x => 'txt:' + x), optHTML: pics ? all.map(img) : null,
    answer: 'txt:' + right, say: say || [{ t: text, l: 'ja' }], explain: explain || (pics ? NAME[right] : right),
  };
}
const word = (w, cls = '') => `<span class="m-big ${cls}">${w}</span>`;
const ask = t => `<span class="m-ask">${t}</span>`;
const one = id => `<div class="m-items solo">${img(id)}</div>`;

// ---------- ことば ----------
// なまえが ひとつに きまる 絵だけ
const WORDS = ['dog', 'cat', 'elephant', 'giraffe', 'horse', 'cow', 'pig', 'sheep', 'camel', 'monkey', 'gorilla', 'zebra', 'crocodile', 'turtle', 'snake', 'deer', 'mouse', 'tiger', 'lion', 'bear', 'panda', 'koala', 'fox', 'rabbit', 'kangaroo', 'squirrel', 'frog', 'chicken', 'owl', 'penguin', 'flamingo', 'bee', 'ladybug', 'ant', 'snail', 'beetle',
  'whale', 'dolphin', 'octopus', 'squid', 'crab', 'jellyfish', 'car', 'bus', 'ambulance', 'bicycle', 'shinkansen', 'airplane', 'rocket', 'trex', 'apple', 'banana', 'grapes', 'strawberry', 'watermelon', 'pineapple', 'carrot', 'mushroom', 'donut', 'riceball', 'cherries', 'eggplant', 'scissors', 'key', 'umbrella', 'guitar', 'glasses', 'shoe', 'cactus', 'sunflower', 'star'];
const SMALL = { ゃ: 'や', ゅ: 'ゆ', ょ: 'よ', っ: 'つ', ぁ: 'あ', ぃ: 'い', ぅ: 'う', ぇ: 'え', ぉ: 'お' };
const DAKU = 'がかぎきぐくげけごこざさじしずすぜせぞそだたぢちづつでてどとばはびひぶふべへぼほぱはぴひぷふぺへぽほ';
const hira = s => [...s].map(c => c >= 'ァ' && c <= 'ヶ' ? String.fromCharCode(c.charCodeAt(0) - 96) : c).join('');
const plain = c => { const i = DAKU.indexOf(c); return i >= 0 && i % 2 === 0 ? DAKU[i + 1] : c; };   // だくてんを とる（か と が を まぜて ださない）
const head = id => hira(NAME[id])[0];
const tail = id => { const c = hira(NAME[id]).slice(-1); return SMALL[c] || c; };
// しりとりの できる 組：[絵, つぎに くる 絵の ならび]
const CHAIN = WORDS.map(a => [a, WORDS.filter(x => x !== a && head(x) === tail(a))]).filter(x => x[1].length);

// なぞなぞ（こたえは 絵）：[もんだい, こたえ, まちがい 3つ]
const RIDDLE = {
  1: [
    ['はなが とても ながい どうぶつは？', 'elephant', 'bear', 'rabbit', 'cow'], ['くびが とても ながい どうぶつは？', 'giraffe', 'pig', 'koala', 'dog'], ['みみが ながくて ぴょんぴょん はねるのは？', 'rabbit', 'cow', 'turtle', 'bear'],
    ['ワンワンと なく どうぶつは？', 'dog', 'cat', 'cow', 'pig'], ['ニャーと なく どうぶつは？', 'cat', 'dog', 'horse', 'sheep'], ['あめの ひに つかう ものは？', 'umbrella', 'glasses', 'key', 'guitar'], ['かじを けす くるまは？', 'firetruck', 'bus', 'ambulance', 'police'], ['そらを とぶ のりものは？', 'airplane', 'bus', 'bicycle', 'car'],
  ],
  2: [
    ['しろと くろの しましまの どうぶつは？', 'zebra', 'lion', 'koala', 'fox'], ['はなの みつを あつめて はちみつを つくるのは？', 'bee', 'ant', 'ladybug', 'beetle'], ['からを せおって ゆっくり うごくのは？', 'snail', 'bee', 'frog', 'butterfly'], ['けがを した ひとを びょういんへ はこぶ くるまは？', 'ambulance', 'firetruck', 'bus', 'police'],
    ['おたまじゃくしが おおきく なると？', 'frog', 'fish', 'turtle', 'duck'], ['ささを たべる しろと くろの どうぶつは？', 'panda', 'lion', 'monkey', 'elephant'], ['とべないけど およぐのが じょうずな とりは？', 'penguin', 'owl', 'eagle', 'parrot'], ['ドアを あける ときに つかうのは？', 'key', 'guitar', 'glasses', 'umbrella'], ['かみを チョキチョキ きる ものは？', 'scissors', 'key', 'clock', 'shoe'],
  ],
  3: [
    ['おなかの ふくろで あかちゃんを そだてるのは？', 'kangaroo', 'horse', 'lion', 'monkey'], ['せなかに こぶが ある どうぶつは？', 'camel', 'horse', 'pig', 'giraffe'], ['あしが 8ほん ある うみの いきものは？', 'octopus', 'dolphin', 'fish', 'whale'], ['よるに おきて ホーホーと なく とりは？', 'owl', 'chicken', 'penguin', 'duck'],
    ['あおむしが おおきく なると？', 'butterfly', 'ladybug', 'bee', 'snail'], ['ひによって かたちが かわって みえるのは？', 'moon', 'star', 'airplane', 'rocket'], ['よこに あるくのが とくいなのは？', 'crab', 'fish', 'whale', 'dolphin'],
  ],
};

// ものしり クイズ：[もんだい, こたえ, まちがい 3つ]
const KNOW = {
  3: [
    ['げつようびの つぎの ひは？', 'かようび', 'きんようび', 'どようび', 'もくようび'], ['すいようびの まえの ひは？', 'かようび', 'もくようび', 'にちようび', 'どようび'], ['みずを ひやして こおらせると なにに なる？', 'こおり', 'ゆげ', 'すな', 'あわ'], ['あさがおの はなが ひらくのは いつ？', 'あさ', 'ひるすぎ', 'ゆうがた', 'よる'],
    ['あおと きいろの えのぐを まぜると？', 'みどり', 'ピンク', 'オレンジ', 'くろ'], ['あかと しろの えのぐを まぜると？', 'ピンク', 'みどり', 'むらさき', 'ちゃいろ'], ['セミの ようちゅうが いるのは どこ？', 'つちの なか', 'みずの なか', 'はなの なか', 'くもの うえ'], ['おたまじゃくしに さきに はえるのは？', 'うしろあし', 'まえあし', 'はね', 'ひげ'],
    ['ダンゴムシの あしは なんぼん？', '14ほん', '6ぽん', '8ほん', '10ぽん'], ['くさや はなが そだつのに いる ものは？', 'みずと ひかり', 'あめと チョコ', 'いしと すな', 'かみと のり'], ['かげが できるのは どんな とき？', 'ひかりが あたる とき', 'まっくらな とき', 'おとが する とき', 'かぜが ふく とき'], ['1にちは なんじかん？', '24じかん', '12じかん', '10じかん', '60じかん'],
  ],
  4: [
    ['とうふは なにから できている？', 'だいず', 'こめ', 'こむぎ', 'とうもろこし'], ['パンは おもに なにから できている？', 'こむぎこ', 'だいず', 'さつまいも', 'にんじん'], ['たいようが のぼるのは どちら？', 'ひがし', 'にし', 'きた', 'みなみ'], ['たいようが しずむのは どちら？', 'にし', 'ひがし', 'きた', 'みなみ'],
    ['にほんで いちばん たかい やまは？', 'ふじさん', 'たかおさん', 'あさまやま', 'あそさん'], ['にほんの しゅとは？', 'とうきょう', 'おおさか', 'きょうと', 'なごや'], ['きゅうきゅうしゃを よぶ でんわばんごうは？', '119', '110', '117', '100'], ['けいさつを よぶ でんわばんごうは？', '110', '119', '117', '177'],
    ['さかなは からだの どこで いきを する？', 'えら', 'ひれ', 'しっぽ', 'うろこ'], ['せかいで いちばん おおきい どうぶつは？', 'シロナガスクジラ', 'アフリカゾウ', 'キリン', 'ホッキョクグマ'], ['1ねんは なんかげつ？', '12かげつ', '10かげつ', '7かげつ', '24かげつ'], ['たまごから うまれるのは どれ？', 'ペンギン', 'いぬ', 'うさぎ', 'くじら'],
    ['あかと あおの えのぐを まぜると？', 'むらさき', 'みどり', 'きいろ', 'しろ'], ['あかと きいろの えのぐを まぜると？', 'オレンジ', 'むらさき', 'みどり', 'あお'], ['カブトムシが すきな たべものは？', 'きの しる', 'さかな', 'おにく', 'ごはん'],
  ],
  5: [
    ['こんちゅうの あしは なんぼん？', '6ぽん', '4ほん', '8ほん', '10ぽん'], ['すを はる「クモ」の あしは なんぼん？', '8ほん', '6ぽん', '4ほん', '10ぽん'], ['じしゃくに くっつくのは どれ？', 'てつの くぎ', 'わゴム', 'わりばし', 'ガラスの コップ'], ['でんきを とおすのは どれ？', 'アルミホイル', 'わゴム', 'わりばし', 'ガラスの コップ'],
    ['かげは たいようの どちらがわに できる？', 'はんたいがわ', 'おなじ がわ', 'いつも みぎがわ', 'いつも ひだりがわ'], ['ちずで うえに なる ことが おおい ほうがくは？', 'きた', 'みなみ', 'ひがし', 'にし'], ['にほんで いちばん ながい かわは？', 'しなのがわ', 'とねがわ', 'いしかりがわ', 'よどがわ'], ['にほんで いちばん おおきい みずうみは？', 'びわこ', 'かすみがうら', 'サロマこ', 'はまなこ'],
    ['とどうふけんは ぜんぶで いくつ？', '47', '43', '50', '37'], ['ちきゅうの まわりを まわって いるのは？', 'つき', 'たいよう', 'かせい', 'きんせい'], ['おとが でて いる とき、ものは どう なって いる？', 'ふるえて いる', 'こおって いる', 'とけて いる', 'ひかって いる'], ['アサガオの たねから さいしょに でる はっぱは？', 'ふたば', 'おちば', 'もみじ', 'まつば'],
    ['こんちゅうは どれ？', 'アリ', 'クモ', 'ダンゴムシ', 'カタツムリ'], ['モンシロチョウの ようちゅうが たべるのは？', 'キャベツの は', 'さかな', 'きの しる', 'ごはん'], ['てがみを だす ときに はる ものは？', 'きって', 'おりがみ', 'ばんそうこう', 'おさつ'],
  ],
};

// かんじ（3＝1年生、4＝2年生、5＝3年生で ならう かんじ）
const KANJI = {
  3: '山やま 川かわ 木き 森もり 林はやし 花はな 犬いぬ 虫むし 貝かい 石いし 空そら 雨あめ 月つき 火ひ 水みず 目め 耳みみ 口くち 手て 足あし 人ひと 男おとこ 女おんな 車くるま 本ほん 町まち 村むら 糸いと 竹たけ 草くさ 音おと 赤あか 青あお 白しろ 右みぎ 左ひだり 上うえ 下した 中なか 田た',
  4: '海うみ 雪ゆき 雲くも 風かぜ 星ほし 春はる 夏なつ 秋あき 冬ふゆ 朝あさ 昼ひる 夜よる 鳥とり 魚さかな 馬うま 牛うし 父ちち 母はは 兄あに 姉あね 弟おとうと 妹いもうと 友とも 頭あたま 顔かお 首くび 毛け 肉にく 米こめ 麦むぎ 茶ちゃ 店みせ 家いえ 寺てら 船ふね 道みち 池いけ 谷たに 岩いわ 光ひかり 声こえ 歌うた 絵え 紙かみ 色いろ 黒くろ 東ひがし 西にし 南みなみ 北きた 心こころ 体からだ',
  5: '橋はし 港みなと 島しま 湖みずうみ 葉は 根ね 鼻はな 血ち 指ゆび 皿さら 箱はこ 薬くすり 油あぶら 炭すみ 氷こおり 波なみ 坂さか 畑はたけ 庭にわ 宿やど 旅たび 昔むかし 緑みどり 鉄てつ 笛ふえ 羊ひつじ 豆まめ 実み 駅えき',
};
for (const k in KANJI) KANJI[k] = KANJI[k].split(' ').map(s => [s[0], s.slice(1)]);
const lv35 = lv => Math.max(3, Math.min(5, lv));

const GEN = {
  first() {
    const a = pick(WORDS), c = head(a);
    const w = shuffle(WORDS.filter(x => plain(head(x)) !== plain(c))).slice(0, 3);
    return Q('first', { text: `「${c}」で はじまるのは どれ？`, html: word(c), right: a, wrongs: w, pics: true });
  },
  shiri() {
    const [a, next] = pick(CHAIN), right = pick(next), t = tail(a);
    const w = shuffle(WORDS.filter(x => x !== a && plain(head(x)) !== plain(t))).slice(0, 3);
    return Q('shiri', { text: `しりとり「${NAME[a]}」の つぎは どれ？`, html: one(a), right, wrongs: w, pics: true, explain: `${NAME[a]} → ${NAME[right]}` });
  },
  riddle(lv) {
    const r = pick(RIDDLE[Math.min(3, lv)]);
    return Q('riddle', { html: ask(r[0]), right: r[1], wrongs: r.slice(2), pics: true, slow: true, say: [{ t: r[0], l: 'ja' }] });
  },
  know(lv) {
    const r = pick(KNOW[lv35(lv)]);
    return Q('know', { html: ask(r[0]), right: r[1], wrongs: r.slice(2), slow: true, say: [{ t: r[0], l: 'ja' }] });
  },
  kanji(lv) {
    const [a, ...r] = shuffle(KANJI[lv35(lv)]), w = r.slice(0, 3), explain = `${a[0]} ＝ ${a[1]}`;
    if (lv >= 4 && Math.random() < .4) return Q('kanji', { text: 'かんじで かくと どれ？', html: word(a[1]), right: a[0], wrongs: w.map(x => x[0]), explain, say: [{ t: `「${a[1]}」の漢字は、どれかな？`, l: 'ja' }] });
    return Q('kanji', { text: 'この かんじは なんと よむ？', html: word(a[0]), right: a[1], wrongs: w.map(x => x[1]), explain });
  },
};

// レベルごとの まぜかた（[しゅるい, おもさ]）
const PLAN = {
  1: [['first', 2], ['riddle', 2]],
  2: [['shiri', 3], ['riddle', 2], ['first', 1]],
  3: [['kanji', 4], ['know', 3], ['shiri', 1], ['riddle', 1]],
  4: [['kanji', 4], ['know', 3]],
  5: [['kanji', 4], ['know', 3]],
};
const recent = [];   // さいきん だした もんだいは しばらく ださない
let lastKind = '';
export function makeMixQuestion(level) {
  const bag = (PLAN[level] || PLAN[1]).flatMap(([k, w]) => Array(w).fill(k));
  let q;
  for (let i = 0; i < 40; i++) {
    const k = pick(bag);
    if (k === lastKind && i < 20) continue;
    q = GEN[k](level);
    const key = q.mtype + '|' + q.prompt.html;
    if (new Set(q.options).size !== 4 || recent.includes(key)) continue;
    recent.push(key); if (recent.length > 16) recent.shift();
    lastKind = k; break;
  }
  q.mlevel = level;
  return q;
}
