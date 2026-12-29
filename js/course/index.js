// Course index: 10 units, 40 lessons, ~240 exercises.
import { part1 } from './part1.js';
import { part2 } from './part2.js';
import { part3 } from './part3.js';

export const course = [...part1, ...part2, ...part3];

export const allLessons = course.flatMap((u) => u.lessons.map((l) => ({ ...l, unitId: u.id })));
export const allExercises = allLessons.flatMap((l) => l.exercises.map((e) => ({ ...e, lessonId: l.id })));

export function findUnit(id) {
  return course.find((u) => u.id === id) || null;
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
