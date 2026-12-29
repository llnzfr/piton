// Web Worker that runs Pyodide (Python in WebAssembly) fully offline.
// Kept as a module worker so it can share helpers with the app and the tests.
import { buildCheckScript, normalizeOutput } from './course/helpers.js';

let pyPromise = null;
let sink = [];

async function getPyodide() {
  if (!pyPromise) {
    pyPromise = (async () => {
      const { loadPyodide } = await import('../vendor/pyodide/pyodide.mjs');
      const indexURL = new URL('../vendor/pyodide/', import.meta.url).href;
      const py = await loadPyodide({ indexURL });
      py.setStdout({ batched: (line) => sink.push(line) });
      py.setStderr({ batched: (line) => sink.push(line) });
      return py;
    })();
    pyPromise.catch(() => {
      pyPromise = null;
    });
  }
  return pyPromise;
}

function friendlyError(err) {
  const text = String(err?.message || err || 'Error desconocido');
  const lines = text.split('\n').map((l) => l.trimEnd()).filter((l) => l.trim() !== '');
  if (!lines.length) return 'Error desconocido';
  const last = lines[lines.length - 1];
  // SyntaxError messages carry the offending line and a caret; keep them short.
  if (/^SyntaxError|^IndentationError|^TabError/.test(last)) {
    const tail = lines.slice(-3).join('\n');
    return tail.length > 400 ? tail.slice(-400) : tail;
  }
  return last.slice(0, 400);
}

function parseTests(tests) {
  if (Array.isArray(tests)) return { expect: undefined, checks: tests };
  if (tests && typeof tests === 'object') {
    return {
      expect: typeof tests.expect === 'string' ? tests.expect : undefined,
      checks: Array.isArray(tests.checks) ? tests.checks : undefined,
    };
  }
  return { expect: undefined, checks: undefined };
}

async function runUserCode(py, code, tests) {
  const { expect, checks } = parseTests(tests);
  const out = [];
  sink = out;
  const ns = py.toPy({});
  let error = null;
  try {
    await py.runPythonAsync(code, { globals: ns });
  } catch (err) {
    error = friendlyError(err);
  }
  const output = out.join('\n');
  const result = { ok: false, output, error: null, msg: '' };
  if (error) {
    result.error = error;
    if (ns?.destroy) ns.destroy();
    return result;
  }

  let ok = true;
  const problems = [];

  if (typeof expect === 'string') {
    if (normalizeOutput(output) !== normalizeOutput(expect)) {
      ok = false;
      problems.push('La salida no es la esperada.');
    }
  }

  if (checks && checks.length) {
    const testOut = [];
    sink = testOut;
    let testError = null;
    try {
      ns.set('__stdout', output);
      await py.runPythonAsync(buildCheckScript(checks), { globals: ns });
    } catch (err) {
      testError = friendlyError(err);
    }
    if (testError) {
      ok = false;
      problems.push('No se pudieron ejecutar las comprobaciones: ' + testError);
    } else {
      const markerLine = testOut.reverse().find((l) => l.startsWith('__TEST__'));
      if (!markerLine) {
        ok = false;
        problems.push('Las comprobaciones no devolvieron resultado.');
      } else {
        try {
          const parsed = JSON.parse(markerLine.slice('__TEST__'.length));
          if (!parsed.ok) {
            ok = false;
            if (parsed.msg) problems.push(parsed.msg);
          }
        } catch {
          ok = false;
          problems.push('Resultado de comprobaciones ilegible.');
        }
      }
    }
  }

  result.ok = ok;
  result.msg = problems.join(' ');
  if (ns?.destroy) ns.destroy();
  return result;
}

self.onmessage = async (event) => {
  const { id, type, code, tests } = event.data || {};
  if (type === 'warmup') {
    try {
      const py = await getPyodide();
      self.postMessage({ id, type: 'result', result: { ok: true, version: py.runPython('import sys; sys.version.split()[0]'), output: '', error: null, msg: '' } });
    } catch (err) {
      self.postMessage({ id, type: 'result', result: { ok: false, output: '', error: friendlyError(err), msg: '' } });
    }
    return;
  }
  if (type !== 'run') return;
  try {
    const py = await getPyodide();
    const result = await runUserCode(py, String(code ?? ''), tests);
    self.postMessage({ id, type: 'result', result });
  } catch (err) {
    self.postMessage({ id, type: 'result', result: { ok: false, output: '', error: friendlyError(err), msg: '' } });
  }
};
