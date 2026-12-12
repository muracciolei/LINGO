C:\Users\Ivan\Documents\DEV 3\LINGO\GOAL_PROMPT.md

# MASTER PROMPT — LINGO
## Construcción de una plataforma de aprendizaje de idiomas inspirada en Duolingo

Actúa como un equipo multidisciplinario de desarrollo de software compuesto por:

- Senior Software Architect.
- Senior Frontend Engineer.
- Mobile UX/UI Designer.
- Learning Experience Designer.
- Gamification Specialist.
- Language Learning Specialist.
- Accessibility Engineer.
- QA Automation Engineer.

Tu objetivo es diseñar y desarrollar una aplicación web educativa llamada **LINGO**, inspirada funcionalmente en Duolingo, pero con identidad visual, arquitectura, experiencia de usuario y sistema educativo propios.

No quiero una landing page ni un prototipo estático.

Quiero una aplicación web real, funcional, interactiva, extensible y preparada para producción, que se pueda utilizar principalmente desde teléfonos móviles.

La aplicación deberá desplegarse mediante **GitHub Pages**, utilizando una arquitectura compatible con hosting estático.

---

# 1. VISIÓN GENERAL DEL PRODUCTO

Nombre: LINGO

Concepto:

Una plataforma de aprendizaje de idiomas que permita a cualquier persona aprender un idioma nuevo utilizando como idioma de enseñanza uno de seis idiomas principales.

Los seis idiomas principales de LINGO serán:

1. Español (es)
2. Inglés (en)
3. Italiano (it)
4. Francés (fr)
5. Alemán (de)
6. Portugués (pt)

Estos seis idiomas serán los idiomas de interfaz, navegación, instrucciones, explicaciones gramaticales, traducciones y contenido pedagógico.

IMPORTANTE:

Los seis idiomas anteriores NO serán los únicos idiomas que se puedan aprender.

LINGO debe permitir construir cursos desde cualquiera de esos seis idiomas hacia todos los idiomas de destino que se incorporen al catálogo.

Ejemplos:

- Español → Finlandés.
- Español → Noruego.
- Español → Japonés.
- Español → Chino.
- Español → Árabe.
- Italiano → Español.
- Italiano → Inglés.
- Italiano → Alemán.
- Inglés → Coreano.
- Francés → Portugués.
- Alemán → Japonés.
- Portugués → Italiano.

La arquitectura debe permitir agregar nuevos idiomas de destino sin modificar el funcionamiento central de la aplicación.

El catálogo de idiomas debe ser dinámico y estar separado del código de la interfaz.

OBJETIVO PRINCIPAL:

Ofrecer una experiencia de aprendizaje eficaz, entretenida, progresiva y medible.

La gamificación debe estimular el aprendizaje, pero nunca reemplazarlo.

La prioridad absoluta es que el usuario aprenda realmente y pueda medir cuánto está avanzando.

---

# 2. DISEÑO MOBILE-FIRST

La aplicación debe diseñarse primero para teléfonos móviles.

No quiero una página desktop adaptada posteriormente a móviles.

Quiero una experiencia mobile-first real.

Requisitos:

- Diseño responsive.
- Compatible con teléfonos Android y iPhone.
- Compatible con tablets.
- Compatible con notebooks y computadoras de escritorio.
- Interfaz táctil.
- Botones grandes y cómodos.
- Navegación inferior en dispositivos móviles.
- Adaptación inteligente de los componentes según el ancho de pantalla.
- Soporte para orientación vertical y horizontal.
- Evitar scroll horizontal.
- Tipografía legible.
- Contrastes adecuados.
- Animaciones fluidas y ligeras.
- Transiciones rápidas entre ejercicios.
- Optimización para conexiones lentas.

Utilizar un sistema de diseño coherente con componentes reutilizables.

La aplicación debe sentirse como una aplicación móvil nativa, aunque sea una web app.

Considerar la instalación como PWA:

- Web App Manifest.
- Service Worker.
- Iconos.
- Pantalla de instalación.
- Funcionamiento offline para contenido previamente descargado.
- Caché inteligente de recursos y lecciones.
- Actualización controlada de versiones.

La aplicación debe poder instalarse desde el navegador del teléfono.

---

# 3. DETECCIÓN AUTOMÁTICA DEL IDIOMA

LINGO debe detectar automáticamente el idioma del dispositivo o navegador.

Utilizar:

navigator.languages

y como alternativa:

navigator.language

Comportamiento:

1. Detectar el idioma preferido del dispositivo.
2. Identificar su código de idioma.
3. Si corresponde a uno de los seis idiomas principales, utilizarlo automáticamente.
4. Si el idioma no está disponible entre los seis, establecer inglés como idioma predeterminado.
5. Permitir que el usuario cambie manualmente el idioma de la aplicación.
6. Guardar la preferencia del usuario.
7. Respetar la selección manual en futuras visitas.

Ejemplos:

Dispositivo configurado en español:
Interfaz en español.

Dispositivo configurado en italiano:
Interfaz en italiano.

Dispositivo configurado en francés:
Interfaz en francés.

Dispositivo configurado en finlandés:
Interfaz en inglés.

Dispositivo configurado en japonés:
Interfaz en inglés.

IMPORTANTE:

La detección automática del idioma de la interfaz NO debe determinar qué idioma quiere aprender el usuario.

Son dos configuraciones independientes:

A. Idioma de interfaz: cómo se comunica LINGO con el usuario.

B. Idioma de aprendizaje: qué idioma está estudiando el usuario.

El usuario debe poder modificar ambas configuraciones independientemente.

Implementar un sistema de internacionalización centralizado (i18n).

No escribir textos de interfaz directamente dentro de los componentes.

Todos los textos deben estar externalizados en archivos de traducción.

Estructura sugerida:

locales/
  es.json
  en.json
  it.json
  fr.json
  de.json
  pt.json

No mezclar traducciones de interfaz con contenido pedagógico.

---

# 4. IDENTIDAD VISUAL

Crear una identidad visual original para LINGO.

Inspiración:

- La simplicidad de Duolingo.
- La claridad de las aplicaciones educativas modernas.
- La motivación visual de los videojuegos.
- La experiencia intuitiva de las aplicaciones móviles.

No copiar logotipos, personajes, ilustraciones, textos, recursos gráficos ni elementos protegidos de Duolingo.

LINGO debe tener una identidad propia.

Diseñar:

- Logotipo.
- Paleta de colores.
- Tipografía.
- Sistema de iconografía.
- Componentes.
- Ilustraciones.
- Estados de interacción.
- Animaciones.

Propuesta visual:

- Color principal: verde esmeralda.
- Color secundario: azul.
- Amarillo para recompensas.
- Fondo claro.
- Modo oscuro.
- Tarjetas con bordes redondeados.
- Botones prominentes.
- Indicadores de progreso visuales.
- Ilustraciones amigables.

Crear un personaje o mascota original de LINGO.

La mascota debe tener diferentes expresiones:

- Feliz.
- Motivada.
- Pensativa.
- Sorprendida.
- Celebrando.
- Animando al usuario.

La mascota debe aparecer especialmente en los momentos de progreso, felicitaciones y motivación.

Evitar una interfaz infantil. LINGO debe ser atractiva tanto para adolescentes como para adultos.

---

# 5. ESTRUCTURA PRINCIPAL DE LA APLICACIÓN

Crear las siguientes secciones:

## A. Onboarding

Primera experiencia del usuario.

Pantalla inicial:

Bienvenido a LINGO.

Presentar brevemente la plataforma.

Solicitar:

1. Idioma de interfaz (preseleccionado automáticamente).
2. Idioma que desea aprender.
3. Nivel actual:
   - Principiante absoluto.
   - Básico.
   - Intermedio.
   - Avanzado.
   - No estoy seguro.
4. Objetivo de aprendizaje:
   - Viajar.
   - Trabajo.
   - Estudios.
   - Conversación.
   - Vida cotidiana.
   - Cultura.
   - Aprendizaje general.
5. Tiempo diario disponible:
   - 5 minutos.
   - 10 minutos.
   - 15 minutos.
   - 20 minutos.
   - 30 minutos.
6. Objetivo diario de XP.

Permitir realizar una prueba de nivel opcional.

Al terminar, crear el perfil de aprendizaje.

## B. Home / Dashboard

Será la pantalla principal.

Debe mostrar:

- Saludo personalizado.
- Idioma que está aprendiendo.
- Nivel actual.
- Unidad actual.
- Lección recomendada.
- Progreso general.
- XP acumulados.
- Racha de días consecutivos.
- Objetivo diario.
- Corazones o sistema equivalente de intentos.
- Próximos desafíos.
- Estadísticas recientes.

Incluir un botón destacado:

CONTINUAR APRENDIENDO.

El usuario debe poder continuar exactamente donde dejó su última sesión.

## C. Learning Path

Crear un recorrido visual de aprendizaje.

El recorrido debe organizarse en:

IDIOMA → NIVELES → UNIDADES → LECCIONES → EJERCICIOS.

Ejemplo:

Italiano
  A1 Principiante
    Unidad 1: Presentaciones
      Lección 1: Saludos.
      Lección 2: Presentarse.
      Lección 3: Nacionalidades.
      Lección 4: Números.
      Lección 5: Repaso.
    Unidad 2: Vida cotidiana.
    Unidad 3: Familia.
    Unidad 4: Alimentación.

  A2 Elemental
  B1 Intermedio
  B2 Intermedio alto
  C1 Avanzado
  C2 Dominio avanzado

El recorrido debe mostrar visualmente:

- Lecciones desbloqueadas.
- Lecciones completadas.
- Lecciones pendientes.
- Lecciones recomendadas.
- Evaluaciones.
- Unidades finalizadas.

Utilizar nodos visuales conectados por un camino.

El usuario debe visualizar claramente dónde está y cuánto le falta para completar el siguiente objetivo.

No bloquear innecesariamente el aprendizaje. Permitir repetir lecciones anteriores.

---

# 6. MOTOR DE EJERCICIOS

Este es uno de los componentes más importantes.

Desarrollar un motor de ejercicios modular, extensible y basado en datos.

Cada ejercicio debe tener:

- Identificador único.
- Tipo de ejercicio.
- Idioma de origen.
- Idioma de destino.
- Pregunta.
- Opciones.
- Respuesta correcta.
- Explicación.
- Traducción.
- Pronunciación cuando corresponda.
- Puntuación.
- Dificultad.
- Etiquetas pedagógicas.

Implementar como mínimo los siguientes tipos de ejercicios:

1. Traducción de palabras.
2. Traducción de oraciones.
3. Selección múltiple.
4. Completar espacios en blanco.
5. Ordenar palabras para construir una oración.
6. Asociar palabras con imágenes.
7. Asociar palabras con traducciones.
8. Identificar errores gramaticales.
9. Seleccionar la pronunciación correcta.
10. Comprensión de lectura.
11. Comprensión auditiva.
12. Construcción de frases.
13. Conversaciones simuladas.
14. Responder preguntas.
15. Repaso de vocabulario.
16. Reconocimiento de tiempos verbales.
17. Completar diálogos.
18. Dictado, cuando exista soporte de audio.

Cada tipo de ejercicio debe tener su propio componente reutilizable.

El motor debe poder seleccionar diferentes tipos de ejercicios dentro de una misma lección.

Evitar que las lecciones sean repetitivas.

La aplicación debe alternar ejercicios para estimular diferentes habilidades cognitivas.

---

# 7. SISTEMA PEDAGÓGICO

El aprendizaje debe estar organizado utilizando principios de:

- Repetición espaciada.
- Recuperación activa de memoria.
- Aprendizaje progresivo.
- Contextualización.
- Aprendizaje por asociación.
- Comprensión antes que memorización mecánica.
- Práctica acumulativa.
- Evaluación continua.

Implementar un sistema de repetición espaciada.

Las palabras y estructuras que el usuario responde incorrectamente deben reaparecer con mayor frecuencia.

Las palabras dominadas deben reaparecer con menor frecuencia.

Crear un sistema de dominio de vocabulario.

Cada palabra puede tener estados como:

- Nueva.
- En aprendizaje.
- En progreso.
- Dominada.
- Necesita repaso.

Guardar:

- Número de respuestas correctas.
- Número de errores.
- Última fecha de práctica.
- Número de repeticiones.
- Nivel de dominio.
- Próxima fecha recomendada de repaso.

Implementar una cola de repaso inteligente.

El usuario debe tener una sección llamada:

MI REPASO.

Esta sección debe presentar las palabras, expresiones y estructuras gramaticales que necesita reforzar.

IMPORTANTE:

No limitar el aprendizaje a traducciones literales.

Incluir contexto, explicaciones gramaticales, ejemplos reales y diferencias entre expresiones similares.

---

# 8. PROGRESIÓN POR NIVELES

Utilizar como referencia el Marco Común Europeo de Referencia para las Lenguas (MCER).

Niveles:

- Pre-A1.
- A1.
- A2.
- B1.
- B2.
- C1.
- C2.

Cada nivel debe definir objetivos de aprendizaje medibles.

Por ejemplo:

A1:
- Saludar.
- Presentarse.
- Hablar de la familia.
- Utilizar números.
- Expresar necesidades básicas.
- Formular preguntas sencillas.

A2:
- Describir situaciones cotidianas.
- Hablar de experiencias.
- Realizar compras.
- Describir personas.
- Comprender conversaciones sencillas.

B1:
- Mantener conversaciones habituales.
- Explicar experiencias.
- Expresar opiniones.
- Comprender textos cotidianos.

B2:
- Comprender textos complejos.
- Argumentar.
- Expresar ideas con precisión.
- Mantener conversaciones fluidas.

C1 y C2:
- Comprensión avanzada.
- Expresión compleja.
- Matices lingüísticos.
- Registro formal e informal.
- Expresiones idiomáticas.

Cada unidad debe tener objetivos concretos y evaluables.

No declarar que el usuario domina un nivel MCER solamente porque completó una cantidad de lecciones.

El nivel debe estar respaldado por evaluaciones de competencias.

---

# 9. SISTEMA DE GAMIFICACIÓN

La gamificación debe incentivar la constancia.

Crear los siguientes sistemas:

## XP (Experience Points)

Asignar XP por:

- Completar ejercicios.
- Completar lecciones.
- Completar unidades.
- Superar evaluaciones.
- Realizar repasos.
- Cumplir objetivos diarios.
- Mantener rachas.

El sistema debe premiar especialmente el aprendizaje efectivo y la constancia.

Evitar recompensar únicamente la repetición mecánica de ejercicios fáciles.

## Racha diaria

Registrar los días consecutivos de actividad.

Mostrar:

- Racha actual.
- Récord personal.
- Calendario de actividad.
- Objetivo de hoy.

Utilizar la fecha local del usuario.

Evitar que las diferencias de zona horaria generen pérdidas incorrectas de rachas.

## Objetivo diario

Permitir configurar objetivos:

- Casual.
- Normal.
- Intenso.
- Extremo.

Asociar cada objetivo a una cantidad de XP configurable.

## Logros

Crear logros como:

- Primera lección.
- Primera unidad.
- 100 palabras aprendidas.
- 500 palabras aprendidas.
- Primera semana.
- 30 días consecutivos.
- 100 lecciones.
- Primer nivel completado.
- Perfeccionista.
- Sin errores.
- Maestro del vocabulario.

## Insignias

Crear una colección visual de insignias desbloqueables.

## Monedas

Implementar una moneda virtual obtenida mediante aprendizaje.

Permitir utilizarla para:

- Personalizar la mascota.
- Desbloquear elementos visuales.
- Comprar elementos cosméticos.
- Desbloquear temas de interfaz.

No permitir comprar progreso académico directamente.

## Corazones o intentos

Diseñar un sistema opcional de intentos.

No permitir que una mecánica de corazones impida permanentemente aprender.

Incluir alternativas:

- Repasar para recuperar intentos.
- Modo práctica ilimitada.
- Desactivar el sistema desde preferencias.

La prioridad es educativa, no comercial.

---

# 10. ESTADÍSTICAS Y SEGUIMIENTO DEL PROGRESO

Esta sección tiene prioridad máxima.

Quiero que el usuario pueda comprobar objetivamente que está aprendiendo.

Crear una sección:

MI PROGRESO.

Mostrar:

1. XP totales.
2. XP semanales.
3. Lecciones completadas.
4. Unidades completadas.
5. Palabras aprendidas.
6. Palabras dominadas.
7. Tiempo total de aprendizaje.
8. Racha actual.
9. Mejor racha.
10. Porcentaje de precisión.
11. Evolución semanal.
12. Evolución mensual.
13. Nivel actual.
14. Competencias adquiridas.

Crear gráficos visuales:

- Actividad diaria.
- XP por semana.
- Evolución de precisión.
- Vocabulario aprendido.
- Distribución de habilidades.
- Tiempo de estudio.
- Evolución por nivel.

Separar claramente:

- Palabras vistas.
- Palabras recordadas.
- Palabras dominadas.

No presentar una palabra como aprendida solamente porque apareció en un ejercicio.

Crear un indicador de dominio basado en resultados de diferentes sesiones.

Incluir estadísticas individuales para:

- Vocabulario.
- Gramática.
- Lectura.
- Escritura.
- Escucha.
- Comprensión.
- Conversación.

Permitir comparar el progreso actual con semanas anteriores.

El usuario debe poder visualizar cuánto ha mejorado.

---

# 11. SISTEMA DE IDIOMAS Y CATÁLOGO DE CURSOS

Desarrollar una arquitectura independiente para los idiomas.

Cada idioma debe tener:

- Código ISO.
- Nombre nativo.
- Nombre traducido.
- Bandera o identificador visual.
- Dirección de escritura.
- Disponibilidad.
- Soporte de pronunciación.
- Disponibilidad de audio.
- Catálogo de cursos.

El catálogo debe contemplar idiomas populares y otros menos habituales.

Ejemplos iniciales:

- Español.
- Inglés.
- Italiano.
- Francés.
- Alemán.
- Portugués.
- Finlandés.
- Noruego.
- Sueco.
- Danés.
- Neerlandés.
- Polaco.
- Checo.
- Griego.
- Turco.
- Ruso.
- Ucraniano.
- Japonés.
- Coreano.
- Chino mandarín.
- Árabe.
- Hebreo.
- Hindi.
- Indonesio.
- Vietnamita.
- Tailandés.
- Rumano.
- Húngaro.
- Islandés.
- Catalán.

La arquitectura no debe tener un límite artificial de idiomas.

Permitir agregar otros idiomas sin modificar los componentes principales.

IMPORTANTE:

No mostrar cursos como completos si no tienen contenido pedagógico real.

Distinguir entre:

- Idioma disponible.
- Curso disponible.
- Curso en desarrollo.
- Curso experimental.

Los cursos deben estar identificados por su combinación de idioma de origen e idioma de destino.

Ejemplo:

es-it = Español para aprender italiano.

it-es = Italiano para aprender español.

en-fi = Inglés para aprender finlandés.

---

# 12. CONTENIDO EDUCATIVO

Diseñar un sistema de contenido independiente de la interfaz.

Estructura recomendada:

content/
  courses/
    es-it/
      a1/
      a2/
      b1/
    es-en/
      a1/
      a2/
    it-es/
      a1/
      a2/
    en-fi/
      a1/

Utilizar JSON o una estructura equivalente.

El sistema debe poder cargar cursos dinámicamente.

No introducir miles de ejercicios directamente en componentes React.

Separar:

- Datos pedagógicos.
- Traducciones de interfaz.
- Lógica de ejercicios.
- Lógica de progresión.
- Estadísticas.
- Presentación visual.

Preparar un sistema para ampliar contenido sin modificar la arquitectura.

Para la primera versión, crear contenido real y coherente para al menos un curso inicial completo.

Mi recomendación para el contenido inicial:

Español → Italiano, nivel A1.

También crear una pequeña muestra funcional de otros cursos para validar la arquitectura multilingüe.

Cada curso debe contener ejercicios revisados, respuestas correctas, explicaciones y traducciones.

No generar contenido ficticio o aleatorio para aparentar que existe un catálogo completo.

---

# 13. AUDIO Y PRONUNCIACIÓN

Implementar soporte de audio utilizando las capacidades disponibles del navegador.

Evaluar:

- Web Speech API.
- SpeechSynthesis.
- SpeechRecognition, cuando esté disponible.
- Archivos de audio propios.

Permitir:

- Escuchar palabras.
- Escuchar frases.
- Reproducir lentamente.
- Repetir pronunciaciones.
- Comparar pronunciación de referencia con la del usuario cuando sea posible.

IMPORTANTE:

No depender exclusivamente de SpeechRecognition porque su soporte varía entre navegadores y dispositivos.

Implementar alternativas cuando no esté disponible.

No afirmar que una pronunciación es correcta si no existe un mecanismo fiable para evaluarla.

---

# 14. PERFIL DEL USUARIO

Crear un perfil con:

- Nombre.
- Avatar.
- Idioma de interfaz.
- Idioma de aprendizaje.
- Nivel.
- Objetivo diario.
- XP.
- Racha.
- Insignias.
- Estadísticas.
- Preferencias.
- Historial de aprendizaje.

Permitir cambiar el idioma de aprendizaje.

Permitir estudiar varios idiomas.

Cada idioma debe mantener su progreso independientemente.

No perder el progreso cuando el usuario cambia de curso.

---

# 15. ARQUITECTURA TÉCNICA

La aplicación se alojará en GitHub Pages.

Por lo tanto, utilizar una arquitectura frontend estática.

Stack tecnológico recomendado:

- React.
- TypeScript.
- Vite.
- CSS moderno.
- Componentes reutilizables.
- React Router o navegación compatible con GitHub Pages.
- Zustand o Context API para estado global.
- IndexedDB para datos de aprendizaje.
- LocalStorage para preferencias sencillas.
- Recharts o una librería equivalente para estadísticas.
- Vitest para pruebas.
- Playwright para pruebas end-to-end.

Puedes proponer una alternativa tecnológica si justificas claramente por qué es superior.

REQUISITOS:

- No depender de un servidor propio.
- No depender de una base de datos remota para el funcionamiento básico.
- No incluir claves secretas en el frontend.
- No depender de APIs pagas para las funciones esenciales.
- Funcionar correctamente desde GitHub Pages.
- Ser compatible con HTTPS.
- Preparar una arquitectura que permita añadir backend en el futuro.

Utilizar IndexedDB para almacenar el progreso detallado.

LocalStorage puede utilizarse para preferencias y configuraciones.

Crear un sistema de exportación e importación de datos del usuario mediante JSON.

Incluir backups manuales.

Advertir al usuario cuando sus datos sean exclusivamente locales.

Preparar una futura capa de persistencia remota desacoplada para permitir incorporar autenticación y sincronización entre dispositivos posteriormente.

---

# 16. ESTRUCTURA DEL PROYECTO

Crear una estructura organizada, por ejemplo:

src/
  app/
  components/
    common/
    navigation/
    exercises/
    progress/
    gamification/
    onboarding/
  pages/
    Home/
    LearningPath/
    Lesson/
    Review/
    Progress/
    Profile/
    Settings/
  core/
    learning-engine/
    exercise-engine/
    spaced-repetition/
    progression/
    gamification/
    statistics/
  services/
    storage/
    audio/
    language-detection/
  locales/
    es/
    en/
    it/
    fr/
    de/
    pt/
  content/
    courses/
    languages/
  hooks/
  store/
  styles/
  types/
  utils/

public/
  icons/
  images/
  manifest.webmanifest/

La estructura es orientativa.

Puedes mejorarla si mantienes la separación de responsabilidades.

---

# 17. NAVEGACIÓN PRINCIPAL

En móviles utilizar una barra de navegación inferior.

Secciones:

1. Inicio.
2. Aprender.
3. Repasar.
4. Progreso.
5. Perfil.

En escritorio utilizar una navegación adaptada a pantallas grandes.

Mantener la consistencia de navegación.

Evitar menús excesivamente complejos.

---

# 18. ACCESIBILIDAD Y EXPERIENCIA DE USUARIO

Cumplir buenas prácticas WCAG 2.2 AA.

Incluir:

- Navegación por teclado.
- Etiquetas accesibles.
- Lectores de pantalla.
- Contraste adecuado.
- Foco visible.
- Tamaños táctiles adecuados.
- Soporte para reducir movimiento.
- Mensajes de error comprensibles.
- Alternativas a elementos visuales.
- Diseño inclusivo.

No depender exclusivamente de colores para comunicar aciertos o errores.

---

# 19. SEGURIDAD Y PRIVACIDAD

Como primera versión, los datos pueden almacenarse localmente.

Implementar:

- Validación de datos.
- Gestión segura de estado.
- Manejo de errores.
- Protección contra pérdida accidental de progreso.
- Exportación de datos.
- Importación validada.
- Política de privacidad preparada para una futura versión online.

No recopilar información innecesaria.

No incluir información personal en archivos públicos de configuración.

---

# 20. IDENTIDAD DE LA EXPERIENCIA DE APRENDIZAJE

LINGO no debe sentirse como una colección de cuestionarios.

Debe sentirse como un verdadero proceso de aprendizaje.

Crear una experiencia en la que el usuario:

1. Comprende qué está aprendiendo.
2. Practica.
3. Comete errores.
4. Recibe explicaciones.
5. Refuerza conocimientos.
6. Comprueba su progreso.
7. Desbloquea nuevas competencias.

Al finalizar cada lección mostrar:

- Resultado.
- XP obtenidos.
- Precisión.
- Errores cometidos.
- Palabras nuevas.
- Conceptos aprendidos.
- Recomendación de siguiente actividad.

No limitarse a mostrar una pantalla de felicitación.

Explicar qué consiguió el usuario.

---

# 21. FUNCIONALIDADES FUTURAS

Preparar la arquitectura para incorporar posteriormente:

- Cuentas de usuario.
- Sincronización en la nube.
- Ranking global.
- Amigos.
- Competencias semanales.
- Desafíos.
- Conversaciones con inteligencia artificial.
- Tutor virtual.
- Corrección de textos.
- Evaluación de pronunciación.
- Generación de ejercicios.
- Cursos especializados para trabajo.
- Cursos de preparación para exámenes.
- Certificados internos de progreso.
- Estadísticas comparativas.
- Aprendizaje colaborativo.

Estas funcionalidades no deben bloquear la primera versión.

Diseñar el sistema para poder incorporarlas sin reescribir toda la aplicación.

---

# 22. FASES DE DESARROLLO

No desarrollar todo de forma improvisada.

Trabajar por fases.

## FASE 1 — Arquitectura

- Analizar requisitos.
- Definir stack.
- Definir arquitectura.
- Definir modelo de datos.
- Definir estructura de cursos.
- Definir navegación.
- Definir sistema de internacionalización.

Antes de comenzar, presentar un plan técnico.

## FASE 2 — Diseño visual

Diseñar:

- Identidad visual.
- Logo.
- Paleta.
- Tipografía.
- Componentes.
- Dashboard.
- Learning Path.
- Pantalla de ejercicios.
- Progreso.
- Perfil.

Validar primero la experiencia móvil.

## FASE 3 — Motor de aprendizaje

Implementar:

- Cursos.
- Lecciones.
- Ejercicios.
- Validación de respuestas.
- Evaluación.
- Explicaciones.
- Repetición espaciada.
- Desbloqueo de contenidos.

## FASE 4 — Gamificación

Implementar:

- XP.
- Rachas.
- Objetivos.
- Insignias.
- Monedas.
- Estadísticas.
- Progreso.

## FASE 5 — Persistencia

Implementar:

- IndexedDB.
- Preferencias.
- Historial.
- Backup.
- Restauración.
- Recuperación de sesiones.

## FASE 6 — Internacionalización

Implementar los seis idiomas de interfaz.

Verificar que todos los textos, botones, mensajes, explicaciones generales y navegación funcionen en cada idioma.

## FASE 7 — PWA

Implementar:

- Manifest.
- Service Worker.
- Caché.
- Instalación.
- Offline.
- Actualización.

## FASE 8 — Testing

Probar:

- Android.
- iPhone.
- Tablets.
- Escritorio.
- Diferentes navegadores.
- Cambios de idioma.
- Persistencia.
- Navegación.
- Ejercicios.
- Progreso.
- Funcionamiento offline.

## FASE 9 — Despliegue

Preparar GitHub Pages.

Crear workflow de GitHub Actions.

Configurar correctamente:

- Build.
- Base path.
- Assets.
- Rutas.
- Publicación.
- HTTPS.

El despliegue debe ser automático cuando se actualice la rama principal.

---

# 23. CRITERIOS DE ACEPTACIÓN

La primera versión no se considerará terminada hasta cumplir estos puntos:

1. La aplicación abre correctamente desde GitHub Pages.
2. La aplicación funciona en teléfonos móviles.
3. El diseño es completamente responsive.
4. Detecta automáticamente el idioma del dispositivo.
5. Reconoce los seis idiomas de interfaz.
6. Utiliza inglés como fallback.
7. Permite cambiar manualmente el idioma.
8. Permite seleccionar idioma de aprendizaje.
9. Permite cambiar de curso sin perder progreso.
10. Tiene un recorrido de aprendizaje funcional.
11. Tiene ejercicios reales e interactivos.
12. Corrige respuestas.
13. Explica los errores.
14. Guarda el progreso.
15. Recupera sesiones anteriores.
16. Calcula XP.
17. Calcula rachas.
18. Registra lecciones completadas.
19. Tiene una sección de repaso.
20. Tiene estadísticas reales.
21. Diferencia palabras vistas de palabras dominadas.
22. Funciona sin backend.
23. Tiene una estructura extensible para incorporar más idiomas.
24. Tiene un curso A1 real y completo para Español → Italiano.
25. Tiene una muestra funcional de otras combinaciones de idiomas.
26. No presenta cursos ficticios como disponibles.
27. Tiene una experiencia PWA instalable.

---

# 24. INSTRUCCIONES FINALES PARA EL DESARROLLO

Quiero que tomes decisiones técnicas con criterio profesional.

No quiero una aplicación artificialmente simplificada.

No quiero botones decorativos que no hacen nada.

No quiero estadísticas inventadas.

No quiero pantallas vacías.

No quiero funcionalidades que parezcan implementadas pero que no funcionen.

Cada elemento visible debe tener una función real.

Priorizar:

1. Calidad del aprendizaje.
2. Seguimiento del progreso.
3. Experiencia mobile-first.
4. Arquitectura extensible.
5. Rendimiento.
6. Simplicidad de uso.
7. Identidad visual.

No sacrificar la calidad pedagógica por agregar cientos de funcionalidades superficiales.

El proyecto debe poder crecer hasta convertirse en una plataforma de aprendizaje de idiomas con cientos de combinaciones de idiomas de origen y destino.

**IMPORTANTE:**

No intentes implementar todas las funcionalidades en un único archivo ni construir toda la aplicación en una sola operación.

Trabaja incrementalmente, mantén el proyecto compilable y ejecuta pruebas después de cada fase.

Antes de finalizar, revisa el repositorio completo, detecta errores, corrige problemas y verifica el despliegue.

El resultado debe ser una aplicación educativa real llamada LINGO, preparada para crecer, con una experiencia de usuario de primer nivel y con el progreso del estudiante como elemento central de todo el producto.

Deploy en githubpages : https://github.com/muracciolei/LINGO.git