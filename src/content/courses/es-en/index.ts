import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Español → Inglés A1 (curso "sample"):
 * valida la arquitectura multilingüe con contenido real reducido.
 */
const esEn: CourseContent = {
  courseId: 'es-en',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludos y presentaciones básicas en inglés.',
      units: [
        {
          id: 'es-en-a1-u1',
          title: 'Saludos y presentaciones',
          description: 'Las primeras frases en inglés.',
          lessons: [
            {
              id: 'es-en-a1-u1-l1',
              title: 'Saludos',
              description: 'Hello, hi, goodbye…',
              icon: '👋',
              exercises: [
                {
                  id: 'esen-u1l1-e1', type: 'translate', prompt: 'Traduce al inglés',
                  text: 'Hola', direction: 'to-target', accepted: ['hello', 'hi'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Hello» y «hi» significan «hola». «Hi» es más informal.',
                  vocabulary: [{ word: 'hello', translation: 'hola' }],
                },
                {
                  id: 'esen-u1l1-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «gracias» en inglés?',
                  options: ['Thank you', 'Please', 'Sorry', 'Goodbye'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['saludos', 'cortesía'],
                  explanation: '«Thank you» = gracias. «Please» = por favor.',
                  vocabulary: [{ word: 'thank you', translation: 'gracias' }],
                },
                {
                  id: 'esen-u1l1-e3', type: 'listening', prompt: 'Escucha y elige',
                  audioText: 'Good morning', options: ['Buenos días', 'Buenas noches', 'Hasta luego', 'Gracias'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'saludos'],
                  translation: 'buenos días',
                },
                {
                  id: 'esen-u1l1-e4', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['are', 'you', 'How', '?'], answer: 'How are you?',
                  xp: 15, difficulty: 2, tags: ['saludos', 'preguntas'],
                  explanation: '«How are you?» = ¿cómo estás?',
                },
                {
                  id: 'esen-u1l1-e5', type: 'match-pairs', prompt: 'Relaciona español con inglés',
                  pairs: [
                    { left: 'Hola', right: 'Hello' },
                    { left: 'Adiós', right: 'Goodbye' },
                    { left: 'Por favor', right: 'Please' },
                    { left: 'Gracias', right: 'Thank you' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulario'],
                },
              ],
            },
            {
              id: 'es-en-a1-u1-l2',
              title: 'Presentarse',
              description: '«My name is…», «I am from…».',
              icon: '🙂',
              exercises: [
                {
                  id: 'esen-u1l2-e1', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: '___ name is Ana.', options: ['My', 'Your', 'His'], answerIndex: 0, accepted: ['my'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'gramática'],
                  explanation: '«My name is Ana» = me llamo Ana.',
                  vocabulary: [{ word: 'my name is', translation: 'me llamo' }],
                },
                {
                  id: 'esen-u1l2-e2', type: 'translate', prompt: 'Traduce al inglés',
                  text: 'Soy de Madrid.', direction: 'to-target', accepted: ['i am from madrid', "i'm from madrid"],
                  xp: 15, difficulty: 2, tags: ['presentarse', 'origen'],
                  explanation: "«I am from Madrid» (o «I'm from Madrid») = soy de Madrid.",
                },
                {
                  id: 'esen-u1l2-e3', type: 'choice', prompt: 'Elige la respuesta correcta',
                  question: '— How are you? — ___',
                  options: ['I am fine, thank you', 'My name is fine', 'Yes, please'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['conversación'],
                  explanation: 'La respuesta estándar es «I am fine, thank you» (bien, gracias).',
                },
                {
                  id: 'esen-u1l2-e4', type: 'dialogue', prompt: 'Completa el diálogo',
                  lines: [
                    { speaker: 'A', text: 'Hi! What is your name?' },
                    { speaker: 'B', text: null },
                    { speaker: 'A', text: 'Nice to meet you!' },
                  ],
                  missingIndex: 1,
                  options: ['My name is Ana', 'I am from Rome', 'Thank you'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación'],
                  explanation: 'A «What is your name?» se responde «My name is…».',
                },
                {
                  id: 'esen-u1l2-e5', type: 'error-spot', prompt: 'Encuentra el error',
                  sentence: 'My name are Ana', errorIndex: 2, correction: 'is',
                  xp: 15, difficulty: 3, tags: ['gramática', 'errores'],
                  explanation: '«Name» es singular: «My name is Ana», no «are».',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default esEn;
