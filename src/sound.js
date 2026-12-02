// Sound, synthesised with Web Audio: no files to license or forget on a pitch laptop.
// Browsers only allow audio after a click or key press; the first one unlocks it.

let ac = null;
let muted = false;
try {
  muted = localStorage.getItem('aao-muted') === '1';
} catch {}

const btn = document.querySelector('.sound-btn');
const show = () => {
  btn.setAttribute('aria-pressed', String(!muted));
  btn.setAttribute('aria-label', muted ? 'Sound off' : 'Sound on');
};
show();
btn.addEventListener('click', () => {
  muted = !muted;
  try {
    localStorage.setItem('aao-muted', muted ? '1' : '0');
  } catch {}
  show();
  dispatchEvent(new Event('aao-mute')); // the seeding videos follow the sound button
});
export const isMuted = () => muted;

const unlock = () => {
  ac ??= new AudioContext();
  if (ac.state === 'suspended') ac.resume();
};
addEventListener('pointerdown', unlock, { capture: true });
addEventListener('keydown', unlock, { capture: true });

// A context unlocked by this very click may still be resuming: sounds scheduled now play the moment it runs.
const EFFECTS = false; // team note (2026-12-02): no effect sounds (typing ticks, strike swells, chime). Videos keep their sound.
const ready = () => {
  if (!EFFECTS || muted || !ac) return false;
  if (ac.state === 'suspended') ac.resume();
  return true;
};

function noise(sec) {
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * sec), ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  return src;
}

/** One shaped sound at `at`: a filtered noise burst, or an oscillator with an optional pitch glide. */
function hit(at, { noise: isNoise = false, f = 1000, f2, q = 1, filt = 'bandpass', wave = 'sine', dur = 0.08, gain = 0.4, attack = 0.002 }) {
  let src;
  const nodes = [];
  if (isNoise) {
    src = noise(dur + 0.06);
    const fl = ac.createBiquadFilter();
    Object.assign(fl, { type: filt });
    fl.frequency.value = f;
    fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, at + dur);
    nodes.push(fl);
  } else {
    src = ac.createOscillator();
    src.type = wave;
    src.frequency.setValueAtTime(f, at);
    if (f2) src.frequency.exponentialRampToValueAtTime(f2, at + dur);
  }
  const g = ac.createGain();
  [src, ...nodes, g].reduce((a, b) => a.connect(b));
  g.connect(ac.destination);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.start(at);
  src.stop(at + dur + 0.08);
}

/** One typewriter key: a sharp clack and the slug striking the platen. */
const key = (at, g = 1) => (hit(at, { noise: true, f: 2400, q: 1.8, dur: 0.03, gain: 0.32 * g }), hit(at + 0.006, { f: 190, f2: 120, dur: 0.04, gain: 0.12 * g }));

const sounds = {
  key,
  bell: (at) => (hit(at, { wave: 'triangle', f: 2093, dur: 0.9, gain: 0.08 }), hit(at, { f: 4186, dur: 0.5, gain: 0.02 })),
  shutter: (at) => (hit(at, { noise: true, filt: 'highpass', f: 2200, dur: 0.035, gain: 0.45 }), hit(at + 0.055, { noise: true, filt: 'highpass', f: 1800, dur: 0.03, gain: 0.3 })),
  chime: (at) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => hit(at + i * 0.09, { wave: 'triangle', f, dur: 1.1, gain: 0.07 })),
  swell: (at) => hit(at, { noise: true, f: 260, f2: 1400, q: 0.8, dur: 0.9, gain: 0.16, attack: 0.45 }),
  spot: (at) => (hit(at, { f: 120, f2: 45, dur: 0.35, gain: 0.5, attack: 0.004 }), hit(at, { noise: true, filt: 'lowpass', f: 700, dur: 0.12, gain: 0.25 })),
};

/** Play a named sound now (or at an AudioContext time), unless muted or audio isn't unlocked yet. */
export function play(name, at) {
  if (!ready()) return;
  sounds[name]?.(at ?? ac.currentTime + 0.01);
}

/** `n` typewriter keys, `gap` seconds apart (a line being typed). */
export function typing(n, gap = 0.07) {
  if (!ready()) return;
  const t = ac.currentTime + 0.01;
  for (let i = 0; i < n; i++) key(t + i * gap + Math.random() * 0.02, 0.7 + Math.random() * 0.3);
}

/** Play `fn` when a slide timeline passes `pos` going forward only (stepping back through a build stays quiet). */
const direction = new WeakMap(); // timeline → { last, forward }
export function cue(tl, fn, pos) {
  if (!direction.has(tl)) {
    const d = { last: 0, forward: true };
    direction.set(tl, d);
    tl.eventCallback('onUpdate', () => {
      const now = tl.time();
      d.forward = now >= d.last;
      d.last = now;
    });
  }
  tl.call(() => direction.get(tl).forward && fn(), null, pos);
}
