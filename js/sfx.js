// 効果音（ファイルを使わず、その場で音を作る）
let ctx = null;
function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, start, dur, { type = 'sine', vol = 0.18, slide = 0 } = {}) {
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + start;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
// ざあっという 音（かみなり・じひびき）。from→to Hz に フィルターを うごかす
let nbuf = null;
function noise(start, dur, { vol = 0.3, from = 900, to = 80, attack = 0.02 } = {}) {
  const a = ac(); if (!a) return;
  if (!nbuf) { nbuf = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t0 = a.currentTime + start, n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  n.buffer = nbuf; n.loop = true; f.type = 'lowpass';
  f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  n.connect(f).connect(g).connect(a.destination); n.start(t0); n.stop(t0 + dur + 0.05);
}
export const sfx = {
  rumble(d = 2) { noise(0, d, { vol: 0.32, from: 130, to: 70, attack: d * 0.5 }); tone(46, 0, d, { type: 'triangle', vol: 0.12 }); },
  thunder(k = 1) { noise(0, 0.22, { vol: 0.3 * k, from: 5200, to: 900, attack: 0.005 }); noise(0.06, 1.5, { vol: 0.42 * k, from: 700, to: 50, attack: 0.03 }); tone(70, 0, 0.8, { type: 'sine', vol: 0.25 * k, slide: 0.45 }); },
  charge() { tone(180, 0, 0.85, { type: 'sawtooth', vol: 0.05, slide: 7 }); tone(360, 0.1, 0.75, { type: 'triangle', vol: 0.09, slide: 6 }); },
  slam() { tone(120, 0, 0.35, { type: 'square', vol: 0.09, slide: 0.4 }); noise(0, 0.18, { vol: 0.22, from: 2600, to: 200, attack: 0.005 }); tone(1568, 0.02, 0.5, { type: 'triangle', vol: 0.09 }); },
  unlock() { ac(); },
  tap() { tone(660, 0, 0.08, { type: 'triangle', vol: 0.08 }); },
  correct() { tone(784, 0, 0.15, { type: 'triangle' }); tone(1047, 0.12, 0.3, { type: 'triangle' }); },
  wrong() { tone(330, 0, 0.18, { type: 'sine', vol: 0.12 }); tone(262, 0.15, 0.3, { type: 'sine', vol: 0.12 }); },
  coin() { tone(1319, 0, 0.08, { type: 'square', vol: 0.05 }); tone(1976, 0.07, 0.25, { type: 'square', vol: 0.05 }); },
  bonus() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.08, 0.2, { type: 'triangle', vol: 0.12 })); },
  build() { tone(110, 0, 0.6, { type: 'sawtooth', vol: 0.06, slide: 2 }); tone(523, 0.45, 0.25, { type: 'triangle' }); tone(784, 0.6, 0.4, { type: 'triangle' }); },
  fanfare() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.16, i === 5 ? 0.8 : 0.2, { type: 'triangle', vol: 0.15 })); },
  ghost() { tone(880, 0, 0.5, { type: 'sine', vol: 0.1, slide: 1.5 }); tone(1320, 0.3, 0.5, { type: 'sine', vol: 0.1 }); },
};
