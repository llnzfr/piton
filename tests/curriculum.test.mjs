// Curriculum structure tests. Run with: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  course,
  pythonCourse,
  kaliCourse,
  tracks,
  allUnits,
  allLessons,
  allExercises,
  findExercise,
  findLesson,
  findUnit,
  trackOfLesson,
  nextLessonInTrack,
} from '../js/course/index.js';

test('two tracks: Python (38 units) and Kali Linux (16 units)', () => {
  assert.equal(tracks.length, 2);
  assert.equal(tracks[0].id, 'python');
  assert.equal(tracks[1].id, 'kali');
  assert.equal(pythonCourse.length, 38);
  assert.equal(kaliCourse.length, 16);
  assert.equal(course, pythonCourse);
  assert.equal(allUnits.length, 54);
  for (const t of tracks) {
    assert.ok(t.title && t.description && t.emoji && t.color && t.route, `track ${t.id} is complete`);
    assert.ok(t.units.length >= 8, `track ${t.id} has units`);
  }
});

test('every unit and lesson is well formed and has 6 exercises', () => {
  const unitIds = new Set();
  const lessonIds = new Set();
  const exerciseIds = new Set();
  for (const u of allUnits) {
    assert.ok(u.id && u.title && u.description && u.color && u.emoji, `unit ${u.id} is complete`);
    assert.ok(!unitIds.has(u.id), `duplicate unit id ${u.id}`);
    unitIds.add(u.id);
    assert.equal(u.lessons.length, 4, `unit ${u.id} has 4 lessons`);
    for (const l of u.lessons) {
      assert.ok(l.id && l.title, `lesson ${l.id} is complete`);
      assert.ok(!lessonIds.has(l.id), `duplicate lesson id ${l.id}`);
      lessonIds.add(l.id);
      assert.equal(l.exercises.length, 6, `lesson ${l.id} has 6 exercises`);
      for (const e of l.exercises) {
        assert.ok(!exerciseIds.has(e.id), `duplicate exercise id ${e.id}`);
        exerciseIds.add(e.id);
        assert.ok(e.id.startsWith(`${l.id}-e`), `id ${e.id} follows convention`);
        assert.ok(e.prompt && e.explain, `exercise ${e.id} has prompt and explain`);
      }
    }
  }
  assert.equal(allLessons.length, 216);
  assert.equal(allExercises.length, 1296);
});

test('Python track has 152 lessons and 912 exercises; Kali has 64 and 384', () => {
  const count = (units) => {
    const lessons = units.flatMap((u) => u.lessons);
    return { lessons: lessons.length, exercises: lessons.reduce((n, l) => n + l.exercises.length, 0) };
  };
  assert.deepEqual(count(pythonCourse), { lessons: 152, exercises: 912 });
  assert.deepEqual(count(kaliCourse), { lessons: 64, exercises: 384 });
});

test('every lesson has a theory card with valid blocks', () => {
  for (const l of allLessons) {
    assert.ok(l.theory && Array.isArray(l.theory.blocks), `${l.id} has theory blocks`);
    assert.ok(l.theory.blocks.length >= 2, `${l.id} theory has at least 2 blocks`);
    for (const b of l.theory.blocks) {
      if (typeof b === 'string') {
        assert.ok(b.trim().length > 0, `${l.id} has a non-empty paragraph`);
      } else {
        assert.equal(typeof b, 'object', `${l.id} block is string or object`);
        const kinds = ['code', 'list', 'tip', 'warn', 'h'].filter((k) => b[k] != null);
        assert.equal(kinds.length, 1, `${l.id} block has exactly one known kind`);
        if (b.code != null) assert.equal(typeof b.code, 'string');
        if (b.list != null) assert.ok(Array.isArray(b.list) && b.list.length > 0);
        if (b.tip != null) assert.equal(typeof b.tip, 'string');
        if (b.warn != null) assert.equal(typeof b.warn, 'string');
        if (b.h != null) assert.equal(typeof b.h, 'string');
      }
    }
  }
});

test('every exercise is well formed', () => {
  let codeCount = 0;
  let choiceCount = 0;
  let fillCount = 0;
  let orderCount = 0;
  for (const e of allExercises) {
    switch (e.type) {
      case 'choice': {
        choiceCount += 1;
        assert.ok(Array.isArray(e.options) && e.options.length >= 3, `${e.id}: options`);
        assert.ok(Number.isInteger(e.answer) && e.answer >= 0 && e.answer < e.options.length, `${e.id}: answer index`);
        assert.equal(new Set(e.options).size, e.options.length, `${e.id}: options are distinct`);
        break;
      }
      case 'fill': {
        fillCount += 1;
        const blanks = (e.code.match(/___/g) || []).length;
        assert.ok(blanks >= 1, `${e.id}: has blanks`);
        assert.ok(Array.isArray(e.answers) && e.answers.length === blanks, `${e.id}: answers match blanks`);
        assert.ok(Array.isArray(e.tokens) && e.tokens.length >= 2, `${e.id}: tokens`);
        assert.equal(new Set(e.tokens).size, e.tokens.length, `${e.id}: tokens are distinct`);
        for (const accepted of e.answers) {
          assert.ok(accepted.length >= 1, `${e.id}: accepted answers`);
          for (const token of accepted) {
            assert.ok(e.tokens.includes(token), `${e.id}: token \"${token}\" is in the bank`);
          }
        }
        break;
      }
      case 'order': {
        orderCount += 1;
        assert.ok(Array.isArray(e.lines) && e.lines.length >= 2, `${e.id}: lines`);
        assert.ok(e.lines.every((l) => typeof l === 'string' && l.length > 0), `${e.id}: lines`);
        assert.equal(new Set(e.lines).size, e.lines.length, `${e.id}: lines are distinct`);
        break;
      }
      case 'code': {
        codeCount += 1;
        assert.ok(typeof e.starter === 'string', `${e.id}: starter`);
        assert.ok(typeof e.solution === 'string' && e.solution.trim().length > 0, `${e.id}: solution`);
        assert.ok(typeof e.hint === 'string' && e.hint.length > 0, `${e.id}: hint`);
        const tests = e.tests;
        const hasExpect = tests && typeof tests === 'object' && !Array.isArray(tests) && typeof tests.expect === 'string';
        const hasChecks = tests && typeof tests === 'object' && !Array.isArray(tests) && Array.isArray(tests.checks) && tests.checks.length > 0;
        const checkArray = Array.isArray(tests) && tests.length > 0;
        assert.ok(hasExpect || hasChecks || checkArray, `${e.id}: has tests`);
        if (hasChecks || checkArray) {
          const checks = checkArray ? tests : tests.checks;
          for (const c of checks) {
            assert.ok(Array.isArray(c) && c.length === 2 && typeof c[0] === 'string' && typeof c[1] === 'string', `${e.id}: check pair`);
          }
        }
        break;
      }
      default:
        assert.fail(`unknown type ${e.type} in ${e.id}`);
    }
  }
  assert.ok(codeCount >= 170, `expected at least 170 code exercises, got ${codeCount}`);
  assert.ok(choiceCount >= 300, `expected many choice exercises, got ${choiceCount}`);
  assert.ok(fillCount >= 150, `expected many fill exercises, got ${fillCount}`);
  assert.ok(orderCount >= 55, `expected many order exercises, got ${orderCount}`);
});

test('Kali course is lab and ethics oriented', () => {
  const texts = kaliCourse
    .flatMap((u) => u.lessons)
    .flatMap((l) => [l.title, ...l.exercises.map((e) => e.prompt), ...l.exercises.map((e) => e.explain)])
    .join(' ')
    .toLowerCase();
  for (const word of ['autoriz', 'laboratorio', 'legal', 'kali']) {
    assert.ok(texts.includes(word), `Kali content mentions ${word}`);
  }
  assert.ok(kaliCourse.some((u) => u.id === 'k5'), 'has cryptography unit');
  assert.ok(kaliCourse.some((u) => u.id === 'k8'), 'has Python for security unit');
});

test('lookup and track helpers work', () => {
  assert.equal(findUnit('u1').lessons.length, 4);
  assert.equal(findLesson('u1l1').exercises.length, 6);
  assert.equal(findExercise('u1l1-e1').type, 'choice');
  assert.equal(findUnit('nope'), null);
  assert.equal(findLesson('nope'), null);
  assert.equal(findExercise('nope'), null);
  assert.equal(findUnit('u11').title, 'Funciones avanzadas');
  assert.equal(findUnit('k1').title, 'Fundamentos y laboratorio seguro');
  assert.equal(trackOfLesson('u1l1').id, 'python');
  assert.equal(trackOfLesson('k1l1').id, 'kali');
  assert.equal(trackOfLesson('nope'), null);
  assert.equal(nextLessonInTrack('u38l4'), null, 'last Python lesson has no next in its track');
  assert.equal(nextLessonInTrack('u32l4').id, 'u33l1');
  assert.equal(nextLessonInTrack('u10l4').id, 'u11l1');
  assert.equal(nextLessonInTrack('u22l4').id, 'u23l1');
  assert.equal(nextLessonInTrack('u1l1').id, 'u1l2');
  assert.equal(nextLessonInTrack('k12l4').id, 'k13l1');
  assert.equal(nextLessonInTrack('k8l4').id, 'k9l1');
  assert.equal(nextLessonInTrack('k1l4').id, 'k2l1');
  assert.equal(nextLessonInTrack('k16l4'), null, 'last Kali lesson has no next in its track');
});

test('new advanced units exist with clear topics', () => {
  const titles = Object.fromEntries(allUnits.map((u) => [u.id, u.title]));
  assert.equal(titles.u23, 'Algoritmos y lógica');
  assert.equal(titles.u24, 'Estructuras de datos propias');
  assert.equal(titles.u28, 'SQL avanzado con SQLite');
  assert.equal(titles.u30, 'Desarrollo web y APIs con Python');
  assert.equal(titles.u31, 'Git, testing y calidad');
  assert.equal(titles.u32, 'Proyecto final y entrevistas');
  assert.equal(titles.u33, 'Python profesional: tipado y diseño');
  assert.equal(titles.u34, 'Concurrencia, asyncio y rendimiento');
  assert.equal(titles.u35, 'Ingeniería de datos y persistencia');
  assert.equal(titles.u36, 'Python para producción');
  assert.equal(titles.u37, 'Calidad, testing y seguridad de código');
  assert.equal(titles.u38, 'Arquitectura y proyecto profesional');
  assert.equal(titles.k9, 'Redes avanzadas y Wi-Fi ético');
  assert.equal(titles.k10, 'Respuesta a incidentes y Blue Team');
  assert.equal(titles.k11, 'OSINT y reconocimiento pasivo');
  assert.equal(titles.k12, 'Carrera, CTFs y especializaciones');
  assert.equal(titles.k13, 'OWASP Top 10 y seguridad web');
  assert.equal(titles.k14, 'APIs, cloud y contenedores');
  assert.equal(titles.k15, 'Análisis de malware y forense avanzada');
  assert.equal(titles.k16, 'Pentesting ético, CTF y empleabilidad');
  for (const id of ['u23', 'u24', 'u25', 'u26', 'u27', 'u28', 'u29', 'u30', 'u31', 'u32', 'u33', 'u34', 'u35', 'u36', 'u37', 'u38', 'k9', 'k10', 'k11', 'k12', 'k13', 'k14', 'k15', 'k16']) {
    const unit = findUnit(id);
    assert.ok(unit, `unit ${id} exists`);
    assert.equal(unit.lessons.length, 4, `unit ${id} has 4 lessons`);
    for (const l of unit.lessons) {
      assert.ok(l.theory && l.theory.blocks.length >= 4, `lesson ${l.id} has rich theory`);
    }
  }
});
