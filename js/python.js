// Main-thread client for the Pyodide worker: queue, timeouts and auto-restart.

const RUN_TIMEOUT_MS = 12000;

export class PythonRunner {
  constructor() {
    this.worker = null;
    this.seq = 0;
    this.pending = new Map();
    this.warmed = false;
  }

  _spawn() {
    this.worker = new Worker(new URL('./pyworker.js', import.meta.url), { type: 'module' });
    this.worker.onmessage = (event) => {
      const data = event.data || {};
      const entry = this.pending.get(data.id);
      if (!entry) return;
      this.pending.delete(data.id);
      clearTimeout(entry.timer);
      entry.resolve(data.result);
    };
    this.worker.onerror = (event) => {
      this._failAll('No se pudo cargar el motor de Python. Recarga la página e inténtalo de nuevo.');
      event.preventDefault?.();
    };
    this.warmed = false;
  }

  _failAll(message) {
    for (const [, entry] of this.pending) {
      clearTimeout(entry.timer);
      entry.resolve({ ok: false, output: '', error: message, msg: '' });
    }
    this.pending.clear();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.warmed = false;
  }

  _request(payload, timeoutMs) {
    if (!this.worker) this._spawn();
    const id = ++this.seq;
    return new Promise((resolve) => {
      const timer = timeoutMs
        ? setTimeout(() => {
            this.pending.delete(id);
            // A runaway loop cannot be interrupted inside the worker: restart it.
            if (this.worker) {
              this.worker.terminate();
              this.worker = null;
            }
            this.warmed = false;
            this._failAll('El programa tardó demasiado. Revisa que no haya un bucle infinito.');
            resolve({ ok: false, output: '', error: 'El programa tardó demasiado. Revisa que no haya un bucle infinito.', msg: '', timedOut: true });
          }, timeoutMs)
        : null;
      this.pending.set(id, { resolve, timer });
      this.worker.postMessage({ id, ...payload });
    });
  }

  /** Load Pyodide ahead of the first exercise so the first run is fast. */
  warmup() {
    if (this.warmed) return Promise.resolve();
    this.warmed = true;
    return this._request({ type: 'warmup' }, 60000);
  }

  /** Run code with optional tests. Resolves to { ok, output, error, msg, timedOut? }. */
  run(code, tests) {
    return this._request({ type: 'run', code, tests }, RUN_TIMEOUT_MS);
  }

  /** Stop any running program and free the worker. */
  reset() {
    this._failAll('Calculadora reiniciada.');
  }
}

export const python = new PythonRunner();
