// Pure progress logic for Pitón: state shape, XP, streak, hearts, SRS, achievements.
import { allUnits, tracks, allLessons } from './course/index.js';

export const HEARTS_MAX = 5;
export const HEART_REGEN_MS = 20 * 60 * 1000;
export const XP_PER_LEVEL = 100;
export const DAILY_GOALS = [20, 40, 60];
export const STORAGE_KEY = 'piton-state-v1';

/** Local date key: YYYY-MM-DD (not UTC, so the streak follows the user's day). */
export function dayKey(now) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createState(now = Date.now()) {
  return {
    version: 1,
    profile: { name: '', dailyGoal: 40, createdAt: now },
    xp: 0,
    streak: { current: 0, best: 0, lastDay: null },
    hearts: { count: HEARTS_MAX, updatedAt: now },
    lessons: {},
    exercises: {},
    codeSolved: [],
    stats: { reviewDone: 0 },
    achievements: {},
    history: {},
    settings: { sound: true, haptics: true, infiniteHearts: false },
    playground: { code: '' },
    onboardingDone: false,
  };
}

/** Merge loaded data over a fresh state so missing fields never break the app. */
export function normalizeState(raw, now = Date.now()) {
  const base = createState(now);
  if (!raw || typeof raw !== 'object') return base;
  const merged = {
    ...base,
    ...raw,
    profile: { ...base.profile, ...(raw.profile || {}) },
    streak: { ...base.streak, ...(raw.streak || {}) },
    hearts: { ...base.hearts, ...(raw.hearts || {}) },
    stats: { ...base.stats, ...(raw.stats || {}) },
    settings: { ...base.settings, ...(raw.settings || {}) },
    playground: { ...base.playground, ...(raw.playground || {}) },
    lessons: { ...(raw.lessons || {}) },
    exercises: { ...(raw.exercises || {}) },
    achievements: { ...(raw.achievements || {}) },
    history: { ...(raw.history || {}) },
    codeSolved: Array.isArray(raw.codeSolved) ? raw.codeSolved : [],
  };
  if (!DAILY_GOALS.includes(merged.profile.dailyGoal)) merged.profile.dailyGoal = 40;
  if (!Number.isFinite(merged.xp) || merged.xp < 0) merged.xp = 0;
  merged.hearts.count = Math.max(0, Math.min(HEARTS_MAX, Math.round(merged.hearts.count ?? HEARTS_MAX)));
  merged.hearts.updatedAt = Number.isFinite(merged.hearts.updatedAt) ? merged.hearts.updatedAt : now;
  merged.streak.current = Math.max(0, merged.streak.current | 0);
  merged.streak.best = Math.max(merged.streak.best | 0, merged.streak.current);
  merged.version = 1;
  return merged;
}

export function loadState(storage, now = Date.now()) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createState(now);
    return normalizeState(JSON.parse(raw), now);
  } catch {
    return createState(now);
  }
}

export function saveState(storage, state) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(storage) {
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function exportProgress(state) {
  return JSON.stringify(state, null, 2);
}

export function importProgress(text, now = Date.now()) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
    throw new Error('El archivo no es una copia de seguridad válida de Pitón.');
  }
  return normalizeState(parsed, now);
}

// ---------------------------------------------------------------- hearts

export function refreshHearts(state, now = Date.now()) {
  const h = state.hearts;
  if (h.count >= HEARTS_MAX) {
    h.count = HEARTS_MAX;
    h.updatedAt = now;
    return state;
  }
  const gained = Math.floor((now - h.updatedAt) / HEART_REGEN_MS);
  if (gained > 0) {
    h.count = Math.min(HEARTS_MAX, h.count + gained);
    h.updatedAt = h.count >= HEARTS_MAX ? now : h.updatedAt + gained * HEART_REGEN_MS;
  }
  return state;
}

/** Milliseconds until the next heart, 0 when full. */
export function nextHeartMs(state, now = Date.now()) {
  const h = state.hearts;
  if (h.count >= HEARTS_MAX) return 0;
  const elapsed = Math.max(0, now - h.updatedAt);
  return Math.max(0, HEART_REGEN_MS - (elapsed % HEART_REGEN_MS || (elapsed > 0 && Math.floor(elapsed / HEART_REGEN_MS) > 0 ? 0 : elapsed)));
}

export function loseHeart(state, now = Date.now()) {
  refreshHearts(state, now);
  if (state.hearts.count > 0) state.hearts.count -= 1;
  return state;
}

export function addHeart(state, now = Date.now()) {
  refreshHearts(state, now);
  state.hearts.count = Math.min(HEARTS_MAX, state.hearts.count + 1);
  return state;
}

// ---------------------------------------------------------------- streak & xp

export function touchStreak(state, now = Date.now()) {
  const today = dayKey(now);
  const yesterday = dayKey(now - 24 * 60 * 60 * 1000);
  const s = state.streak;
  if (s.lastDay === today) return state;
  if (s.lastDay === yesterday) s.current += 1;
  else s.current = 1;
  s.best = Math.max(s.best, s.current);
  s.lastDay = today;
  return state;
}

export function addXp(state, amount, now = Date.now()) {
  const gained = Math.max(0, Math.round(amount));
  if (gained <= 0) return state;
  state.xp += gained;
  const key = dayKey(now);
  const day = state.history[key] || { xp: 0, lessons: 0, exercises: 0 };
  day.xp += gained;
  state.history[key] = day;
  touchStreak(state, now);
  return state;
}

// ---------------------------------------------------------------- exercises & lessons

export function accuracy(correct, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(1, correct / total));
}

export function recordExercise(state, exerciseId, correct, now = Date.now(), opts = {}) {
  const prev = state.exercises[exerciseId] || { strength: 0, wrongs: 0, corrects: 0, lastAt: 0 };
  const entry = { ...prev, lastAt: now };
  if (correct) {
    entry.strength = Math.min(5, prev.strength + 1);
    entry.corrects = (prev.corrects || 0) + 1;
    if (opts.review) state.stats.reviewDone = (state.stats.reviewDone || 0) + 1;
    if (opts.isCode && !state.codeSolved.includes(exerciseId)) state.codeSolved.push(exerciseId);
  } else {
    entry.strength = Math.max(0, prev.strength - 1);
    entry.wrongs = (prev.wrongs || 0) + 1;
  }
  state.exercises[exerciseId] = entry;
  return state;
}

export function completeLesson(state, lesson, correct, total, now = Date.now()) {
  const acc = accuracy(correct, total);
  const prev = state.lessons[lesson.id] || { done: false, best: 0, attempts: 0, lastAt: 0 };
  const firstTime = !prev.done;
  state.lessons[lesson.id] = {
    done: true,
    best: Math.max(prev.best || 0, acc),
    attempts: (prev.attempts || 0) + 1,
    lastAt: now,
  };
  const day = dayKey(now);
  const h = state.history[day] || { xp: 0, lessons: 0, exercises: 0 };
  h.lessons += 1;
  state.history[day] = h;
  // Bonus XP for finishing: a base plus accuracy. First completion is worth more.
  const bonus = (firstTime ? 15 : 5) + Math.round(20 * acc);
  addXp(state, bonus, now);
  return { accuracy: acc, bonus, firstTime };
}

export function countExerciseAnswers(state, exerciseId, correct, now = Date.now()) {
  const day = dayKey(now);
  const h = state.history[day] || { xp: 0, lessons: 0, exercises: 0 };
  h.exercises += 1;
  state.history[day] = h;
  if (correct) addXp(state, 5, now);
  return state;
}

export function levelInfo(xp) {
  const safe = Math.max(0, xp | 0);
  const level = Math.floor(safe / XP_PER_LEVEL) + 1;
  const xpInLevel = safe % XP_PER_LEVEL;
  return { level, xpInLevel, xpForNext: XP_PER_LEVEL, progress: xpInLevel / XP_PER_LEVEL };
}

export function weeklyXp(state, now = Date.now()) {
  const labels = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const out = [];
  for (let i = 6; i >= 0; i -= 1) {
    const t = now - i * 24 * 60 * 60 * 1000;
    const key = dayKey(t);
    out.push({
      key,
      label: labels[(new Date(t).getDay() + 6) % 7],
      xp: state.history[key]?.xp || 0,
      isToday: i === 0,
    });
  }
  return out;
}

// ---------------------------------------------------------------- summary stats

export function computeStats(state, now = Date.now()) {
  refreshHearts(state, now);
  const lessonsDone = allLessons.filter((l) => state.lessons[l.id]?.done).length;
  const lessonsTotal = allLessons.length;
  const completedUnits = allUnits.filter((u) => u.lessons.every((l) => state.lessons[l.id]?.done));
  const unitsDone = completedUnits.length;
  const currentUnit = allUnits.find((u) => !completedUnits.includes(u)) || null;
  const exercisesSeen = Object.keys(state.exercises).length;
  const exercisesDone = Object.values(state.exercises).filter((e) => (e.corrects || 0) > 0).length;
  const perfectLessons = allLessons.filter((l) => state.lessons[l.id]?.best === 1).length;
  const today = dayKey(now);
  const todayXp = state.history[today]?.xp || 0;
  const byTrack = {};
  for (const track of tracks) {
    const lessons = track.units.flatMap((u) => u.lessons);
    const doneLessons = lessons.filter((l) => state.lessons[l.id]?.done).length;
    const doneUnits = track.units.filter((u) => u.lessons.every((l) => state.lessons[l.id]?.done)).length;
    byTrack[track.id] = { lessonsDone: doneLessons, lessonsTotal: lessons.length, unitsDone: doneUnits, unitsTotal: track.units.length };
  }
  return {
    xp: state.xp,
    level: levelInfo(state.xp),
    lessonsDone,
    lessonsTotal,
    unitsDone,
    unitsTotal: allUnits.length,
    completedUnitIds: completedUnits.map((u) => u.id),
    currentUnitId: currentUnit ? currentUnit.id : null,
    exercisesSeen,
    exercisesDone,
    totalExercises: allLessons.reduce((n, l) => n + l.exercises.length, 0),
    perfectLessons,
    codeSolved: state.codeSolved.length,
    streak: state.streak.current,
    streakBest: state.streak.best,
    todayXp,
    dailyGoal: state.profile.dailyGoal,
    goalMet: todayXp >= state.profile.dailyGoal,
    reviewDone: state.stats.reviewDone || 0,
    hearts: state.hearts.count,
    nextHeartMs: nextHeartMs(state, now),
    pythonLessonsDone: byTrack.python?.lessonsDone || 0,
    pythonLessonsTotal: byTrack.python?.lessonsTotal || 0,
    pythonUnitsDone: byTrack.python?.unitsDone || 0,
    kaliLessonsDone: byTrack.kali?.lessonsDone || 0,
    kaliLessonsTotal: byTrack.kali?.lessonsTotal || 0,
    kaliUnitsDone: byTrack.kali?.unitsDone || 0,
  };
}

// ---------------------------------------------------------------- achievements

export const ACHIEVEMENTS = [
  { id: 'first-lesson', emoji: '🐣', title: 'Primer paso', desc: 'Completa tu primera lección', test: (s) => s.lessonsDone >= 1 },
  { id: 'lessons-5', emoji: '📚', title: 'Constancia', desc: 'Completa 5 lecciones', test: (s) => s.lessonsDone >= 5 },
  { id: 'lessons-15', emoji: '🎓', title: 'Estudiante', desc: 'Completa 15 lecciones', test: (s) => s.lessonsDone >= 15 },
  { id: 'lessons-30', emoji: '🧠', title: 'Casi experto', desc: 'Completa 30 lecciones', test: (s) => s.lessonsDone >= 30 },
  { id: 'lessons-60', emoji: '📖', title: 'Veterano', desc: 'Completa 60 lecciones', test: (s) => s.lessonsDone >= 60 },
  { id: 'lessons-100', emoji: '🧙', title: 'Maratón', desc: 'Completa 100 lecciones', test: (s) => s.lessonsDone >= 100 },
  { id: 'lessons-150', emoji: '🎖️', title: 'Leyenda del estudio', desc: 'Completa 150 lecciones', test: (s) => s.lessonsDone >= 150 },
  { id: 'all-lessons', emoji: '🏆', title: 'Curso completo', desc: 'Completa todas las lecciones de Python y Kali', test: (s) => s.lessonsTotal > 0 && s.lessonsDone >= s.lessonsTotal },
  { id: 'first-unit', emoji: '🗺️', title: 'Primera unidad', desc: 'Completa todas las lecciones de una unidad', test: (s) => s.unitsDone >= 1 },
  { id: 'units-5', emoji: '🚀', title: 'Medio camino', desc: 'Completa 5 unidades', test: (s) => s.unitsDone >= 5 },
  { id: 'units-10', emoji: '👑', title: 'Maestro de unidades', desc: 'Completa 10 unidades', test: (s) => s.unitsDone >= 10 },
  { id: 'units-20', emoji: '🛡️', title: 'Imparable', desc: 'Completa 20 unidades', test: (s) => s.unitsDone >= 20 },
  { id: 'units-30', emoji: '🏰', title: 'Treinta unidades', desc: 'Completa 30 unidades', test: (s) => s.unitsDone >= 30 },
  { id: 'units-40', emoji: '🌌', title: 'Cuarenta unidades', desc: 'Completa 40 unidades', test: (s) => s.unitsDone >= 40 },
  { id: 'all-units', emoji: '💎', title: 'Leyenda', desc: 'Completa todas las unidades', test: (s) => s.unitsTotal > 0 && s.unitsDone >= s.unitsTotal },
  { id: 'kali-first', emoji: '🐧', title: 'Primer paso en Kali', desc: 'Completa una unidad de Ciberseguridad con Kali Linux', test: (s) => s.kaliUnitsDone >= 1 },
  { id: 'kali-6', emoji: '🛡️', title: 'Analista defensivo', desc: 'Completa 6 unidades de Kali Linux', test: (s) => s.kaliUnitsDone >= 6 },
  { id: 'kali-all', emoji: '🔐', title: 'Ciberseguridad completada', desc: 'Completa todas las lecciones de Kali Linux', test: (s) => s.kaliLessonsTotal > 0 && s.kaliLessonsDone >= s.kaliLessonsTotal },
  { id: 'streak-3', emoji: '🔥', title: 'Racha de 3', desc: 'Practica 3 días seguidos', test: (s) => s.streakBest >= 3 },
  { id: 'streak-7', emoji: '🗓️', title: 'Semana perfecta', desc: 'Practica 7 días seguidos', test: (s) => s.streakBest >= 7 },
  { id: 'streak-30', emoji: '💎', title: 'Constante', desc: 'Practica 30 días seguidos', test: (s) => s.streakBest >= 30 },
  { id: 'xp-100', emoji: '⭐', title: '100 XP', desc: 'Gana 100 XP', test: (s) => s.xp >= 100 },
  { id: 'xp-500', emoji: '🌟', title: '500 XP', desc: 'Gana 500 XP', test: (s) => s.xp >= 500 },
  { id: 'xp-1000', emoji: '💫', title: '1000 XP', desc: 'Gana 1000 XP', test: (s) => s.xp >= 1000 },
  { id: 'xp-2500', emoji: '✨', title: '2500 XP', desc: 'Gana 2500 XP', test: (s) => s.xp >= 2500 },
  { id: 'xp-5000', emoji: '🌠', title: '5000 XP', desc: 'Gana 5000 XP', test: (s) => s.xp >= 5000 },
  { id: 'xp-10000', emoji: '💥', title: '10000 XP', desc: 'Gana 10000 XP', test: (s) => s.xp >= 10000 },
  { id: 'perfect-1', emoji: '🎯', title: 'Sin fallos', desc: 'Completa una lección con todo correcto', test: (s) => s.perfectLessons >= 1 },
  { id: 'perfect-5', emoji: '🏅', title: 'Cinco perfectas', desc: 'Completa 5 lecciones sin fallos', test: (s) => s.perfectLessons >= 5 },
  { id: 'perfect-25', emoji: '🎖️', title: 'Veinticinco perfectas', desc: 'Completa 25 lecciones sin fallos', test: (s) => s.perfectLessons >= 25 },
  { id: 'perfect-50', emoji: '🥇', title: 'Cincuenta perfectas', desc: 'Completa 50 lecciones sin fallos', test: (s) => s.perfectLessons >= 50 },
  { id: 'first-code', emoji: '💻', title: 'Programador', desc: 'Resuelve tu primer ejercicio de código', test: (s) => s.codeSolved >= 1 },
  { id: 'code-10', emoji: '⌨️', title: 'Diez programas', desc: 'Resuelve 10 ejercicios de código', test: (s) => s.codeSolved >= 10 },
  { id: 'code-50', emoji: '🖥️', title: 'Cincuenta programas', desc: 'Resuelve 50 ejercicios de código', test: (s) => s.codeSolved >= 50 },
  { id: 'code-100', emoji: '🤖', title: 'Cien programas', desc: 'Resuelve 100 ejercicios de código', test: (s) => s.codeSolved >= 100 },
  { id: 'code-150', emoji: '🦾', title: 'Ciento cincuenta programas', desc: 'Resuelve 150 ejercicios de código', test: (s) => s.codeSolved >= 150 },
  { id: 'goal-day', emoji: '✅', title: 'Meta diaria', desc: 'Alcanza tu meta de XP en un día', test: (s) => s.goalMet },
  { id: 'review-10', emoji: '♻️', title: 'Repaso saludable', desc: 'Acierta 10 ejercicios en Repasar', test: (s) => s.reviewDone >= 10 },
];

/** Unlock any achievement whose condition is met. Returns the ids unlocked just now. */
export function evaluateAchievements(state, now = Date.now()) {
  const stats = computeStats(state, now);
  const unlocked = [];
  for (const a of ACHIEVEMENTS) {
    if (state.achievements[a.id]) continue;
    if (a.test(stats)) {
      state.achievements[a.id] = now;
      unlocked.push(a.id);
    }
  }
  return unlocked;
}

// ---------------------------------------------------------------- review picker

/**
 * Pick up to `n` exercises to review, weighted by mistakes and low strength.
 * Only exercises the learner has already answered are considered.
 */
export function pickReview(state, n = 10, rng = Math.random) {
  const pool = [];
  for (const [id, e] of Object.entries(state.exercises)) {
    const score = (e.wrongs || 0) * 4 + (5 - (e.strength || 0));
    if (score > 0) pool.push({ id, weight: score * (0.5 + rng()) });
  }
  pool.sort((a, b) => b.weight - a.weight);
  return pool.slice(0, n).map((p) => p.id);
}
