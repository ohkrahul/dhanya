import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { slide, config, scrollMode, reduced } from '../deck.js';
import { hoverZoom } from '../zoom.js';
import { play, typing, cue, isMuted } from '../sound.js';
import { DAY1, LAUNCH, DAY } from '../data.js';

// Every slide's build: the shared behaviour (creatives enlarge on hover) plus its own.

const slides = [...document.querySelectorAll('main > .slide')];

/** Text typed in, a piece at a time, with typewriter keys: chars for a bio, words for a subtitle. */
function type(tl, el, pos, { by = 'chars', each = 0.045 } = {}) {
  const parts = SplitText.create(el, { type: by })[by];
  tl.from(parts, { opacity: 0, duration: 0.01, stagger: each }, pos);
  cue(tl, () => typing(Math.min(parts.length, 40), each), pos);
}

/** Open: "Dreamt. Fought. Won." types in word by word, then the title, then the countdown. */
function open(tl, el) {
  let t = 0.5;
  for (const w of el.querySelectorAll('.cue-line span')) {
    type(tl, w, t, { each: 0.09 });
    t += 0.9;
  }
  tl.from(el.querySelector('.open-title'), { opacity: 0, y: 30, letterSpacing: '0.18em', duration: 1.6, ease: 'expo.out' }, t)
    .from(el.querySelector('.open-foot'), { opacity: 0, y: 20, duration: 1, ease: 'power3.out' }, t + 0.7);
}

/** Timeline: today against Day 1; then one phase per click, its bar drawn along the 33 days. */
function timeline(tl, el) {
  const day = Math.floor((Date.now() - DAY1) / DAY) + 1; // Day 1 = 8 Dec 2026
  const left = Math.ceil((LAUNCH - Date.now()) / DAY);
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  el.querySelector('.tl-days').textContent = left > 0 ? `${left} days to launch` : 'Launch day';
  el.querySelector('.tl-today').textContent = day < 1 ? `Today, ${today} · Day 1 is in ${1 - day} day${day === 0 ? '' : 's'}` : `Today, ${today} · Day ${Math.min(day, 33)}`;
  const mark = el.querySelector('.today');
  mark.hidden = day < 1 || day > 33;
  if (!mark.hidden) mark.style.gridColumn = String(day + 1);

  const names = el.querySelectorAll('.sr-name');
  const bars = el.querySelectorAll('.bar');
  const cards = el.querySelectorAll('.tl-cards li');
  tl.from(el.querySelectorAll('.sd, .sd-label'), { opacity: 0, y: -8, duration: 0.4, stagger: 0.015 }, 0.3);
  names.forEach((n, i) => {
    const at = i ? 'p' + i : 1;
    if (i) tl.addLabel('p' + i, '>');
    tl.from(n, { opacity: 0.12, duration: 0.4 }, at)
      .from(bars[i], { scaleX: 0, transformOrigin: '0 50%', duration: 0.8, ease: 'expo.out' }, at)
      .from(cards[i], { opacity: 0, y: 16, duration: 0.6, ease: 'power3.out' }, at);
  });
}

/** Own the space: click → the celebrity's bio gains the line. */
function ownSpace(tl, el) {
  tl.addLabel('bio', '>+0.1');
  type(tl, el.querySelector('.pf-new .type'), 'bio');
}

/** A 9:16 video with its closing line as subtitles; click → "OR", the second line. */
function video(tl, el) {
  const [s1, s2] = el.querySelectorAll('.sub');
  type(tl, s1.querySelector('.type'), 1.2, { by: 'words', each: 0.09 });
  tl.addLabel('or', '>+0.2')
    .to(s1, { opacity: 0, y: -16, duration: 0.4 }, 'or')
    .from(el.querySelector('.sub-or'), { opacity: 0, scale: 0.6, duration: 0.4, ease: 'back.out(2)' }, 'or+=0.2')
    .to(el.querySelector('.sub-or'), { opacity: 0, duration: 0.3 }, 'or+=1')
    .set(s2, { visibility: 'visible' }, 'or+=1.2');
  type(tl, s2.querySelector('.type'), 'or+=1.2', { by: 'words', each: 0.09 });
}

/** The demo: the microsite loads into the laptop and phone the first time the slide is shown, each scaled to fit. */
function demo(tl, el) {
  const frames = [...el.querySelectorAll('iframe')];
  frames.forEach((f) => !f.src && (f.src = f.dataset.src));
  const fit = new ResizeObserver(() => frames.forEach((f) => f.style.setProperty('--s', f.parentElement.clientWidth / f.offsetWidth)));
  frames.forEach((f) => fit.observe(f.parentElement));
  // a click into the demo takes the keyboard; leaving it hands the arrows/clicker back to the deck
  const devices = el.querySelector('.devices');
  const back = () => document.activeElement?.tagName === 'IFRAME' && (document.activeElement.blur(), window.focus());
  devices.addEventListener('pointerleave', back);
  return () => (fit.disconnect(), devices.removeEventListener('pointerleave', back), back());
}

/** Rubric: the weights fill; the funnel narrows to the 100. */
function rubric(tl, el) {
  tl.from(el.querySelectorAll('.w'), { '--w': 0, duration: 1.1, ease: 'power3.out', stagger: 0.08 }, 0.7);
  tl.addLabel('funnel', '>+0.1');
  tl.from(el.querySelectorAll('.funnel li'), { opacity: 0, x: -30, duration: 0.7, ease: 'power3.out', stagger: 0.25 }, 'funnel');
  tl.from(el.querySelector('.funnel .label'), { opacity: 0, duration: 0.5 }, 'funnel');
}

/** The reveal moment for the 100: click → the wall fills, the count climbs to 100, a chime. */
function hundred(tl, el) {
  const tiles = gsap.utils.shuffle([...el.querySelectorAll('.wall li')]);
  const n = el.querySelector('.hundred-n');
  const count = { v: 0 };
  tl.addLabel('reveal', '>+0.1');
  tl.from(tiles, { opacity: 0, scale: 0.3, duration: 0.5, ease: 'back.out(2)', stagger: 0.025 }, 'reveal')
    .to(count, { v: 100, duration: 0.025 * 100 + 0.3, ease: 'none', onUpdate: () => (n.textContent = Math.round(count.v)) }, 'reveal');
  cue(tl, () => play('chime'), `reveal+=${0.025 * 100 + 0.3}`);
}

/** Production: the numbers count up. */
function production(tl, el) {
  el.querySelectorAll('.count').forEach((s) => {
    const o = { v: 0 };
    tl.to(o, { v: +s.dataset.to, duration: 1.4, ease: 'power2.out', onUpdate: () => (s.textContent = Math.round(o.v)) }, 0.6);
  });
}

/** #ThenAndNow: a sweep shows it's draggable; the slider (or arrow keys on it) moves the line. */
function thenNow(tl, el) {
  const box = el.querySelector('.compare');
  const range = box.querySelector('.cmp-range');
  const set = (x) => (box.style.setProperty('--x', x + '%'), (range.value = x));
  const o = { x: 50 };
  if (!reduced) tl.to(o, { keyframes: { x: [50, 18, 82, 50] }, duration: 2.6, ease: 'sine.inOut', onUpdate: () => set(o.x) }, 1.2);
  range.addEventListener('input', () => set(+range.value));
  cue(tl, () => play('shutter'), 1.2);
}

/** The big reveal: the call is live (its clock runs); click → Oprah's camera takeover. */
function bigReveal(tl, el) {
  const clock = el.querySelector('.call-time');
  const t0 = Date.now();
  const timer = setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    clock.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, 1000);
  tl.addLabel('p2c', '>+0.1')
    .to(el.querySelector('.rs-1'), { opacity: 0.4, duration: 0.5 }, 'p2c')
    .to(el.querySelector('.call'), { opacity: 0.35, scale: 0.92, duration: 0.7, ease: 'power2.inOut' }, 'p2c');
  config.enter(tl, [el.querySelector('.rs-2'), el.querySelector('.p2c')], 'p2c+=0.2');
  cue(tl, () => play('shutter'), 'p2c+=0.3');
  return () => clearInterval(timer);
}

const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(Math.round(n)));

/** Content seeding: click → route 1's reel plays with sound and its counts climb; click → it stops, the singing clip plays,
 *  then six page feeds (different shorts) fly out of its phone while the views climb. */
function seeding(tl, el) {
  const [r1, r2] = el.querySelectorAll('.seed-r');
  const [v1, v2] = el.querySelectorAll('.reel-vid');
  const minis = [...el.querySelectorAll('.pages6 li')];
  const total = el.querySelector('.seed-total b');
  let raf = 0;
  const draw = () => {
    sync();
    raf = requestAnimationFrame(draw);
  };
  const run = (v, sound) => {
    v.muted = !sound || isMuted();
    v.play().catch(() => ((v.muted = true), v.play().catch(() => {}))); // no click yet: play silently
  };
  // the stage is read off the playhead every frame, so it follows the clicker both ways (cue() only fires forward)
  let stage = -1;
  const sync = () => {
    const t = Math.min(tl.time(), window.deck?.state?.target ?? Infinity); // stepping back: switch at once
    const s = t > tl.labels.r2 + 0.01 ? 2 : t > tl.labels.r1 + 0.01 ? 1 : 0;
    if (s === stage || scrollMode) return;
    stage = s;
    r1.classList.toggle('is-live', s === 1);
    if (s === 0) v1.pause(), v2.pause();
    if (s === 1) run(v1, true), v2.pause();
    if (s === 2) v1.pause(), (v2.currentTime = 0), run(v2, true); // one voice at a time
  };
  const onMute = () => stage > 0 && ((stage === 1 ? v1 : v2).muted = isMuted());
  addEventListener('aao-mute', onMute);
  const count = (b, pos, dur = 1.6) => {
    const o = { v: 0 };
    tl.to(o, { v: +b.dataset.n, duration: dur, ease: 'power2.out', onUpdate: () => (b.textContent = fmt(o.v)) }, pos);
  };

  tl.addLabel('r1', '>+0.1');
  el.querySelectorAll('.seed-r1 .reel-side b').forEach((b) => count(b, 'r1+=0.3', 2.4));

  tl.addLabel('r2', '>+0.1').to(r1, { opacity: 0.45, duration: 0.6 }, 'r2');
  config.enter(tl, [r2.querySelector('.phone'), r2.querySelector('.seed-copy')], 'r2');
  // each feed flies out of the singing phone: one clip, six pages
  const phone = r2.querySelector('.phone');
  const from = (li, axis) => {
    const a = phone.getBoundingClientRect();
    const b = li.getBoundingClientRect();
    return axis === 'x' ? a.left + a.width / 2 - (b.left + b.width / 2) : a.top + a.height / 2 - (b.top + b.height / 2);
  };
  tl.from(minis, { x: (i, li) => from(li, 'x'), y: (i, li) => from(li, 'y'), scale: 0.3, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14 }, 'r2+=1.4');
  minis.forEach((li, i) => count(li.querySelector('.pv b'), `r2+=${(1.9 + i * 0.14).toFixed(2)}`));
  const sum = minis.reduce((s, li) => s + +li.querySelector('.pv b').dataset.n, 0);
  const o = { v: 0 };
  tl.from(el.querySelector('.seed-total'), { opacity: 0, y: 16, duration: 0.6 }, 'r2+=2.2')
    .to(o, { v: sum, duration: 2.2, ease: 'power2.out', onUpdate: () => (total.textContent = fmt(o.v)) }, 'r2+=2.2');

  if (scrollMode) [v1, v2].forEach((v) => (v.controls = true)); // phones: tap to play, no autoplay with sound
  // pause / play on each reel (button or a click on the video); one voice at a time
  const ctl = new AbortController();
  [v1, v2].forEach((v, i) => {
    const btn = v.parentElement.querySelector('.reel-toggle');
    const other = i ? v1 : v2;
    const show = () => ((btn.textContent = v.paused ? '▶' : '❚❚'), btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'));
    const toggle = (e) => {
      e.stopPropagation();
      if (!v.paused) return v.pause();
      other.pause();
      run(v, true);
    };
    btn.addEventListener('click', toggle, { signal: ctl.signal });
    if (!scrollMode) v.addEventListener('click', toggle, { signal: ctl.signal });
    v.addEventListener('play', show, { signal: ctl.signal });
    v.addEventListener('pause', show, { signal: ctl.signal });
    show();
  });
  draw();
  return () => {
    ctl.abort();
    cancelAnimationFrame(raf);
    removeEventListener('aao-mute', onMute);
    v1.pause();
    v2.pause();
  };
}

/** A silent film behind the slide's text (as on the ECCO site): plays while the slide is up, stops when it goes. */
function bgVideo(tl, el) {
  const v = el.querySelector('.bg-vid');
  if (!reduced) v.play().catch(() => {});
  return () => v.pause();
}

const own = {
  tsl: bgVideo,
  seeding,
  open, timeline, 'own-space': ownSpace, 'first-stories': video, continue: video, demo, rubric, hundred, production,
  'then-now': thenNow, 'big-reveal': bigReveal,
};

function zoom(el) {
  const items = [...el.querySelectorAll('.zoomable')];
  return items.length ? hoverZoom(el, items, (it) => it.querySelector('.frame') ?? it) : null;
}

export function init() {
  for (const el of slides) {
    slide(el.id, (tl, el) => {
      const leaves = [scrollMode ? null : zoom(el), own[el.id]?.(tl, el)];
      return () => leaves.forEach((f) => f?.());
    });
  }
}
