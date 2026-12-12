# LINGO — Plan Técnico (Fase 1: Arquitectura)

## 1. Stack decidido

| Capa | Tecnología | Justificación |
|---|---|---|
| Build | **Vite 5** | Estándar para SPA estáticas; build rápido y compatible con GitHub Pages. |
| UI | **React 18 + TypeScript** | Componentes reutilizables tipados; ecosistema maduro. |
| Rutas | **react-router-dom (HashRouter)** | GitHub Pages no reescribe rutas: el hash evita problemas de 404 en hosting estático sin servidor. |
| Estado global | **Zustand** | API mínima, sin boilerplate, persistencia manual controlada a IndexedDB. |
| Datos de aprendizaje | **IndexedDB** (API nativa, wrapper propio) | Progreso detallado offline; sin dependencias externas. |
| Preferencias simples | **localStorage** | Idioma de UI, tema, onboarding. |
| Gráficos | **Recharts** | Estadísticas reales (XP, precisión, actividad) sin backend. |
| Tests | **Vitest** (unitarios del motor) | Motor de ejercicios, SRS y gamificación sin DOM. |
| Estilos | **CSS moderno con custom properties** | Design system propio (tokens), dark mode, mobile-first, sin framework pesado. |
| PWA | **Manifest + Service Worker propio** | Instalable y offline (contenido cacheado), sin plugin extra. |

No hay backend, ni claves secretas, ni APIs de pago: 100 % estático, desplegado en **GitHub Pages** (`base: /LINGO/`).

## 2. Arquitectura de carpetas

```
src/
  app/            App.tsx, rutas, proveedor de tema
  components/     common/ (botones, tarjetas, mascota, barras)
                  navigation/ (bottom nav móvil + sidebar escritorio)
                  exercises/  (un componente por tipo de ejercicio)
  pages/          Onboarding, Home, LearningPath, Lesson, Review, Progress, Profile, Settings, Courses
  core/
    i18n/         catálogo de traducciones + detección de idioma
    exercise-engine/  validación de respuestas por tipo
    spaced-repetition/ SM-2 adaptado + cola de repaso
    gamification/ XP, rachas, objetivos, insignias, monedas
    statistics/   agregación de sesiones para gráficos
  services/
    storage/      IndexedDB + localStorage + export/import JSON
    audio/        Web Speech API (síntesis / reconocimiento opcional)
    language-detection/
  content/
    languages/    catálogo de 31 idiomas (datos, fuera de la UI)
    courses/      cursos por par origen→destino (es-it A1 completo + muestras)
  locales/        es.json, en.json, it.json, fr.json, de.json, pt.json
  store/          zustand: perfil, progreso, acciones
  types/          modelo de datos global
  styles/         tokens de diseño + CSS global
```

## 3. Modelo de datos

- **Perfil** (IndexedDB `kv`): nombre, avatar, idioma UI, cursos activos con progreso independiente, XP total, monedas, racha, mapa diario de XP, preferencias, historial de sesiones.
- **Curso**: `from-to` (ej. `es-it`), estado (`available | sample | in-development`), niveles con contenido real.
- **Contenido pedagógico** (JSON/TS separado de la UI): `nivel → unidades → lecciones → ejercicios`. Cada ejercicio: id, tipo, prompt, opciones, respuesta(s) aceptadas, explicación, traducción, XP, dificultad, etiquetas y vocabulario asociado.
- **Vocabulario** por curso: estado (`new/learning/progressing/mastered/needs-review`), aciertos, errores, repeticiones, última práctica, próxima revisión (SRS), ease e intervalo.
- **Sesiones** (IndexedDB `sessions`): fecha, curso, lección, XP, aciertos/total, duración → alimenta las estadísticas.

## 4. Motor de ejercicios

18 tipos declarados; cada uno con componente propio y validador puro (`validateExercise`). La lección alterna tipos para no ser repetitiva. Corrección + explicación inmediata, registro en vocabulario y SRS.

## 5. Internacionalización

Seis idiomas de interfaz (es, en, it, fr, de, pt) en `locales/*.json`. Detección vía `navigator.languages`/`navigator.language` con fallback a inglés; la preferencia manual se guarda y prevalece. El idioma de interfaz y el de aprendizaje son independientes.

## 6. Despliegue

Workflow de GitHub Actions: `push` a `main` → `npm ci` → `npm run build` → artefacto `dist/` → Pages (HTTPS automático). `base` y `HashRouter` garantizan rutas correctas bajo `/LINGO/`.
