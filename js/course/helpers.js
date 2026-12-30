// Helpers to author course content in a compact, validated form.
// Every exercise gets its id from its lesson and position.

/** Multiple choice. `extra` can carry { code, hint }. */
export const mc = (prompt, options, answer, explain, extra = {}) => ({
  type: 'choice',
  prompt,
  options,
  answer,
  explain,
  ...extra,
});

/** Complete the code: `___` placeholders are filled with tokens from a word bank. */
export const fill = (prompt, code, tokens, answers, explain, extra = {}) => ({
  type: 'fill',
  prompt,
  code,
  tokens,
  answers,
  explain,
  ...extra,
});

/** Order lines: `lines` is the correct order. `extra.distractors` adds wrong lines. */
export const order = (prompt, lines, explain, extra = {}) => ({
  type: 'order',
  prompt,
  lines,
  explain,
  ...extra,
});

/**
 * Write real Python code executed in Pyodide.
 * `tests` can be:
 *  - an array of [python_expression, fail_message] pairs (evaluated after the user code)
 *  - { expect: "stdout text" }
 *  - { expect: "stdout text", checks: [[expr, msg], ...] }
 * Checks can read `__stdout` (the captured output as text).
 */
export const code = (prompt, starter, tests, solution, hint, explain, extra = {}) => ({
  type: 'code',
  prompt,
  starter,
  tests,
  solution,
  hint,
  explain,
  ...extra,
});

/**
 * A lesson. Legacy form: lesson(id, title, exercises) or lesson(id, title, description, exercises).
 * New form with theory: lesson(id, title, { blocks: [...] }, exercises).
 * Theory blocks can be strings (paragraphs with `code`), { code }, { list }, { tip }, { warn } or { h }.
 */
export const lesson = (id, title, theoryOrDesc, maybeExercises) => {
  const isTheory = theoryOrDesc && typeof theoryOrDesc === 'object' && !Array.isArray(theoryOrDesc);
  const description = typeof theoryOrDesc === 'string' ? theoryOrDesc : '';
  const theory = isTheory ? theoryOrDesc : null;
  const exercises = Array.isArray(theoryOrDesc) ? theoryOrDesc : maybeExercises || [];
  return {
    id,
    title,
    description,
    theory,
    exercises: exercises.map((ex, index) => ({ ...ex, id: `${id}-e${index + 1}` })),
  };
};

export const unit = (id, title, description, color, emoji, lessons) => ({
  id,
  title,
  description,
  color,
  emoji,
  lessons,
});

/** Build the Python snippet that tests a code exercise (used by the worker and tests). */
export function buildCheckScript(checks) {
  const lines = ['import json as __json', '__fail = []'];
  for (const [expr, msg] of checks) {
    lines.push('try:');
    lines.push(`    if not (${expr}):`);
    lines.push(`        __fail.append(${JSON.stringify(msg || 'Aún no es correcto.')})`);
    lines.push('except Exception as __err:');
    lines.push('    __fail.append("Error al comprobar: " + str(__err))');
  }
  lines.push('print("__TEST__" + __json.dumps({"ok": len(__fail) == 0, "msg": " ".join(__fail)}))');
  return lines.join('\n') + '\n';
}

/** Normalize captured stdout for comparisons. */
export function normalizeOutput(text) {
  return String(text ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '')
    .replace(/^\n+/g, '');
}
