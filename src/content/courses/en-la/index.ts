import type { CourseContent } from '../../../types';

/**
 * English → Latin A1 sample course (classical Latin).
 * Real, reduced content: greetings and introductions.
 * No audio exercises: browsers do not provide reliable Latin TTS voices.
 */
const enLa: CourseContent = {
  courseId: 'en-la',
  levels: [
    {
      level: 'A1',
      label: 'Introduction to classical Latin: greet, introduce yourself and read simple sentences.',
      units: [
        {
          id: 'en-la-a1-u1',
          title: 'Greetings and introductions',
          description: 'Say hello, goodbye and introduce yourself in Latin.',
          lessons: [
            {
              id: 'en-la-a1-u1-l1',
              title: 'Greetings',
              description: 'Salve, vale, gratias…',
              icon: '👋',
              exercises: [
                {
                  id: 'enla-u1l1-e1', type: 'translate', prompt: 'Translate to Latin',
                  text: 'Hello', direction: 'to-target', accepted: ['salve', 'ave'],
                  xp: 10, difficulty: 1, tags: ['greetings', 'vocabulary'],
                  explanation: '«Salve» greets one person; «salvete» greets several. «Ave» is a more solemn greeting.',
                  vocabulary: [{ word: 'salve', translation: 'hello' }],
                },
                {
                  id: 'enla-u1l1-e2', type: 'choice', prompt: 'Choose the correct translation',
                  question: 'What does «vale» mean?',
                  options: ['Goodbye', 'Hello', 'Thank you', 'Please'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['greetings', 'vocabulary'],
                  explanation: '«Vale» = goodbye (to one person); «valete» = goodbye (to several people).',
                  vocabulary: [{ word: 'vale', translation: 'goodbye' }],
                },
                {
                  id: 'enla-u1l1-e3', type: 'fill-blank', prompt: 'Complete the greeting',
                  sentence: '___! Quid agis?', options: ['Salve', 'Vale', 'Gratias'], answerIndex: 0, accepted: ['salve'],
                  xp: 10, difficulty: 2, tags: ['greetings', 'grammar'],
                  explanation: '«Salve! Quid agis?» = Hello! How are you? «Vale» would be a farewell.',
                },
                {
                  id: 'enla-u1l1-e4', type: 'match-pairs', prompt: 'Match English and Latin',
                  pairs: [
                    { left: 'Hello', right: 'salve' },
                    { left: 'Goodbye', right: 'vale' },
                    { left: 'Thank you', right: 'gratias' },
                    { left: 'Please', right: 'quaeso' },
                    { left: 'Yes', right: 'ita' },
                  ],
                  xp: 20, difficulty: 2, tags: ['greetings', 'vocabulary'],
                },
                {
                  id: 'enla-u1l1-e5', type: 'translate', prompt: 'Translate to English',
                  text: 'Gratias tibi ago', direction: 'to-base', accepted: ['thank you', 'thanks', 'i thank you'],
                  xp: 10, difficulty: 2, tags: ['greetings', 'politeness'],
                  explanation: 'Literally «I give thanks to you»: «gratias ago» is the classic Latin way to thank someone.',
                  vocabulary: [{ word: 'gratias ago', translation: 'I thank' }],
                },
                {
                  id: 'enla-u1l1-e6', type: 'conversation', prompt: 'Act out the conversation',
                  steps: [
                    { speaker: 'tutor', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'user', options: [
                      { text: 'Marcus sum', correct: true },
                      { text: 'Vale!', correct: false },
                      { text: 'Gratias ago', correct: false },
                    ] },
                  ],
                  xp: 20, difficulty: 2, tags: ['conversation', 'introductions'],
                  explanation: '«Quid est nomen tibi?» = what is your name? Answer «Marcus sum» (I am Marcus) or «nomen mihi Marcus est».',
                },
              ],
            },
            {
              id: 'en-la-a1-u1-l2',
              title: 'Introducing yourself',
              description: 'Quis es, unde venis…',
              icon: '🙂',
              exercises: [
                {
                  id: 'enla-u1l2-e1', type: 'translate', prompt: 'Translate to Latin',
                  text: 'My name is Anna.', direction: 'to-target',
                  accepted: ['anna sum', 'nomen mihi anna est', 'mihi nomen anna est', 'nomen mihi est anna'],
                  xp: 15, difficulty: 2, tags: ['introductions', 'grammar'],
                  explanation: 'Romans said «Anna sum» (I am Anna) or «nomen mihi est Anna» (my name is Anna).',
                  vocabulary: [{ word: 'nomen', translation: 'name' }],
                },
                {
                  id: 'enla-u1l2-e2', type: 'choice', prompt: 'Choose the correct translation',
                  question: 'How do you say «Who are you?» in Latin?',
                  options: ['Quis es?', 'Quid agis?', 'Unde venis?', 'Quot annos habes?'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['introductions', 'questions'],
                  explanation: '«Quis» = who; «quid» = what. «Quid agis?» means how are you?',
                },
                {
                  id: 'enla-u1l2-e3', type: 'fill-blank', prompt: 'Complete with the correct verb',
                  sentence: 'Ego Marcus ___, tu Anna es.', options: ['sum', 'es', 'est'], answerIndex: 0, accepted: ['sum'],
                  xp: 10, difficulty: 2, tags: ['introductions', 'verb sum'],
                  explanation: '«Sum» = I am, «es» = you are, «est» = he/she/it is. Latin often drops the pronoun: «Marcus sum».',
                },
                {
                  id: 'enla-u1l2-e4', type: 'match-pairs', prompt: 'Match pronouns and the verb «to be»',
                  pairs: [
                    { left: 'ego', right: 'I' },
                    { left: 'tu', right: 'you' },
                    { left: 'sum', right: 'I am' },
                    { left: 'es', right: 'you are' },
                    { left: 'est', right: 'he / she / it is' },
                  ],
                  xp: 20, difficulty: 2, tags: ['introductions', 'verb sum'],
                },
                {
                  id: 'enla-u1l2-e5', type: 'translate', prompt: 'Translate to English',
                  text: 'Unde venis?', direction: 'to-base', accepted: ['where do you come from', 'where are you from'],
                  xp: 10, difficulty: 2, tags: ['introductions', 'questions'],
                  explanation: '«Unde» = from where; «venis» = you come. Use it to ask about someone’s origin.',
                  vocabulary: [{ word: 'unde', translation: 'from where' }],
                },
                {
                  id: 'enla-u1l2-e6', type: 'order-words', prompt: 'Put the words in order',
                  words: ['Roma', 'venio', '.'], answer: 'Roma venio.',
                  xp: 15, difficulty: 2, tags: ['introductions', 'grammar'],
                  explanation: '«Roma venio» = I come from Rome. With names of cities no preposition is needed: the ablative «Roma» is enough.',
                },
                {
                  id: 'enla-u1l2-e7', type: 'dialogue', prompt: 'Complete the dialogue',
                  lines: [
                    { speaker: 'Marcus', text: 'Salve! Quid est nomen tibi?' },
                    { speaker: 'Anna', text: null },
                    { speaker: 'Marcus', text: 'Salve, Anna!' },
                  ],
                  missingIndex: 1,
                  options: ['Anna sum', 'Vale!', 'Gratias tibi ago'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversation', 'introductions'],
                  explanation: 'To «Quid est nomen tibi?» answer with your name: «Anna sum» or «Nomen mihi Anna est».',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default enLa;
