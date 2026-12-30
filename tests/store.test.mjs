// Progress logic tests. Run with: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HEARTS_MAX,
  HEART_REGEN_MS,
  XP_PER_LEVEL,
  dayKey,
  createState,
  normalizeState,
  exportProgress,
  importProgress,
  refreshHearts,
  nextHeartMs,
  loseHeart,
  addHeart,
  touchStreak,
  addXp,
  recordExercise,
  completeLesson,
  countExerciseAnswers,
  levelInfo,
  weeklyXp,
  computeStats,
  evaluateAchievements,
  pickReview,
} from '../js/store.js';
import { course, findLesson, findExercise, findUnit, allLessons } from '../js/course/index.js';

const DAY = 24 * 60 * 60 * 1000;
const T0 = new Date(2026, 11, 29, 12, 0, 0).getTime();

test('dayKey uses local dates', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59).getTime()), '2026-01-05');
  assert.equal(dayKey(new Date(2026, 11, 31, 0, 0).getTime()), '2026-12-31');
});

test('createState and normalizeState are safe', () => {
  const s = createState(T0);
  assert.equal(s.xp, 0);
  assert.equal(s.hearts.count, HEARTS_MAX);
  assert.equal(s.profile.dailyGoal, 40);
  assert.equal(normalizeState(null, T0).xp, 0);
  assert.equal(normalizeState('garbage', T0).version, 1);
  const n = normalizeState({ xp: -5, profile: { dailyGoal: 999 }, hearts: { count: 99 }, streak: { current: 2 } }, T0);
  assert.equal(n.xp, 0);
  assert.equal(n.profile.dailyGoal, 40);
  assert.equal(n.hearts.count, HEARTS_MAX);
  assert.equal(n.streak.best, 2);
});

test('export/import round-trips and rejects junk', () => {
  const s = createState(T0);
  addXp(s, 25, T0);
  const copy = importProgress(exportProgress(s), T0);
  assert.equal(copy.xp, 25);
  assert.throws(() => importProgress('not json', T0));
  assert.throws(() => importProgress('{"version":2}', T0));
});

test('hearts regenerate one every 20 minutes up to the max', () => {
  const s = createState(T0);
  loseHeart(s, T0);
  loseHeart(s, T0);
  assert.equal(s.hearts.count, 3);
  assert.equal(nextHeartMs(s, T0), HEART_REGEN_MS);
  refreshHearts(s, T0 + HEART_REGEN_MS - 1);
  assert.equal(s.hearts.count, 3);
  refreshHearts(s, T0 + HEART_REGEN_MS);
  assert.equal(s.hearts.count, 4);
  refreshHearts(s, T0 + HEART_REGEN_MS + 500);
  assert.equal(s.hearts.count, 4);
  assert.ok(nextHeartMs(s, T0 + HEART_REGEN_MS + 500) < HEART_REGEN_MS);
  refreshHearts(s, T0 + HEART_REGEN_MS * 5);
  assert.equal(s.hearts.count, HEARTS_MAX);
  assert.equal(nextHeartMs(s, T0 + HEART_REGEN_MS * 5), 0);
  addHeart(s, T0 + HEART_REGEN_MS * 5);
  assert.equal(s.hearts.count, HEARTS_MAX);
});

test('heart timer anchors when leaving full state', () => {
  const s = createState(T0);
  refreshHearts(s, T0 + DAY); // still full, anchor moves to now
  loseHeart(s, T0 + DAY);
  assert.equal(s.hearts.count, 4);
  assert.equal(nextHeartMs(s, T0 + DAY), HEART_REGEN_MS);
  refreshHearts(s, T0 + DAY + 1000);
  assert.equal(s.hearts.count, 4);
  refreshHearts(s, T0 + DAY + HEART_REGEN_MS);
  assert.equal(s.hearts.count, 5);
});

test('streak counts consecutive days and resets after a gap', () => {
  const s = createState(T0);
  touchStreak(s, T0);
  assert.equal(s.streak.current, 1);
  touchStreak(s, T0 + 60_000);
  assert.equal(s.streak.current, 1);
  touchStreak(s, T0 + DAY);
  assert.equal(s.streak.current, 2);
  touchStreak(s, T0 + 2 * DAY);
  assert.equal(s.streak.current, 3);
  assert.equal(s.streak.best, 3);
  touchStreak(s, T0 + 5 * DAY);
  assert.equal(s.streak.current, 1);
  assert.equal(s.streak.best, 3);
});

test('XP adds to total and to the daily history', () => {
  const s = createState(T0);
  addXp(s, 10, T0);
  addXp(s, 15, T0);
  addXp(s, 0, T0);
  addXp(s, -10, T0);
  assert.equal(s.xp, 25);
  assert.equal(s.history[dayKey(T0)].xp, 25);
  assert.equal(s.streak.current, 1);
});

test('levelInfo maps XP into levels of 100', () => {
  assert.deepEqual(levelInfo(0), { level: 1, xpInLevel: 0, xpForNext: XP_PER_LEVEL, progress: 0 });
  assert.equal(levelInfo(99).level, 1);
  assert.equal(levelInfo(100).level, 2);
  assert.equal(levelInfo(250).xpInLevel, 50);
});

test('recordExercise updates SRS strength and mistakes', () => {
  const s = createState(T0);
  recordExercise(s, 'x1', true, T0);
  assert.equal(s.exercises.x1.strength, 1);
  assert.equal(s.exercises.x1.corrects, 1);
  recordExercise(s, 'x1', false, T0);
  assert.equal(s.exercises.x1.strength, 0);
  assert.equal(s.exercises.x1.wrongs, 1);
  for (let i = 0; i < 10; i += 1) recordExercise(s, 'x1', true, T0);
  assert.equal(s.exercises.x1.strength, 5);
});

test('recordExercise tracks code and review counters', () => {
  const s = createState(T0);
  recordExercise(s, 'c1', true, T0, { isCode: true, review: true });
  recordExercise(s, 'c1', true, T0, { isCode: true, review: true });
  recordExercise(s, 'c2', false, T0, { isCode: true, review: true });
  assert.deepEqual(s.codeSolved, ['c1']);
  assert.equal(s.stats.reviewDone, 2);
});

test('completeLesson marks done, keeps best accuracy and gives bonus XP', () => {
  const s = createState(T0);
  const lesson = findLesson('u1l1');
  const first = completeLesson(s, lesson, 4, 6, T0);
  assert.equal(s.lessons.u1l1.done, true);
  assert.equal(s.lessons.u1l1.best, 4 / 6);
  assert.equal(first.firstTime, true);
  assert.ok(first.bonus > 0);
  assert.equal(s.xp, first.bonus);
  assert.equal(s.history[dayKey(T0)].lessons, 1);
  const second = completeLesson(s, lesson, 6, 6, T0 + 1000);
  assert.equal(second.firstTime, false);
  assert.equal(s.lessons.u1l1.best, 1);
  assert.equal(s.lessons.u1l1.attempts, 2);
  const third = completeLesson(s, lesson, 1, 6, T0 + 2000);
  assert.equal(s.lessons.u1l1.best, 1, 'best accuracy never goes down');
});

test('countExerciseAnswers adds history and XP for correct answers', () => {
  const s = createState(T0);
  countExerciseAnswers(s, 'u1l1-e1', true, T0);
  countExerciseAnswers(s, 'u1l1-e2', false, T0);
  assert.equal(s.xp, 5);
  assert.equal(s.history[dayKey(T0)].exercises, 2);
});

test('weeklyXp returns seven days ending today', () => {
  const s = createState(T0);
  addXp(s, 30, T0);
  addXp(s, 20, T0 - DAY);
  const week = weeklyXp(s, T0);
  assert.equal(week.length, 7);
  assert.equal(week[6].isToday, true);
  assert.equal(week[6].xp, 30);
  assert.equal(week[5].xp, 20);
  assert.equal(week[0].xp, 0);
});

test('computeStats reflects progress and unlocks units', () => {
  const s = createState(T0);
  let stats = computeStats(s, T0);
  assert.equal(stats.lessonsDone, 0);
  assert.equal(stats.unitsDone, 0);
  assert.equal(stats.currentUnitId, 'u1');
  for (const lesson of course[0].lessons) completeLesson(s, lesson, 6, 6, T0);
  stats = computeStats(s, T0);
  assert.equal(stats.lessonsDone, 4);
  assert.equal(stats.unitsDone, 1);
  assert.equal(stats.currentUnitId, 'u2');
  assert.equal(stats.perfectLessons, 4);
  assert.equal(stats.goalMet, true, 'four perfect lessons give more than the default daily goal');
});

test('achievements unlock once and cover the main milestones', () => {
  const s = createState(T0);
  let unlocked = evaluateAchievements(s, T0);
  assert.deepEqual(unlocked, []);
  const lesson = findLesson('u1l1');
  completeLesson(s, lesson, 6, 6, T0);
  recordExercise(s, 'u1l1-e6', true, T0, { isCode: true });
  unlocked = evaluateAchievements(s, T0);
  assert.ok(unlocked.includes('first-lesson'));
  assert.ok(unlocked.includes('perfect-1'));
  assert.ok(unlocked.includes('first-code'));
  assert.deepEqual(evaluateAchievements(s, T0), []);
  assert.ok(s.achievements['first-lesson']);
  // Finish the whole course and check the endgame achievements.
  for (const l of allLessons) completeLesson(s, l, 6, 6, T0);
  recordExercise(s, 'u1l1-e1', true, T0, { review: true });
  const all = evaluateAchievements(s, T0);
  assert.ok(all.includes('all-lessons'));
  assert.ok(all.includes('units-10'));
  assert.ok(all.includes('all-units'));
  assert.ok(all.includes('kali-all'));
  assert.ok(all.includes('kali-first'));
  assert.ok(all.includes('kali-6'));
  assert.ok(all.includes('perfect-5'));
  assert.ok(all.includes('perfect-50'));
  assert.ok(all.includes('lessons-150'));
  assert.ok(evaluateAchievements(s, T0).length === 0);
});

test('stats separate Python and Kali progress', () => {
  const s = createState(T0);
  let stats = computeStats(s, T0);
  assert.equal(stats.lessonsTotal, 176);
  assert.equal(stats.unitsTotal, 44);
  assert.equal(stats.pythonLessonsTotal, 128);
  assert.equal(stats.kaliLessonsTotal, 48);
  assert.equal(stats.kaliUnitsDone, 0);
  for (const lesson of findUnit('k1').lessons) completeLesson(s, lesson, 6, 6, T0);
  stats = computeStats(s, T0);
  assert.equal(stats.kaliLessonsDone, 4);
  assert.equal(stats.kaliUnitsDone, 1);
  assert.equal(stats.pythonLessonsDone, 0);
  const unlocked = evaluateAchievements(s, T0);
  assert.ok(unlocked.includes('kali-first'));
});

test('pickReview favours exercises with mistakes and skips unseen ones', () => {
  const s = createState(T0);
  recordExercise(s, 'weak', false, T0);
  recordExercise(s, 'weak', false, T0);
  recordExercise(s, 'strong', true, T0);
  recordExercise(s, 'strong', true, T0);
  const picks = pickReview(s, 10, () => 0.5);
  assert.ok(picks.includes('weak'));
  assert.ok(picks.includes('strong'));
  assert.ok(!picks.includes('unseen'));
  const top = pickReview(s, 1, () => 0.5);
  assert.deepEqual(top, ['weak']);
  assert.deepEqual(pickReview(createState(T0), 5), []);
});

test('every exercise id in the course is unique and resolvable', () => {
  const ids = allLessons.flatMap((l) => l.exercises.map((e) => e.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(findExercise(id), id);
});
