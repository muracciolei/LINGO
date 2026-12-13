import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Español → Alemán A1 (curso "sample"):
 * 1 unidad, 3 lecciones, ejercicios reales con explicaciones.
 * El alemán tiene TTS en el catálogo (voz de-DE).
 */
const esDe: CourseContent = {
  courseId: 'es-de',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludar, presentarse y contar hasta 10 en alemán.',
      units: [
        {
          id: 'es-de-a1-u1',
          title: 'Presentaciones',
          description: 'Saludos, presentaciones y números básicos en alemán.',
          lessons: [
            {
              id: 'es-de-a1-u1-l1',
              title: 'Saludos',
              description: 'Las primeras palabras en alemán.',
              icon: '👋',
              exercises: [
                {
                  id: 'esde-u1l1-e1', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Hola', direction: 'to-target', accepted: ['hallo'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  vocabulary: [{ word: 'hallo', translation: 'hola' }],
                },
                {
                  id: 'esde-u1l1-e2', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Gracias', direction: 'to-target', accepted: ['danke'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'cortesía'],
                  vocabulary: [{ word: 'danke', translation: 'gracias' }],
                },
                {
                  id: 'esde-u1l1-e3', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «buenos días» en alemán?',
                  options: ['Gute Nacht', 'Hallo', 'Guten Tag', 'Tschüss'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Guten Tag» = buenos días. «Guten Morgen» = buenos días (por la mañana) y «Gute Nacht» = buenas noches (al dormir).',
                  vocabulary: [{ word: 'guten tag', translation: 'buenos días' }],
                },
                {
                  id: 'esde-u1l1-e4', type: 'listening', prompt: 'Escucha y elige la traducción',
                  audioText: 'Auf Wiedersehen', options: ['Adiós', 'Hola', 'Gracias', 'Por favor'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'saludos'],
                  explanation: '«Auf Wiedersehen» = adiós (formal). «Tschüss» = adiós (informal).',
                  translation: 'adiós',
                },
                {
                  id: 'esde-u1l1-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ["geht's", 'Wie', 'du', '?'], answer: "Wie geht's?",
                  xp: 15, difficulty: 2, tags: ['saludos', 'preguntas'],
                  explanation: "«Wie geht's?» = ¿cómo estás? (informal). La forma completa es «Wie geht es dir?».",
                },
                {
                  id: 'esde-u1l1-e6', type: 'dictation', prompt: 'Escribe lo que escuchas (en alemán)',
                  audioText: 'Danke schön', accepted: ['danke schön', 'danke schoen'],
                  xp: 15, difficulty: 2, tags: ['escucha', 'escritura'],
                  explanation: '«Danke schön» = muchas gracias. «Schön» = bonito/a; aquí intensifica el agradecimiento.',
                },
                {
                  id: 'esde-u1l1-e7', type: 'match-pairs', prompt: 'Relaciona español con alemán',
                  pairs: [
                    { left: 'Hola', right: 'Hallo' },
                    { left: 'Gracias', right: 'Danke' },
                    { left: 'Por favor', right: 'Bitte' },
                    { left: 'Perdone', right: 'Entschuldigung' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulario', 'cortesía'],
                },
              ],
            },
            {
              id: 'es-de-a1-u1-l2',
              title: 'Presentarse',
              description: 'Decir tu nombre con «ich heiße».',
              icon: '🙂',
              exercises: [
                {
                  id: 'esde-u1l2-e1', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: '___ heiße Ana.', options: ['Ich', 'Du', 'Er'], answerIndex: 0, accepted: ['ich'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'gramática'],
                  explanation: '«Ich heiße Ana» = me llamo Ana. Va con «ich», no con «ich bin».',
                  vocabulary: [{ word: 'ich heiße', translation: 'me llamo' }],
                },
                {
                  id: 'esde-u1l2-e2', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Me llamo Ana.', direction: 'to-target', accepted: ['ich heiße ana'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'vocabulario'],
                },
                {
                  id: 'esde-u1l2-e3', type: 'choice', prompt: 'Elige el significado correcto',
                  question: '¿Qué significa «Ich komme aus Spanien»?',
                  options: ['Soy de España', 'Vivo en España', 'Me llamo España', 'Tengo España años'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['presentarse', 'origen'],
                  explanation: '«Ich komme aus + país» = soy de. «Ich wohne in…» = vivo en…',
                  vocabulary: [{ word: 'komme aus', translation: 'soy de / vengo de' }],
                },
                {
                  id: 'esde-u1l2-e4', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Vivo en Berlín.', direction: 'to-target', accepted: ['ich wohne in berlin'],
                  xp: 15, difficulty: 2, tags: ['presentarse', 'vivienda'],
                  explanation: '«Ich wohne in Berlin» = vivo en Berlín.',
                },
                {
                  id: 'esde-u1l2-e5', type: 'verb-tense', prompt: '¿Qué tiempo verbal es el verbo marcado?',
                  sentence: 'Ich **bin** Spanier.', options: ['Presente', 'Pasado', 'Futuro', 'Imperativo'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['gramática', 'verbos'],
                  explanation: '«Bin» es la forma de presente de «sein» (ser/estar) con «ich»: «Ich bin Spanier» = soy español.',
                },
                {
                  id: 'esde-u1l2-e6', type: 'dialogue', prompt: 'Completa el diálogo',
                  lines: [
                    { speaker: 'Lena', text: 'Hallo! Wie heißt du?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Lena', text: 'Freut mich!' },
                  ],
                  missingIndex: 1,
                  options: ['Ich heiße Ana', 'Ich komme aus Spanien', 'Danke schön'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación', 'presentarse'],
                  explanation: 'A «Wie heißt du?» se responde con «Ich heiße…». «Freut mich» = encantado/a.',
                },
                {
                  id: 'esde-u1l2-e7', type: 'error-spot', prompt: 'Encuentra el error',
                  sentence: 'Ich heiße heiße Ana', errorIndex: 1, correction: 'quitar el segundo «heiße»',
                  xp: 15, difficulty: 3, tags: ['gramática', 'errores'],
                  explanation: '«Heiße» aparece una sola vez: «Ich heiße Ana».',
                },
                {
                  id: 'esde-u1l2-e8', type: 'listening', prompt: 'Escucha y elige',
                  audioText: 'Ich heiße Lukas', options: ['Me llamo Lukas', 'Soy de Lukas', 'Vivo en Lukas', 'Tengo Lukas años'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'presentarse'],
                  translation: 'me llamo Lukas',
                },
              ],
            },
            {
              id: 'es-de-a1-u1-l3',
              title: 'Números',
              description: 'Contar del 1 al 10 y decir la edad.',
              icon: '🔢',
              exercises: [
                {
                  id: 'esde-u1l3-e1', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Uno', direction: 'to-target', accepted: ['eins'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'eins', translation: 'uno' }],
                },
                {
                  id: 'esde-u1l3-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «cinco» en alemán?',
                  options: ['Vier', 'Sechs', 'Fünf', 'Sieben'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  explanation: 'Fünf = 5; vier = 4, sechs = 6, sieben = 7.',
                  vocabulary: [{ word: 'fünf', translation: 'cinco' }],
                },
                {
                  id: 'esde-u1l3-e3', type: 'translate', prompt: 'Traduce al alemán',
                  text: 'Diez', direction: 'to-target', accepted: ['zehn'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'zehn', translation: 'diez' }],
                },
                {
                  id: 'esde-u1l3-e4', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: 'Wie ___ bist du?', options: ['alt', 'groß', 'neu'], answerIndex: 0, accepted: ['alt'],
                  xp: 10, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Wie alt bist du?» = ¿cuántos años tienes? «Alt» = viejo/a.',
                  vocabulary: [{ word: 'alt', translation: 'años (edad)' }],
                },
                {
                  id: 'esde-u1l3-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['bin', 'Ich', 'Jahre', 'zwanzig', 'alt', '.'], answer: 'Ich bin zwanzig Jahre alt.',
                  xp: 15, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Ich bin 20 Jahre alt» = tengo 20 años. «Jahre» = años.',
                },
                {
                  id: 'esde-u1l3-e6', type: 'match-pairs', prompt: 'Relaciona el número con su nombre en alemán',
                  pairs: [
                    { left: '1', right: 'eins' },
                    { left: '2', right: 'zwei' },
                    { left: '3', right: 'drei' },
                    { left: '5', right: 'fünf' },
                    { left: '10', right: 'zehn' },
                  ],
                  xp: 20, difficulty: 2, tags: ['números', 'vocabulario'],
                },
                {
                  id: 'esde-u1l3-e7', type: 'listening', prompt: 'Escucha y elige',
                  audioText: 'Ich bin sechzehn Jahre alt', options: ['Tengo 16 años', 'Tengo 6 años', 'Vivo 16 años', 'Me llamo 16'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'números'],
                  explanation: '«Sechzehn» = 16. Ojo: «sechs» = 6. «Ich bin sechzehn Jahre alt» = tengo 16 años.',
                  translation: 'tengo 16 años',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default esDe;
