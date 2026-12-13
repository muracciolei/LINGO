# HANDOFF — LINGO (sesión de desarrollo de cursos multilingües)

> Archivo de checkpoints para poder compactar/reanudar la sesión sin perder contexto.
> Última actualización: 2026-12-13 (sesión nocturna de cursos).

## Objetivo de la sesión
Ampliar los cursos reales para las 6 lenguas base (es, en, fr, de, it, pt). Con español
había pocas lenguas aprendibles; se empieza por **español → noruego (es-no)** y se
sigue con más pares. Regla del proyecto: **nunca mostrar un curso como disponible
sin contenido real** (estados: `available` | `sample` | `in-development`).

## Cómo se agregan cursos (receta)
1. Contenido en `src/content/courses/<from>-<to>/` (`index.ts` + `a1/uN.ts`), tipo `CourseContent`.
2. Loader en `src/content/courses/helpers.ts` (`loaders['es-no'] = ...`).
3. Entrada en `COURSE_DEFS` de `src/content/courses/index.ts` (`status: 'sample'`, `levels: ['A1']`).
4. Test de validación en `src/content/courses/<nombre>.test.ts` (ids únicos, respuestas bien formadas).
5. `npm test` + `npm run build` en verde → commit + push a `main` = **deploy automático** (`.github/workflows/deploy.yml`, GitHub Pages).
6. Actualizar este `handoff.md` (checkpoint) y el README si cambia el catálogo.

## Estado del catálogo (antes de la sesión)
- available: es-it (A1 completo, 4 unidades / 19 lecciones)
- sample: es-en, en-es, it-es, es-la, it-la, en-la
- in-development: es-fr, es-de, es-pt, fr-la, de-la, pt-la, en-it, en-fr, fr-es, de-es, pt-es, es-fi, es-ja, en-ko

## Estado del catálogo (actualizado CP3/CP4)
- available: es-it
- sample (14): es-en, en-es, it-es, es-la, it-la, en-la, **es-no, es-fr, es-de, es-pt, fr-en, de-en, pt-it**
- in-development: fr-la, de-la, pt-la, en-it, en-fr, fr-es, de-es, pt-es, es-fi, es-ja, en-ko
- Las 6 lenguas base (es, en, it, fr, de, pt) ya tienen cursos reales (verificado por test).
- Catálogo de idiomas (`src/content/languages/index.ts`): 31 idiomas; `no` ya existe con TTS (`nb-NO`, `hasTts: true`).

## Checkpoints
- [x] **CP1 — es-no creado y registrado**: `src/content/courses/es-no/{index.ts,a1/u1.ts,a1/u2.ts}`
  (2 unidades, 6 lecciones, ~46 ejercicios: saludos, presentaciones, origen/nacionalidad,
  números, familia, comida; usa TTS nb-NO con listening + dictado). Loader en `helpers.ts`,
  `COURSE_DEFS` con `status: 'sample'`, test `norwegian.test.ts`.
- [x] **CP2 — tests (27 OK) + build OK, deploy #1 hecho**: commit + push a `main` con es-no
  (`sample`, A1) + `norwegian.test.ts` + README + handoff.md. Chunk `dist/assets/es-no-*.js` generado.
- [x] **CP3 — es-fr, es-de, es-pt como sample A1**: 1 unidad × 3 lecciones c/u (saludos,
  presentaciones, números), TTS fr-FR / de-DE / pt-PT. Subieron de `in-development` a `sample`.
- [x] **CP4 — fr-en, de-en, pt-it como sample A1**: prompts/explicaciones en la lengua base
  (fr/de/pt). Con esto las 6 lenguas base tienen cursos reales; cubierto por `all-courses.test.ts`
  (carga dinámica, ids únicos, respuestas bien formadas, regla no-TTS, base cubierta).
- [ ] CP5 — verificación final completa (tests, build, README, handoff) + deploy #2.

## Comandos útiles (PowerShell, sin `&&` ni `tail`)
- Tests: `npm test 2>&1 | Select-Object -Last 25`
- Build: `npm run build`
- Deploy: `git add -A; git commit -m "..."; git push` (main → workflow Pages)
- Estado: `git status --short --branch`

## Notas
- `normalizeText` (motor) pasa a minúsculas y quita puntuación: las `accepted` van en minúsculas.
- Tipos de ejercicio soportados por la UI (13): translate, choice, fill-blank, order-words,
  match-pairs, image-match, error-spot, listening, reading, conversation, dictation,
  verb-tense, dialogue. Latín no usa TTS; noruego sí (`nb-NO`).
- El test `latin.test.ts` ya valida que **todos** los cursos con status != in-development cargan vía `loadCourseContent`.
