import type { CourseContent } from '../../../types';

/**
 * Curso de muestra Español → Latín A1 (latín clásico, pronunciación restituida).
 * Contenido real y gradual: saludos, presentaciones, números y una lectura.
 * No usa ejercicios de escucha/dictado porque los navegadores no ofrecen
 * voces fiables en latín (ver hasTts: false en el catálogo de idiomas).
 */
const esLa: CourseContent = {
  courseId: 'es-la',
  levels: [
    {
      level: 'A1',
      label: 'Iniciación al latín clásico: saludar, presentarse, contar y leer frases sencillas.',
      units: [
        {
          id: 'es-la-a1-u1',
          title: 'Saludos y primeros pasos',
          description: 'Saludar, despedirse, presentarse y contar hasta diez.',
          lessons: [
            {
              id: 'es-la-a1-u1-l1',
              title: 'Saludos',
              description: 'Salve, vale, gratias…',
              icon: '👋',
              exercises: [
                {
                  id: 'esla-u1l1-e1', type: 'translate', prompt: 'Traduce al latín',
                  text: 'Hola', direction: 'to-target', accepted: ['salve', 'ave'],
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Salve» es el saludo latino para una persona; «salvete» se usa con varias. «Ave» es un saludo más solemne.',
                  vocabulary: [{ word: 'salve', translation: 'hola' }],
                },
                {
                  id: 'esla-u1l1-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Qué significa «vale»?',
                  options: ['Adiós', 'Hola', 'Gracias', 'Por favor'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['saludos', 'vocabulario'],
                  explanation: '«Vale» = adiós (a una persona); «valete» = adiós (a varias).',
                  vocabulary: [{ word: 'vale', translation: 'adiós' }],
                },
                {
                  id: 'esla-u1l1-e3', type: 'fill-blank', prompt: 'Completa el saludo',
                  sentence: '___! Quid agis?', options: ['Salve', 'Vale', 'Gratias'], answerIndex: 0, accepted: ['salve'],
                  xp: 10, difficulty: 2, tags: ['saludos', 'gramática'],
                  explanation: '«Salve! Quid agis?» = ¡Hola! ¿Cómo estás? «Vale» sería una despedida.',
                },
                {
                  id: 'esla-u1l1-e4', type: 'match-pairs', prompt: 'Relaciona español y latín',
                  pairs: [
                    { left: 'Hola', right: 'salve' },
                    { left: 'Adiós', right: 'vale' },
                    { left: 'Gracias', right: 'gratias' },
                    { left: 'Por favor', right: 'quaeso' },
                    { left: 'Sí', right: 'ita' },
                  ],
                  xp: 20, difficulty: 2, tags: ['saludos', 'vocabulario'],
                },
                {
                  id: 'esla-u1l1-e5', type: 'translate', prompt: 'Traduce al español',
                  text: 'Gratias tibi ago', direction: 'to-base', accepted: ['gracias', 'te doy las gracias', 'muchas gracias'],
                  xp: 10, difficulty: 2, tags: ['saludos', 'cortesía'],
                  explanation: 'Literalmente «te doy gracias»: «gratias ago» es la fórmula clásica de agradecimiento.',
                  vocabulary: [{ word: 'gratias ago', translation: 'doy las gracias' }],
                },
                {
                  id: 'esla-u1l1-e6', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['Salve', ',', 'Marce', '!'], answer: 'Salve, Marce!',
                  xp: 15, difficulty: 2, tags: ['saludos', 'vocativo'],
                  explanation: 'Al dirigirse a una persona, el nombre va en vocativo: «Marce» (¡Marco!).',
                },
                {
                  id: 'esla-u1l1-e7', type: 'conversation', prompt: 'Simula la conversación',
                  steps: [
                    { speaker: 'tutor', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'user', options: [
                      { text: 'Marcus sum', correct: true },
                      { text: 'Vale!', correct: false },
                      { text: 'Gratias ago', correct: false },
                    ] },
                  ],
                  xp: 20, difficulty: 2, tags: ['conversación', 'presentarse'],
                  explanation: '«Quid est nomen tibi?» = ¿cómo te llamas? Se responde «Marcus sum» (soy Marco) o «nomen mihi Marcus est».',
                },
              ],
            },
            {
              id: 'es-la-a1-u1-l2',
              title: 'Presentarse',
              description: 'Quis es, unde venis…',
              icon: '🙂',
              exercises: [
                {
                  id: 'esla-u1l2-e1', type: 'translate', prompt: 'Traduce al latín',
                  text: 'Me llamo Ana.', direction: 'to-target',
                  accepted: ['anna sum', 'nomen mihi anna est', 'mihi nomen anna est', 'nomen mihi est anna'],
                  xp: 15, difficulty: 2, tags: ['presentarse', 'gramática'],
                  explanation: 'Los romanos decían «Anna sum» (soy Ana) o «nomen mihi est Anna» (mi nombre es Ana).',
                  vocabulary: [{ word: 'nomen', translation: 'nombre' }],
                },
                {
                  id: 'esla-u1l2-e2', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «¿Quién eres?»?',
                  options: ['Quis es?', 'Quid agis?', 'Unde venis?', 'Quot annos habes?'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['presentarse', 'preguntas'],
                  explanation: '«Quis» = quién; «quid» = qué. «Quid agis?» significa ¿cómo estás?',
                },
                {
                  id: 'esla-u1l2-e3', type: 'fill-blank', prompt: 'Completa con el verbo correcto',
                  sentence: 'Ego Marcus ___, tu Anna es.', options: ['sum', 'es', 'est'], answerIndex: 0, accepted: ['sum'],
                  xp: 10, difficulty: 2, tags: ['presentarse', 'verbo sum'],
                  explanation: '«Sum» = soy, «es» = eres, «est» = es/está. En latín el pronombre suele omitirse: «Marcus sum».',
                },
                {
                  id: 'esla-u1l2-e4', type: 'match-pairs', prompt: 'Relaciona los pronombres y el verbo «ser»',
                  pairs: [
                    { left: 'ego', right: 'yo' },
                    { left: 'tu', right: 'tú' },
                    { left: 'sum', right: 'soy' },
                    { left: 'es', right: 'eres' },
                    { left: 'est', right: 'es / está' },
                  ],
                  xp: 20, difficulty: 2, tags: ['presentarse', 'verbo sum'],
                },
                {
                  id: 'esla-u1l2-e5', type: 'translate', prompt: 'Traduce al español',
                  text: 'Unde venis?', direction: 'to-base', accepted: ['de dónde vienes', 'de donde vienes'],
                  xp: 10, difficulty: 2, tags: ['presentarse', 'preguntas'],
                  explanation: '«Unde» = de dónde; «venis» = vienes. Es la pregunta para saber el origen de alguien.',
                  vocabulary: [{ word: 'unde', translation: 'de dónde' }],
                },
                {
                  id: 'esla-u1l2-e6', type: 'order-words', prompt: 'Ordena las palabras',
                  words: ['Roma', 'venio', '.'], answer: 'Roma venio.',
                  xp: 15, difficulty: 2, tags: ['presentarse', 'gramática'],
                  explanation: '«Roma venio» = vengo de Roma. Con nombres de ciudades no se usa preposición: basta el ablativo «Roma».',
                },
                {
                  id: 'esla-u1l2-e7', type: 'dialogue', prompt: 'Completa el diálogo',
                  lines: [
                    { speaker: 'Marcus', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'Anna', text: null },
                    { speaker: 'Marcus', text: 'Salve, Anna!' },
                  ],
                  missingIndex: 1,
                  options: ['Anna sum', 'Vale!', 'Gratias tibi ago'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversación', 'presentarse'],
                  explanation: 'A «Quid est nomen tibi?» se responde con el nombre: «Anna sum» o «Nomen mihi Anna est».',
                },
              ],
            },
            {
              id: 'es-la-a1-u1-l3',
              title: 'Números y edad',
              description: 'Unus, duo, tres… y «quot annos habes?».',
              icon: '🔢',
              exercises: [
                {
                  id: 'esla-u1l3-e1', type: 'choice', prompt: 'Elige la traducción correcta',
                  question: '¿Cómo se dice «tres» en latín?',
                  options: ['tres', 'duo', 'quattuor', 'quinque'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulario'],
                  explanation: 'unus, duo, tres, quattuor, quinque, sex, septem, octo, novem, decem.',
                  vocabulary: [{ word: 'tres', translation: 'tres' }],
                },
                {
                  id: 'esla-u1l3-e2', type: 'translate', prompt: 'Traduce al latín',
                  text: 'Tengo dos hermanos.', direction: 'to-target',
                  accepted: ['duos fratres habeo', 'habeo duos fratres'],
                  xp: 20, difficulty: 3, tags: ['números', 'familia', 'gramática'],
                  explanation: '«Habeo» = tengo y rige acusativo: «duos fratres» (dos hermanos). El orden de las palabras es flexible.',
                  vocabulary: [{ word: 'fratres', translation: 'hermanos' }, { word: 'habeo', translation: 'tengo' }],
                },
                {
                  id: 'esla-u1l3-e3', type: 'fill-blank', prompt: 'Completa la pregunta',
                  sentence: 'Quot annos ___?', options: ['habes', 'habeo', 'habet'], answerIndex: 0, accepted: ['habes'],
                  xp: 10, difficulty: 2, tags: ['números', 'edad', 'gramática'],
                  explanation: '«Quot annos habes?» = ¿cuántos años tienes? «Habes» es la segunda persona (tú).',
                },
                {
                  id: 'esla-u1l3-e4', type: 'match-pairs', prompt: 'Relaciona los números',
                  pairs: [
                    { left: 'uno', right: 'unus' },
                    { left: 'dos', right: 'duo' },
                    { left: 'tres', right: 'tres' },
                    { left: 'cuatro', right: 'quattuor' },
                    { left: 'cinco', right: 'quinque' },
                  ],
                  xp: 20, difficulty: 2, tags: ['números', 'vocabulario'],
                },
                {
                  id: 'esla-u1l3-e5', type: 'translate', prompt: 'Traduce al español',
                  text: 'Decem annos habeo.', direction: 'to-base', accepted: ['tengo diez años', 'diez años tengo'],
                  xp: 10, difficulty: 2, tags: ['números', 'edad'],
                  explanation: '«Decem» = diez; «annos» = años. En latín la edad se expresa con «annos habere» (tener años).',
                  vocabulary: [{ word: 'decem', translation: 'diez' }, { word: 'anni', translation: 'años' }],
                },
                {
                  id: 'esla-u1l3-e6', type: 'order-words', prompt: 'Ordena la suma',
                  words: ['Unum', 'et', 'duo', 'tria', 'sunt'], answer: 'Unum et duo tria sunt.',
                  xp: 15, difficulty: 3, tags: ['números', 'gramática'],
                  explanation: '«Unum et duo tria sunt» = uno y dos son tres. «Et» significa «y».',
                },
                {
                  id: 'esla-u1l3-e7', type: 'verb-tense', prompt: '¿En qué tiempo está el verbo?',
                  sentence: 'Ego duos fratres **habeo**.',
                  options: ['Presente de indicativo', 'Pretérito perfecto', 'Futuro', 'Imperativo'], answer: 0,
                  xp: 15, difficulty: 3, tags: ['gramática', 'verbos'],
                  explanation: '«Habeo» = tengo: primera persona del singular del presente de indicativo de «habere».',
                },
              ],
            },
            {
              id: 'es-la-a1-u1-l4',
              title: 'Repaso: primeros pasos',
              description: 'Saludos, presentaciones y números.',
              icon: '🎯',
              exercises: [
                {
                  id: 'esla-u1l4-e1', type: 'reading', prompt: 'Lee el texto y responde',
                  passage: 'Salve! Marcus sum. Roma venio, sed nunc in Hispania vivo. Duos fratres habeo.',
                  question: '¿Dónde vive Marco ahora?',
                  options: ['En Hispania', 'En Roma', 'En Grecia', 'En Egipto'], answer: 0,
                  xp: 20, difficulty: 2, tags: ['lectura', 'presentarse'],
                  explanation: '«Nunc in Hispania vivo» = ahora vivo en Hispania. «Sed» = pero; «nunc» = ahora.',
                  vocabulary: [{ word: 'nunc', translation: 'ahora' }, { word: 'sed', translation: 'pero' }],
                },
                {
                  id: 'esla-u1l4-e2', type: 'conversation', prompt: 'Simula la conversación',
                  steps: [
                    { speaker: 'tutor', text: 'Quid agis, Marce?' },
                    { speaker: 'user', options: [
                      { text: 'Bene, gratias', correct: true },
                      { text: 'Vale', correct: false },
                      { text: 'Roma venio', correct: false },
                    ] },
                    { speaker: 'tutor', text: 'Unde venis?' },
                    { speaker: 'user', options: [
                      { text: 'Roma venio', correct: true },
                      { text: 'Marcus sum', correct: false },
                      { text: 'Decem annos habeo', correct: false },
                    ] },
                  ],
                  xp: 25, difficulty: 3, tags: ['conversación', 'presentarse'],
                  explanation: '«Quid agis?» se responde «Bene, gratias» (bien, gracias); «Unde venis?» se responde con el origen: «Roma venio».',
                },
                {
                  id: 'esla-u1l4-e3', type: 'translate', prompt: 'Traduce al latín',
                  text: 'Soy maestro y tengo dos hermanos.', direction: 'to-target',
                  accepted: ['magister sum et duos fratres habeo', 'sum magister et habeo duos fratres', 'magister sum et habeo duos fratres', 'sum magister et duos fratres habeo'],
                  xp: 20, difficulty: 3, tags: ['presentarse', 'familia', 'gramática'],
                  explanation: '«Magister» = maestro; «duos fratres habeo» = tengo dos hermanos. Para una maestra se usa «magistra».',
                  vocabulary: [{ word: 'magister', translation: 'maestro' }],
                },
                {
                  id: 'esla-u1l4-e4', type: 'error-spot', prompt: 'Encuentra el error',
                  sentence: 'Ego Marcus es.', errorIndex: 2, correction: 'sum',
                  xp: 15, difficulty: 2, tags: ['gramática', 'errores', 'verbo sum'],
                  explanation: 'Con «ego» (yo) el verbo es «sum»: «Ego Marcus sum».',
                },
                {
                  id: 'esla-u1l4-e5', type: 'choice', prompt: 'Elige el significado correcto',
                  question: '¿Qué significa «in schola»?',
                  options: ['En la escuela', 'En Roma', 'En casa', 'En el foro'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['vocabulario', 'lugares'],
                  explanation: '«Schola» = escuela. «In» + ablativo indica lugar: «in schola» = en la escuela.',
                  vocabulary: [{ word: 'schola', translation: 'escuela' }],
                },
                {
                  id: 'esla-u1l4-e6', type: 'translate', prompt: 'Traduce al español',
                  text: 'Quid agis?', direction: 'to-base', accepted: ['cómo estás', 'como estas', 'qué haces', 'que haces'],
                  xp: 10, difficulty: 2, tags: ['conversación', 'saludos'],
                  explanation: '«Quid agis?» = ¿cómo estás? / ¿qué haces? Es el saludo cotidiano en latín.',
                },
                {
                  id: 'esla-u1l4-e7', type: 'translate', prompt: 'Traduce al latín',
                  text: 'Adiós, Marco.', direction: 'to-target', accepted: ['vale marce', 'vale, marce'],
                  xp: 10, difficulty: 2, tags: ['saludos', 'vocativo'],
                  explanation: '«Vale, Marce!» = adiós, Marco. El nombre va en vocativo y «vale» se usa para una sola persona.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default esLa;
