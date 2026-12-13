# LINGO 🌍💬

Plataforma de aprendizaje de idiomas mobile-first, inspirada funcionalmente en Duolingo pero con identidad, arquitectura y sistema educativo propios. **Web app 100 % estática**, pensada para desplegarse en **GitHub Pages** y usarse desde el móvil (instalable como PWA).

🔗 Repositorio: https://github.com/muracciolei/LINGO

## Características

- **Mobile-first real**: navegación inferior en móvil, sidebar en escritorio, diseño responsive, modo claro/oscuro.
- **6 idiomas de interfaz** (es, en, it, fr, de, pt) con detección automática (`navigator.languages` → fallback inglés) y cambio manual persistente. Idioma de interfaz e idioma de aprendizaje son independientes.
- **Catálogo dinámico de 31 idiomas** (datos separados de la UI) y cursos identificados por par `origen→destino`. Los cursos sin contenido real se muestran como «en desarrollo», nunca como disponibles.
- **Curso real completo Español → Italiano A1** (4 unidades, 19 lecciones, ~120 ejercicios con explicaciones) + muestras funcionales A1 de `es-en`, `en-es`, `it-es`, `es-la`, `it-la`, `en-la` (latín clásico, sin depender de TTS), `es-no` (español → noruego, TTS `nb-NO`), `es-fr`, `es-de`, `es-pt`, `fr-en`, `de-en` y `pt-it`: las 6 lenguas base (es, en, it, fr, de, pt) tienen cursos reales.
- **Motor de ejercicios modular**: traducción, opción múltiple, completar huecos, ordenar palabras, emparejar, imágenes, detectar errores, écoute (TTS), lectura, conversación simulada, dictado, tiempos verbales y diálogos.
- **Pedagogía**: repetición espaciada (SM-2 adaptado), cola de repaso «Mi repaso», dominio de vocabulario (nueva → dominada) con fechas de próxima revisión.
- **Gamificación educativa**: XP, racha diaria (fecha local), objetivo diario configurable, insignias, monedas (solo cosméticas) y corazones opcionales/desactivables.
- **Estadísticas reales** (IndexedDB): XP totales/semanales, precisión, palabras vistas/aprendidas/dominadas, tiempo de estudio, gráficos semanales (Recharts).
- **Persistencia local**: IndexedDB + localStorage, export/import JSON, sin backend ni claves.
- **PWA instalable**: manifest, service worker con caché y soporte offline, iconos.
- **Accesibilidad**: WCAG 2.2 AA (foco visible, etiquetas, contraste, reducir movimiento, navegación por teclado).

## Stack

React 18 + TypeScript + Vite · react-router-dom (HashRouter) · Zustand · IndexedDB nativo · Recharts · Vitest. CSS propio con design tokens.

## Desarrollo

```bash
npm install
npm run dev      # desarrollo
npm test         # tests unitarios del motor (SRS, ejercicios, gamificación)
npm run build    # build de producción (tsc + vite)
npm run preview  # servir dist/
```

## Despliegue (GitHub Pages)

Sitio publicado: **https://muracciolei.github.io/LINGO/**

Al hacer push a `main`, el workflow `.github/workflows/deploy.yml` ejecuta tests, build y despliegue automático a Pages (HTTPS). La app usa `base: /LINGO/` y `HashRouter`, por lo que todas las rutas funcionan en hosting estático.

Requisito de una sola vez: en **Settings → Pages → Build and deployment**, la fuente debe ser **GitHub Actions**. El `GITHUB_TOKEN` del workflow no puede cambiar esa configuración porque requiere permisos de administración del repositorio; por eso el workflow no intenta modificarla.

## Estructura

```
src/
  app/ components/ pages/ core/ services/ content/ locales/ store/ hooks/ types/ styles/
public/  manifest.webmanifest, sw.js, icons/
```

Los cursos se añaden como archivos en `src/content/courses/<from>-<to>/` y una línea en el registro: no requiere tocar la interfaz.

## Privacidad

Todos los datos se guardan localmente en el navegador (IndexedDB). Nada se envía a ningún servidor. Exporta un backup JSON desde el perfil para no perder tu progreso.
