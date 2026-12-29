// Curriculum structure tests. Run with: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { course, allLessons, allExercises, findExercise, findLesson, findUnit } from '../js/course/index.js';

test('course has 10 units, 4 lessons each, 6 exercises each', () => {
  assert.equal(course.length, 10);
  const ids = new Set();
  for (const u of course) {
    assert.ok(u.id && u.title && u.description && u.color && u.emoji, `unit ${u.id} is complete`);
    assert.equal(u.lessons.length, 4, `unit ${u.id} has 4 lessons`);
    for (const l of u.lessons) {
      assert.ok(l.id && l.title, `lesson ${l.id} is complete`);
      assert.equal(l.exercises.length, 6, `lesson ${l.id} has 6 exercises`);
      for (const e of l.exercises) {
        assert.ok(!ids.has(e.id), `duplicate exercise id ${e.id}`);
        ids.add(e.id);
        assert.ok(e.id.startsWith(`${l.id}-e`), `id ${e.id} follows convention`);
        assert.ok(e.prompt && e.explain, `exercise ${e.id} has prompt and explain`);
      }
    }
  }
  assert.equal(allLessons.length, 40);
  assert.equal(allExercises.length, 240);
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
            assert.ok(e.tokens.includes(token), `${e.id}: token "${token}" is in the bank`);
          }
        }
        break;
      }
      case 'order': {
        orderCount += 1;
        assert.ok(Array.isArray(e.lines) && e.lines.length >= 2, `${e.id}: lines`);
        assert.ok(e.lines.every((l) => typeof l === 'string' && l.length > 0), `${e.id}: non-empty lines`);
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
  assert.ok(codeCount >= 45, `expected at least 45 code exercises, got ${codeCount}`);
  assert.ok(choiceCount >= 80, `expected many choice exercises, got ${choiceCount}`);
  assert.ok(fillCount >= 50, `expected many fill exercises, got ${fillCount}`);
  assert.ok(orderCount >= 25, `expected many order exercises, got ${orderCount}`);
});

test('lookup helpers work', () => {
  assert.equal(findUnit('u1').lessons.length, 4);
  assert.equal(findLesson('u1l1').exercises.length, 6);
  assert.equal(findExercise('u1l1-e1').type, 'choice');
  assert.equal(findUnit('nope'), null);
  assert.equal(findLesson('nope'), null);
  assert.equal(findExercise('nope'), null);
});
