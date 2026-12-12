import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Italiano → Español A1 (curso "sample"):
 * contenido real reducido para validar cursos con base italiana.
 */
const itEs: CourseContent = {
  courseId: 'it-es',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludos y presentaciones básicas en español.',
      units: [
        {
          id: 'it-es-a1-u1',
          title: 'Saludos y presentaciones',
          description: 'Las primeras frases en español desde el italiano.',
          lessons: [
            {
              id: 'it-es-a1-u1-l1',
              title: 'Saludos',
              description: 'Ciao → Hola…',
              icon: '👋',
              exercises: [
                {
                  id: 'ites-u1l1-e1', type: 'translate', prompt: 'Traduci allo spagnolo',
                  text: 'Ciao', direction: 'to-target', accepted: ['hola'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Ciao» (hola/adiós informal) corresponde a «hola» en español.',
                  vocabulary: [{ word: 'hola', translation: 'ciao / hola' }],
                },
                {
                  id: 'ites-u1l1-e2', type: 'choice', prompt: 'Scegli la traduzione corretta',
                  question: 'Come si dice «grazie» in spagnolo?',
                  options: ['Gracias', 'Por favor', 'Perdón', 'Adiós'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['cortesía'],
                  explanation: '«Grazie» = «gracias». «Per favore» = «por favor».',
                  vocabulary: [{ word: 'gracias', translation: 'grazie' }],
                },
                {
                  id: 'ites-u1l1-e3', type: 'listening', prompt: 'Ascolta e scegli',
                  audioText: 'Buenos días',
                  options: ['Buenos días', 'Buenas noches', 'Hasta luego', 'De nada'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha'],
                  translation: 'buenos días',
                },
                {
                  id: 'ites-u1l1-e4', type: 'order-words', prompt: 'Ordina le parole',
                  words: ['estás', 'Cómo', '?'], answer: 'Cómo estás?',
                  xp: 15, difficulty: 2, tags: ['preguntas'],
                  explanation: '«Come stai?» = «¿Cómo estás?».',
                },
                {
                  id: 'ites-u1l1-e5', type: 'match-pairs', prompt: 'Abbina italiano e spagnolo',
                  pairs: [
                    { left: 'Ciao', right: 'Hola' },
                    { left: 'Grazie', right: 'Gracias' },
                    { left: 'Per favore', right: 'Por favor' },
                    { left: 'Arrivederci', right: 'Adiós' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulario'],
                },
              ],
            },
            {
              id: 'it-es-a1-u1-l2',
              title: 'Presentarsi',
              description: '«Mi chiamo…» → «Me llamo…».',
              icon: '🙂',
              exercises: [
                {
                  id: 'ites-u1l2-e1', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: '___ llamo Marco.', options: ['Me', 'Te', 'Se'], answerIndex: 0, accepted: ['me'],
                  xp: 10, difficulty: 1, tags: ['presentarse'],
                  explanation: '«Mi chiamo Marco» = «Me llamo Marco».',
                  vocabulary: [{ word: 'me llamo', translation: 'mi chiamo' }],
                },
                {
                  id: 'ites-u1l2-e2', type: 'translate', prompt: 'Traduci allo spagnolo',
                  text: 'Sono di Roma.', direction: 'to-target', accepted: ['soy de roma'],
                  xp: 15, difficulty: 2, tags: ['origen'],
                  explanation: '«Sono di Roma» = «Soy de Roma».',
                },
                {
                  id: 'ites-u1l2-e3', type: 'choice', prompt: 'Scegli la risposta corretta',
                  question: '— ¿Cómo estás? — ___',
                  options: ['Muy bien, gracias', 'Me llamo Ana', 'Tengo veinte años'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['conversación'],
                  explanation: 'Risposta standard: «Muy bien, gracias».',
                },
                {
                  id: 'ites-u1l2-e4', type: 'error-spot', prompt: 'Trova l\'errore',
                  sentence: 'Me llamo soy Ana', errorIndex: 2, correction: 'quitar «soy»',
                  xp: 15, difficulty: 3, tags: ['gramática', 'errores'],
                  explanation: 'En español no se mezcla «me llamo» con «soy»: «Me llamo Ana».',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default itEs;
