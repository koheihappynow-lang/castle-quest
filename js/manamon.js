// まなモンの オリジナル クリーチャーの データと 絵（SVG を その場で かく。画像ファイルは つかわない）
// 絵は 正面〜すこし左むき。みかた（したがわ）は 左右を はんてんして 右むきに する

export const TYPES = {
  fire: { ja: 'ほのお', icon: '🔥', col: '#ff6b3d', move: 'ぼうぼう パンチ' },
  water: { ja: 'みず', icon: '💧', col: '#3d9bff', move: 'じゃぶじゃぶ シャワー' },
  grass: { ja: 'くさ', icon: '🍃', col: '#3fbf5a', move: 'はっぱ シュート' },
  elec: { ja: 'でんき', icon: '⚡', col: '#e8b800', move: 'ビリビリ ビーム' },
  rock: { ja: 'いわ', icon: '🪨', col: '#9c8a74', move: 'ゴロゴロ タックル' },
};
// つよい あいて（こうかばつぐん）
const STRONG = { fire: ['grass'], water: ['fire', 'rock'], grass: ['water', 'rock'], elec: ['water'], rock: ['fire', 'elec'] };
export function typeMult(a, d) { if (STRONG[a].includes(d)) return 1.5; if (STRONG[d].includes(a)) return 0.7; return 1; }

// body: blob（まるい）/ dino（2ほんあし）/ quad（4ほんあし）/ bird（とり）/ bug（むし）
// hp・atk は レベル1の つよさ
export const CREATURES = [
  { id: 1, name: 'モエッチ', type: 'fire', body: 'quad', c1: '#ff8a4c', c2: '#ffe3b0', tail: 'curl', special: 'topflame', eye: 'round', hp: 60, atk: 17, about: 'えりの ひだが だんろの ように あたたかい。さむい ひは みんなが あつまる。' },
  { id: 2, name: 'チャプル', type: 'water', body: 'blob', c1: '#5ab8ff', c2: '#e2f5ff', ears: 'fin', tail: 'fin', eye: 'round', hp: 66, atk: 15, about: 'みずたまりが だいすき。うれしいと あたまから みずを ピュッと だす。' },
  { id: 3, name: 'メブリン', type: 'grass', body: 'quad', c1: '#86d65f', c2: '#efffdc', ears: 'bunny', tail: 'fluffy', special: 'sprout', eye: 'round', hp: 62, atk: 16, about: 'えだの つのに はるに なると ちいさな はなが さく。' },
  { id: 4, name: 'ゴロタ', type: 'rock', body: 'blob', c1: '#b3a38c', c2: '#ebdfcd', pattern: 'spots', horn: 1, eye: 'happy', hp: 72, atk: 14, about: 'ころがって いどうする。ころびすぎて めが まわる ことも。' },
  { id: 5, name: 'ピリコ', type: 'elec', body: 'bird', c1: '#ffd93b', c2: '#fff7cc', special: 'boltcrest', eye: 'round', hp: 60, atk: 18, about: 'はねを パタパタすると せいでんきで ふわふわに ふくらむ。' },

  { id: 6, name: 'モリモグ', type: 'grass', body: 'quad', c1: '#9a7452', c2: '#f4ddbf', ears: 'round', special: 'leafhat', nose: '#ff8fa3', eye: 'happy', hp: 66, atk: 15, about: 'はっぱの ぼうしで ひなたぼっこ。つちの なかに おうちが ある。' },
  { id: 7, name: 'ツンツン', type: 'grass', body: 'blob', c1: '#4fae5c', c2: '#f6e8c8', spikes: true, special: 'flower', eye: 'round', hp: 64, atk: 17, about: 'せなかの トゲは じつは やわらかい。おはなの かおりが する。' },
  { id: 8, name: 'アワポン', type: 'water', body: 'bird', c1: '#8fd3ff', c2: '#ffffff', special: 'bubbles', eye: 'round', hp: 62, atk: 16, about: 'くちばしから シャボンだまを だして あそぶ。' },
  { id: 9, name: 'ヒノコモリ', type: 'fire', body: 'bird', c1: '#e8553e', c2: '#ffd08f', wings: 'bat', ears: 'cat', eye: 'sharp', hp: 58, atk: 19, about: 'よるの もりを とぶ。はねの さきが ほんのり あかく ひかる。' },
  { id: 10, name: 'ドッシン', type: 'rock', body: 'dino', c1: '#958a7b', c2: '#dcd2c4', spikes: true, tail: 'club', horn: 1, eye: 'sharp', hp: 78, atk: 16, about: 'あるくと じめんが ドッシン ゆれる。もりの ぬし。' },

  { id: 11, name: 'ザブン', type: 'water', body: 'dino', c1: '#2f86d6', c2: '#c4e8ff', ears: 'fin', spikes: true, tail: 'fin', eye: 'sharp', hp: 76, atk: 18, about: 'みずうみの ぬし。おおきな なみを おこして およぐ。' },
  { id: 12, name: 'シズッピ', type: 'water', body: 'bug', c1: '#4ccbd6', c2: '#e6fbff', special: 'dropantenna', pattern: 'spots', eye: 'round', hp: 60, atk: 17, about: 'あさつゆを あつめて のむ。しょっかくの しずくは おちない。' },
  { id: 13, name: 'カミナリス', type: 'elec', body: 'quad', c1: '#f2b233', c2: '#fff2cc', ears: 'cat', tail: 'bolt', pattern: 'stripes', eye: 'sharp', hp: 60, atk: 19, about: 'きの うえを イナズマの ように はしる。しっぽが ひらいしん。' },
  { id: 14, name: 'ボルボル', type: 'elec', body: 'blob', c1: '#8a7cff', c2: '#e9e4ff', special: 'boltantenna', pattern: 'stripes', eye: 'round', hp: 66, atk: 17, about: 'でんきの たまを ころがして あそぶ。さわると ちょっと しびれる。' },
  { id: 15, name: 'ナミノコ', type: 'water', body: 'quad', c1: '#6fc6a8', c2: '#f3f0c8', special: 'shell', c3: '#3f8fd8', eye: 'happy', hp: 74, atk: 15, about: 'こうらの なかに うみの おとが きこえる。' },

  { id: 16, name: 'マグモチ', type: 'fire', body: 'blob', c1: '#ff6a3d', c2: '#ffd166', pattern: 'magma', special: 'topflame', eye: 'happy', hp: 72, atk: 17, about: 'おもちの ように のびる。あつあつ なので さわる ときは ちゅうい。' },
  { id: 17, name: 'ホムラコン', type: 'fire', body: 'quad', c1: '#ff9a3c', c2: '#fff0d8', ears: 'cat', tail: 'flame', special: 'mane', eye: 'sharp', hp: 66, atk: 20, about: 'たてがみが ほのおで できている。はしると ひのこが まう。' },
  { id: 18, name: 'イワトカゲ', type: 'rock', body: 'dino', c1: '#a68a64', c2: '#eedfc2', spikes: true, tail: 'curl', eye: 'sharp', hp: 76, atk: 18, about: 'いわに ばけて かくれるのが とくい。' },
  { id: 19, name: 'スパークル', type: 'elec', body: 'dino', c1: '#3a4a86', c2: '#ffe46b', spikes: true, spikeCol: '#ffe14d', tail: 'bolt', eye: 'sharp', hp: 74, atk: 21, about: 'かざんの ぬし。せなかの ギザギザから かみなりを だす。' },
  { id: 20, name: 'ハナビー', type: 'fire', body: 'bug', c1: '#ffcc33', c2: '#ff6b45', wings: 'fairy', pattern: 'stripes', special: 'antenna', eye: 'round', hp: 62, atk: 19, about: 'はねを ふるわせると ちいさな はなびが あがる。' },

  { id: 21, name: 'フワリン', type: 'grass', body: 'blob', c1: '#fff3b8', c2: '#ffffff', special: 'fluff', eye: 'happy', cheek: '#ffb3c7', hp: 70, atk: 17, about: 'わたげに のって そらを ただよう。かぜの ひは たのしそう。' },
  { id: 22, name: 'ライジン', type: 'elec', body: 'bird', c1: '#2c3e8c', c2: '#ffe14d', wings: 'feather', special: 'boltcrest', eye: 'sharp', hp: 76, atk: 22, about: 'くもの うえの ぬし。はばたくと かみなりが なる。' },
  { id: 23, name: 'ツララ', type: 'water', body: 'quad', c1: '#bfe9ff', c2: '#ffffff', horn: 2, hornCol: '#e8fbff', spikes: true, spikeCol: '#e8fbff', tail: 'fluffy', eye: 'round', hp: 70, atk: 19, about: 'いきを ふくと こおりの けっしょうが キラキラ まう。' },
  { id: 24, name: 'ガンセキ', type: 'rock', body: 'quad', c1: '#77716c', c2: '#c4bab0', horn: 2, spikes: true, special: 'gem', c3: '#ff5d8f', eye: 'sharp', hp: 84, atk: 18, about: 'ひたいの ほうせきは なかまを まもる おまもり。' },
  { id: 25, name: 'カサポコ', type: 'grass', body: 'blob', c1: '#f5e2c0', c2: '#fffaf0', special: 'cap', c3: '#e8443a', eye: 'round', hp: 72, atk: 18, about: 'かさを ふると ふしぎな こなが でる。いい ゆめが みられる。' },

  { id: 26, name: 'ドラゴエン', type: 'fire', body: 'dino', c1: '#e23b2e', c2: '#ffd27a', wings: 'bat', horn: 2, tail: 'flame', eye: 'sharp', hp: 82, atk: 22, about: 'りゅうの たにの ほのおの りゅう。こころは やさしい。' },
  { id: 27, name: 'アクアドラ', type: 'water', body: 'dino', c1: '#2357c9', c2: '#a8e4ff', wings: 'fin', horn: 2, tail: 'fin', eye: 'sharp', hp: 86, atk: 21, about: 'たきを のぼって りゅうに なった と いわれる。' },
  { id: 28, name: 'リーフドラ', type: 'grass', body: 'dino', c1: '#2f9e57', c2: '#e0ffd0', wings: 'leaf', horn: 2, tail: 'leaf', special: 'flower', eye: 'sharp', hp: 84, atk: 21, about: 'あるいた あとに はなが さく。もりを まもる りゅう。' },
  { id: 29, name: 'ゴロドラ', type: 'rock', body: 'dino', c1: '#7d6b58', c2: '#e0cdb0', horn: 2, spikes: true, tail: 'club', special: 'gem', c3: '#3fd0c9', eye: 'sharp', hp: 92, atk: 20, about: 'やまの ように おおきな りゅう。ねむると 100ねん おきない。' },
  { id: 30, name: 'キングボルト', type: 'elec', body: 'dino', c1: '#ffd23f', c2: '#fff7d6', wings: 'feather', horn: 1, tail: 'bolt', special: 'crown', pattern: 'stripes', eye: 'sharp', hp: 96, atk: 24, about: 'でんせつの りゅう。きんいろの かみなりを あやつる。' },

  // 31〜36：ChatGPT の 絵から うまれた なかま（絵の ファイルだけ。SVG は ない）
  { id: 31, name: 'メラメエ', type: 'fire', hp: 66, atk: 19, about: 'つのの さきが マグマの ように あつい。さむい よるは ランプの かわりに なる。' },
  { id: 32, name: 'フリラシ', type: 'water', hp: 72, atk: 16, about: 'みずで できた えりかざりが じまん。およぐと ふわりと ひろがる。' },
  { id: 33, name: 'クロバニー', type: 'grass', hp: 60, atk: 16, about: 'しっぽは よつばの クローバー。みつけると いいことが あるかも。' },
  { id: 34, name: 'キラガメ', type: 'rock', hp: 82, atk: 16, about: 'こうらの すいしょうは まいとし すこしずつ おおきく なる。' },
  { id: 35, name: 'ビリホー', type: 'elec', hp: 62, atk: 18, about: 'はねの さきから でんきを だして よるの もりを てらす。' },
  { id: 36, name: 'シモフワ', type: 'water', hp: 68, atk: 20, about: 'しっぽを ふると こなゆきが まう。むねの けっしょうは とけない。' },

  // 37〜72：あたらしい 6つの ちずの なかま（絵の ファイルだけ）
  { id: 37, name: 'サボミン', type: 'grass', hp: 70, atk: 19, about: 'あたまの はなは あめの あとに さく。トゲは くすぐったい だけ。' },
  { id: 38, name: 'スナモコ', type: 'rock', hp: 74, atk: 18, about: 'おおきな みみで とおくの オアシスの おとを きく。' },
  { id: 39, name: 'ラクポット', type: 'water', hp: 78, atk: 17, about: 'せなかの みずを みんなに わけて くれる。ちゃぷちゃぷ おとが する。' },
  { id: 40, name: 'コロサン', type: 'fire', hp: 70, atk: 21, about: 'ちいさな おひさまを ころがして あさを つれて くる。' },
  { id: 41, name: 'チリビリ', type: 'elec', hp: 68, atk: 21, about: 'うれしいと しっぽの すずを チリンと ならす。' },
  { id: 42, name: 'スナオウ', type: 'rock', hp: 88, atk: 22, about: 'さばくの ぬし。たてがみは かぜが けずって つくった。' },
  { id: 43, name: 'ハナオン', type: 'grass', hp: 72, atk: 20, about: 'きぶんで はなの いろが かわる。かくれんぼが とくい。' },
  { id: 44, name: 'クチバッチ', type: 'elec', hp: 70, atk: 22, about: 'くちばしから でる ビリビリで きょくを えんそうする。' },
  { id: 45, name: 'コケノン', type: 'rock', hp: 84, atk: 18, about: '1にちに 3ぽしか あるかない。せなかに おはなばたけが ある。' },
  { id: 46, name: 'アマガサ', type: 'water', hp: 74, atk: 20, about: 'みずの かさで あめの うたを うたう。' },
  { id: 47, name: 'ポカレッサ', type: 'fire', hp: 74, atk: 21, about: 'しっぽの あかりで よるの ジャングルを あんない する。' },
  { id: 48, name: 'ジャガルド', type: 'grass', hp: 88, atk: 23, about: 'ジャングルの ぬし。はっぱの もようで すがたを かくす。' },
  { id: 49, name: 'モチアザ', type: 'water', hp: 78, atk: 19, about: 'おもちみたいに もちもち。こおりの うえを つるつる すべる。' },
  { id: 50, name: 'シロモコ', type: 'rock', hp: 84, atk: 20, about: 'こおりの グローブで ゆきだるまを つくるのが だいすき。' },
  { id: 51, name: 'オーロラン', type: 'elec', hp: 74, atk: 23, about: 'つのから オーロラを だして よぞらを かざる。' },
  { id: 52, name: 'ポカギツ', type: 'fire', hp: 74, atk: 22, about: 'おなかが ぽかぽか。さむい ひは みんなが くっつく。' },
  { id: 53, name: 'モミンガ', type: 'grass', hp: 72, atk: 22, about: 'モミの はっぱの はねで きから きへ とぶ。' },
  { id: 54, name: 'ヒョウガオー', type: 'water', hp: 92, atk: 23, about: 'こおりの くにの ぬし。あるくと ゆきが キラキラ まう。' },
  { id: 55, name: 'ユデダコン', type: 'fire', hp: 76, atk: 22, about: 'あたまから ゆげを シュッシュ。おふろが だいすき。' },
  { id: 56, name: 'タツビリ', type: 'elec', hp: 72, atk: 24, about: 'くらい うみの そこを ネオンの ひかりで てらす。' },
  { id: 57, name: 'キラヤド', type: 'rock', hp: 88, atk: 20, about: 'せなかの おしろは じぶんで みがいて ピカピカに して いる。' },
  { id: 58, name: 'ワカナティ', type: 'grass', hp: 82, atk: 21, about: 'かいそうの マントで ゆらゆら おひるね する。' },
  { id: 59, name: 'ホシルカ', type: 'water', hp: 76, atk: 23, about: 'みずの わを くぐると からだの ほしが ひかる。' },
  { id: 60, name: 'シンカイオー', type: 'water', hp: 96, atk: 23, about: 'ふかい うみの ぬし。せなかの おしろに ちいさな さかなが すむ。' },
  { id: 61, name: 'ツキハム', type: 'rock', hp: 86, atk: 21, about: 'つきの かけらを だいて ねる。ちょっと ずつ かじって いる らしい。' },
  { id: 62, name: 'ホウキテン', type: 'fire', hp: 76, atk: 24, about: 'ながれぼしの ように はしる。しっぽに おねがい しよう。' },
  { id: 63, name: 'プラネコ', type: 'elec', hp: 76, atk: 24, about: 'からだの まわりの わっかに のって あそぶ。' },
  { id: 64, name: 'ユメガ', type: 'grass', hp: 78, atk: 22, about: 'よるに ひらく はなの はね。いい ゆめを はこんで くる。' },
  { id: 65, name: 'ギンガモ', type: 'water', hp: 80, atk: 22, about: 'つばさを ひろげると あまのがわが みえる。' },
  { id: 66, name: 'テンバリオ', type: 'elec', hp: 94, atk: 25, about: 'ほしぞらの ぬし。ほしと ほしを つないで みちを つくる。' },
  { id: 67, name: 'ヒヨドラ', type: 'fire', hp: 80, atk: 24, about: 'りっぱな きしに なるのが ゆめ。かぶとは まだ ブカブカ。' },
  { id: 68, name: 'サクラドラ', type: 'grass', hp: 88, atk: 24, about: 'はるを つれて くる りゅう。とぶと はなびらが まう。' },
  { id: 69, name: 'クリスドラ', type: 'rock', hp: 98, atk: 23, about: 'からだの すいしょうに にじが うつる。' },
  { id: 70, name: 'フブキドラ', type: 'water', hp: 92, atk: 25, about: 'はばたくと ふぶきが おきる。ほんとうは さびしがりや。' },
  { id: 71, name: 'イカズドラ', type: 'elec', hp: 90, atk: 27, about: 'くろい くもを まとう りゅう。かみなりより はやく とぶ。' },
  { id: 72, name: 'テンリュウオー', type: 'fire', hp: 108, atk: 28, about: 'りゅうの しろの おう。6まいの つばさで あさひを よぶ。' },

  // 73〜124：6つの ちずの ついかと、おかしの くに・きょうりゅうの しま
  { id: 73, name: 'アチドリ', type: 'fire', hp: 70, atk: 21, about: 'はしると しっぽの はねが あかく もえて みえる。さばくで いちばん はやい。' },
  { id: 74, name: 'ピョンズク', type: 'water', hp: 68, atk: 20, about: 'しっぽの しずくは ぜったいに こぼさない。ひとっとびで 5メートル！' },
  { id: 75, name: 'アロダチ', type: 'grass', hp: 74, atk: 19, about: 'はっぱの はねは ひんやり。けがを した なかまに わけて くれる。' },
  { id: 76, name: 'デンサソ', type: 'elec', hp: 72, atk: 21, about: 'しっぽの あかりで よみちを てらす。さしたり しないよ。' },
  { id: 77, name: 'ピラモグ', type: 'rock', hp: 80, atk: 18, about: 'せなかの ピラミッドは まいにち ちょっとずつ ふえる。' },
  { id: 78, name: 'ヒクイドン', type: 'fire', hp: 78, atk: 21, about: 'あたまの とさかは おこると まっかに ひかる。キックが とくい。' },
  { id: 79, name: 'カバプール', type: 'water', hp: 84, atk: 18, about: 'せなかの プールで ことりが みずあびを する。' },
  { id: 80, name: 'バナッキー', type: 'grass', hp: 72, atk: 21, about: 'バナナの かんむりは ごちそう。なかまに 1ぽんずつ くばる。' },
  { id: 81, name: 'ホタロン', type: 'elec', hp: 70, atk: 22, about: 'おしりの ひかりで なかまと おはなしを する。' },
  { id: 82, name: 'アリクイシ', type: 'rock', hp: 82, atk: 19, about: 'ながい はなで いせきの あなを しらべる たんけんか。' },
  { id: 83, name: 'ホットケン', type: 'fire', hp: 76, atk: 20, about: 'おなかが すくと あまい においが する。あたまの バターは とけない。' },
  { id: 84, name: 'ポップコケ', type: 'fire', hp: 74, atk: 22, about: 'びっくりすると ポンポン はじける。' },
  { id: 85, name: 'ゼリンコ', type: 'water', hp: 82, atk: 18, about: 'からの なかの フルーツは きせつで かわる。' },
  { id: 86, name: 'アイスカン', type: 'water', hp: 78, atk: 20, about: 'おなかの ふくろは いつも つめたい。アイスを はこぶ めいじん。' },
  { id: 87, name: 'マッチャラ', type: 'grass', hp: 80, atk: 20, about: 'おちゃの はっぱが だいすき。のむと ねむく なくなる。' },
  { id: 88, name: 'イチゴブー', type: 'grass', hp: 78, atk: 21, about: 'はしると いちごの いい においが ひろがる。' },
  { id: 89, name: 'アメドリ', type: 'elec', hp: 70, atk: 24, about: 'あめの はねに ひかりが あたると にじいろに かがやく。' },
  { id: 90, name: 'コンペリン', type: 'elec', hp: 78, atk: 20, about: 'ふくらむと こんぺいとうが キラキラ ひかる。' },
  { id: 91, name: 'チョコカブ', type: 'rock', hp: 84, atk: 20, about: 'あつい ひは とけない ように こかげで やすむ。' },
  { id: 92, name: 'クッキモウ', type: 'rock', hp: 86, atk: 19, about: 'あるくと サクサク おとが する。ぎゅうにゅうが だいすき。' },
  { id: 93, name: 'ケーキング', type: 'fire', hp: 92, atk: 23, about: 'おかしの くにの ぬし。たんじょうびの こに おしろの ケーキを くれる。' },
  { id: 94, name: 'ユタンチ', type: 'fire', hp: 82, atk: 20, about: 'おなかが ゆたんぽ。さむい よるは みんなが あつまる。' },
  { id: 95, name: 'ダルニャン', type: 'water', hp: 78, atk: 21, about: 'ゆきの なかに かくれるのが じょうず。バケツの ぼうしが おきにいり。' },
  { id: 96, name: 'ユキオコ', type: 'grass', hp: 72, atk: 23, about: 'ゆきの したから さく はなを みつけて くる。' },
  { id: 97, name: 'ハスキラ', type: 'elec', hp: 76, atk: 23, about: 'ゆきの うえを イナズマの ように はしる。' },
  { id: 98, name: 'カチコウシ', type: 'rock', hp: 90, atk: 19, about: 'こおりの つので ふぶきの なかも まっすぐ すすむ。' },
  { id: 99, name: 'ホノエビ', type: 'fire', hp: 74, atk: 23, about: 'はさみを パチンと ならすと ひばなが とぶ。' },
  { id: 100, name: 'クリオネル', type: 'water', hp: 74, atk: 23, about: 'むねの ハートは やさしい きもちに なると ひかる。' },
  { id: 101, name: 'ハッパウシ', type: 'grass', hp: 82, atk: 20, about: 'せなかの はっぱに ひかりを あびて げんきを ためる。' },
  { id: 102, name: 'ビリエイ', type: 'elec', hp: 76, atk: 23, about: 'うみの そこを ひこうきの ように とぶ。' },
  { id: 103, name: 'タコツボン', type: 'rock', hp: 88, atk: 20, about: 'おおむかしの つぼが おうち。なかは ひみつきち。' },
  { id: 104, name: 'チビレックス', type: 'fire', hp: 82, atk: 23, about: 'ちいさくても きもちは おうさま。ほえると ひのこが でる。' },
  { id: 105, name: 'スピメラ', type: 'fire', hp: 84, atk: 23, about: 'せなかの ほは ゆうやけの いろ。さかなとりが うまい。' },
  { id: 106, name: 'パラシャワ', type: 'water', hp: 82, atk: 21, about: 'とさかから みずを だして むしあつい ひに シャワーを あびる。' },
  { id: 107, name: 'モサザン', type: 'water', hp: 88, atk: 22, about: 'おおむかしの うみを およいで いた。なみに のるのが とくい。' },
  { id: 108, name: 'ブラキッパ', type: 'grass', hp: 92, atk: 20, about: 'くびの はっぱが ことりの やすみばしょに なる。' },
  { id: 109, name: 'イグアノハ', type: 'grass', hp: 84, atk: 22, about: 'おやゆびを たてて 「いいね！」と ほめて くれる。' },
  { id: 110, name: 'プテビリ', type: 'elec', hp: 76, atk: 25, about: 'かみなりぐもの うえを すいすい とぶ。' },
  { id: 111, name: 'ビリラプト', type: 'elec', hp: 78, atk: 25, about: 'あしの はやさは きょうりゅうの しまで いちばん。' },
  { id: 112, name: 'パキゴツ', type: 'rock', hp: 90, atk: 21, about: 'あたまは いわより かたい。あいさつは ゴッツン。' },
  { id: 113, name: 'ケントゲ', type: 'rock', hp: 88, atk: 22, about: 'せなかの すいしょうは よるに むらさきに ひかる。' },
  { id: 114, name: 'ティラノオー', type: 'rock', hp: 100, atk: 25, about: 'きょうりゅうの しまの ぬし。あしおとだけで かざんが ゆれる。' },
  { id: 115, name: 'ロケコッコ', type: 'fire', hp: 78, atk: 24, about: 'あさ いちばんに ほしぞらへ とびたつ。コケコッコー！ はっしゃ！' },
  { id: 116, name: 'キンギョラ', type: 'water', hp: 80, atk: 23, about: 'よぞらを およぐ きんぎょ。ひれに ぎんがが みえる。' },
  { id: 117, name: 'ネムバク', type: 'grass', hp: 86, atk: 21, about: 'こわい ゆめを たべて たのしい ゆめに かえて くれる。' },
  { id: 118, name: 'サテライヌ', type: 'elec', hp: 78, atk: 24, about: 'みみの アンテナで とおい ほしの こえを きく。' },
  { id: 119, name: 'メテダンゴ', type: 'rock', hp: 92, atk: 21, about: 'まるまると いんせきに そっくり。うちゅうを ころがる。' },
  { id: 120, name: 'マグマドラ', type: 'fire', hp: 92, atk: 25, about: 'からだの なかを マグマが ながれる。おふろは かざん。' },
  { id: 121, name: 'サンゴドラ', type: 'water', hp: 94, atk: 24, about: 'しんじゅの かざりは うみの なかまからの おくりもの。' },
  { id: 122, name: 'キノコドラ', type: 'grass', hp: 94, atk: 24, about: 'つばさの うらが よるに ひかって もりを てらす。' },
  { id: 123, name: 'ネオンドラ', type: 'elec', hp: 88, atk: 27, about: 'やみの なかを ひかりの せんに なって とぶ。' },
  { id: 124, name: 'ヨロイドラ', type: 'rock', hp: 104, atk: 23, about: 'りゅうの しろの もんばん。やさしい こは とおして くれる。' },

  // 125〜154：さいしょの 6つの ちずの ついか。155〜187：おもちゃの まち・きのこの もり・みなみの しま
  { id: 125, name: 'テントビー', type: 'fire', hp: 62, atk: 15, about: 'はねの まるい もようは ほんものの ひ。さわっても あつくないよ。' },
  { id: 126, name: 'アメケロ', type: 'water', hp: 64, atk: 15, about: 'あたまの かさで あめを あつめて、はなに みずを あげる。' },
  { id: 127, name: 'タンポモル', type: 'grass', hp: 70, atk: 14, about: 'くびの はなびらから わたげが とぶと、はるが くる。' },
  { id: 128, name: 'ビリツバメ', type: 'elec', hp: 58, atk: 17, about: 'しっぽの ひばなで そらに てがみを かく。' },
  { id: 129, name: 'コロヤギ', type: 'rock', hp: 68, atk: 15, about: 'いしの つのは まいにち ころがして まるく みがく。' },
  { id: 130, name: 'ヤマネン', type: 'fire', hp: 62, atk: 16, about: 'しっぽの あかりを つけた まま ねむる。ふゆは ずっと ねている。' },
  { id: 131, name: 'ザリンパ', type: 'water', hp: 64, atk: 17, about: 'はさみの みずの たまは とても だいじな たからもの。' },
  { id: 132, name: 'マイグマ', type: 'grass', hp: 66, atk: 16, about: 'おちばの マントで かくれんぼを する。どんぐりが だいすき。' },
  { id: 133, name: 'トントツキ', type: 'elec', hp: 58, atk: 18, about: 'きを トントン たたくと ちいさな かみなりが なる。' },
  { id: 134, name: 'ウリゴロ', type: 'rock', hp: 66, atk: 17, about: 'いしの しまもようは おかあさんと おそろい。' },
  { id: 135, name: 'タキビバ', type: 'fire', hp: 68, atk: 16, about: 'しっぽの すみで、みんなの たきびを つける。' },
  { id: 136, name: 'カワッソ', type: 'water', hp: 64, atk: 17, about: 'きれいな かいを あつめるのが すき。ともだちに くばる。' },
  { id: 137, name: 'ハスカニ', type: 'grass', hp: 72, atk: 16, about: 'せなかの はすの はなは あさに さいて ひるに とじる。' },
  { id: 138, name: 'ナマビリ', type: 'elec', hp: 70, atk: 17, about: 'ひげが ひかると、もうすぐ あめが ふる。' },
  { id: 139, name: 'ザラショウ', type: 'rock', hp: 74, atk: 16, about: 'かわの そこで 100ねん いきると いわれる。' },
  { id: 140, name: 'ユザルン', type: 'water', hp: 70, atk: 18, about: 'おゆの わっかが あるので、ふゆでも ぽかぽか。' },
  { id: 141, name: 'ハイモリ', type: 'grass', hp: 68, atk: 18, about: 'かざんの はいから めを だす つよい はっぱ。' },
  { id: 142, name: 'ビリブサ', type: 'elec', hp: 66, atk: 20, about: 'いなずまの ように そらから まいおりる。' },
  { id: 143, name: 'コクヨザン', type: 'rock', hp: 78, atk: 18, about: 'くろい うろこは かがみの ように ぴかぴか。' },
  { id: 144, name: 'アサヒバト', type: 'fire', hp: 70, atk: 18, about: 'あさ いちばんに おひさまを よんで くる。' },
  { id: 145, name: 'アマパカ', type: 'water', hp: 76, atk: 17, about: 'もこもこの けから ちいさな あめが ふる。' },
  { id: 146, name: 'ハナポニー', type: 'grass', hp: 74, atk: 18, about: 'はしった あとに はなが さく。' },
  { id: 147, name: 'ペリビリ', type: 'elec', hp: 70, atk: 19, about: 'くちばしの ふくろに でんきを ためて はこぶ。' },
  { id: 148, name: 'イワグリフ', type: 'rock', hp: 82, atk: 19, about: 'くもの うえの おしろを まもる いしの つばさ。' },
  { id: 149, name: 'ユウヤドラ', type: 'fire', hp: 86, atk: 21, about: 'ゆうやけの そらを とぶと、くもが オレンジに そまる。' },
  { id: 150, name: 'キリドラ', type: 'water', hp: 84, atk: 21, about: 'きりに なって すがたを けす。こえだけが きこえる。' },
  { id: 151, name: 'タケドラ', type: 'grass', hp: 88, atk: 20, about: 'たけのこの つのは 1にちで すこし のびる。' },
  { id: 152, name: 'ビリタマドラ', type: 'elec', hp: 82, atk: 22, about: 'たまごの からは ぜったいに ぬがない。おきにいりの ぼうし。' },
  { id: 153, name: 'カセキドラ', type: 'rock', hp: 92, atk: 20, about: 'おおむかしから ねむって いた。ほねの もようが ひかる。' },
  { id: 154, name: 'ハガネドラ', type: 'rock', hp: 90, atk: 21, about: 'はがねの うろこは どんな こうげきも はね かえす。' },
  { id: 155, name: 'ハナビット', type: 'fire', hp: 64, atk: 18, about: 'みみの つつから はなびを うつと、まちじゅうが おまつり。' },
  { id: 156, name: 'キシャポッポ', type: 'fire', hp: 70, atk: 18, about: 'えんとつの ゆげで ポッポーと なく。せんろが だいすき。' },
  { id: 157, name: 'ミズデッポ', type: 'water', hp: 68, atk: 18, about: 'はなの みずでっぽうは ねらった ところに ぴったり。' },
  { id: 158, name: 'プカアヒル', type: 'water', hp: 66, atk: 19, about: 'おふろの おもちゃの なかまを みんな つれて およぐ。' },
  { id: 159, name: 'ヌイグマ', type: 'grass', hp: 76, atk: 17, about: 'だっこすると はっぱの いい においが する。' },
  { id: 160, name: 'コマッパ', type: 'grass', hp: 70, atk: 19, about: 'くるくる まわると あたまの ふたばも まわる。' },
  { id: 161, name: 'ゼンマイヌ', type: 'elec', hp: 66, atk: 20, about: 'ねじを まいて もらうと いっぱい あそべる。' },
  { id: 162, name: 'ラジコウモリ', type: 'elec', hp: 64, atk: 20, about: 'プロペラの おとで よるでも まよわない。' },
  { id: 163, name: 'ツミキリン', type: 'rock', hp: 78, atk: 18, about: 'くずれても すぐに つみなおせる。' },
  { id: 164, name: 'ビーダマジロ', type: 'rock', hp: 80, atk: 18, about: 'まるまって ころがると ビーだまの ように きれい。' },
  { id: 165, name: 'ブリキング', type: 'elec', hp: 84, atk: 22, about: 'おもちゃの まちの ぬし。むねの たいこで みんなを げんきに する。' },
  { id: 166, name: 'ベニコン', type: 'fire', hp: 60, atk: 16, about: 'きのこの ぼうしは おしゃれ。しっぽの ひで みちを てらす。' },
  { id: 167, name: 'ヒダネズ', type: 'fire', hp: 58, atk: 17, about: 'きのこの したの ひで、もりの よるを あたためる。' },
  { id: 168, name: 'アマガサギ', type: 'water', hp: 62, atk: 16, about: 'かさの きのこで あめの ひも ぬれない。' },
  { id: 169, name: 'ウパシメジ', type: 'water', hp: 64, atk: 16, about: 'えらの しめじは ゆらゆら おどる。' },
  { id: 170, name: 'シイタヌキ', type: 'grass', hp: 66, atk: 16, about: 'せなかの しいたけは とっても いい においが する。' },
  { id: 171, name: 'コケシカ', type: 'grass', hp: 62, atk: 17, about: 'つのの きのこは あきに なると ふえる。' },
  { id: 172, name: 'モモンピカ', type: 'elec', hp: 58, atk: 18, about: 'ひかる まくで よるの もりを すべって とぶ。' },
  { id: 173, name: 'ランプイモ', type: 'elec', hp: 60, atk: 17, about: 'せなかの あかりで みちに まよった こを たすける。' },
  { id: 174, name: 'トリュブー', type: 'rock', hp: 68, atk: 16, about: 'はなが よくて つちの なかの たからを みつける。' },
  { id: 175, name: 'イシハリン', type: 'rock', hp: 66, atk: 17, about: 'いしの きのこの トゲで みを まもる。' },
  { id: 176, name: 'マッシュオー', type: 'grass', hp: 80, atk: 18, about: 'きのこの もりの ぬし。せなかの もりに いろんな まなモンが すむ。' },
  { id: 177, name: 'ヒナタコウ', type: 'fire', hp: 64, atk: 18, about: 'あたまの はねが ひかると、はれの ひに なる。' },
  { id: 178, name: 'ヤドホノ', type: 'fire', hp: 68, atk: 17, about: 'かいがらの かざんから ときどき ポッと けむりが でる。' },
  { id: 179, name: 'ジンベエル', type: 'water', hp: 74, atk: 16, about: 'おおきな くちで にっこり。うみの なかよし。' },
  { id: 180, name: 'ナミラッコ', type: 'water', hp: 66, atk: 18, about: 'なみに のるのが だいすき。いちばん たかい なみを まつ。' },
  { id: 181, name: 'ヤシノロ', type: 'grass', hp: 72, atk: 16, about: 'ゆっくり うごく。ヤシの みを なかまと わける。' },
  { id: 182, name: 'パイナレオン', type: 'grass', hp: 66, atk: 18, about: 'あまい においで ともだちが よって くる。' },
  { id: 183, name: 'ビリウツボ', type: 'elec', hp: 64, atk: 19, about: 'いわの すきまから びりっと あいさつ。' },
  { id: 184, name: 'ライトビウオ', type: 'elec', hp: 62, atk: 19, about: 'ひかる ひれで うみの うえを とおくまで とぶ。' },
  { id: 185, name: 'ココガニ', type: 'rock', hp: 72, atk: 17, about: 'からは とても かたい。なかは やさしい。' },
  { id: 186, name: 'イワフグ', type: 'rock', hp: 74, atk: 17, about: 'しかくい からだで なみに ゆられる。' },
  { id: 187, name: 'ナギクジラ', type: 'water', hp: 82, atk: 19, about: 'みなみの しまの ぬし。しおふきで にじを つくる。' },

  // 188〜220：すいしょうの どうくつ・おまつりの よる・からくり こうじょう
  { id: 188, name: 'ルビイタチ', type: 'fire', hp: 76, atk: 22, about: 'ひたいの ルビーで まっくらな どうくつを てらす。' },
  { id: 189, name: 'ガーネコ', type: 'fire', hp: 74, atk: 23, about: 'あるいた あとに ちいさな ひが のこる。' },
  { id: 190, name: 'サファイモリ', type: 'water', hp: 78, atk: 21, about: 'せなかの ほうせきは ちていこの いろ。' },
  { id: 191, name: 'スイショウオ', type: 'water', hp: 74, atk: 22, about: 'すきとおった からだの なかで ひかりが およぐ。' },
  { id: 192, name: 'エメラドカゲ', type: 'grass', hp: 78, atk: 21, about: 'エメラルドの せびれで ひかりを あつめる。' },
  { id: 193, name: 'ツタアラシ', type: 'grass', hp: 80, atk: 20, about: 'ツタの トゲの さきに ほうせきが みのる。' },
  { id: 194, name: 'トパウルフ', type: 'elec', hp: 76, atk: 23, about: 'きんいろの けが ひかると かみなりが くる。' },
  { id: 195, name: 'ジシャクワガタ', type: 'elec', hp: 74, atk: 23, about: 'じしゃくの あごで てつの かけらを あつめる。' },
  { id: 196, name: 'ゴリスタル', type: 'rock', hp: 88, atk: 20, about: 'うでの すいしょうは ちからこぶの しるし。' },
  { id: 197, name: 'ジオガエル', type: 'rock', hp: 86, atk: 21, about: 'せなかの いしの なかに すいしょうが そだつ。' },
  { id: 198, name: 'キラマンモ', type: 'rock', hp: 96, atk: 23, about: 'すいしょうの どうくつの ぬし。きばの すいしょうは どうくつで いちばん おおきい。' },
  { id: 199, name: 'アンコウチン', type: 'fire', hp: 76, atk: 22, about: 'あたまの ちょうちんで おまつりの よみちを あんない する。' },
  { id: 200, name: 'ヤタイヌ', type: 'fire', hp: 78, atk: 22, about: 'やたいの においが すると しっぽを ふる。' },
  { id: 201, name: 'ポヨーヨー', type: 'water', hp: 74, atk: 22, about: 'ぽよんぽよん はねて あそぶ。' },
  { id: 202, name: 'カキゴオリス', type: 'water', hp: 76, atk: 21, about: 'しっぽの かきごおりは とけない。' },
  { id: 203, name: 'ササパンダ', type: 'grass', hp: 78, atk: 21, about: 'たんざくの ねがいごとを ほしに とどける。' },
  { id: 204, name: 'スイカブト', type: 'grass', hp: 80, atk: 21, about: 'なつに なると こうらの もようが こくなる。' },
  { id: 205, name: 'タイコアラ', type: 'elec', hp: 74, atk: 23, about: 'たいこの リズムで みんなを おどらせる。' },
  { id: 206, name: 'センコウジャク', type: 'elec', hp: 72, atk: 24, about: 'はねを ひろげると せんこうはなびの ように ちる。' },
  { id: 207, name: 'トウロカピ', type: 'rock', hp: 88, atk: 20, about: 'せなかの とうろうに あかりを ともして くれる。' },
  { id: 208, name: 'ミコシシ', type: 'rock', hp: 86, atk: 21, about: 'わっしょい わっしょいの こえで げんきに なる。' },
  { id: 209, name: 'シシマイオー', type: 'fire', hp: 96, atk: 24, about: 'おまつりの よるの ぬし。かまれると いいことが あると いわれる。' },
  { id: 210, name: 'ジョウキジカ', type: 'fire', hp: 76, atk: 23, about: 'つのの パイプから ポッポと じょうきを だす。' },
  { id: 211, name: 'ボイラクダ', type: 'fire', hp: 80, atk: 22, about: 'こぶの ボイラーで さむい こうじょうを あたためる。' },
  { id: 212, name: 'ポンペン', type: 'water', hp: 74, atk: 22, about: 'せなかの タンクの みずで ひを けす。' },
  { id: 213, name: 'スプリクラゲ', type: 'water', hp: 72, atk: 23, about: 'くるくる まわって はなに みずを まく。' },
  { id: 214, name: 'ハグルバッタ', type: 'grass', hp: 76, atk: 22, about: 'はぐるまの ひざで とても たかく とぶ。' },
  { id: 215, name: 'ウエキワニ', type: 'grass', hp: 84, atk: 21, about: 'せなかの うえきに みずを もらうと よろこぶ。' },
  { id: 216, name: 'トンボルト', type: 'elec', hp: 72, atk: 24, about: 'おひさまの ひかりで でんきを つくる。' },
  { id: 217, name: 'カイロカラス', type: 'elec', hp: 74, atk: 24, about: 'はねの かいろで むずかしい けいさんが できる。' },
  { id: 218, name: 'ブルドサイ', type: 'rock', hp: 90, atk: 21, about: 'ショベルの つので どんな いわも はこぶ。' },
  { id: 219, name: 'テッコウシ', type: 'rock', hp: 88, atk: 21, about: 'スパナの つので こうじょうの ねじを しめる。' },
  { id: 220, name: 'カラクリゾウ', type: 'elec', hp: 96, atk: 24, about: 'からくり こうじょうの ぬし。むねの とけいは いちども くるった ことが ない。' },
];
// シークレット（SSS レア）：ずかんの かずに いれない、まぼろしの まなモン。どの ちずでも まれに でる。
// 絵（cards/manamon/901.webp …）が ART に はいるまでは ゲームに でない
export const SECRETS = [
  { id: 901, name: 'ソルドラグナ', type: 'fire', body: 'bird', c1: '#ffffff', c2: '#ffd9a0', eye: 'round', hp: 104, atk: 27, about: 'たいようの ちからを もつ りゅうの おう。つばさを ひろげると、よるでも あさが くる。' },
  { id: 902, name: 'ギンガレヴィア', type: 'water', body: 'blob', c1: '#4a4fc8', c2: '#e6e4ff', eye: 'round', hp: 110, atk: 26, about: 'からだの なかに ぎんがが ながれている。よぞらの うみを しずかに およぐ。' },
  { id: 903, name: 'エメラルガ', type: 'grass', body: 'quad', c1: '#ffffff', c2: '#d8ffe0', eye: 'round', hp: 110, atk: 26, about: 'もりを まもる きし。はしった あとには、ほうせきの はっぱが きらきら まう。' },
  { id: 904, name: 'キンリンオー', type: 'elec', body: 'quad', c1: '#ffd23f', c2: '#fff6d8', eye: 'round', hp: 104, atk: 28, about: 'せかいが へいわな ときだけ、むらさきの いなずまと いっしょに あらわれる。' },
  { id: 905, name: 'ダイヤレオン', type: 'rock', body: 'quad', c1: '#dff4ff', c2: '#ffffff', eye: 'round', hp: 112, atk: 27, about: 'たてがみは せかいで いちばん かたい ダイヤ。ひとこえ ほえると、そらに にじが かかる。' },
  { id: 906, name: 'オーロラゼロ', type: 'elec', body: 'blob', c1: '#ffffff', c2: '#ffe6f6', eye: 'round', hp: 108, atk: 28, about: 'さいごの まぼろし。オーロラの つばさを みた ひとは、ゆうきが わいて くると いう。' },
];
export const BY_NO = Object.fromEntries([...CREATURES, ...SECRETS].map(c => [c.id, c]));
export const STARTERS = [1, 2, 3];

// ちず：pool＝やせいで でる なかま、boss＝ぬし（たおすと つぎの ちずへ）
// k：セーブと 背景（cards/manamon/bg{k+1}.webp）の 番号。ちずを とちゅうに たしても、k は かえない こと
export const AREAS = [
  { k: 0, name: 'はじまりの はらっぱ', icon: '🌼', pool: [1, 2, 3, 4, 33, 125, 126, 127, 128, 129], lv: [2, 4], boss: 5, bossLv: 6, sky: ['#bfe8ff', '#e9f8ff'], ground: ['#a6e37f', '#6fc24f'] },
  { k: 1, name: 'もりの こみち', icon: '🌳', pool: [6, 7, 8, 9, 35, 130, 131, 132, 133, 134], lv: [5, 8], boss: 10, bossLv: 10, sky: ['#9fd39a', '#d6f0c8'], ground: ['#5ea24c', '#3f7f35'] },
  { k: 15, name: 'きのこの もり', icon: '🍄', pool: [166, 167, 168, 169, 170, 171, 172, 173, 174, 175], lv: [7, 10], boss: 176, bossLv: 12, ground: ['#7cc456', '#4c8a34'] },
  { k: 2, name: 'あおい みずうみ', icon: '🏞️', pool: [12, 13, 14, 15, 32, 135, 136, 137, 138, 139], lv: [9, 13], boss: 11, bossLv: 15, sky: ['#8fd0ff', '#d8f1ff'], ground: ['#59b3ea', '#2f84c7'] },
  { k: 16, name: 'みなみの しま', icon: '🏝️', pool: [177, 178, 179, 180, 181, 182, 183, 184, 185, 186], lv: [12, 16], boss: 187, bossLv: 18, ground: ['#f3e2c0', '#d9bf8c'] },
  { k: 3, name: 'かざんの ふもと', icon: '🌋', pool: [16, 17, 18, 20, 31, 34, 140, 141, 142, 143], lv: [14, 18], boss: 19, bossLv: 20, sky: ['#ffb08a', '#ffe0c8'], ground: ['#9a6248', '#6b3f2e'] },
  { k: 4, name: 'くもの うえ', icon: '☁️', pool: [21, 23, 24, 25, 36, 144, 145, 146, 147, 148], lv: [19, 24], boss: 22, bossLv: 26, sky: ['#b9c9ff', '#f2f5ff'], ground: ['#ffffff', '#dfe6f7'] },
  { k: 14, name: 'おもちゃの まち', icon: '🧸', pool: [155, 156, 157, 158, 159, 160, 161, 162, 163, 164], lv: [22, 25], boss: 165, bossLv: 27, ground: ['#e9bf86', '#c99a5c'] },
  { k: 6, name: 'さばくの オアシス', icon: '🌵', pool: [37, 38, 39, 40, 41, 73, 74, 75, 76, 77], lv: [24, 27], boss: 42, bossLv: 29, ground: ['#f2b866', '#c98a3c'] },
  { k: 7, name: 'ジャングルの いせき', icon: '🗿', pool: [43, 44, 45, 46, 47, 78, 79, 80, 81, 82], lv: [26, 29], boss: 48, bossLv: 31, ground: ['#8fbf45', '#4f7f2f'] },
  { k: 17, name: 'すいしょうの どうくつ', icon: '💎', pool: [188, 189, 190, 191, 192, 193, 194, 195, 196, 197], lv: [27, 30], boss: 198, bossLv: 32, ground: ['#b9a8d8', '#7d6aa8'] },
  { k: 12, name: 'おかしの くに', icon: '🍰', pool: [83, 84, 85, 86, 87, 88, 89, 90, 91, 92], lv: [28, 31], boss: 93, bossLv: 33, ground: ['#f0b068', '#c9803c'] },
  { k: 8, name: 'こおりの くに', icon: '🧊', pool: [49, 50, 51, 52, 53, 94, 95, 96, 97, 98], lv: [30, 33], boss: 54, bossLv: 35, ground: ['#cfd4ff', '#7f88c9'] },
  { k: 18, name: 'おまつりの よる', icon: '🏮', pool: [199, 200, 201, 202, 203, 204, 205, 206, 207, 208], lv: [31, 34], boss: 209, bossLv: 36, ground: ['#d9a07c', '#a8704e'] },
  { k: 9, name: 'しんかいの しろ', icon: '🐚', pool: [55, 56, 57, 58, 59, 99, 100, 101, 102, 103], lv: [32, 35], boss: 60, bossLv: 37, ground: ['#cfe9ee', '#3f9fb8'] },
  { k: 19, name: 'からくり こうじょう', icon: '⚙️', pool: [210, 211, 212, 213, 214, 215, 216, 217, 218, 219], lv: [33, 36], boss: 220, bossLv: 38, ground: ['#d6a27a', '#9c6a48'] },
  { k: 13, name: 'きょうりゅうの しま', icon: '🦖', pool: [104, 105, 106, 107, 108, 109, 110, 111, 112, 113], lv: [34, 37], boss: 114, bossLv: 39, ground: ['#e0ad74', '#a8743f'] },
  { k: 10, name: 'ほしぞらの おか', icon: '🌌', pool: [61, 62, 63, 64, 65, 115, 116, 117, 118, 119], lv: [36, 39], boss: 66, bossLv: 41, ground: ['#5fb98a', '#2f6a66'] },
  { k: 5, name: 'りゅうの たに', icon: '🐉', pool: [26, 27, 28, 29, 149, 150, 151, 152, 153, 154], lv: [39, 42], boss: 30, bossLv: 44, sky: ['#6a5acd', '#c3b5f0'], ground: ['#5e4a72', '#3e3050'] },
  { k: 11, name: 'りゅうの しろ', icon: '🏰', pool: [67, 68, 69, 70, 71, 120, 121, 122, 123, 124], lv: [43, 47], boss: 72, bossLv: 50, ground: ['#d9b8a4', '#9a6f66'] },
];

// レベルごとの つよさ
export const statAt = (base, lv) => Math.round(base * (1 + 0.1 * (lv - 1)));
export const expNeed = lv => 10 + lv * 8;

// ---------- 絵 ----------
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const f1 = n => Math.round(n * 10) / 10;

// からだの かたちごとの 位置（head: [x,y,r]、body: [cx,cy,rx,ry]、face: [x,y]、tip: しっぽの さき）
const LAY = {
  blob: { body: [100, 128, 64, 54], head: [100, 116, 60], face: [100, 114], tail: 'M150 152 Q176 156 182 134 Q190 166 150 170 Z', tip: [182, 134], feet: [[72, 178], [128, 178]], arms: [[42, 136], [158, 136]], wing: [[48, 118], [152, 118]] },
  dino: { body: [108, 144, 44, 36], head: [98, 84, 44], face: [96, 88], tail: 'M134 138 Q176 152 190 120 Q186 166 132 172 Z', tip: [190, 120], feet: [[86, 180], [128, 180]], arms: [[74, 146], [138, 146]], wing: [[78, 122], [140, 118]] },
  quad: { body: [120, 140, 54, 34], head: [74, 100, 42], face: [72, 104], tail: 'M162 126 Q188 122 186 90 Q198 128 166 146 Z', tip: [186, 90], legs: [[66, 172], [94, 176], [136, 176], [164, 172]], wing: [[110, 112], [150, 112]] },
  bird: { body: [100, 124, 58, 56], head: [100, 118, 58], face: [100, 108], tail: 'M142 160 Q172 170 184 150 Q180 180 140 178 Z', tip: [184, 150], feet: [[86, 182], [114, 182]], wing: [[40, 128], [160, 128]] },
  bug: { body: [104, 148, 50, 32], head: [96, 96, 40], face: [94, 100], tail: 'M146 150 Q170 158 182 146 Q176 172 146 168 Z', tip: [182, 146], legs6: true, wing: [[70, 110], [130, 106]] },
};

function tipShape(kind, x, y, s, c1, c2, ol) {
  const S = `stroke="${ol}" stroke-width="3.5" stroke-linejoin="round"`;
  switch (kind) {
    case 'flame': return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M0 -34 C16 -14 18 4 0 12 C-18 4 -16 -14 0 -34 Z" fill="#ff7a2f" ${S}/><path d="M0 -20 C8 -8 9 2 0 7 C-9 2 -8 -8 0 -20 Z" fill="#ffe14d"/></g>`;
    case 'leaf': return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-35) scale(${s})"><path d="M0 0 C10 -16 30 -16 40 0 C30 16 10 16 0 0 Z" fill="#5fd06a" ${S}/><path d="M4 0 L34 0" stroke="#2f8f3a" stroke-width="2.5"/></g>`;
    case 'bolt': return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><polygon points="-4,-34 14,-34 4,-12 16,-12 -10,22 -2,-4 -14,-4" fill="#ffe14d" ${S}/></g>`;
    case 'fin': return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M-6 6 L16 -22 Q22 -2 14 14 Q4 12 -6 6 Z" fill="${shade(c2, -0.05)}" ${S}/><path d="M2 6 L14 -12" stroke="${ol}" stroke-width="2" opacity=".5"/></g>`;
    case 'club': return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle r="15" fill="${shade(c1, -0.15)}" ${S}/><circle cx="-5" cy="-4" r="3.5" fill="${shade(c1, -0.35)}"/><circle cx="6" cy="4" r="3" fill="${shade(c1, -0.35)}"/></g>`;
    case 'fluffy': return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><circle r="15" fill="${c2}" ${S}/><circle cx="-6" cy="-5" r="5" fill="#fff" opacity=".7"/></g>`;
    default: return '';
  }
}

function wingShape(kind, x, y, side, c1, c2, ol) {
  // side: -1 ひだり、1 みぎ
  const S = `stroke="${ol}" stroke-width="3.5" stroke-linejoin="round"`;
  const g = (inner) => `<g transform="translate(${x} ${y}) scale(${side} 1)">${inner}</g>`;
  switch (kind) {
    case 'bat': return g(`<path d="M0 0 C-14 -30 -40 -44 -62 -40 C-54 -28 -56 -18 -50 -10 C-44 -16 -36 -14 -34 -6 C-28 -12 -18 -10 -16 0 Z" fill="${shade(c1, -0.25)}" ${S}/><path d="M-8 -6 L-50 -36 M-12 -4 L-40 -14" stroke="${ol}" stroke-width="2" opacity=".5"/>`);
    case 'feather': return g(`<path d="M0 0 C-10 -34 -44 -50 -66 -44 C-58 -36 -62 -30 -56 -24 C-62 -20 -60 -12 -52 -10 C-56 -4 -50 4 -40 2 C-30 8 -14 8 0 0 Z" fill="${c2}" ${S}/><path d="M-6 -4 Q-30 -18 -52 -36" stroke="${shade(c2, -0.3)}" stroke-width="2" fill="none"/>`);
    case 'leaf': return g(`<path d="M0 0 C-6 -34 -40 -52 -62 -46 C-60 -20 -36 2 0 0 Z" fill="#5fd06a" ${S}/><path d="M-4 -3 Q-30 -20 -56 -42" stroke="#2f8f3a" stroke-width="2.5" fill="none"/>`);
    case 'fin': return g(`<path d="M0 0 L-50 -40 Q-60 -16 -54 4 Q-26 8 0 0 Z" fill="${shade(c2, -0.05)}" ${S}/><path d="M-8 -2 L-48 -30 M-8 0 L-54 -10" stroke="${ol}" stroke-width="2" opacity=".45"/>`);
    case 'fairy': return g(`<ellipse cx="-24" cy="-18" rx="26" ry="15" transform="rotate(-30 -24 -18)" fill="#e9fbff" fill-opacity=".85" ${S}/><ellipse cx="-20" cy="2" rx="16" ry="10" transform="rotate(15 -20 2)" fill="#e9fbff" fill-opacity=".85" ${S}/>`);
    default: return '';
  }
}

// 絵の ファイル（cards/manamon/NN.webp）が ある 番号。tools/manamon-import.cjs が 書きかえる。ない 子は 下の SVG で かく
export const ART = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 901, 902, 903, 904, 905, 906];
let UID = 0;
export function creatureSVG(sp, { size = 160, flip = false, cls = '' } = {}) {
  if (ART.includes(sp.id)) return `<span class="mm-svg mm-art ${cls}" style="--w:${size}px"><img src="cards/manamon/${String(sp.id).padStart(2, '0')}.webp" alt="${sp.name}" draggable="false"${flip ? ' style="transform:scaleX(-1)"' : ''}></span>`;
  const id = 'mm' + (++UID) + '_';
  const L = LAY[sp.body];
  const c1 = sp.c1, c2 = sp.c2, ol = shade(c1, -0.58), dk = shade(c1, -0.2);
  const S = `stroke="${ol}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const BF = `fill="url(#${id}b)"`;
  const [bx, by, brx, bry] = L.body;
  const [hx, hy, hr] = L.head;
  const hasHead = sp.body === 'dino' || sp.body === 'quad' || sp.body === 'bug';
  let back = '', mid = '', front = '';

  // しっぽ
  if (sp.tail) {
    back += `<path d="${L.tail}" ${BF} ${S}/>`;
    const [tx, ty] = L.tip;
    if (sp.tail !== 'curl') back += tipShape(sp.tail, tx, ty, sp.tail === 'flame' ? 1 : 0.9, c1, c2, ol);
  }
  // はね（うしろ）
  if (sp.wings && sp.body !== 'bird') {
    const [[lx, ly], [rx, ry]] = L.wing;
    back += wingShape(sp.wings, lx, ly, 1, c1, c2, ol) + wingShape(sp.wings, rx, ry, -1, c1, c2, ol);
  }
  // たてがみ（ほのお）
  if (sp.special === 'mane') {
    for (let a = -170; a <= -10; a += 32) { const [x, y] = pt(hx, hy, hr * 0.92, a); back += tipShape('flame', x, y, 0.8, c1, c2, ol).replace('translate(', `rotate(${a + 90} ${f1(x)} ${f1(y)}) translate(`); }
  }
  // トゲ（せなか）
  if (sp.spikes) {
    const sc = sp.spikeCol || shade(c1, -0.25);
    const spike = (x, y, a, s) => { const [x1, y1] = pt(x, y, 0, 0); const r = a * Math.PI / 180; const nx = Math.cos(r), ny = Math.sin(r), px = -ny, py = nx;
      return `<polygon points="${f1(x1 + px * 9 * s)},${f1(y1 + py * 9 * s)} ${f1(x1 + nx * 20 * s)},${f1(y1 + ny * 20 * s)} ${f1(x1 - px * 9 * s)},${f1(y1 - py * 9 * s)}" fill="${sc}" ${S}/>`; };
    if (sp.body === 'blob') for (let a = -165; a <= -15; a += 25) { const [x, y] = pt(bx, by, brx * 0.92, a); back += spike(x, y, a, 1.05); }
    else if (sp.body === 'quad') for (let a = -150; a <= -40; a += 22) { const [x, y] = pt(bx, by - 2, brx * 0.9, a); back += spike(x, y, a, 0.95); }
    else if (sp.body === 'dino') { for (let a = -70; a <= 10; a += 26) { const [x, y] = pt(hx, hy, hr * 0.92, a); back += spike(x, y, a, 0.85); } for (let a = -60; a <= -10; a += 25) { const [x, y] = pt(bx, by, brx * 0.95, a); back += spike(x, y, a, 0.9); } }
  }
  // あし（うしろ）
  if (L.feet) for (const [x, y] of L.feet) {
    if (sp.body === 'bird') back += `<path d="M${x - 10} ${y} L${x} ${y - 10} L${x + 10} ${y} M${x} ${y - 10} L${x} ${y}" stroke="#ff9a3c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    else back += `<ellipse cx="${x}" cy="${y}" rx="17" ry="11" ${BF} ${S}/>`;
  }
  if (L.legs) for (const [x, y] of L.legs) back += `<rect x="${x - 11}" y="${y - 28}" width="22" height="32" rx="10" ${BF} ${S}/>`;
  if (L.legs6) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x0 = bx + s * (18 + i * 14), y0 = by + 14; back += `<path d="M${x0} ${y0} Q${x0 + s * 14} ${y0 + 10} ${x0 + s * 12} ${y0 + 26}" stroke="${ol}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }

  // からだ
  mid += `<ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}" ${BF} ${S}/>`;
  // おなか
  const belly = sp.body === 'quad' ? `<ellipse cx="${bx - 6}" cy="${by + 12}" rx="${brx * 0.6}" ry="${bry * 0.5}" fill="${c2}"/>`
    : sp.body === 'bug' ? '' : `<ellipse cx="${bx}" cy="${by + bry * 0.28}" rx="${brx * 0.62}" ry="${bry * 0.58}" fill="${c2}"/>`;
  mid += belly;
  // もよう
  if (sp.pattern === 'spots' || sp.pattern === 'magma') {
    const col = sp.pattern === 'magma' ? '#ffd166' : dk;
    for (const [dx, dy, r] of [[-0.62, -0.25, 7], [0.6, -0.1, 6], [-0.35, 0.55, 5], [0.7, 0.45, 4.5]]) mid += `<circle cx="${f1(bx + dx * brx)}" cy="${f1(by + dy * bry)}" r="${r}" fill="${col}" ${sp.pattern === 'magma' ? `stroke="#ff8a00" stroke-width="2"` : 'opacity=".75"'}/>`;
  }
  if (sp.pattern === 'stripes') {
    const col = sp.body === 'bug' ? shade(c2, -0.1) : dk;
    for (const dx of [-0.35, 0, 0.35]) mid += `<path d="M${f1(bx + dx * brx - 6)} ${f1(by - bry * 0.95)} Q${f1(bx + dx * brx)} ${f1(by - bry * 0.55)} ${f1(bx + dx * brx + 6)} ${f1(by - bry * 0.3)}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`;
  }
  // こうら
  if (sp.special === 'shell') {
    const sc = sp.c3 || '#3f8fd8';
    mid += `<path d="M${bx - brx * 0.95} ${by + 4} Q${bx - brx} ${by - bry * 1.9} ${bx + 4} ${by - bry * 1.65} Q${bx + brx * 1.05} ${by - bry * 1.5} ${bx + brx * 0.98} ${by + 4} Z" fill="${sc}" ${S}/>`;
    for (const [dx, dy] of [[-0.45, -0.75], [0.05, -1.05], [0.5, -0.7], [-0.05, -0.4]]) mid += `<polygon points="${[0, 60, 120, 180, 240, 300].map(a => pt(bx + dx * brx, by + dy * bry, 11, a).map(f1).join(',')).join(' ')}" fill="${shade(sc, 0.35)}" stroke="${shade(sc, -0.4)}" stroke-width="2.5"/>`;
  }
  // はね（とり：まえ）
  if (sp.body === 'bird') {
    const kind = sp.wings || 'feather';
    const [[lx, ly], [rx, ry]] = L.wing;
    front += wingShape(kind === 'bat' ? 'bat' : 'feather', lx + 14, ly - 4, 0.62, c1, kind === 'feather' && sp.wings ? c2 : shade(c1, 0.25), ol).replace('scale(0.62 1)', 'scale(0.62 0.7) rotate(-20)');
    front += wingShape(kind === 'bat' ? 'bat' : 'feather', rx - 14, ry - 4, -0.62, c1, kind === 'feather' && sp.wings ? c2 : shade(c1, 0.25), ol).replace('scale(-0.62 1)', 'scale(-0.62 0.7) rotate(-20)');
  }
  // あたま
  let head = '';
  if (hasHead) head += `<circle cx="${hx}" cy="${hy}" r="${hr}" ${BF} ${S}/>`;
  if (sp.body === 'dino') head += `<ellipse cx="${hx - 4}" cy="${hy + hr * 0.42}" rx="${hr * 0.62}" ry="${hr * 0.4}" fill="${c2}"/>`;
  if (sp.body === 'quad') head += `<ellipse cx="${hx - 4}" cy="${hy + hr * 0.42}" rx="${hr * 0.55}" ry="${hr * 0.36}" fill="${c2}"/>`;
  if (sp.body === 'bug' && sp.pattern !== 'stripes') head += `<ellipse cx="${hx}" cy="${hy + hr * 0.38}" rx="${hr * 0.55}" ry="${hr * 0.36}" fill="${c2}"/>`;
  if (sp.body === 'bug' && sp.pattern === 'stripes') mid += `<ellipse cx="${bx}" cy="${by + 8}" rx="${brx * 0.55}" ry="${bry * 0.4}" fill="${shade(c2, 0.2)}" opacity=".6"/>`;

  // みみ（あたまの うえ）
  const topR = hr * (sp.body === 'blob' || sp.body === 'bird' ? 0.9 : 0.95);
  const earY = sp.body === 'blob' ? by - 2 : hy;
  let ears = '';
  if (sp.ears) for (const side of [-1, 1]) {
    const a = side < 0 ? -128 : -52;
    const [ex, ey] = pt(hx, earY, sp.body === 'blob' ? brx * 0.86 : topR, a);
    const rot = side * 24;
    if (sp.ears === 'cat') ears += `<g transform="translate(${f1(ex)} ${f1(ey)}) rotate(${rot})"><polygon points="-14,8 0,-24 14,8" ${BF} ${S}/><polygon points="-7,4 0,-12 7,4" fill="#ffb3c7"/></g>`;
    if (sp.ears === 'bunny') ears += `<g transform="translate(${f1(ex)} ${f1(ey)}) rotate(${rot * 0.6})"><ellipse cy="-22" rx="11" ry="28" ${BF} ${S}/><ellipse cy="-20" rx="5" ry="19" fill="#ffc4d2"/></g>`;
    if (sp.ears === 'round') ears += `<g transform="translate(${f1(ex)} ${f1(ey)})"><circle r="12" ${BF} ${S}/><circle r="6" fill="#ffc4d2"/></g>`;
    if (sp.ears === 'fin') ears += `<g transform="translate(${f1(ex)} ${f1(ey)}) rotate(${rot}) scale(${side} 1)"><path d="M0 8 L14 -22 Q22 0 12 12 Z" fill="${shade(c2, -0.05)}" ${S}/></g>`;
  }
  // つの
  let horns = '';
  if (sp.horn) {
    const hc = sp.hornCol || (sp.type === 'rock' ? shade(c1, -0.3) : '#fff3d6');
    const list = sp.horn === 1 ? [-90] : [-118, -62];
    for (const a of list) {
      const [x, y] = pt(hx, sp.body === 'blob' ? by : hy, sp.body === 'blob' ? bry * 0.95 : hr * 0.94, a);
      const len = sp.body === 'dino' && sp.horn === 2 ? 26 : 20;
      horns += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a + 90})"><path d="M-8 4 Q-2 ${-len * 0.6} 3 ${-len} Q6 ${-len * 0.4} 8 4 Z" fill="${hc}" ${S}/></g>`;
    }
  }
  // とくべつな もの（あたま）
  let top = '';
  const [tx0, ty0] = sp.body === 'blob' ? [bx, by - bry] : sp.body === 'bird' ? [bx, by - bry] : [hx, hy - hr];
  switch (sp.special) {
    case 'sprout': top += `<path d="M${tx0} ${ty0 + 4} Q${tx0 + 2} ${ty0 - 10} ${tx0} ${ty0 - 16}" stroke="#3f8f3a" stroke-width="4" fill="none"/><path d="M${tx0} ${ty0 - 14} C${tx0 - 6} ${ty0 - 30} ${tx0 - 26} ${ty0 - 28} ${tx0 - 28} ${ty0 - 20} C${tx0 - 20} ${ty0 - 10} ${tx0 - 6} ${ty0 - 10} ${tx0} ${ty0 - 14} Z" fill="#5fd06a" ${S}/><path d="M${tx0} ${ty0 - 14} C${tx0 + 6} ${ty0 - 30} ${tx0 + 26} ${ty0 - 28} ${tx0 + 28} ${ty0 - 20} C${tx0 + 20} ${ty0 - 10} ${tx0 + 6} ${ty0 - 10} ${tx0} ${ty0 - 14} Z" fill="#7be07f" ${S}/>`; break;
    case 'flower': top += `<g transform="translate(${tx0 + 14} ${ty0 + 4})">${[0, 72, 144, 216, 288].map(a => { const [x, y] = pt(0, 0, 9, a - 90); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="#ff8fb8" stroke="${shade('#ff8fb8', -0.45)}" stroke-width="2.5"/>`; }).join('')}<circle r="6" fill="#ffe14d" stroke="#c99a00" stroke-width="2"/></g>`; break;
    case 'leafhat': top += `<path d="M${tx0 - 34} ${ty0 + 14} C${tx0 - 30} ${ty0 - 18} ${tx0 + 30} ${ty0 - 18} ${tx0 + 34} ${ty0 + 14} C${tx0 + 10} ${ty0 + 2} ${tx0 - 10} ${ty0 + 2} ${tx0 - 34} ${ty0 + 14} Z" fill="#5fd06a" ${S}/><path d="M${tx0} ${ty0 - 8} L${tx0} ${ty0 + 6}" stroke="#2f8f3a" stroke-width="3"/><path d="M${tx0} ${ty0 - 8} q4 -10 -2 -14" stroke="#3f8f3a" stroke-width="3.5" fill="none"/>`; break;
    case 'boltcrest': top += `<g transform="translate(${tx0} ${ty0 + 6})"><polygon points="-6,-36 10,-36 2,-18 12,-18 -8,10 -2,-10 -12,-10" fill="#ffe14d" stroke="${ol}" stroke-width="3.5" stroke-linejoin="round"/></g>`; break;
    case 'bubbles': top += `<circle cx="${tx0 + 22}" cy="${ty0 - 6}" r="9" fill="#e6f7ff" fill-opacity=".8" stroke="#5ab8ff" stroke-width="2.5"/><circle cx="${tx0 + 38}" cy="${ty0 - 22}" r="6" fill="#e6f7ff" fill-opacity=".8" stroke="#5ab8ff" stroke-width="2.5"/><circle cx="${tx0 + 26}" cy="${ty0 - 34}" r="4" fill="#e6f7ff" stroke="#5ab8ff" stroke-width="2"/><path d="M${tx0 - 8} ${ty0 + 4} Q${tx0} ${ty0 - 14} ${tx0 + 8} ${ty0 + 4}" fill="${shade(c1, 0.2)}" ${S}/>`; break;
    case 'dropantenna': case 'boltantenna': case 'antenna':
      for (const s of [-1, 1]) {
        const x1 = tx0 + s * 12, y1 = ty0 + 6, x2 = tx0 + s * 26, y2 = ty0 - 22;
        top += `<path d="M${x1} ${y1} Q${tx0 + s * 14} ${ty0 - 14} ${x2} ${y2}" stroke="${ol}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        if (sp.special === 'dropantenna') top += `<path d="M${x2} ${y2 - 14} C${x2 + 8} ${y2 - 2} ${x2 + 7} ${y2 + 6} ${x2} ${y2 + 6} C${x2 - 7} ${y2 + 6} ${x2 - 8} ${y2 - 2} ${x2} ${y2 - 14} Z" fill="#9fe6ff" stroke="#2f86d6" stroke-width="2.5"/>`;
        else if (sp.special === 'boltantenna') top += `<g transform="translate(${x2} ${y2}) scale(.45)"><polygon points="-4,-34 14,-34 4,-12 16,-12 -10,22 -2,-4 -14,-4" fill="#ffe14d" stroke="${ol}" stroke-width="6" stroke-linejoin="round"/></g>`;
        else top += `<circle cx="${x2}" cy="${y2}" r="6" fill="#ff6b45" stroke="${ol}" stroke-width="3"/>`;
      }
      break;
    case 'topflame': top += tipShape('flame', tx0, ty0 - 8, 0.9, c1, c2, ol); break;
    case 'crown': top += `<g transform="translate(${tx0} ${ty0 - 2})"><polygon points="-22,4 -24,-20 -12,-8 0,-26 12,-8 24,-20 22,4" fill="#ffcf3a" stroke="#9a6a00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="0" cy="-6" r="4" fill="#ff4d6d"/></g>`; break;
    case 'cap': {
      const cc = sp.c3 || '#e8443a';
      top += `<path d="M${tx0 - 62} ${ty0 + 30} C${tx0 - 58} ${ty0 - 34} ${tx0 + 58} ${ty0 - 34} ${tx0 + 62} ${ty0 + 30} C${tx0 + 30} ${ty0 + 20} ${tx0 - 30} ${ty0 + 20} ${tx0 - 62} ${ty0 + 30} Z" fill="${cc}" stroke="${shade(cc, -0.5)}" stroke-width="4" stroke-linejoin="round"/>`;
      for (const [dx, dy, r] of [[-30, 8, 8], [6, -8, 10], [36, 10, 7], [-8, 16, 5]]) top += `<circle cx="${tx0 + dx}" cy="${ty0 + dy}" r="${r}" fill="#fff"/>`;
      break;
    }
    case 'fluff': for (const a of [-160, -125, -90, -55, -20, 15, 165]) { const [x, y] = pt(bx, by, brx * 0.98, a); back += `<circle cx="${f1(x)}" cy="${f1(y)}" r="16" fill="#ffffff" stroke="${shade('#fff3b8', -0.45)}" stroke-width="3.5"/>`; } top += `<path d="M${tx0} ${ty0 + 4} Q${tx0 + 4} ${ty0 - 10} ${tx0 + 2} ${ty0 - 16}" stroke="#3f8f3a" stroke-width="3.5" fill="none"/><ellipse cx="${tx0 + 8}" cy="${ty0 - 16}" rx="9" ry="5" transform="rotate(-25 ${tx0 + 8} ${ty0 - 16})" fill="#7be07f" stroke="#2f8f3a" stroke-width="2.5"/>`; break;
  }

  // かお
  const [fx, fy] = L.face;
  const es = sp.body === 'blob' || sp.body === 'bird' ? 1.1 : 1;
  const ex = 17 * es;
  let face = '';
  for (const side of [-1, 1]) {
    const x = fx + side * ex, y = fy;
    if (sp.eye === 'happy') face += `<path d="M${x - 8} ${y + 3} Q${x} ${y - 9} ${x + 8} ${y + 3}" stroke="#2a1d16" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    else {
      face += `<ellipse cx="${x}" cy="${y}" rx="${9 * es}" ry="${11 * es}" fill="#fff" stroke="#2a1d16" stroke-width="2.5"/><ellipse cx="${x - 1.5}" cy="${y + 1.5}" rx="${6.5 * es}" ry="${8 * es}" fill="#2a1d16"/><circle cx="${x - 3.5}" cy="${y - 3}" r="${3 * es}" fill="#fff"/><circle cx="${x + 2}" cy="${y + 4}" r="${1.4 * es}" fill="#fff"/>`;
      if (sp.eye === 'sharp') face += `<path d="M${x - 12 * es} ${y - 14 * es} L${x + 12 * es} ${y - 14 * es} L${x + 12 * es} ${y - 4 * es - (side < 0 ? 4 : -2)} Z" transform="scale(${side < 0 ? 1 : -1} 1) translate(${side < 0 ? 0 : -2 * x} 0)" fill="${sp.body === 'blob' || sp.body === 'bird' ? c1 : c1}"/>`;
    }
  }
  const ck = sp.cheek || '#ff8fa3';
  face += `<ellipse cx="${fx - ex - 12}" cy="${fy + 14}" rx="7" ry="4.5" fill="${ck}" opacity=".6"/><ellipse cx="${fx + ex + 12}" cy="${fy + 14}" rx="7" ry="4.5" fill="${ck}" opacity=".6"/>`;
  if (sp.body === 'bird') face += `<path d="M${fx - 9} ${fy + 12} L${fx + 9} ${fy + 12} L${fx} ${fy + 24} Z" fill="#ffb02e" stroke="#9a5a00" stroke-width="2.5" stroke-linejoin="round"/>`;
  else {
    if (sp.nose) face += `<ellipse cx="${fx}" cy="${fy + 12}" rx="5" ry="3.5" fill="${sp.nose}"/>`;
    face += `<path d="M${fx - 8} ${fy + 17} Q${fx - 4} ${fy + 22} ${fx} ${fy + 18} Q${fx + 4} ${fy + 22} ${fx + 8} ${fy + 17}" stroke="#2a1d16" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (sp.eye === 'sharp') face += `<path d="M${fx + 3} ${fy + 19} L${fx + 6} ${fy + 25} L${fx + 8} ${fy + 18} Z" fill="#fff" stroke="#2a1d16" stroke-width="1.5"/>`;
  }
  if (sp.special === 'gem') face += `<polygon points="${fx},${fy - 30} ${fx + 8},${fy - 22} ${fx},${fy - 14} ${fx - 8},${fy - 22}" fill="${sp.c3 || '#ff5d8f'}" stroke="#fff" stroke-width="2"/>`;
  // うで
  if (L.arms) for (const [x, y] of L.arms) front += `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" ${BF} ${S}/>`;

  const inner = `<ellipse cx="100" cy="188" rx="64" ry="9" fill="#000" opacity=".16"/>${back}${mid}${hasHead ? ears + horns : ''}${head}${hasHead ? '' : ears + horns}${top}${face}${front}`;
  const body = flip ? `<g transform="translate(200 0) scale(-1 1)">${inner}</g>` : inner;
  return `<svg class="mm-svg ${cls}" viewBox="-10 -10 220 210" width="${size}" height="${size}" role="img" aria-label="${sp.name}"><defs><radialGradient id="${id}b" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="${shade(c1, 0.35)}"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="${shade(c1, -0.18)}"/></radialGradient></defs>${body}</svg>`;
}
