import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource/inter-tight/700.css';
import './dreamers.css';
import qrcode from 'qrcode-generator';
import { audiences, chapters } from '../data.js';

// The Dreamers' Project, as the deck describes it (slides 10–16): five chapters with a progress indicator and
// save-and-return, then what a selected dreamer gets: the selection email + SMS, the 72-hour confirmation and the
// non-transferable QR pass. A front-end demo: answers stay in this browser (localStorage); nothing is sent.

const KEY = 'aao-dreamer-demo';
const SHORT = ['About you', 'Your dream', 'The odds', 'Your journey', 'The future'];
const QUESTIONS = chapters.slice(1).map(([, q]) => q.split(/(?<=\?)\s+/)); // chapters 2–5: three questions each
const ABOUT = [
  ['name', 'Name', 'text', true, 'name'], ['age', 'Age', 'number', false, ''], ['city', 'City / state', 'text', true, 'address-level2'],
  ['email', 'Email', 'email', true, 'email'], ['mobile', 'Mobile', 'tel', false, 'tel'], ['occupation', 'Occupation', 'text', false, 'organization-title'],
];
const blank = () => ({ view: 'form', step: 0, data: { q: Array(12).fill('') }, consent: false, id: '', needs: { diet: '', access: '' } });

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const first = () => esc((state.data.name || 'Dreamer').trim().split(/\s+/)[0]);

function load() {
  try {
    return { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return blank();
  }
}
let state = load();
let welcome = !!(state.data.name || state.data.q.some(Boolean)); // a returning dreamer, until they type
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {} // storage blocked: the demo still works, it just won't remember
};

const app = document.querySelector('.app');

// ---- the five chapters -------------------------------------------------------------------------------------
function progress() {
  const at = state.view === 'review' ? 5 : state.step;
  return `<ol class="prog" aria-label="Progress">${[...SHORT, 'Review'].map((s, i) =>
    `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><span>${String(i + 1).padStart(2, '0')}</span>${s}</li>`).join('')}</ol>`;
}

function chapter() {
  const s = state.step;
  const d = state.data;
  const fields = s === 0
    ? ABOUT.map(([k, label, type, req, auto]) => `<label class="f"><span>${label}${req ? ' *' : ''}</span><input name="${k}" type="${type}" ${req ? 'required' : ''} ${type === 'number' ? 'min="10" max="110"' : ''} autocomplete="${auto || 'off'}" value="${esc(d[k])}" /></label>`).join('')
      + `<label class="f f-photo"><span>Photograph</span><input name="photo" type="file" accept="image/*" />${d.photo ? `<img src="${d.photo}" alt="Your photograph" />` : '<i>Stays on this device in the demo.</i>'}</label>`
    : QUESTIONS[s - 1].map((q, i) => `<label class="f f-wide"><span>${esc(q)}${i === 0 ? ' *' : ''}</span><textarea name="q${(s - 1) * 3 + i}" rows="3" ${i === 0 ? 'required' : ''}>${esc(d.q[(s - 1) * 3 + i])}</textarea></label>`).join('');
  return `${welcome ? `<p class="welcome">Welcome back${d.name ? ', ' + first() : ''}. Your answers are saved on this device.</p>` : ''}
    ${progress()}
    <form class="chapter" novalidate>
      <h3>${esc(chapters[s][0])}</h3>
      <div class="fields">${fields}</div>
      <div class="actions">
        ${s ? '<button type="button" class="btn btn-line" data-go="back">← Back</button>' : ''}
        <button type="button" class="btn btn-ghost" data-go="later">Save and finish later</button>
        <button type="submit" class="btn">${s === 4 ? 'Review my story →' : 'Save & continue →'}</button>
      </div>
    </form>`;
}

function review() {
  const d = state.data;
  const about = ABOUT.filter(([k]) => d[k]).map(([k, label]) => `<li><b>${label}</b>${esc(d[k])}</li>`).join('');
  const qs = QUESTIONS.map((qq, c) => `<div class="rv-ch"><h4>${esc(chapters[c + 1][0])} <button type="button" class="edit" data-step="${c + 1}">Edit</button></h4>
    ${qq.map((q, i) => d.q[c * 3 + i] ? `<p><b>${esc(q)}</b>${esc(d.q[c * 3 + i])}</p>` : '').join('')}</div>`).join('');
  return `${progress()}
    <form class="chapter review" novalidate>
      <h3>Review your story</h3>
      <div class="rv-ch"><h4>01 / About you <button type="button" class="edit" data-step="0">Edit</button></h4>${d.photo ? `<img class="rv-photo" src="${d.photo}" alt="" />` : ''}<ul>${about}</ul></div>
      ${qs}
      <label class="consent"><input type="checkbox" name="consent" required ${state.consent ? 'checked' : ''} /> I consent to my first name, city, photograph and dream being shown on the Dreamers' Wall, and to being contacted about the launch.</label>
      <div class="actions">
        <button type="button" class="btn btn-line" data-go="back">← Back</button>
        <button type="submit" class="btn">Submit my story</button>
      </div>
    </form>`;
}

// ---- after submitting: received → selected (email + SMS) → the pass ----------------------------------------
function done() {
  return `<div class="card done-card"><p class="kicker">Entry received</p><h3>Thank you, ${first()}.</h3>
    <p>Your story is in. Every complete entry is read by two independent reviewers, then a jury round, on the 100-point rubric below.</p>
    <p class="pid">Participant ID <b>${state.id}</b></p>
    <div class="actions"><a class="btn btn-line" href="#wall">See the Dreamers' Wall</a><button type="button" class="btn" data-go="email">See what a selected dreamer gets →</button></div></div>`;
}

function email() {
  return `<div class="inbox">
    <div class="card mail"><p class="mail-meta"><b>The Dreamers' Project</b><span>Subject: You're one of the 100</span></p>
      <p>Dear ${first()},</p>
      <p>Your story stood out. You have been selected as one of the 100 dreamers invited to the <i>Against All Odds</i> book launch on 9th January 2027 in Mumbai.</p>
      <p>Your participant ID is <b>${state.id}</b>. Please confirm your place within 72 hours.</p></div>
    <div class="sms"><span>SMS</span><p>Against All Odds: Congratulations ${first()}! You're one of the 100 dreamers. Confirm within 72 hours from your email. ID ${state.id}</p></div>
  </div>
  <form class="card confirm"><h3>Confirm your place</h3>
    <label class="f f-wide"><span>Dietary needs</span><input name="diet" value="${esc(state.needs.diet)}" /></label>
    <label class="f f-wide"><span>Accessibility needs</span><input name="access" value="${esc(state.needs.access)}" /></label>
    <div class="actions"><button type="submit" class="btn">Confirm my place →</button></div></form>`;
}

function pass() {
  const qr = qrcode(0, 'M');
  qr.addData(`AAO-DEMO|${state.id}|${state.data.name || ''}`);
  qr.make();
  return `<div class="pass">
    <div class="pass-l"><p class="kicker">Digital invitation · non-transferable</p>
      <p class="lockup"><b>Against<br />All Odds</b><span>The Dreamers'<br />Project</span></p>
      <h3>${esc(state.data.name || 'Dreamer')}</h3><p class="one">One of the 100</p>
      <p>Book launch · 9th January 2027 · Mumbai</p><p class="pid">Participant ID <b>${state.id}</b></p></div>
    <div class="pass-r">${qr.createSvgTag({ cellSize: 4, margin: 2, alt: 'Your entry QR pass' })}<small>Show this QR and a photo ID at the Dreamers' registration desk.</small></div>
  </div>
  <div class="actions"><button type="button" class="btn btn-line" data-go="reset">Start over (clears the demo)</button></div>`;
}

function render() {
  app.innerHTML = { form: chapter, review, done, email, pass }[state.view]();
  wall();
}

function wall() {
  const d = state.data;
  const mine = state.id && state.consent
    ? `<li class="me">${d.photo ? `<img src="${d.photo}" alt="" />` : `<span class="ini">${first()[0]}</span>`}<b>${first()}</b><small>${esc(d.city)}</small><p>${esc((d.q[0] || '').slice(0, 140))}</p></li>` : '';
  document.querySelector('.dwall').innerHTML = mine + Array.from({ length: mine ? 5 : 6 }, () => '<li class="empty"><span class="ini">?</span><b>Your story could be here</b><a href="#share">Share your dream</a></li>').join('');
  const dots = document.querySelector('.dots');
  dots.classList.toggle('has-me', state.view === 'pass');
}

// ---- input ------------------------------------------------------------------------------------------------
app.addEventListener('input', (e) => {
  const { name, value, type, checked } = e.target;
  if (type === 'file') return;
  if (name === 'consent') state.consent = checked;
  else if (name === 'diet' || name === 'access') state.needs[name] = value;
  else if (/^q\d+$/.test(name)) state.data.q[+name.slice(1)] = value;
  else state.data[name] = value;
  welcome = false;
  save();
});

app.addEventListener('change', (e) => {
  if (e.target.name !== 'photo' || !e.target.files[0]) return;
  const img = new Image();
  img.onload = () => {
    // a small copy, so it fits in localStorage
    const s = Math.min(1, 320 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement('canvas'), { width: img.width * s, height: img.height * s });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    state.data.photo = c.toDataURL('image/jpeg', 0.82);
    URL.revokeObjectURL(img.src);
    save();
    render();
  };
  img.src = URL.createObjectURL(e.target.files[0]);
});

app.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]')?.dataset.go;
  const edit = e.target.closest('.edit');
  if (edit) Object.assign(state, { view: 'form', step: +edit.dataset.step });
  else if (go === 'back') state.view === 'review' ? (state.view = 'form') : state.step--;
  else if (go === 'later') return toast('Saved on this device. Come back any time; your story will be waiting.');
  else if (go === 'email') state.view = 'email';
  else if (go === 'reset') state = blank();
  else return;
  save();
  render();
  app.scrollIntoView({ block: 'start', behavior: 'smooth' });
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!e.target.reportValidity()) return;
  if (state.view === 'form') state.step < 4 ? state.step++ : (state.view = 'review');
  else if (state.view === 'review') Object.assign(state, { view: 'done', id: `AAO-27-${String(Math.floor(Math.random() * 1e5)).padStart(5, '0')}` });
  else if (state.view === 'email') state.view = 'pass';
  save();
  render();
  app.scrollIntoView({ block: 'start', behavior: 'smooth' });
});

// the pitch shows this page twice (laptop + phone): what's typed in one appears in the other
addEventListener('storage', (e) => e.key === KEY && ((state = load()), render()));

function toast(text) {
  const t = Object.assign(document.createElement('p'), { className: 'toast', textContent: text });
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

document.querySelector('[data-list="audiences"]').innerHTML = audiences.map((a, i) => `<li><span>${i + 1}</span><b>${a.name}</b><p>${a.line}</p></li>`).join('');
document.querySelector('[data-list="dots"]').innerHTML = Array.from({ length: 100 }, () => '<i></i>').join('');
render();
