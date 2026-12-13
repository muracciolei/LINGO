import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Español → Francés A1 (curso "sample"):
 * 1 unidad, 3 lecciones, ejercicios reales con explicaciones.
 * El francés tiene TTS en el catálogo (voz fr-FR).
 */
const esFr: CourseContent = {
  courseId: 'es-fr',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludar, presentarse y contar hasta 10 en francés.',
      units: [
        {
          id: 'es-fr-a1-u1',
          title: 'Presentaciones',
          description: 'Saludos, presentaciones y números básicos en francés.',
          lessons: [
            {
              id: 'es-fr-a1-u1-l1',
              title: 'Saludos',
              description: 'Las primeras palabras en francés.',
              icon: '👋',
              exercises: [
                {
                  id: 'esfr-u1l1-e1', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Hola', direction: 'to-target', accepted: ['salut', 'bonjour'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Salut» = hola (informal). «Bonjour» = hola / buenos días (más formal).',
                  vocabulary: [{ word: 'salut', translation: 'hola' }, { word: 'bonjour', translation: 'hola / buenos días' }],
                },
                {
                  id: 'esfr-u1l1-e2', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Gracias', direction: 'to-target', accepted: ['merci'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'cortesía'],
                  vocabulary: [{ word: 'merci', translation: 'gracias' }],
                },
                {
                  id: 'esfr-u1l1-e3', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «adiós» en francés?',
                  options: ['Au revoir', 'Merci', "S'il te plaît", 'Bonsoir'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Au revoir» = adiós (sirve para formal e informal). «Bonne nuit» = buenas noches (al dormir).',
                  vocabulary: [{ word: 'au revoir', translation: 'adiós' }],
                },
                {
                  id: 'esfr-u1l1-e4', type: 'listening', prompt: 'Escucha y elige la traducción',
                  audioText: 'Bonsoir', options: ['Buenas noches', 'Buenos días', 'Hola', 'Adiós'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'saludos'],
                  explanation: '«Bonsoir» = buenas tardes / buenas noches (desde la tarde). Por la mañana se dice «bonjour».',
                  translation: 'buenas tardes / noches',
                },
                {
                  id: 'esfr-u1l1-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['ça', 'Comment', 'va', '?'], answer: 'Comment ça va?',
                  xp: 15, difficulty: 2, tags: ['saludos', 'preguntas'],
                  explanation: '«Comment ça va?» = ¿cómo estás? (informal).',
                },
                {
                  id: 'esfr-u1l1-e6', type: 'dictation', prompt: 'Escribe lo que escuchas (en francés)',
                  audioText: 'Merci beaucoup', accepted: ['merci beaucoup'],
                  xp: 15, difficulty: 2, tags: ['escucha', 'escritura'],
                  explanation: '«Merci beaucoup» = muchas gracias.',
                },
                {
                  id: 'esfr-u1l1-e7', type: 'match-pairs', prompt: 'Relaciona español con francés',
                  pairs: [
                    { left: 'Hola', right: 'Salut' },
                    { left: 'Adiós', right: 'Au revoir' },
                    { left: 'Por favor', right: "S'il te plaît" },
                    { left: 'Perdone', right: 'Pardon' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulario', 'cortesía'],
                },
              ],
            },
            {
              id: 'es-fr-a1-u1-l2',
              title: 'Presentarse',
              description: "Decir tu nombre con «je m'appelle».",
              icon: '🙂',
              exercises: [
                {
                  id: 'esfr-u1l2-e1', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: "___ m'appelle Ana.", options: ['Je', 'Tu', 'Il'], answerIndex: 0, accepted: ['je'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'gramática'],
                  explanation: '«Je m\'appelle Ana» = me llamo Ana. Va con «je», no con «je suis».',
                  vocabulary: [{ word: "je m'appelle", translation: 'me llamo' }],
                },
                {
                  id: 'esfr-u1l2-e2', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Me llamo Ana.', direction: 'to-target', accepted: ["je m'appelle ana"],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'vocabulario'],
                  explanation: '«Je m\'appelle Ana». El nombre no lleva artículo en francés.',
                },
                {
                  id: 'esfr-u1l2-e3', type: 'choice', prompt: 'Elige el significado correcto',
                  question: '¿Qué significa «Je viens de Madrid»?',
                  options: ['Soy de Madrid', 'Vivo en Madrid', 'Me llamo Madrid', 'Tengo Madrid años'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['presentarse', 'origen'],
                  explanation: '«Je viens de + ciudad» = soy de / vengo de. «J\'habite à…» = vivo en…',
                  vocabulary: [{ word: 'je viens de', translation: 'soy de / vengo de' }],
                },
                {
                  id: 'esfr-u1l2-e4', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Vivo en París.', direction: 'to-target', accepted: ["j'habite à paris"],
                  xp: 15, difficulty: 2, tags: ['presentarse', 'vivienda'],
                  explanation: '«J\'habite à Paris» = vivo en París.',
                },
                {
                  id: 'esfr-u1l2-e5', type: 'verb-tense', prompt: '¿Qué tiempo verbal es el verbo marcado?',
                  sentence: 'Je **suis** espagnol.', options: ['Presente', 'Pasado', 'Futuro', 'Imperativo'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['gramática', 'verbos'],
                  explanation: '«Suis» es la forma de presente de «être» (ser/estar) con «je»: «Je suis espagnol» = soy español.',
                },
                {
                  id: 'esfr-u1l2-e6', type: 'dialogue', prompt: 'Completa el diálogo',
                  lines: [
                    { speaker: 'Léa', text: 'Salut ! Comment tu t\'appelles?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Léa', text: 'Enchantée !' },
                  ],
                  missingIndex: 1,
                  options: ["Je m'appelle Ana", 'Je viens de Rome', 'Merci beaucoup'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación', 'presentarse'],
                  explanation: 'A «Comment tu t\'appelles?» se responde con «Je m\'appelle…». «Enchantée» = encantada.',
                },
                {
                  id: 'esfr-u1l2-e7', type: 'error-spot', prompt: 'Encuentra el error',
                  sentence: "Je m'appelle appelle Ana", errorIndex: 1, correction: 'quitar el segundo «appelle»',
                  xp: 15, difficulty: 3, tags: ['gramática', 'errores'],
                  explanation: '«Appelle» aparece una sola vez: «Je m\'appelle Ana».',
                },
                {
                  id: 'esfr-u1l2-e8', type: 'listening', prompt: 'Escucha y elige',
                  audioText: "Je m'appelle Lucas", options: ['Me llamo Lucas', 'Soy de Lucas', 'Vivo en Lucas', 'Tengo Lucas años'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'presentarse'],
                  translation: 'me llamo Lucas',
                },
              ],
            },
            {
              id: 'es-fr-a1-u1-l3',
              title: 'Números',
              description: 'Contar del 1 al 10 y decir la edad.',
              icon: '🔢',
              exercises: [
                {
                  id: 'esfr-u1l3-e1', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Uno', direction: 'to-target', accepted: ['un'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'un', translation: 'uno' }],
                },
                {
                  id: 'esfr-u1l3-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «cinco» en francés?',
                  options: ['Quatre', 'Six', 'Cinq', 'Sept'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  explanation: 'Cinq = 5; quatre = 4, six = 6, sept = 7.',
                  vocabulary: [{ word: 'cinq', translation: 'cinco' }],
                },
                {
                  id: 'esfr-u1l3-e3', type: 'translate', prompt: 'Traduce al francés',
                  text: 'Diez', direction: 'to-target', accepted: ['dix'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'dix', translation: 'diez' }],
                },
                {
                  id: 'esfr-u1l3-e4', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: 'Quel ___ as-tu?', options: ['âge', 'nom', 'ville'], answerIndex: 0, accepted: ['âge'],
                  xp: 10, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Quel âge as-tu?» = ¿cuántos años tienes? «Âge» = edad.',
                  vocabulary: [{ word: 'âge', translation: 'edad' }],
                },
                {
                  id: 'esfr-u1l3-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['ans', "J'ai", 'vingt', '.'], answer: "J'ai vingt ans.",
                  xp: 15, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«J\'ai vingt ans» = tengo 20 años. «Ans» = años.',
                },
                {
                  id: 'esfr-u1l3-e6', type: 'match-pairs', prompt: 'Relaciona el número con su nombre en francés',
                  pairs: [
                    { left: '1', right: 'un' },
                    { left: '2', right: 'deux' },
                    { left: '3', right: 'trois' },
                    { left: '5', right: 'cinq' },
                    { left: '10', right: 'dix' },
                  ],
                  xp: 20, difficulty: 2, tags: ['números', 'vocabulario'],
                },
                {
                  id: 'esfr-u1l3-e7', type: 'listening', prompt: 'Escucha y elige',
                  audioText: "J'ai seize ans", options: ['Tengo 16 años', 'Tengo 6 años', 'Vivo 16 años', 'Me llamo 16'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'números'],
                  explanation: '«Seize» = 16. Ojo: «six» = 6. «J\'ai seize ans» = tengo 16 años.',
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

export default esFr;
