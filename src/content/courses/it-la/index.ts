import type { CourseContent } from '../../../types';

/**
 * Curso de muestra Italiano → Latín A1 (latín clásico).
 * Contenido real reducido: saludos y presentaciones.
 * Sin ejercicios de audio: el latín no tiene voces TTS fiables.
 */
const itLa: CourseContent = {
  courseId: 'it-la',
  levels: [
    {
      level: 'A1',
      label: 'Introduzione al latino classico: salutare, presentarsi e leggere frasi semplici.',
      units: [
        {
          id: 'it-la-a1-u1',
          title: 'Saluti e prime frasi',
          description: 'Salutare, congedarsi e presentarsi in latino.',
          lessons: [
            {
              id: 'it-la-a1-u1-l1',
              title: 'Saluti',
              description: 'Salve, vale, gratias…',
              icon: '👋',
              exercises: [
                {
                  id: 'itla-u1l1-e1', type: 'translate', prompt: 'Traduci in latino',
                  text: 'Ciao', direction: 'to-target', accepted: ['salve', 'ave'],
                  xp: 10, difficulty: 1, tags: ['saluti', 'vocabolario'],
                  explanation: '«Salve» è il saluto per una persona; «salvete» per più persone. «Ave» è un saluto più solenne.',
                  vocabulary: [{ word: 'salve', translation: 'ciao' }],
                },
                {
                  id: 'itla-u1l1-e2', type: 'choice', prompt: 'Scegli la traduzione corretta',
                  question: 'Che cosa significa «vale»?',
                  options: ['Arrivederci', 'Ciao', 'Grazie', 'Per favore'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['saluti', 'vocabolario'],
                  explanation: '«Vale» = arrivederci (a una persona); «valete» = arrivederci (a più persone).',
                  vocabulary: [{ word: 'vale', translation: 'arrivederci' }],
                },
                {
                  id: 'itla-u1l1-e3', type: 'fill-blank', prompt: 'Completa il saluto',
                  sentence: '___! Quid agis?', options: ['Salve', 'Vale', 'Gratias'], answerIndex: 0, accepted: ['salve'],
                  xp: 10, difficulty: 2, tags: ['saluti', 'grammatica'],
                  explanation: '«Salve! Quid agis?» = Ciao! Come stai? «Vale» sarebbe un congedo.',
                },
                {
                  id: 'itla-u1l1-e4', type: 'match-pairs', prompt: 'Abbina italiano e latino',
                  pairs: [
                    { left: 'Ciao', right: 'salve' },
                    { left: 'Arrivederci', right: 'vale' },
                    { left: 'Grazie', right: 'gratias' },
                    { left: 'Per favore', right: 'quaeso' },
                    { left: 'Sì', right: 'ita' },
                  ],
                  xp: 20, difficulty: 2, tags: ['saluti', 'vocabolario'],
                },
                {
                  id: 'itla-u1l1-e5', type: 'translate', prompt: 'Traduci in italiano',
                  text: 'Gratias tibi ago', direction: 'to-base', accepted: ['grazie', 'ti ringrazio', 'molte grazie'],
                  xp: 10, difficulty: 2, tags: ['saluti', 'cortesia'],
                  explanation: 'Alla lettera «ti do grazie»: «gratias ago» è la formula classica di ringraziamento.',
                  vocabulary: [{ word: 'gratias ago', translation: 'ringrazio' }],
                },
                {
                  id: 'itla-u1l1-e6', type: 'conversation', prompt: 'Simula la conversazione',
                  steps: [
                    { speaker: 'tutor', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'user', options: [
                      { text: 'Marcus sum', correct: true },
                      { text: 'Vale!', correct: false },
                      { text: 'Gratias ago', correct: false },
                    ] },
                  ],
                  xp: 20, difficulty: 2, tags: ['conversazione', 'presentarsi'],
                  explanation: '«Quid est nomen tibi?» = come ti chiami? Si risponde «Marcus sum» (sono Marco) o «nomen mihi Marcus est».',
                },
              ],
            },
            {
              id: 'it-la-a1-u1-l2',
              title: 'Presentarsi',
              description: 'Quis es, unde venis…',
              icon: '🙂',
              exercises: [
                {
                  id: 'itla-u1l2-e1', type: 'translate', prompt: 'Traduci in latino',
                  text: 'Mi chiamo Anna.', direction: 'to-target',
                  accepted: ['anna sum', 'nomen mihi anna est', 'mihi nomen anna est', 'nomen mihi est anna'],
                  xp: 15, difficulty: 2, tags: ['presentarsi', 'grammatica'],
                  explanation: 'I Romani dicevano «Anna sum» (sono Anna) o «nomen mihi est Anna» (il mio nome è Anna).',
                  vocabulary: [{ word: 'nomen', translation: 'nome' }],
                },
                {
                  id: 'itla-u1l2-e2', type: 'choice', prompt: 'Scegli la traduzione corretta',
                  question: 'Come si dice «Chi sei?»?',
                  options: ['Quis es?', 'Quid agis?', 'Unde venis?', 'Quot annos habes?'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['presentarsi', 'domande'],
                  explanation: '«Quis» = chi; «quid» = che cosa. «Quid agis?» significa come stai?',
                },
                {
                  id: 'itla-u1l2-e3', type: 'fill-blank', prompt: 'Completa con il verbo corretto',
                  sentence: 'Ego Marcus ___, tu Anna es.', options: ['sum', 'es', 'est'], answerIndex: 0, accepted: ['sum'],
                  xp: 10, difficulty: 2, tags: ['presentarsi', 'verbo sum'],
                  explanation: '«Sum» = sono, «es» = sei, «est» = è. In latino il pronome spesso si omette: «Marcus sum».',
                },
                {
                  id: 'itla-u1l2-e4', type: 'match-pairs', prompt: 'Abbina pronomi e verbo «essere»',
                  pairs: [
                    { left: 'ego', right: 'io' },
                    { left: 'tu', right: 'tu' },
                    { left: 'sum', right: 'sono' },
                    { left: 'es', right: 'sei' },
                    { left: 'est', right: 'è' },
                  ],
                  xp: 20, difficulty: 2, tags: ['presentarsi', 'verbo sum'],
                },
                {
                  id: 'itla-u1l2-e5', type: 'translate', prompt: 'Traduci in italiano',
                  text: 'Unde venis?', direction: 'to-base', accepted: ['da dove vieni', 'di dove sei'],
                  xp: 10, difficulty: 2, tags: ['presentarsi', 'domande'],
                  explanation: '«Unde» = da dove; «venis» = vieni. Serve a chiedere l’origine di qualcuno.',
                  vocabulary: [{ word: 'unde', translation: 'da dove' }],
                },
                {
                  id: 'itla-u1l2-e6', type: 'order-words', prompt: 'Ordina le parole',
                  words: ['Roma', 'venio', '.'], answer: 'Roma venio.',
                  xp: 15, difficulty: 2, tags: ['presentarsi', 'grammatica'],
                  explanation: '«Roma venio» = vengo da Roma. Con i nomi di città non si usa la preposizione: basta l’ablativo «Roma».',
                },
                {
                  id: 'itla-u1l2-e7', type: 'dialogue', prompt: 'Completa il dialogo',
                  lines: [
                    { speaker: 'Marcus', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'Anna', text: null },
                    { speaker: 'Marcus', text: 'Salve, Anna!' },
                  ],
                  missingIndex: 1,
                  options: ['Anna sum', 'Vale!', 'Gratias tibi ago'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversazione', 'presentarsi'],
                  explanation: 'A «Quid est nomen tibi?» si risponde con il nome: «Anna sum» o «Nomen mihi Anna est».',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default itLa;
