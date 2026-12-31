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
export const lesson = (id, title, ...rest) => {
  // normalize
  let description = null;
  let theory = null;
  let exercises = [];
  if (rest.length === 1) {
    exercises = rest[0] || [];
  } else if (rest.length >= 2) {
    const second = rest[0];
    if (second && typeof second === 'object' && !Array.isArray(second) && (second.blocks || second.description)) {
      theory = second.blocks ? second : null;
      description = second.description || null;
      exercises = rest[1] || [];
    } else {
      description = second;
      exercises = rest[1] || [];
    }
  }
  return { id, title, description, theory, exercises };
};

export const unit = (id, title, lessons, extra = {}) => ({ id, title, lessons, ...extra });