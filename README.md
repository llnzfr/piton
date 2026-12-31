# Pitón 🐍 — Aprende Python y Ciberseguridad con Kali Linux

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-57cc99)](https://llnzfr.github.io/piton/)
[![Made by llnzfr](https://img.shields.io/badge/made%20by-llnzfr-0b1020)](https://github.com/llnzfr)

Curso interactivo tipo juego para aprender **Python desde cero** y **ciberseguridad con Kali Linux**. Incluye teoría clara antes de cada lección, práctica con corrección automática, repaso inteligente, rachas, corazones, XP y un editor con Python real. **Funciona sin conexión** después de la primera carga.

🌐 **Pruébalo ahora:** https://llnzfr.github.io/piton/

## Contenido (v4.0.0)

- **Python: 38 unidades · 152 lecciones · 912 ejercicios.** Desde `print()` hasta algoritmos, estructuras de datos, matemáticas y estadística, automatización, archivos avanzados, SQL con SQLite, Python avanzado (generadores, decoradores, context managers, tipos), desarrollo web y APIs, Git, testing, calidad y proyecto final. Nivel profesional: tipado y diseño, concurrencia con asyncio y rendimiento, persistencia de datos, CLI/configuración/empaquetado, seguridad de código y arquitectura de proyectos reales.
- **Ciberseguridad con Kali Linux: 16 unidades · 64 lecciones · 384 ejercicios.** Ética y laboratorio seguro, Linux, redes y nmap, seguridad web, criptografía y contraseñas, Wireshark y forense, Metasploit, Python para seguridad, redes avanzadas y Wi-Fi ético, Blue Team y respuesta a incidentes, OSINT legal, carrera/CTFs y contenido avanzado: OWASP, APIs/cloud/contenedores/supply chain, malware y forense avanzada, pentesting ético con metodología y CTFs.
- **216 tarjetas de teoría** (una por lección) que explican cada concepto con ejemplos, consejos y avisos.
- **1296 ejercicios** de opción múltiple, completar código, ordenar líneas y escribir Python real que se ejecuta en tu navegador (Pyodide / WebAssembly).
- **Interfaz renovada v4** con navegación lateral en escritorio, panel de inicio con métricas, buscador y filtros de unidades, bienvenida en dos columnas, editor con atajos (`Ctrl + Enter`, reiniciar), tarjetas de opción con letras y diseño responsive para móvil, tablet y escritorio.
- **Repaso inteligente** que prioriza los ejercicios que más te cuestan.
- **Instalable en iPhone y escritorio** (Safari → Compartir → Añadir a pantalla de inicio).
- Enlace a **Mi website (https://7owy.fun)** al pie de todas las páginas y en la barra lateral.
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

- `js/course/part1.js` … `part11.js` — curso de Python, 38 unidades (incluye `part10.js` y `part11.js` con tipado, asyncio, datos, producción, calidad y arquitectura).
- `js/course/security.js`, `security2.js`, `security3.js` — curso de Ciberseguridad con Kali Linux, 16 unidades (incluye OWASP, cloud, contenedores, malware/forense y pentesting ético).
- `js/course/theory.js` — tarjetas de teoría de las unidades 1 a 10.
- `js/store.js` — progreso, XP, rachas, corazones, logros y estadísticas por track.
- `js/python.js`, `js/pyworker.js` — motor Python (Pyodide) offline.
- `vendor/pyodide/` — runtime de Python offline.
- `sw.js` — service worker que precachea toda la app (incluidos los nuevos archivos) para funcionar sin wifi.

## Licencia

MIT. Hecho por **llnzfr**.