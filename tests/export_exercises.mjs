// Dump every code exercise as JSON so tests/validate_course.py can run it with real Python.
// Usage: node tests/export_exercises.mjs tests/.course.json
import { writeFileSync } from 'node:fs';
import { allExercises } from '../js/course/index.js';

const out = process.argv[2] || 'tests/.course.json';
const codeExercises = allExercises
  .filter((e) => e.type === 'code')
  .map((e) => ({ id: e.id, prompt: e.prompt, starter: e.starter ?? '', tests: e.tests, solution: e.solution }));

writeFileSync(out, JSON.stringify(codeExercises, null, 2), 'utf8');
console.log(`exported ${codeExercises.length} code exercises to ${out}`);
