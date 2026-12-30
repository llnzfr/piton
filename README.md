# Pitón 🐍 — Aprende Python y Ciberseguridad con Kali Linux

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-57cc99)](https://llnzfr.github.io/piton/)
[![Made by llnzfr](https://img.shields.io/badge/made%20by-llnzfr-0b1020)](https://github.com/llnzfr)

Curso interactivo tipo juego para aprender **Python desde cero** y **ciberseguridad con Kali Linux**. Incluye teoría clara antes de cada lección, práctica con corrección automática, repaso inteligente, rachas, corazones, XP y un editor con Python real. **Funciona sin conexión** después de la primera carga.

🌐 **Pruébalo ahora:** https://llnzfr.github.io/piton/

## Contenido (v2.0.0)

- **Python: 22 unidades · 88 lecciones · 528 ejercicios.** Desde `print()` hasta funciones avanzadas, comprensiones, archivos, POO, módulos, APIs, SQLite, testing y un proyecto final de gestor de gastos.
- **Ciberseguridad con Kali Linux: 8 unidades · 32 lecciones · 192 ejercicios.** Ética y laboratorio seguro, Linux, redes y nmap, seguridad web, criptografía y contraseñas, Wireshark y forense, Metasploit y Python para seguridad.
- **120 tarjetas de teoría** (una por lección) que explican cada concepto con ejemplos, consejos y avisos.
- **720 ejercicios** de opción múltiple, completar código, ordenar líneas y escribir Python real que se ejecuta en tu navegador (Pyodide / WebAssembly).
- **Repaso inteligente** que prioriza los ejercicios que más te cuestan.
- **Instalable en iPhone** (Safari → Compartir → Añadir a pantalla de inicio).
- Progreso guardado en tu dispositivo; exporta e importa tu copia de seguridad.

> ⚖️ La sección de Kali Linux es solo para aprendizaje legal: laboratorio propio con máquinas virtuales aisladas o sistemas con autorización escrita. Las técnicas de seguridad explicadas nunca deben usarse en sistemas ajenos.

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

Las pruebas validan la estructura de los dos cursos (teoría, ejercicios y tracks) y ejecutan cada ejercicio de código con CPython real: la solución debe pasar y el código inicial debe fallar.

## Estructura

- `js/course/part1.js` … `part6.js` — curso de Python (22 unidades).
- `js/course/security.js` — curso Ciberseguridad con Kali Linux (8 unidades).
- `js/course/theory.js` — tarjetas de teoría de las unidades 1 a 10.
- `js/store.js` — progreso, XP, rachas, corazones, logros y estadísticas por track.
- `js/python.js`, `js/pyworker.js` — motor Python (Pyodide) offline.
- `vendor/pyodide/` — runtime de Python offline.
- `sw.js` — service worker que precachea toda la app (incluidos los nuevos archivos) para funcionar sin wifi.

## Licencia

MIT. Hecho por **llnzfr**.
