// Course index: a Python track (38 units) and a Kali Linux cybersecurity track (16 units).
import { part1 } from './part1.js';
import { part2 } from './part2.js';
import { part3 } from './part3.js';
import { part4 } from './part4.js';
import { part5 } from './part5.js';
import { part6 } from './part6.js';
import { part7 } from './part7.js';
import { part8 } from './part8.js';
import { part9 } from './part9.js';
import { part10 } from './part10.js';
import { part11 } from './part11.js';
import { securityCourse } from './security.js';
import { security2 } from './security2.js';
import { security3 } from './security3.js';
import { legacyTheory } from './theory.js';

export const pythonCourse = [...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7, ...part8, ...part9, ...part10, ...part11];
export const kaliCourse = [...securityCourse, ...security2, ...security3];

export const tracks = [
  {
    id: 'python',
    title: 'Python',
    subtitle: 'De cero a proyectos reales',
    description: '38 unidades con teoría clara, ejemplos y práctica real en tu navegador.',
    emoji: '🐍',
    color: '#57cc99',
    route: '#/',
    units: pythonCourse,
  },
  {
    id: 'kali',
    title: 'Ciberseguridad con Kali Linux',
    subtitle: 'Aprende ética, redes y defensa',
    description: '16 unidades para aprender seguridad informática en un laboratorio legal y propio.',
    emoji: '🛡️',
    color: '#22d3ee',
    route: '#/kali',
    units: kaliCourse,
  },
];

/** Backwards-compatible alias: the Python track. */
export const course = pythonCourse;
export const allUnits = [...pythonCourse, ...kaliCourse];

function withTheory(unit, l) {
  const theory = l.theory || (legacyTheory[l.id] ? { blocks: legacyTheory[l.id] } : null);
  return { ...l, unitId: unit.id, theory };
}

export const allLessons = allUnits.flatMap((u) => u.lessons.map((l) => withTheory(u, l)));
export const allExercises = allLessons.flatMap((l) => l.exercises.map((e) => ({ ...e, lessonId: l.id })));

export function findUnit(id) {
  return allUnits.find((u) => u.id === id) || null;
}

export function findLesson(id) {
  return allLessons.find((l) => l.id === id) || null;
}

export function findExercise(id) {
  return allExercises.find((e) => e.id === id) || null;
}

export function unitOfLesson(lessonId) {
  const l = findLesson(lessonId);
  return l ? findUnit(l.unitId) : null;
}

export function trackOfUnit(unitId) {
  return tracks.find((t) => t.units.some((u) => u.id === unitId)) || null;
}

export function trackOfLesson(lessonId) {
  const unit = unitOfLesson(lessonId);
  return unit ? trackOfUnit(unit.id) : null;
}

/** Next lesson inside the same track (never jumps from Python to Kali or back). */
export function nextLessonInTrack(lessonId) {
  const track = trackOfLesson(lessonId);
  if (!track) return null;
  const list = track.units.flatMap((u) => u.lessons);
  const index = list.findIndex((l) => l.id === lessonId);
  return index >= 0 && index + 1 < list.length ? list[index + 1] : null;
}
