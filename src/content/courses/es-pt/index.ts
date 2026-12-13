import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Español → Portugués A1 (curso "sample"):
 * 1 unidad, 3 lecciones, ejercicios reales con explicaciones.
 * El portugués tiene TTS en el catálogo (voz pt-PT).
 */
const esPt: CourseContent = {
  courseId: 'es-pt',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludar, presentarse y contar hasta 10 en portugués.',
      units: [
        {
          id: 'es-pt-a1-u1',
          title: 'Presentaciones',
          description: 'Saludos, presentaciones y números básicos en portugués.',
          lessons: [
            {
              id: 'es-pt-a1-u1-l1',
              title: 'Saludos',
              description: 'Las primeras palabras en portugués.',
              icon: '👋',
              exercises: [
                {
                  id: 'espt-u1l1-e1', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Hola', direction: 'to-target', accepted: ['olá'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  vocabulary: [{ word: 'olá', translation: 'hola' }],
                },
                {
                  id: 'espt-u1l1-e2', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Gracias', direction: 'to-target', accepted: ['obrigado', 'obrigada'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'cortesía'],
                  explanation: '«Obrigado» lo dice un hombre y «obrigada» una mujer: gracias.',
                  vocabulary: [{ word: 'obrigado', translation: 'gracias (hombre)' }, { word: 'obrigada', translation: 'gracias (mujer)' }],
                },
                {
                  id: 'espt-u1l1-e3', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «adiós» en portugués?',
                  options: ['Obrigado', 'Adeus', 'Por favor', 'Bom dia'], answer: 1,
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Adeus» = adiós. «Até logo» = hasta luego.',
                  vocabulary: [{ word: 'adeus', translation: 'adiós' }],
                },
                {
                  id: 'espt-u1l1-e4', type: 'listening', prompt: 'Escucha y elige la traducción',
                  audioText: 'Boa noite', options: ['Buenas noches', 'Buenos días', 'Hola', 'Adiós'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'saludos'],
                  explanation: '«Boa noite» = buenas noches. «Bom dia» = buenos días.',
                  translation: 'buenas noches',
                },
                {
                  id: 'espt-u1l1-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['vai', 'Como', '?'], answer: 'Como vai?',
                  xp: 15, difficulty: 2, tags: ['saludos', 'preguntas'],
                  explanation: '«Como vai?» = ¿cómo estás? (informal).',
                },
                {
                  id: 'espt-u1l1-e6', type: 'dictation', prompt: 'Escribe lo que escuchas (en portugués)',
                  audioText: 'Muito obrigado', accepted: ['muito obrigado', 'muito obrigada'],
                  xp: 15, difficulty: 2, tags: ['escucha', 'escritura'],
                  explanation: '«Muito obrigado/a» = muchas gracias. «Muito» = mucho.',
                },
                {
                  id: 'espt-u1l1-e7', type: 'match-pairs', prompt: 'Relaciona español con portugués',
                  pairs: [
                    { left: 'Hola', right: 'Olá' },
                    { left: 'Adiós', right: 'Adeus' },
                    { left: 'Por favor', right: 'Por favor' },
                    { left: 'Perdone', right: 'Desculpe' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulario', 'cortesía'],
                },
              ],
            },
            {
              id: 'es-pt-a1-u1-l2',
              title: 'Presentarse',
              description: 'Decir tu nombre con «eu me chamo».',
              icon: '🙂',
              exercises: [
                {
                  id: 'espt-u1l2-e1', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: '___ me chamo Ana.', options: ['Eu', 'Você', 'Ele'], answerIndex: 0, accepted: ['eu'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'gramática'],
                  explanation: '«Eu me chamo Ana» = me llamo Ana. También se dice «Meu nome é Ana».',
                  vocabulary: [{ word: 'eu me chamo', translation: 'me llamo' }],
                },
                {
                  id: 'espt-u1l2-e2', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Me llamo Ana.', direction: 'to-target', accepted: ['eu me chamo ana', 'meu nome é ana'],
                  xp: 10, difficulty: 1, tags: ['presentarse', 'vocabulario'],
                },
                {
                  id: 'espt-u1l2-e3', type: 'choice', prompt: 'Elige el significado correcto',
                  question: '¿Qué significa «Eu sou da Espanha»?',
                  options: ['Soy de España', 'Vivo en España', 'Me llamo España', 'Tengo España años'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['presentarse', 'origen'],
                  explanation: '«Eu sou de + lugar» = soy de. «Eu moro em…» = vivo en…',
                  vocabulary: [{ word: 'sou de', translation: 'soy de' }],
                },
                {
                  id: 'espt-u1l2-e4', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Vivo en Lisboa.', direction: 'to-target', accepted: ['eu moro em lisboa'],
                  xp: 15, difficulty: 2, tags: ['presentarse', 'vivienda'],
                  explanation: '«Eu moro em Lisboa» = vivo en Lisboa.',
                },
                {
                  id: 'espt-u1l2-e5', type: 'verb-tense', prompt: '¿Qué tiempo verbal es el verbo marcado?',
                  sentence: 'Eu **sou** espanhol.', options: ['Presente', 'Passado', 'Futuro', 'Imperativo'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['gramática', 'verbos'],
                  explanation: '«Sou» es el presente de «ser» con «eu»: «Eu sou espanhol» = soy español.',
                },
                {
                  id: 'espt-u1l2-e6', type: 'dialogue', prompt: 'Completa el diálogo',
                  lines: [
                    { speaker: 'Luís', text: 'Olá! Como você se chama?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Luís', text: 'Prazer!' },
                  ],
                  missingIndex: 1,
                  options: ['Eu me chamo Ana', 'Eu sou da Espanha', 'Muito obrigado'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación', 'presentarse'],
                  explanation: 'A «Como você se chama?» se responde «Eu me chamo…». «Prazer» = encantado/a, un placer.',
                },
                {
                  id: 'espt-u1l2-e7', type: 'error-spot', prompt: 'Encuentra el error',
                  sentence: 'Eu me chamo chamo Ana', errorIndex: 2, correction: 'quitar el segundo «chamo»',
                  xp: 15, difficulty: 3, tags: ['gramática', 'errores'],
                  explanation: '«Chamo» aparece una sola vez: «Eu me chamo Ana».',
                },
                {
                  id: 'espt-u1l2-e8', type: 'listening', prompt: 'Escucha y elige',
                  audioText: 'Eu me chamo Lucas', options: ['Me llamo Lucas', 'Soy de Lucas', 'Vivo en Lucas', 'Tengo Lucas años'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'presentarse'],
                  translation: 'me llamo Lucas',
                },
              ],
            },
            {
              id: 'es-pt-a1-u1-l3',
              title: 'Números',
              description: 'Contar del 1 al 10 y decir la edad.',
              icon: '🔢',
              exercises: [
                {
                  id: 'espt-u1l3-e1', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Uno', direction: 'to-target', accepted: ['um'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'um', translation: 'uno' }],
                },
                {
                  id: 'espt-u1l3-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «cinco» en portugués?',
                  options: ['Quatro', 'Seis', 'Cinco', 'Sete'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  explanation: 'Cinco = 5; quatro = 4, seis = 6, sete = 7.',
                  vocabulary: [{ word: 'cinco', translation: 'cinco' }],
                },
                {
                  id: 'espt-u1l3-e3', type: 'translate', prompt: 'Traduce al portugués',
                  text: 'Diez', direction: 'to-target', accepted: ['dez'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  vocabulary: [{ word: 'dez', translation: 'diez' }],
                },
                {
                  id: 'espt-u1l3-e4', type: 'fill-blank', prompt: 'Completa la frase',
                  sentence: 'Quantos ___ você tem?', options: ['anos', 'nome', 'cidade'], answerIndex: 0, accepted: ['anos'],
                  xp: 10, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Quantos anos você tem?» = ¿cuántos años tienes? «Anos» = años.',
                  vocabulary: [{ word: 'anos', translation: 'años' }],
                },
                {
                  id: 'espt-u1l3-e5', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['anos', 'Tenho', 'vinte', '.'], answer: 'Tenho vinte anos.',
                  xp: 15, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Tenho 20 anos» = tengo 20 años. «Tenho» = tengo.',
                },
                {
                  id: 'espt-u1l3-e6', type: 'match-pairs', prompt: 'Relaciona el número con su nombre en portugués',
                  pairs: [
                    { left: '1', right: 'um' },
                    { left: '2', right: 'dois' },
                    { left: '3', right: 'três' },
                    { left: '5', right: 'cinco' },
                    { left: '10', right: 'dez' },
                  ],
                  xp: 20, difficulty: 2, tags: ['números', 'vocabulario'],
                },
                {
                  id: 'espt-u1l3-e7', type: 'listening', prompt: 'Escucha y elige',
                  audioText: 'Tenho dezesseis anos', options: ['Tengo 16 años', 'Tengo 6 años', 'Vivo 16 años', 'Me llamo 16'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escucha', 'números'],
                  explanation: '«Dezesseis» = 16. Ojo: «seis» = 6. «Tenho dezesseis anos» = tengo 16 años.',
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

export default esPt;
