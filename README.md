# Pitón 🐍 — Aprende Python

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-57cc99)](https://llnzfr.github.io/piton/)
[![Made by llnzfr](https://img.shields.io/badge/made%20by-llnzfr-0b1020)](https://github.com/llnzfr)

Curso interactivo de Python desde cero, con la sensación de un juego: lecciones cortas, repaso inteligente, rachas, corazones, XP y un editor para programar de verdad. **Funciona sin conexión** después de la primera carga.

🌐 **Juega ahora:** https://llnzfr.github.io/piton/

## Por qué Pitón

- **10 unidades · 40 lecciones · 240 ejercicios**, desde `print()` hasta una mini app de lista de tareas.
- **Python real en tu navegador** (Pyodide / WebAssembly), sin servidor y sin wifi.
- **Repaso inteligente** que prioriza los ejercicios que más te cuestan.
- **Instalable en iPhone** (Safari → Compartir → Añadir a pantalla de inicio).
- Progreso guardado en tu dispositivo; exporta e importa tu copia de seguridad.

## Instalar en iPhone

1. Abre https://llnzfr.github.io/piton/ en Safari.
2. Pulsa el botón Compartir.
3. Elige "Añadir a pantalla de inicio".
4. La primera vez necesita conexión; después funciona sin ella.

## Desarrollo local

```bash
python -m http.server 8080
# abre http://127.0.0.1:8080
```

## Pruebas

```bash
node --test tests/
node tests/export_exercises.mjs tests/.course.json
python tests/validate_course.py tests/.course.json
```

Las pruebas validan la estructura del curso y ejecutan cada ejercicio de código con CPython real.

## Estructura

- `js/course/` — contenido del curso (40 lecciones, 240 ejercicios).
- `js/store.js` — progreso, XP, rachas, corazones, SRS, logros.
- `js/python.js`, `js/pyworker.js` — motor Python (Pyodide).
- `vendor/pyodide/` — runtime de Python offline.
- `sw.js` — service worker que precachea toda la app.

## Licencia

MIT. Hecho por **llnzfr**.
