// Pitón app: routing, screens, lesson player, state and PWA glue.
import { tracks, allUnits, findLesson, findUnit, findExercise, trackOfLesson, nextLessonInTrack } from './course/index.js';
import * as S from './store.js';
import { python } from './python.js';

const app = document.getElementById('app');
const toastRoot = document.getElementById('toast-root');
const SITE_URL = 'https://7owy.fun';
const APP_VERSION = 'v3.0.0';

// ---------- state ----------
let state = S.loadState(localStorage);
let stats = S.computeStats(state);
const cleanups = [];
function onCleanup(fn) { cleanups.push(fn); }
function clearCleanups() { while (cleanups.length) { try { cleanups.pop()(); } catch {} } }

function persist() { stats = S.computeStats(state); S.saveState(localStorage, state); updateChips(); }
function commit(now = Date.now()) {
  persist();
  const unlocked = S.evaluateAchievements(state, now);
  persist();
  for (const id of unlocked) {
    const a = S.ACHIEVEMENTS.find((x) => x.id === id);
    if (a) achievementToast(a);
  }
  return unlocked;
}

// ---------- helpers ----------
function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fmt(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
function siteFooter(note = '') {
  return `<footer class="site-footer">${note ? `<span class="site-foot-note">${note}</span>` : ''}<a class="site-link" href="${SITE_URL}" target="_blank" rel="noopener noreferrer"><span class="site-globe">🌐</span><span class="site-link-text"><b>Mi website</b><small>7owy.fun</small></span><span class="site-arrow">↗</span></a></footer>`;
}
function trackLessons(track) { return track.units.flatMap((u) => u.lessons); }
function nextPendingLesson(track) {
  const lessons = trackLessons(track);
  const doneIds = new Set(lessons.filter((l) => state.lessons[l.id]?.done).map((l) => l.id));
  for (let i = 0; i < lessons.length; i += 1) {
    if (!doneIds.has(lessons[i].id)) return i === 0 || doneIds.has(lessons[i - 1].id) ? lessons[i] : null;
  }
  return null;
}
function h(tag, attrs, children) {
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs) if (k === 'class') el.className = attrs[k]; else if (k === 'style') el.setAttribute('style', attrs[k]); else el.setAttribute(k, attrs[k]);
  if (children != null) el.innerHTML = Array.isArray(children) ? children.join('') : children;
  return el;
}
function setHtml(html) { app.innerHTML = html; }

function toast(msg, emoji = '', ms = 2600, opts = {}) {
  const el = document.createElement('div');
  el.className = 'toast' + (opts.type ? ' ' + opts.type : '');
  el.innerHTML = `<span class="em">${emoji}</span><span>${esc(msg)}</span>` + (opts.button ? `<button class="toast-btn" type="button">${esc(opts.button)}</button>` : '');
  toastRoot.appendChild(el);
  if (opts.button) el.querySelector('.toast-btn').addEventListener('click', () => { opts.onClick?.(); el.remove(); });
  setTimeout(() => { el.classList.add('leaving'); setTimeout(() => el.remove(), 260); }, ms);
}

function achievementToast(a) { toast(`Logro desbloqueado: ${a.title}`, a.emoji, 3200, { type: 'ach' }); }

function heartsLabel() { return state.settings.infiniteHearts ? '❤️ ∞' : `❤️ ${stats.hearts}`; }
function updateChips() {
  const s = document.getElementById('chip-streak');
  const hr = document.getElementById('chip-hearts');
  const x = document.getElementById('chip-xp');
  if (s) s.textContent = `🔥 ${stats.streak}`;
  if (hr) hr.textContent = heartsLabel();
  if (x) x.textContent = `⚡ ${state.xp}`;
  const oc = document.getElementById('offline-chip');
  if (oc) oc.textContent = offlineLabel();
}
function offlineLabel() {
  if (!offlineReady) return navigator.onLine ? 'Preparando modo offline…' : 'Sin conexión';
  return navigator.onLine ? 'Listo sin conexión ✅' : 'Sin conexión · funciona';
}

// audio
let audioCtx = null;
function ensureAudio() { if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch {} } return audioCtx; }
function beep(freq = 660, dur = 0.12, type = 'sine', when = 0) {
  if (!state.settings.sound) return;
  const ctx = ensureAudio(); if (!ctx) return;
  const osc = ctx.createOscillator(); const gain = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + when + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + when); osc.stop(ctx.currentTime + when + dur + 0.02);
}
function playCorrect() { beep(659, 0.09); setTimeout(() => beep(880, 0.13), 95); }
function playWrong() { beep(220, 0.22, 'sawtooth'); }
function playWin() { [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.14, 'triangle', i * 0.11)); }
function buzz(ms = 15) { if (state.settings.haptics && navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } }

function confetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  const colors = ['#57cc99', '#fbbf24', '#60a5fa', '#f87171', '#a78bfa', '#f472b6'];
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = (0.9 + Math.random() * 1.3) + 's';
    p.style.animationDelay = (Math.random() * 0.3) + 's';
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2200);
}

// ---------- routing ----------
function getRoute() {
  const h = (location.hash || '#/').replace(/^#\/?/, '');
  const [name, arg] = h.split('/');
  return { name: name || 'home', arg: arg ? decodeURIComponent(arg) : '' };
}
function go(hash) { location.hash = hash; }

async function render() {
  clearCleanups();
  if (!state.onboardingDone) { renderWelcome(); return; }
  const r = getRoute();
  if (r.name === 'lesson' && r.arg) return startLessonRoute(r.arg);
  if (r.name === 'review') return renderReview();
  if (r.name === 'playground') return renderPlayground();
  if (r.name === 'kali') return renderKali();
  if (r.name === 'profile') return renderProfile();
  return renderHome();
}
window.addEventListener('hashchange', render);

// ---------- welcome ----------
function renderWelcome() {
  setHtml(`
    <div class="screen welcome">
      <div class="welcome-glow" aria-hidden="true"></div>
      <img class="hero" src="./assets/img/mascot-640.png" alt="Mascota Pitón" />
      <span class="welcome-pill">🐍 Python + 🛡️ Kali Linux · 100 % sin conexión</span>
      <h1>Aprende Python <span class="grad-text">de verdad</span></h1>
      <p class="lead">De cero a proyectos reales, con teoría clara, práctica en tu navegador y un curso de ciberseguridad con Kali Linux.</p>
      <div class="hero-stats">
        <div class="hero-stat"><b>32</b><span>unidades de Python</span></div>
        <div class="hero-stat"><b>12</b><span>unidades de Kali</span></div>
        <div class="hero-stat"><b>1056</b><span>ejercicios</span></div>
        <div class="hero-stat"><b>176</b><span>tarjetas de teoría</span></div>
      </div>
      <ul class="feature-list">
        <li><span>🐍</span><span><b>Python completo:</b> 32 unidades y 128 lecciones, desde print hasta algoritmos, SQL, APIs, proyectos y entrevistas.</span></li>
        <li><span>🛡️</span><span><b>Ciberseguridad con Kali Linux:</b> 12 unidades y 48 lecciones, siempre en laboratorio legal y con avisos éticos.</span></li>
        <li><span>⚡</span><span><b>1056 ejercicios</b> y <b>176 tarjetas de teoría</b> con ejemplos, consejos y práctica real.</span></li>
        <li><span>🧠</span><span><b>Python de verdad</b> en tu navegador, sin wifi.</span></li>
        <li><span>🔥</span><span><b>Rachas, logros y repaso inteligente</b> para no perder el ritmo.</span></li>
      </ul>
      <label class="field-label" for="welcome-name">Tu nombre (opcional)</label>
      <input id="welcome-name" class="input" type="text" maxlength="20" placeholder="Ana" />
      <label class="field-label">Meta diaria de XP</label>
      <div class="seg" id="goal-seg">
        <button type="button" data-goal="20">Relajado · 20 XP</button>
        <button type="button" data-goal="40" class="sel">Normal · 40 XP</button>
        <button type="button" data-goal="60">Intenso · 60 XP</button>
      </div>
      <div style="margin-top:16px">
        <button id="start-btn" class="btn primary">Empezar 🚀</button>
      </div>
      ${siteFooter(`Hecho por llnzfr · ${APP_VERSION}`)}
    </div>
  `);
  let goal = 40;
  document.querySelectorAll('#goal-seg button').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#goal-seg button').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel'); goal = +b.dataset.goal;
    });
  });
  document.getElementById('start-btn').addEventListener('click', () => {
    state.profile.name = document.getElementById('welcome-name').value.trim().slice(0, 20);
    state.profile.dailyGoal = goal;
    state.onboardingDone = true;
    persist(); commit();
    go('#/');
  });
}

// ---------- home ----------
function pathHtml(units) {
  const html = [];
  units.forEach((u, ui) => {
    const doneLessons = u.lessons.filter((l) => state.lessons[l.id]?.done).length;
    const unitDone = doneLessons === u.lessons.length;
    const pct = Math.round((doneLessons / u.lessons.length) * 100);
    const prevUnitDone = ui === 0 || units[ui - 1].lessons.every((l) => state.lessons[l.id]?.done);
    const uc = u.color;
    html.push(`<div class="unit-card ${unitDone ? 'completed' : ''}" style="--uc:${uc}">`);
    html.push(`<div class="unit-head">`);
    html.push(`<div class="unit-emoji">${u.emoji}</div>`);
    html.push(`<div class="unit-head-text"><div class="unit-title">${esc(u.title)}</div><div class="unit-sub">${esc(u.description)}</div></div>`);
    if (unitDone) html.push(`<span class="unit-done-badge">✅ Completada</span>`);
    else html.push(`<span class="unit-progress">${doneLessons}/${u.lessons.length}</span>`);
    html.push(`</div>`);
    html.push(`<div class="unit-meter" aria-hidden="true"><i style="width:${pct}%"></i></div>`);
    html.push(`<div class="path">`);
    const shifts = [0, 44, 0, -44];
    u.lessons.forEach((l, li) => {
      const done = !!state.lessons[l.id]?.done;
      const prevLessonDone = li === 0 || !!state.lessons[u.lessons[li - 1].id]?.done;
      const unlocked = prevUnitDone && prevLessonDone;
      const isCurrent = !done && unlocked;
      const cls = done ? 'done' : isCurrent ? 'current' : unlocked ? 'open' : 'locked';
      const icon = done ? '✓' : isCurrent ? '▶' : unlocked ? '○' : '🔒';
      const sub = done ? `Mejor: ${Math.round((state.lessons[l.id].best || 0) * 100)}%` : unlocked ? 'Disponible' : 'Bloqueada';
      html.push(`<div class="node-wrap ${cls}" style="--shift:${shifts[li % 4]}px">`);
      html.push(`<button class="node ${cls}" data-lesson="${l.id}" style="--uc:${uc}" aria-label="${esc(l.title)}">${icon}</button>`);
      html.push(`<div class="node-info"><span class="node-title"><span class="node-num">${li + 1}</span>${esc(l.title)}</span><span class="node-sub">${esc(sub)}</span></div>`);
      html.push(`</div>`);
    });
    html.push(`</div></div>`);
  });
  return html.join('');
}

function bindPath(pathEl, units) {
  pathEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.node');
    if (!btn) return;
    const id = btn.dataset.lesson;
    const lesson = findLesson(id);
    if (!lesson) return;
    const u = findUnit(lesson.unitId);
    const li = u.lessons.findIndex((x) => x.id === id);
    const prevUnitDone = units.indexOf(u) === 0 || units[units.indexOf(u) - 1].lessons.every((l) => state.lessons[l.id]?.done);
    const prevLessonDone = li === 0 || !!state.lessons[u.lessons[li - 1].id]?.done;
    if (!(prevUnitDone && prevLessonDone)) { toast('Completa la lección anterior para desbloquearla.', '🔒'); buzz(30); return; }
    go('#/lesson/' + id);
  });
}

function renderHome() {
  const pythonTrack = tracks.find((t) => t.id === 'python');
  const name = state.profile.name || 'amigo';
  const todayXp = stats.todayXp;
  const goal = state.profile.dailyGoal;
  const pct = Math.min(100, Math.round((todayXp / goal) * 100));
  const level = stats.level;
  const pyTotal = stats.pythonLessonsTotal;
  const pyPct = pyTotal ? Math.round((stats.pythonLessonsDone / pyTotal) * 100) : 0;
  const nextLesson = nextPendingLesson(pythonTrack);
  const kaliTrack = tracks.find((t) => t.id === 'kali');
  const kaliLessons = trackLessons(kaliTrack);
  const kaliExercises = kaliLessons.reduce((n, l) => n + l.exercises.length, 0);
  setHtml(`
    <div class="screen home-screen">
      ${topbar()}
      <div class="card goal-card">
        <div class="goal-avatar"><img src="./assets/img/mascot-320.png" alt="" /><span class="goal-level">${level.level}</span></div>
        <div class="grow">
          <div class="goal-head"><span>Hola, ${esc(name)} 👋</span><span class="level-tag">Nivel ${level.level}</span></div>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <div class="goal-meta">
            <span class="muted small">Meta diaria ${todayXp}/${goal} XP</span>
            ${stats.goalMet ? '<span class="chip good-chip">✅ Meta conseguida</span>' : `<span class="muted small">Faltan ${Math.max(0, goal - todayXp)} XP</span>`}
          </div>
          <div class="bar subtle" style="height:6px;margin-top:8px"><i style="width:${level.progress * 100}%"></i></div>
          <div class="muted small" style="margin-top:4px">${level.xpInLevel}/${level.xpForNext} XP para el nivel ${level.level + 1} · ${state.xp} XP totales</div>
        </div>
      </div>
      <div class="card track-summary" style="--tc:#57cc99">
        <div class="ts-head">
          <div class="ts-title"><span class="ts-ic">🐍</span><div><b>Ruta Python</b><span class="muted small">${pythonTrack.units.length} unidades · ${pyTotal} lecciones</span></div></div>
          <span class="ts-pct">${pyPct}%</span>
        </div>
        <div class="bar"><i style="width:${pyPct}%"></i></div>
        <div class="ts-foot">
          <span class="muted small">${stats.pythonLessonsDone}/${pyTotal} lecciones completadas</span>
          ${nextLesson ? `<button class="btn primary small ts-btn" id="continue-btn">▶ Continuar</button>` : '<span class="chip good-chip">✅ Ruta completada</span>'}
        </div>
      </div>
      <a class="card kali-promo" href="#/kali">
        <div class="track-emoji">🛡️</div>
        <div class="grow">
          <b>Ruta Ciberseguridad con Kali Linux</b>
          <span class="muted small">${kaliTrack.units.length} unidades · ${kaliLessons.length} lecciones · ${kaliExercises} ejercicios. Aprende en un laboratorio legal.</span>
        </div>
        <span class="promo-arrow">→</span>
      </a>
      <div class="path-head"><span class="path-title">Tu camino en Python</span><span class="muted small">Toca una lección para empezar</span></div>
      <div id="path"></div>
      ${siteFooter(`Hecho con 💚 por llnzfr · ${APP_VERSION}`)}
    </div>
    ${tabbar('home')}
  `);
  const path = document.getElementById('path');
  path.innerHTML = pathHtml(pythonTrack.units);
  bindPath(path, pythonTrack.units);
  const cont = document.getElementById('continue-btn');
  if (cont && nextLesson) cont.addEventListener('click', () => go('#/lesson/' + nextLesson.id));
  bindTabbar();
  updateChips();
}

function renderKali() {
  const track = tracks.find((t) => t.id === 'kali');
  const lessonsTotal = track.units.reduce((n, u) => n + u.lessons.length, 0);
  const lessonsDone = track.units.reduce((n, u) => n + u.lessons.filter((l) => state.lessons[l.id]?.done).length, 0);
  const exercisesTotal = track.units.reduce((n, u) => n + u.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
  const unitsDone = track.units.filter((u) => u.lessons.every((l) => state.lessons[l.id]?.done)).length;
  const pct = Math.min(100, Math.round((lessonsDone / lessonsTotal) * 100));
  setHtml(`
    <div class="screen">
      ${topbar()}
      <div class="card track-hero" style="--tc:${track.color}">
        <div class="track-emoji">${track.emoji}</div>
        <div class="grow">
          <div class="unit-title">${esc(track.title)}</div>
          <p class="muted small" style="margin:4px 0 8px">${esc(track.description)}</p>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <div class="muted small">${lessonsDone}/${lessonsTotal} lecciones · ${unitsDone}/${track.units.length} unidades · ${exercisesTotal} ejercicios</div>
        </div>
      </div>
      <div class="card legal-note">⚖️ <b>Solo para prácticas legales.</b> Aprende en tu propio laboratorio (máquinas virtuales aisladas) o con autorización escrita. Nunca pruebes técnicas en sistemas ajenos.</div>
      <div class="path-head"><span class="path-title">Ruta Kali Linux</span><span class="muted small">${track.units.length} unidades · ${lessonsTotal} lecciones</span></div>
      <div id="path"></div>
      ${siteFooter(`Kali Linux · ${track.units.length} unidades · ${exercisesTotal} ejercicios · <a href="#/">Volver a Python</a>`)}
    </div>
    ${tabbar('kali')}
  `);
  const path = document.getElementById('path');
  path.innerHTML = pathHtml(track.units);
  bindPath(path, track.units);
  bindTabbar();
  updateChips();
}

function topbar() {
  return `<header class="topbar">
    <div class="brand"><img src="./assets/img/mascot-320.png" alt="" /><span>Pitón</span></div>
    <div class="chips">
      <span class="chip" id="chip-streak">🔥 ${stats.streak}</span>
      <span class="chip" id="chip-hearts">${heartsLabel()}</span>
      <span class="chip" id="chip-xp">⚡ ${state.xp}</span>
      <span class="chip offline" id="offline-chip">${offlineLabel()}</span>
    </div>
  </header>`;
}

function tabbar(active) {
  const items = [
    { id: 'home', href: '#/', icon: '🏠', label: 'Inicio' },
    { id: 'review', href: '#/review', icon: '♻️', label: 'Repasar' },
    { id: 'playground', href: '#/playground', icon: '🐍', label: 'Python' },
    { id: 'kali', href: '#/kali', icon: '🛡️', label: 'Kali' },
    { id: 'profile', href: '#/profile', icon: '👤', label: 'Perfil' },
  ];
  return `<nav class="tabbar" aria-label="Navegación principal"><div class="tabbar-inner">
    ${items.map((it) => `<a class="tab ${active === it.id ? 'active' : ''}" href="${it.href}"><span class="ic">${it.icon}</span><span>${it.label}</span></a>`).join('')}
  </div></nav>`;
}

function bindTabbar() { /* anchors handle navigation */ }

// ---------- lesson player ----------
function startLessonRoute(lessonId) {
  const lesson = findLesson(lessonId);
  if (!lesson) { go('#/'); return; }
  const u = findUnit(lesson.unitId);
  const track = trackOfLesson(lessonId);
  const back = track ? track.route : '#/';
  if (!state.settings.infiniteHearts && stats.hearts <= 0) { renderNoHearts(() => startLessonRoute(lessonId), back); return; }
  startSession({ mode: 'lesson', lesson, exercises: lesson.exercises, theory: lesson.theory, title: lesson.title, accent: u.color, back });
}

function renderNoHearts(retry, back = '#/') {
  setHtml(`
    <div class="screen no-hearts">
      ${topbar()}
      <div class="big">💔</div>
      <h1>Sin corazones</h1>
      <p class="muted">Los corazones se recuperan solos. Vuelve cuando tengas al menos uno, o activa los corazones infinitos.</p>
      <div class="timer-big" id="heart-timer">--:--</div>
      <p class="muted small">Próximo corazón en</p>
      <div style="margin-top:14px;width:100%;max-width:320px;display:grid;gap:10px">
        <button class="btn primary" id="retry-btn" disabled>Empezar lección</button>
        <button class="btn ghost" id="inf-btn">Activar corazones infinitos</button>
        <button class="btn ghost" id="back-btn">Volver al inicio</button>
      </div>
      ${siteFooter()}
    </div>
  `);
  const retryBtn = document.getElementById('retry-btn');
  const timer = document.getElementById('heart-timer');
  function tick() {
    S.refreshHearts(state, Date.now());
    stats = S.computeStats(state);
    const ms = stats.nextHeartMs;
    if (state.settings.infiniteHearts || stats.hearts > 0) {
      retryBtn.disabled = false;
      retryBtn.textContent = 'Empezar lección';
      timer.textContent = '¡Listo!';
    } else {
      retryBtn.disabled = true;
      const m = Math.floor(ms / 60000); const s = Math.floor((ms % 60000) / 1000);
      timer.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    updateChips();
  }
  tick();
  const iv = setInterval(tick, 1000);
  onCleanup(() => clearInterval(iv));
  retryBtn.addEventListener('click', () => { clearInterval(iv); retry(); });
  document.getElementById('inf-btn').addEventListener('click', () => {
    state.settings.infiniteHearts = true; persist(); commit(); toast('Corazones infinitos activados', '❤️'); retry();
  });
  document.getElementById('back-btn').addEventListener('click', () => { clearInterval(iv); go(back); });
  updateChips();
}

let session = null;
function startSession(cfg) {
  const theoryStep = cfg.theory ? [{ type: 'theory', blocks: cfg.theory.blocks || [], title: cfg.title }] : [];
  session = {
    ...cfg,
    steps: [...theoryStep, ...cfg.exercises],
    index: 0,
    correct: 0,
    xpStart: state.xp,
    counted: false,
    usedSolution: false,
    attempts: 0,
    fillVals: [],
    fillBank: [],
    orderAnswer: [],
    orderBank: [],
  };
  renderExercise();
}

function renderExercise() {
  if (!session) return;
  const ex = session.steps[session.index];
  session.counted = false;
  session.usedSolution = false;
  session.attempts = 0;
  const total = session.steps.length;
  const pct = Math.round((session.index / total) * 100);
  setHtml(`
    <div class="screen lesson-screen" style="--accent:${session.accent}">
      <header class="lesson-top">
        <button class="icon-btn" id="lesson-exit" aria-label="Salir">✕</button>
        <div class="lesson-progress"><div class="bar"><i style="width:${pct}%"></i></div></div>
        <span class="chip" id="lesson-hearts">${heartsLabel()}</span>
      </header>
      <main class="lesson-body" id="lesson-body"></main>
      <footer class="lesson-foot" id="lesson-foot"></footer>
      ${siteFooter()}
    </div>
  `);
  document.getElementById('lesson-exit').addEventListener('click', () => {
    if (session.index > 0 && session.index < session.exercises.length) {
      if (!confirm('¿Salir de la lección? Perderás el progreso de esta lección.')) return;
    }
    go(session.back || '#/');
  });
  const body = document.getElementById('lesson-body');
  const foot = document.getElementById('lesson-foot');
  if (ex.type === 'theory') renderTheory(ex, body, foot);
  else if (ex.type === 'choice') renderChoice(ex, body, foot);
  else if (ex.type === 'fill') renderFill(ex, body, foot);
  else if (ex.type === 'order') renderOrder(ex, body, foot);
  else if (ex.type === 'code') renderCode(ex, body, foot);
}

function renderTheory(ex, body, foot) {
  const blocks = (ex.blocks || []).map((b) => {
    if (typeof b === 'string') return `<p class="theory-p">${fmt(b)}</p>`;
    if (b.code != null) return `<pre class="code-block"><code>${esc(b.code)}</code></pre>`;
    if (Array.isArray(b.list)) return `<ul class="theory-list">${b.list.map((item) => `<li>${fmt(item)}</li>`).join('')}</ul>`;
    if (b.tip) return `<div class="callout tip"><b>💡 Consejo</b> ${fmt(b.tip)}</div>`;
    if (b.warn) return `<div class="callout warn"><b>⚠️ Importante</b> ${fmt(b.warn)}</div>`;
    if (b.h) return `<h3 class="theory-h">${esc(b.h)}</h3>`;
    return '';
  }).join('');
  body.innerHTML = `
    <div class="ex-tag">Teoría · ${session.index + 1}/${session.steps.length}</div>
    <h2 class="ex-prompt">${esc(ex.title || session.title || 'Concepto')}</h2>
    <div class="theory-card">${blocks}</div>
  `;
  foot.innerHTML = `<button class="btn primary" id="theory-next">¡A practicar! →</button>`;
  foot.querySelector('#theory-next').addEventListener('click', nextExercise);
}

function correctAnswerText(ex) {
  if (ex.type === 'choice') return ex.options[ex.answer];
  if (ex.type === 'fill') {
    const vals = ex.answers.map((a) => a[0]);
    let i = 0;
    return ex.code.replace(/___/g, () => vals[i++]);
  }
  if (ex.type === 'order') return ex.lines.join('\n');
  return ex.solution;
}

function finishExercise(correct, extraHtml) {
  if (session.counted) return;
  session.counted = true;
  if (correct && !session.usedSolution) session.correct += 1;
  const ex = session.steps[session.index];
  const now = Date.now();
  if (!correct && ex.type !== 'code' && !state.settings.infiniteHearts) S.loseHeart(state, now);
  S.countExerciseAnswers(state, ex.id, correct, now);
  S.recordExercise(state, ex.id, correct, now, { isCode: ex.type === 'code', review: session.mode === 'review' });
  if (correct) playCorrect(); else playWrong();
  buzz(correct ? 10 : 40);
  commit(now);
  const body = document.getElementById('lesson-body');
  body.classList.add('locked');
  const foot = document.getElementById('lesson-foot');
  foot.innerHTML = `
    <div class="feedback ${correct ? 'good' : 'bad'}">
      <div class="fb-title">${correct ? '¡Correcto! 🎉' : 'Casi… 💡'}</div>
      ${!correct ? `<div class="fb-answer">Respuesta correcta: <code>${esc(correctAnswerText(ex))}</code></div>` : ''}
      <p class="fb-explain">${fmt(ex.explain)}</p>
      ${extraHtml || ''}
      <button class="btn primary" id="next-btn">Continuar</button>
    </div>
  `;
  foot.querySelector('#next-btn').addEventListener('click', nextExercise);
}

function nextExercise() {
  session.index += 1;
  if (session.index >= session.steps.length) showResults();
  else renderExercise();
}

function showResults() {
  const total = session.exercises.length;
  const acc = S.accuracy(session.correct, total);
  let bonus = 0;
  const now = Date.now();
  if (session.mode === 'lesson') {
    const r = S.completeLesson(state, session.lesson, session.correct, total, now);
    bonus = r.bonus;
  }
  const unlocked = commit(now);
  playWin(); confetti();
  const pct = Math.round(acc * 100);
  const gained = state.xp - session.xpStart;
  const msg = pct === 100 ? '¡Perfecto! 🎉' : pct >= 80 ? '¡Muy bien! 💪' : pct >= 60 ? 'Buen trabajo 👏' : 'Sigue practicando 🌱';
  const medal = pct === 100 ? '🏆' : pct >= 80 ? '🌟' : pct >= 60 ? '👍' : '🌱';
  const nextLesson = session.mode === 'lesson' ? nextLessonInTrack(session.lesson.id) : null;
  const unlockedHtml = unlocked.length
    ? `<div class="unlocked-list">${unlocked.map((id) => {
        const a = S.ACHIEVEMENTS.find((x) => x.id === id);
        return a ? `<div class="unlocked-item"><span class="em">${a.emoji}</span><div><b>${esc(a.title)}</b><div class="muted small">${esc(a.desc)}</div></div></div>` : '';
      }).join('')}</div>`
    : '';
  const backHref = session.back || '#/';
  setHtml(`
    <div class="screen results">
      <div class="medal">${medal}</div>
      <h1>${msg}</h1>
      <p class="muted">${session.correct} de ${total} correctas a la primera · ${pct}%</p>
      <div class="result-grid">
        <div class="result-box"><b>${gained}</b><span>XP ganados</span></div>
        <div class="result-box"><b>${session.correct}</b><span>Correctas</span></div>
        <div class="result-box"><b>${total - session.correct}</b><span>Fallos</span></div>
      </div>
      ${bonus ? `<p class="muted small">Bonus por terminar la lección: +${bonus} XP</p>` : ''}
      ${unlockedHtml}
      <div style="width:100%;display:grid;gap:10px">
        ${nextLesson ? `<button class="btn primary" id="res-next">Siguiente lección →</button>` : `<button class="btn primary" id="res-home">Volver al inicio</button>`}
        <button class="btn ghost" id="res-repeat">Repetir lección</button>
        ${session.mode !== 'lesson' ? `<button class="btn ghost" id="res-review">Volver a repasar</button>` : ''}
      </div>
      ${siteFooter(`Pitón · ${APP_VERSION}`)}
    </div>
  `);
  const nextBtn = document.getElementById('res-next');
  if (nextBtn) nextBtn.addEventListener('click', () => go('#/lesson/' + nextLesson.id));
  const homeBtn = document.getElementById('res-home');
  if (homeBtn) homeBtn.addEventListener('click', () => go(backHref));
  document.getElementById('res-repeat').addEventListener('click', () => {
    if (!state.settings.infiniteHearts && stats.hearts <= 0) { go('#/'); return; }
    startSession({ ...session, index: 0, correct: 0, xpStart: state.xp, counted: false, usedSolution: false, attempts: 0 });
  });
  const reviewBtn = document.getElementById('res-review');
  if (reviewBtn) reviewBtn.addEventListener('click', () => go('#/review'));
}

// ---------- choice ----------
function renderChoice(ex, body, foot) {
  body.innerHTML = `
    <div class="ex-tag">Elige la respuesta correcta</div>
    <h2 class="ex-prompt">${fmt(ex.prompt)}</h2>
    ${ex.code ? `<pre class="code-block"><code>${esc(ex.code)}</code></pre>` : ''}
    <div class="options" id="options"></div>
  `;
  const opts = document.getElementById('options');
  ex.options.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.type = 'button';
    btn.innerHTML = fmt(o);
    btn.addEventListener('click', () => {
      opts.querySelectorAll('.option').forEach((b) => b.classList.remove('sel'));
      btn.classList.add('sel');
      foot.querySelector('#check-btn').disabled = false;
      foot.querySelector('#check-btn').dataset.sel = i;
    });
    opts.appendChild(btn);
  });
  foot.innerHTML = `<button class="btn primary" id="check-btn" disabled>Comprobar</button>`;
  foot.querySelector('#check-btn').addEventListener('click', () => {
    const sel = +foot.querySelector('#check-btn').dataset.sel;
    const ok = sel === ex.answer;
    opts.querySelectorAll('.option').forEach((b, i) => {
      b.classList.remove('sel');
      if (i === ex.answer) b.classList.add('good');
      else if (i === sel) b.classList.add('bad');
    });
    finishExercise(ok);
  });
}

// ---------- fill ----------
function renderFill(ex, body, foot) {
  session.fillVals = new Array((ex.code.match(/___/g) || []).length).fill(null);
  const tokens = ex.tokens.slice();
  session.fillBank = tokens.map((t, i) => ({ id: i, text: t, used: false }));
  body.innerHTML = `
    <div class="ex-tag">Completa el código</div>
    <h2 class="ex-prompt">${fmt(ex.prompt)}</h2>
    <div class="code-block fill-code" id="fill-code"></div>
    <div class="token-bank" id="token-bank"></div>
  `;
  foot.innerHTML = `<button class="btn primary" id="check-btn" disabled>Comprobar</button>`;
  const checkBtn = foot.querySelector('#check-btn');
  function rebuildFill() {
    const codeEl = document.getElementById('fill-code');
    const parts = ex.code.split('___');
    codeEl.textContent = '';
    parts.forEach((part, idx) => {
      codeEl.appendChild(document.createTextNode(part));
      if (idx < session.fillVals.length) {
        const blank = document.createElement('button');
        blank.type = 'button';
        blank.className = 'blank' + (session.fillVals[idx] !== null ? ' filled' : '');
        blank.textContent = session.fillVals[idx] !== null ? session.fillVals[idx] : '▢';
        blank.addEventListener('click', () => {
          if (session.fillVals[idx] !== null) {
            const val = session.fillVals[idx];
            session.fillVals[idx] = null;
            const bankItem = session.fillBank.find((b) => b.text === val && b.used);
            if (bankItem) bankItem.used = false;
            rebuildFill();
            rebuildBank();
            updateCheck();
          }
        });
        codeEl.appendChild(blank);
      }
    });
  }
  function rebuildBank() {
    const bankEl = document.getElementById('token-bank');
    bankEl.innerHTML = '';
    session.fillBank.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'token' + (b.used ? ' used' : '');
      btn.textContent = b.text;
      btn.addEventListener('click', () => {
        if (b.used) return;
        const emptyIdx = session.fillVals.findIndex((v) => v === null);
        if (emptyIdx === -1) return;
        session.fillVals[emptyIdx] = b.text;
        b.used = true;
        rebuildFill();
        rebuildBank();
        updateCheck();
      });
      bankEl.appendChild(btn);
    });
  }
  function updateCheck() {
    checkBtn.disabled = session.fillVals.some((v) => v === null);
  }
  rebuildFill();
  rebuildBank();
  updateCheck();
  checkBtn.addEventListener('click', () => {
    const ok = ex.answers.every((acc, i) => acc.includes(session.fillVals[i]));
    finishExercise(ok);
  });
}

// ---------- order ----------
function renderOrder(ex, body, foot) {
  const distractors = ex.distractors || ex.extra?.distractors || [];
  const lines = ex.lines.slice();
  const allLines = [...lines, ...distractors];
  session.orderAnswer = [];
  const shuffled = allLines.slice().sort(() => Math.random() - 0.5);
  // avoid presenting already-correct order for the base lines
  if (shuffled.slice(0, lines.length).join('§') === lines.join('§') && allLines.length === lines.length) {
    shuffled.push(shuffled.shift());
  }
  session.orderBank = shuffled.map((t, i) => ({ id: i + '-' + t, text: t }));
  body.innerHTML = `
    <div class="ex-tag">Ordena las líneas</div>
    <h2 class="ex-prompt">${fmt(ex.prompt)}</h2>
    <div class="order-answer" id="order-answer"></div>
    <div class="order-bank" id="order-bank"></div>
  `;
  foot.innerHTML = `<button class="btn primary" id="check-btn" disabled>Comprobar</button>`;
  const checkBtn = foot.querySelector('#check-btn');
  const answerEl = document.getElementById('order-answer');
  const bankEl = document.getElementById('order-bank');
  function rebuild() {
    answerEl.innerHTML = '';
    session.orderAnswer.forEach((id) => {
      const item = session.orderBank.find((b) => b.id === id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'order-line';
      btn.textContent = item.text;
      btn.addEventListener('click', () => {
        session.orderAnswer = session.orderAnswer.filter((x) => x !== id);
        rebuild();
        updateCheck();
      });
      answerEl.appendChild(btn);
    });
    bankEl.innerHTML = '';
    session.orderBank.forEach((b) => {
      if (session.orderAnswer.includes(b.id)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'order-line';
      btn.textContent = b.text;
      btn.addEventListener('click', () => {
        session.orderAnswer.push(b.id);
        rebuild();
        updateCheck();
      });
      bankEl.appendChild(btn);
    });
  }
  function updateCheck() { checkBtn.disabled = session.orderAnswer.length !== ex.lines.length; }
  rebuild();
  updateCheck();
  checkBtn.addEventListener('click', () => {
    const chosen = session.orderAnswer.map((id) => session.orderBank.find((b) => b.id === id).text);
    const ok = chosen.length === ex.lines.length && chosen.every((t, i) => t === ex.lines[i]);
    finishExercise(ok);
  });
}

// ---------- code ----------
function renderCode(ex, body, foot) {
  body.innerHTML = `
    <div class="ex-tag">Escribe el código</div>
    <h2 class="ex-prompt">${fmt(ex.prompt)}</h2>
    <textarea class="editor" id="code-editor" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off">${esc(ex.starter)}</textarea>
    <div class="console hidden" id="code-console"></div>
    <div id="extra-actions" class="extra-actions"></div>
  `;
  foot.innerHTML = `<button class="btn primary" id="run-btn">Ejecutar ▶</button>`;
  const editor = document.getElementById('code-editor');
  const consoleEl = document.getElementById('code-console');
  const extra = document.getElementById('extra-actions');
  const runBtn = foot.querySelector('#run-btn');
  editor.addEventListener('input', () => {
    editor.style.height = 'auto';
    editor.style.height = Math.min(400, Math.max(150, editor.scrollHeight)) + 'px';
  });
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart; const end = editor.selectionEnd;
      editor.value = editor.value.slice(0, start) + '    ' + editor.value.slice(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
    }
  });
  runBtn.addEventListener('click', async () => {
    const code = editor.value;
    runBtn.disabled = true;
    runBtn.textContent = 'Ejecutando…';
    consoleEl.classList.remove('hidden', 'error', 'ok');
    consoleEl.innerHTML = '<span class="console-label">Consola</span>Ejecutando…';
    const res = await python.run(code, ex.tests);
    runBtn.disabled = false;
    runBtn.textContent = 'Ejecutar ▶';
    const out = (res.output || '').trim();
    let cls = '';
    if (res.error) cls = 'error';
    else if (res.ok) cls = 'ok';
    else cls = 'error';
    consoleEl.className = 'console ' + cls;
    let content = '<span class="console-label">Consola</span>';
    if (res.error) content += '✖ ' + esc(res.error);
    else if (out) content += esc(out);
    else content += '(El programa no mostró nada)';
    if (res.msg && !res.ok) content += '\n\n' + esc(res.msg);
    consoleEl.innerHTML = content;
    session.attempts += 1;
    if (res.ok) {
      const correct = !session.usedSolution;
      finishExercise(correct, correct ? '' : '<p class="muted small" style="margin:0">Usaste la solución: el ejercicio cuenta como fallado para tu precisión.</p>');
      return;
    }
    if (session.attempts >= 1 && !extra.querySelector('.hint')) {
      const hintEl = document.createElement('div');
      hintEl.className = 'hint';
      hintEl.textContent = '💡 ' + ex.hint;
      extra.appendChild(hintEl);
    }
    if (session.attempts >= 2 && !session.usedSolution && !extra.querySelector('#reveal-btn')) {
      const btn = document.createElement('button');
      btn.className = 'btn ghost small';
      btn.id = 'reveal-btn';
      btn.textContent = 'Ver solución';
      btn.addEventListener('click', () => {
        editor.value = ex.solution;
        session.usedSolution = true;
        btn.remove();
        const note = document.createElement('p');
        note.className = 'muted small';
        note.textContent = 'Solución cargada en el editor. Ejecútala para comprobarla.';
        extra.appendChild(note);
      });
      extra.appendChild(btn);
    }
  });
}

// ---------- review ----------
function renderReview() {
  const picks = S.pickReview(state, 10);
  const reviewExercises = picks.map((id) => findExercise(id)).filter(Boolean);
  const cards = [];
  if (reviewExercises.length) {
    cards.push(`
      <div class="card review-card">
        <div class="em">🧠</div>
        <div class="grow">
          <b>Repaso inteligente</b>
          <div class="muted small">${reviewExercises.length} ejercicios que más te cuestan, ordenados por tus fallos.</div>
        </div>
        <button class="btn primary small" id="smart-review-btn">Empezar</button>
      </div>
    `);
  } else {
    cards.push(`
      <div class="card review-card">
        <div class="em">🌱</div>
        <div class="grow">
          <b>Aún no hay nada que repasar</b>
          <div class="muted small">Completa algunas lecciones y aquí aparecerán los ejercicios que más te cuestan.</div>
        </div>
        <button class="btn ghost small" id="go-first">Ir a la primera lección</button>
      </div>
    `);
  }
  const unitsHtml = allUnits.map((u) => {
    const seen = u.lessons.flatMap((l) => l.exercises).filter((e) => state.exercises[e.id]);
    const wrongs = seen.reduce((n, e) => n + (state.exercises[e.id]?.wrongs || 0), 0);
    return `
      <div class="unit-review" style="--uc:${u.color}">
        <div class="em">${u.emoji}</div>
        <div class="grow">
          <b>${esc(u.title)}</b>
          <span>${seen.length} vistos · ${wrongs} fallos</span>
        </div>
        <button class="btn ghost small" data-review-unit="${u.id}">Repasar</button>
      </div>
    `;
  }).join('');
  setHtml(`
    <div class="screen">
      ${topbar()}
      <h1 style="margin:0 0 4px;font-size:1.5rem;font-weight:900">Repasar</h1>
      <p class="muted" style="margin:0 0 14px">Practica lo que más te cuesta para que se te quede.</p>
      ${cards.join('')}
      <div class="card">
        <h3 style="margin:0 0 10px">Repasar por unidad</h3>
        ${unitsHtml}
      </div>
      ${siteFooter('Repasa lo que más te cuesta y consolida lo aprendido')}
    </div>
    ${tabbar('review')}
  `);
  const smartBtn = document.getElementById('smart-review-btn');
  if (smartBtn) smartBtn.addEventListener('click', () => startSession({ mode: 'review', lesson: { id: 'review', title: 'Repaso inteligente' }, exercises: reviewExercises, title: 'Repaso inteligente', accent: '#06b6d4', back: '#/review' }));
  const firstBtn = document.getElementById('go-first');
  if (firstBtn) firstBtn.addEventListener('click', () => go('#/lesson/u1l1'));
  document.querySelectorAll('[data-review-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const u = findUnit(btn.dataset.reviewUnit);
      const allEx = u.lessons.flatMap((l) => l.exercises);
      const seen = allEx.filter((e) => state.exercises[e.id]);
      const pool = seen.length >= 4 ? seen : allEx;
      const scored = pool.map((e) => {
        const info = state.exercises[e.id] || { wrongs: 0, strength: 0 };
        const score = (info.wrongs || 0) * 4 + (5 - (info.strength || 0)) + Math.random() * 0.3;
        return { e, score };
      }).sort((a, b) => b.score - a.score);
      const chosen = scored.slice(0, 8).map((x) => x.e);
      startSession({ mode: 'review', lesson: { id: 'review-' + u.id, title: 'Repaso: ' + u.title }, exercises: chosen, title: 'Repaso: ' + u.title, accent: u.color, back: '#/review' });
    });
  });
  bindTabbar(); updateChips();
}

// ---------- playground ----------
function renderPlayground() {
  const code = state.playground.code || 'print("Hola, Pitón 🐍")';
  setHtml(`
    <div class="screen">
      ${topbar()}
      <h1 style="margin:0 0 4px;font-size:1.5rem;font-weight:900">Python libre</h1>
      <p class="muted" style="margin:0 0 12px">Escribe código y ejecútalo. Todo se guarda en tu navegador.</p>
      <div class="example-bank">
        ${[
          { n: 'Hola', c: 'print("Hola, Pitón 🐍")' },
          { n: 'Tabla del 7', c: 'for i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")' },
          { n: 'Lista', c: 'compras = ["pan", "leche", "huevos"]\nfor i, cosa in enumerate(compras, 1):\n    print(f"{i}. {cosa}")' },
          { n: 'Función', c: 'def saludar(nombre):\n    return f"¡Hola, {nombre}!"\n\nprint(saludar("Ana"))\nprint(saludar("Luis"))' },
          { n: 'Clase', c: 'class Perro:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def ladrar(self):\n        return f"{self.nombre}: guau"\n\nprint(Perro("Toby").ladrar())' },
          { n: 'Hash SHA-256', c: 'import hashlib\nprint(hashlib.sha256(b"hola").hexdigest())' },
          { n: 'Contar letras', c: 'from collections import Counter\nprint(Counter("banana").most_common())' },
          { n: 'SQLite', c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE t (x INTEGER)")\ncon.execute("INSERT INTO t VALUES (5)")\nprint(con.execute("SELECT x FROM t").fetchone()[0])' },
          { n: 'Fecha', c: 'from datetime import date\nhoy = date.today()\nprint(hoy.strftime("%d/%m/%Y"))' },
        ].map((ex) => `<button class="example-chip" data-code="${esc(ex.c)}">${esc(ex.n)}</button>`).join('')}
      </div>
      <textarea class="editor" id="pg-code" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off">${esc(code)}</textarea>
      <div style="display:flex;gap:10px;margin-top:10px">
        <button class="btn primary" id="pg-run" style="flex:2">Ejecutar ▶</button>
        <button class="btn ghost" id="pg-clear" style="flex:1">Limpiar</button>
      </div>
      <div class="console hidden" id="pg-console"></div>
      ${siteFooter('Practica Python libre sin conexión')}
    </div>
    ${tabbar('playground')}
  `);
  const ta = document.getElementById('pg-code');
  const consoleEl = document.getElementById('pg-console');
  const runBtn = document.getElementById('pg-run');
  ta.addEventListener('input', () => {
    ta.style.height = 'auto';
    ta.style.height = Math.min(360, Math.max(150, ta.scrollHeight)) + 'px';
    state.playground.code = ta.value;
    S.saveState(localStorage, state);
  });
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4; }
  });
  document.querySelectorAll('.example-chip').forEach((b) => {
    b.addEventListener('click', () => { ta.value = b.dataset.code; ta.dispatchEvent(new Event('input')); });
  });
  document.getElementById('pg-clear').addEventListener('click', () => { ta.value = ''; ta.dispatchEvent(new Event('input')); consoleEl.classList.add('hidden'); });
  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true; runBtn.textContent = 'Ejecutando…';
    consoleEl.classList.remove('hidden', 'error', 'ok');
    consoleEl.innerHTML = '<span class="console-label">Consola</span>Ejecutando…';
    const res = await python.run(ta.value, null);
    runBtn.disabled = false; runBtn.textContent = 'Ejecutar ▶';
    let cls = res.error ? 'error' : 'ok';
    consoleEl.className = 'console ' + cls;
    let content = '<span class="console-label">Consola</span>';
    if (res.error) content += '✖ ' + esc(res.error);
    else if ((res.output || '').trim()) content += esc((res.output || '').trim());
    else content += '(El programa no mostró nada)';
    consoleEl.innerHTML = content;
  });
  ta.dispatchEvent(new Event('input'));
  bindTabbar(); updateChips();
}

// ---------- profile ----------
function renderProfile() {
  const s = state;
  const name = s.profile.name || 'Aprendiz';
  const level = stats.level;
  const weekly = S.weeklyXp(s, Date.now());
  const maxW = Math.max(1, ...weekly.map((d) => d.xp));
  const pythonTrack = tracks.find((t) => t.id === 'python');
  const kaliTrack = tracks.find((t) => t.id === 'kali');
  const pyPct = stats.pythonLessonsTotal ? Math.round((stats.pythonLessonsDone / stats.pythonLessonsTotal) * 100) : 0;
  const kaliPct = stats.kaliLessonsTotal ? Math.round((stats.kaliLessonsDone / stats.kaliLessonsTotal) * 100) : 0;
  const achHtml = S.ACHIEVEMENTS.map((a) => {
    const unlocked = !!s.achievements[a.id];
    return `<div class="ach ${unlocked ? '' : 'locked'}">
      <span class="em">${a.emoji}</span>
      <div><b>${esc(a.title)}</b><span>${esc(a.desc)}${unlocked ? ' · ✅' : ''}</span></div>
    </div>`;
  }).join('');
  setHtml(`
    <div class="screen">
      ${topbar()}
      <div class="card profile-head">
        <img src="./assets/img/mascot-640.png" alt="" />
        <div class="grow">
          <input class="input" id="profile-name" type="text" maxlength="20" value="${esc(name)}" placeholder="Tu nombre" />
          <div class="muted small" style="margin-top:6px">Nivel ${level.level} · ${state.xp} XP · ${stats.lessonsDone}/${stats.lessonsTotal} lecciones</div>
          <div class="bar" style="margin-top:8px"><i style="width:${level.progress * 100}%"></i></div>
        </div>
      </div>
      <div class="stat-grid">
        <div class="stat"><span class="em">🔥</span><div><b>${stats.streak}</b><span>Racha actual</span></div></div>
        <div class="stat"><span class="em">🏆</span><div><b>${stats.streakBest}</b><span>Mejor racha</span></div></div>
        <div class="stat"><span class="em">✅</span><div><b>${stats.lessonsDone}</b><span>Lecciones</span></div></div>
        <div class="stat"><span class="em">📝</span><div><b>${stats.exercisesDone}</b><span>Ejercicios</span></div></div>
        <div class="stat"><span class="em">💻</span><div><b>${stats.codeSolved}</b><span>Código</span></div></div>
        <div class="stat"><span class="em">🏅</span><div><b>${Object.keys(s.achievements).length}/${S.ACHIEVEMENTS.length}</b><span>Logros</span></div></div>
        <div class="stat"><span class="em">🐍</span><div><b>${stats.pythonLessonsDone}/${stats.pythonLessonsTotal}</b><span>Lecciones de Python</span></div></div>
        <div class="stat"><span class="em">🛡️</span><div><b>${stats.kaliLessonsDone}/${stats.kaliLessonsTotal}</b><span>Lecciones de Kali</span></div></div>
      </div>
      <div class="card progress-card">
        <h3 style="margin:0 0 12px">Progreso por ruta</h3>
        <div class="tp-row">
          <div class="tp-head"><span>🐍 Python</span><b>${pyPct}%</b></div>
          <div class="bar"><i style="width:${pyPct}%"></i></div>
          <div class="muted small">${stats.pythonLessonsDone}/${stats.pythonLessonsTotal} lecciones · ${stats.pythonUnitsDone}/${pythonTrack.units.length} unidades</div>
        </div>
        <div class="tp-row kali">
          <div class="tp-head"><span>🛡️ Kali Linux</span><b>${kaliPct}%</b></div>
          <div class="bar"><i style="width:${kaliPct}%"></i></div>
          <div class="muted small">${stats.kaliLessonsDone}/${stats.kaliLessonsTotal} lecciones · ${stats.kaliUnitsDone}/${kaliTrack.units.length} unidades</div>
        </div>
      </div>
      <div class="card" style="margin-top:14px">
        <h3 style="margin:0 0 10px">XP de la última semana</h3>
        <div class="chart">
          ${weekly.map((d) => `
            <div class="chart-col ${d.isToday ? 'today' : ''}">
              <div class="chart-xp">${d.xp > 0 ? d.xp : ''}</div>
              <div class="chart-bar" style="height:${Math.max(4, Math.round((d.xp / maxW) * 86))}px"></div>
              <div class="chart-day">${d.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px">Logros (${Object.keys(s.achievements).length}/${S.ACHIEVEMENTS.length})</h3>
        <div class="ach-grid">${achHtml}</div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px">Ajustes</h3>
        <div class="setting-row">
          <div><div class="st">Meta diaria</div><div class="sd">XP que quieres ganar cada día</div></div>
          <div class="seg" style="width:180px;grid-template-columns:repeat(3,1fr)">
            ${[20, 40, 60].map((g) => `<button type="button" data-goal="${g}" class="${s.profile.dailyGoal === g ? 'sel' : ''}">${g}</button>`).join('')}
          </div>
        </div>
        <div class="setting-row">
          <div><div class="st">Sonido</div><div class="sd">Beeps al acertar o fallar</div></div>
          <label class="switch"><input type="checkbox" data-setting="sound" ${s.settings.sound ? 'checked' : ''} /><span class="slider"></span></label>
        </div>
        <div class="setting-row">
          <div><div class="st">Vibración</div><div class="sd">Feedback háptico</div></div>
          <label class="switch"><input type="checkbox" data-setting="haptics" ${s.settings.haptics ? 'checked' : ''} /><span class="slider"></span></label>
        </div>
        <div class="setting-row">
          <div><div class="st">Corazones infinitos</div><div class="sd">Practica sin perder vidas</div></div>
          <label class="switch"><input type="checkbox" data-setting="infiniteHearts" ${s.settings.infiniteHearts ? 'checked' : ''} /><span class="slider"></span></label>
        </div>
        <div class="setting-row">
          <div><div class="st">Copias de seguridad</div><div class="sd">Exportar o importar tu progreso</div></div>
          <div style="display:flex;gap:8px">
            <button class="btn ghost small" id="export-btn">Exportar</button>
            <label class="btn ghost small" for="import-file" style="cursor:pointer">Importar</label>
            <input id="import-file" type="file" accept="application/json" style="display:none" />
          </div>
        </div>
        <div class="setting-row">
          <div><div class="st">Reiniciar</div><div class="sd">Borra todo el progreso</div></div>
          <button class="btn danger small" id="reset-btn">Reiniciar</button>
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 8px">Instalar en tu iPhone</h3>
        <ol class="install-steps">
          <li>Abre esta página en Safari.</li>
          <li>Pulsa el botón Compartir.</li>
          <li>Elige "Añadir a pantalla de inicio".</li>
          <li>La primera vez necesita wifi; después funciona sin conexión.</li>
        </ol>
        <p class="muted small" style="margin:10px 0 0">Si borras los datos del sitio, tendrás que volver a descargarlo.</p>
      </div>
      ${siteFooter(`Pitón · ${APP_VERSION} · Hecho por llnzfr`)}
    </div>
    ${tabbar('profile')}
  `);
  document.getElementById('profile-name').addEventListener('change', (e) => {
    state.profile.name = e.target.value.trim().slice(0, 20); persist(); toast('Nombre guardado', '✅');
  });
  document.querySelectorAll('[data-goal]').forEach((b) => {
    b.addEventListener('click', () => {
      state.profile.dailyGoal = +b.dataset.goal; persist(); renderProfile();
    });
  });
  document.querySelectorAll('[data-setting]').forEach((cb) => {
    cb.addEventListener('change', () => {
      state.settings[cb.dataset.setting] = cb.checked; persist(); commit(); updateChips();
    });
  });
  document.getElementById('export-btn').addEventListener('click', () => {
    const blob = new Blob([S.exportProgress(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'piton-progreso.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('import-file').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = S.importProgress(text, Date.now());
      stats = S.computeStats(state);
      S.saveState(localStorage, state);
      toast('Progreso importado', '✅'); render();
    } catch (err) {
      toast(err?.message || 'No se pudo importar', '❌');
    }
    e.target.value = '';
  });
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (!confirm('¿Borrar todo tu progreso? Esta acción no se puede deshacer.')) return;
    S.clearState(localStorage);
    state = S.createState(Date.now());
    stats = S.computeStats(state);
    toast('Progreso borrado', '🔄'); go('#/');
  });
  bindTabbar(); updateChips();
}

// ---------- PWA / SW ----------
let offlineReady = false;
let swReg = null;
let updateRequested = false;
function setupSW() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    swReg = reg;
    if (reg.waiting) showUpdate(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      if (!nw) return;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
  }).catch(() => {});
  navigator.serviceWorker.ready.then(() => { offlineReady = true; updateChips(); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updateRequested) location.reload();
  });
}
function showUpdate(worker) {
  toast('Nueva versión lista', '✨', 12000, { button: 'Actualizar', onClick: () => { updateRequested = true; worker.postMessage({ type: 'SKIP_WAITING' }); } });
}

// ---------- boot ----------
setInterval(() => {
  if (!state) return;
  S.refreshHearts(state, Date.now());
  stats = S.computeStats(state);
  S.saveState(localStorage, state);
  updateChips();
}, 15000);

setupSW();
setTimeout(() => { python.warmup().catch(() => {}); }, 900);
render();
