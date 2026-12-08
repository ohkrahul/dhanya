import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource/inter-tight/700.css';
import './styles/base.css';

import * as deck from './deck.js';
import * as slides from './sections/slides.js';
import { audiences, chapters, phases, DAY1, LAUNCH, DAY, DAYS } from './data.js';

// Three looks of one pitch: /documentary, /archive, /launch-night (or ?v=). Same slides and copy; each look brings
// its own CSS (palette, type) and motion. T, or the look's name in the presenter bar, switches on the same slide.
const LOOKS = {
  documentary: () => Promise.all([import('./variants/documentary.css'), import('./variants/documentary.js')]),
  archive: () => Promise.all([import('./variants/archive.css'), import('./variants/archive.js')]),
  'launch-night': () => Promise.all([import('./variants/launch-night.css'), import('./variants/launch-night.js')]),
};
const names = Object.keys(LOOKS);
const fromPath = location.pathname.split('/').filter(Boolean).pop();
const fromQuery = new URLSearchParams(location.search).get('v');
const look = names.includes(fromPath) ? fromPath : names.includes(fromQuery) ? fromQuery : 'documentary';
document.documentElement.dataset.variant = look;

const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
// the five audiences colour the 100 wall; this spreads them so no column or row repeats a colour
const cat = (i) => (i * 3 + Math.floor(i / 10)) % 5;

const lists = {
  audiences: () => audiences.map((a, i) => `<li data-reveal style="--c:var(--cat-${i})"><span class="p-n">${i + 1}</span><b>${a.name}</b><p>${a.line}</p></li>`).join(''),
  chapters: () => chapters.map(([t, q]) => `<li data-reveal><b>${t}</b><p>${q}</p></li>`).join(''),
  legend: () => audiences.map((a, i) => `<li style="--c:var(--cat-${i})">${a.name}</li>`).join(''),
  wall: () => Array.from({ length: 100 }, (_, i) => `<li style="--c:var(--cat-${cat(i)})"><span>${String(i + 1).padStart(3, '0')}</span></li>`).join(''),
  phases: () => phases.map((p, i) => `<li><span class="p-n">${i + 1}</span><b>${p.name}</b><small>${p.days}</small><p>${p.line}</p></li>`).join(''),
  strip: () => {
    const head = Array.from({ length: DAYS }, (_, k) => {
      const d = new Date(DAY1.getTime() + k * DAY);
      const [day, mon] = fmt(d).split(' ');
      const first = k === 0 || day === '1';
      return `<span class="sd${k === DAYS - 1 ? ' is-launch' : ''}" style="grid-column:${k + 2}"><small>${first ? mon : ''}</small><b>${day}</b></span>`;
    }).join('');
    const rows = phases.map((p, i) => `<span class="sr-name" style="grid-row:${i + 2}"><b>${i + 1}</b> ${p.name}</span>`
      + `<i class="bar" style="grid-row:${i + 2};grid-column:${p.from + 1} / ${p.to + 2}"></i>`).join('');
    const post = `<span class="sd is-post" style="grid-column:${DAYS + 2}"><small>Post</small><b>›</b></span>`; // Oprah's POV, after launch
    return `<span class="sd-label">Day</span>${head}${post}${rows}<span class="today" hidden></span>`;
  },
};

/** The live countdown to the launch (open, timeline and close slides). */
function countdown() {
  const els = [...document.querySelectorAll('[data-cd]')];
  const tick = () => {
    const ms = Math.max(0, LAUNCH - Date.now());
    const v = { d: Math.floor(ms / DAY), h: Math.floor(ms / 3.6e6) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
    els.forEach((el) => (el.textContent = String(v[el.dataset.cd]).padStart(2, '0')));
  };
  tick();
  setInterval(tick, 1000);
}

async function start() {
  document.querySelectorAll('[data-list]').forEach((el) => (el.innerHTML = lists[el.dataset.list]()));
  countdown();
  const [, { default: v }] = await LOOKS[look]();
  await document.fonts.ready;
  Object.assign(deck.config, { name: v.name, enter: v.enter, strike: v.strike });
  deck.config.switchVariant = () => {
    try {
      sessionStorage.setItem('resume', window.deck.state.id);
    } catch {}
    location.href = `/${names[(names.indexOf(look) + 1) % names.length]}${location.search}`;
  };
  slides.init();
  document.documentElement.classList.remove('is-loading');
  deck.start(0.2);
  document.documentElement.classList.add('is-ready'); // read by scripts/smoke.mjs
}

start();
