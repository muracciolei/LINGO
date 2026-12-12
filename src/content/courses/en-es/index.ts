import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Inglés → Español A1 (curso "sample"):
 * contenido real reducido para validar cursos con base inglesa.
 */
const enEs: CourseContent = {
  courseId: 'en-es',
  levels: [
    {
      level: 'A1',
      label: 'Beginner: basic greetings and introductions in Spanish.',
      units: [
        {
          id: 'en-es-a1-u1',
          title: 'Greetings and introductions',
          description: 'Your first phrases in Spanish.',
          lessons: [
            {
              id: 'en-es-a1-u1-l1',
              title: 'Greetings',
              description: 'Hola, gracias, adiós…',
              icon: '👋',
              exercises: [
                {
                  id: 'enes-u1l1-e1', type: 'translate', prompt: 'Translate to Spanish',
                  text: 'Hello', direction: 'to-target', accepted: ['hola'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Hola» is the standard greeting in Spanish.',
                  vocabulary: [{ word: 'hola', translation: 'hello' }],
                },
                {
                  id: 'enes-u1l1-e2', type: 'choice', prompt: 'Choose the correct translation',
                  question: 'How do you say «thank you» in Spanish?',
                  options: ['Gracias', 'Por favor', 'Perdón', 'Adiós'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['cortesía'],
                  explanation: '«Gracias» = thank you. «Por favor» = please.',
                  vocabulary: [{ word: 'gracias', translation: 'thank you' }],
                },
                {
                  id: 'enes-u1l1-e3', type: 'listening', prompt: 'Listen and choose',
                  audioText: 'Buenos días',
                  options: ['Good morning', 'Good night', 'Goodbye', 'See you'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha'],
                  translation: 'good morning',
                },
                {
                  id: 'enes-u1l1-e4', type: 'order-words', prompt: 'Put the words in order',
                  words: ['estás', 'Cómo', '?'], answer: 'Cómo estás?',
                  xp: 15, difficulty: 2, tags: ['preguntas'],
                  explanation: '«Cómo estás?» = how are you? (informal).',
                },
                {
                  id: 'enes-u1l1-e5', type: 'translate', prompt: 'Translate to English',
                  text: 'Adiós', direction: 'to-base', accepted: ['goodbye', 'bye'],
                  xp: 10, difficulty: 1, tags: ['saludos'],
                },
              ],
            },
            {
              id: 'en-es-a1-u1-l2',
              title: 'Introductions',
              description: '«Me llamo…», «Soy de…».',
              icon: '🙂',
              exercises: [
                {
                  id: 'enes-u1l2-e1', type: 'fill-blank', prompt: 'Complete the sentence',
                  sentence: '___ llamo Ana.', options: ['Me', 'Te', 'Se'], answerIndex: 0, accepted: ['me'],
                  xp: 10, difficulty: 1, tags: ['presentarse'],
                  explanation: '«Me llamo Ana» = my name is Ana (literally: I call myself Ana).',
                  vocabulary: [{ word: 'me llamo', translation: 'my name is' }],
                },
                {
                  id: 'enes-u1l2-e2', type: 'translate', prompt: 'Translate to Spanish',
                  text: 'I am from London.', direction: 'to-target', accepted: ['soy de londres'],
                  xp: 15, difficulty: 2, tags: ['origen'],
                  explanation: '«Soy de Londres» = I am from London.',
                },
                {
                  id: 'enes-u1l2-e3', type: 'choice', prompt: 'Choose the correct answer',
                  question: '— ¿Cómo estás? — ___',
                  options: ['Muy bien, gracias', 'Me llamo bien', 'Sí, por favor'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['conversación'],
                  explanation: 'Standard answer: «Muy bien, gracias» (very well, thanks).',
                },
                {
                  id: 'enes-u1l2-e4', type: 'dialogue', prompt: 'Complete the dialogue',
                  lines: [
                    { speaker: 'A', text: 'Hola, ¿cómo te llamas?' },
                    { speaker: 'B', text: null },
                    { speaker: 'A', text: 'Mucho gusto!' },
                  ],
                  missingIndex: 1,
                  options: ['Me llamo Ana', 'Soy de Roma', 'Hasta luego'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación'],
                  explanation: 'To «¿Cómo te llamas?» you answer «Me llamo…». «Mucho gusto» = nice to meet you.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default enEs;
