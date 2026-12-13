import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Français → Anglais A1 (curso "sample"):
 * 1 unidad, 3 lecciones. Las instrucciones y explicaciones van en francés
 * (lengua base del curso); el contenido objetivo es el inglés.
 */
const frEn: CourseContent = {
  courseId: 'fr-en',
  levels: [
    {
      level: 'A1',
      label: 'Débutant : saluer, se présenter et compter jusqu\'à 10 en anglais.',
      units: [
        {
          id: 'fr-en-a1-u1',
          title: 'Premiers pas',
          description: 'Salutations, présentations et nombres de base en anglais.',
          lessons: [
            {
              id: 'fr-en-a1-u1-l1',
              title: 'Salutations',
              description: 'Les premiers mots en anglais.',
              icon: '👋',
              exercises: [
                {
                  id: 'fren-u1l1-e1', type: 'translate', prompt: 'Traduis en anglais',
                  text: 'Bonjour', direction: 'to-target', accepted: ['hello', 'hi', 'good morning'],
                  xp: 10, difficulty: 1, tags: ['salutations', 'vocabulaire'],
                  explanation: '«Hello» = bonjour (salut général). «Hi» est plus informel. «Good morning» = bonjour (le matin).',
                  vocabulary: [{ word: 'hello', translation: 'bonjour' }],
                },
                {
                  id: 'fren-u1l1-e2', type: 'translate', prompt: 'Traduis en anglais',
                  text: 'Merci', direction: 'to-target', accepted: ['thank you', 'thanks'],
                  xp: 10, difficulty: 1, tags: ['salutations', 'politesse'],
                  vocabulary: [{ word: 'thank you', translation: 'merci' }],
                },
                {
                  id: 'fren-u1l1-e3', type: 'choice', prompt: 'Choisis la traduction correcte',
                  question: 'Comment dit-on « au revoir » en anglais ?',
                  options: ['Goodbye', 'Please', 'Sorry', 'Good night'], answer: 0,
                  xp: 10, difficulty: 1, tags: ['salutations', 'vocabulaire'],
                  explanation: '«Goodbye» = au revoir. «Good night» = bonne nuit (pour dormir).',
                  vocabulary: [{ word: 'goodbye', translation: 'au revoir' }],
                },
                {
                  id: 'fren-u1l1-e4', type: 'listening', prompt: 'Écoute et choisis la traduction',
                  audioText: 'Good morning', options: ['Bonjour', 'Bonsoir', 'Au revoir', 'Merci'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['écoute', 'salutations'],
                  explanation: '«Good morning» = bonjour (le matin). «Good afternoon» = bonjour (l\'après-midi).',
                  translation: 'bonjour (le matin)',
                },
                {
                  id: 'fren-u1l1-e5', type: 'order-words', prompt: 'Ordonne les mots',
                  words: ['are', 'How', 'you', '?'], answer: 'How are you?',
                  xp: 15, difficulty: 2, tags: ['salutations', 'questions'],
                  explanation: '«How are you?» = comment ça va ?',
                },
                {
                  id: 'fren-u1l1-e6', type: 'match-pairs', prompt: 'Relie le français à l\'anglais',
                  pairs: [
                    { left: 'Bonjour', right: 'Hello' },
                    { left: 'Au revoir', right: 'Goodbye' },
                    { left: 'S\'il vous plaît', right: 'Please' },
                    { left: 'Pardon', right: 'Sorry' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulaire', 'politesse'],
                },
              ],
            },
            {
              id: 'fr-en-a1-u1-l2',
              title: 'Se présenter',
              description: 'Dire son nom avec « my name is ».',
              icon: '🙂',
              exercises: [
                {
                  id: 'fren-u1l2-e1', type: 'fill-blank', prompt: 'Complète la phrase',
                  sentence: '___ name is Ana.', options: ['My', 'Your', 'His'], answerIndex: 0, accepted: ['my'],
                  xp: 10, difficulty: 1, tags: ['présentation', 'grammaire'],
                  explanation: '«My name is Ana» = je m\'appelle Ana. «My» = mon/ma.',
                  vocabulary: [{ word: 'my name is', translation: 'je m\'appelle' }],
                },
                {
                  id: 'fren-u1l2-e2', type: 'translate', prompt: 'Traduis en anglais',
                  text: "Je m'appelle Ana.", direction: 'to-target', accepted: ['my name is ana'],
                  xp: 10, difficulty: 1, tags: ['présentation', 'vocabulaire'],
                },
                {
                  id: 'fren-u1l2-e3', type: 'choice', prompt: 'Choisis le sens correct',
                  question: 'Que signifie « I\'m from Madrid » ?',
                  options: ['Je suis de Madrid', 'J\'habite à Madrid', 'Je m\'appelle Madrid', 'J\'ai Madrid ans'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['présentation', 'origine'],
                  explanation: '«I\'m from Madrid» = je suis de Madrid. «I live in…» = j\'habite à…',
                  vocabulary: [{ word: 'i\'m from', translation: 'je suis de' }],
                },
                {
                  id: 'fren-u1l2-e4', type: 'dialogue', prompt: 'Complète le dialogue',
                  lines: [
                    { speaker: 'Léa', text: 'Hi! What\'s your name?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Léa', text: 'Nice to meet you!' },
                  ],
                  missingIndex: 1,
                  options: ['My name is Ana', 'I am from Spain', 'Thank you'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversation', 'présentation'],
                  explanation: 'À «What\'s your name?» on répond «My name is…». «Nice to meet you» = enchanté(e).',
                },
                {
                  id: 'fren-u1l2-e5', type: 'error-spot', prompt: 'Trouve l\'erreur',
                  sentence: 'My name are Ana', errorIndex: 2, correction: 'is',
                  xp: 15, difficulty: 3, tags: ['grammaire', 'erreurs'],
                  explanation: '«Name» est singulier : «My name is Ana», pas «are».',
                },
                {
                  id: 'fren-u1l2-e6', type: 'listening', prompt: 'Écoute et choisis',
                  audioText: 'I live in Paris', options: ['J\'habite à Paris', 'Je suis de Paris', 'Je m\'appelle Paris', 'J\'ai Paris ans'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['écoute', 'présentation'],
                  translation: 'j\'habite à Paris',
                },
              ],
            },
            {
              id: 'fr-en-a1-u1-l3',
              title: 'Les nombres',
              description: 'Compter de 1 à 10 et dire son âge.',
              icon: '🔢',
              exercises: [
                {
                  id: 'fren-u1l3-e1', type: 'translate', prompt: 'Traduis en anglais',
                  text: 'un', direction: 'to-target', accepted: ['one'],
                  xp: 10, difficulty: 1, tags: ['nombres', 'vocabulaire'],
                  vocabulary: [{ word: 'one', translation: 'un' }],
                },
                {
                  id: 'fren-u1l3-e2', type: 'choice', prompt: 'Choisis la traduction correcte',
                  question: 'Comment dit-on « cinq » en anglais ?',
                  options: ['Four', 'Six', 'Five', 'Seven'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['nombres', 'vocabulaire'],
                  explanation: 'Five = 5 ; four = 4, six = 6, seven = 7.',
                  vocabulary: [{ word: 'five', translation: 'cinq' }],
                },
                {
                  id: 'fren-u1l3-e3', type: 'translate', prompt: 'Traduis en anglais',
                  text: 'dix', direction: 'to-target', accepted: ['ten'],
                  xp: 10, difficulty: 1, tags: ['nombres', 'vocabulaire'],
                  vocabulary: [{ word: 'ten', translation: 'dix' }],
                },
                {
                  id: 'fren-u1l3-e4', type: 'fill-blank', prompt: 'Complète la phrase',
                  sentence: 'How ___ are you?', options: ['old', 'many', 'big'], answerIndex: 0, accepted: ['old'],
                  xp: 10, difficulty: 2, tags: ['nombres', 'âge'],
                  explanation: '«How old are you?» = quel âge as-tu ? «Old» = âgé(e).',
                  vocabulary: [{ word: 'old', translation: 'âgé(e)' }],
                },
                {
                  id: 'fren-u1l3-e5', type: 'order-words', prompt: 'Ordonne les mots',
                  words: ['am', 'I', 'years', 'twenty', 'old', '.'], answer: 'I am twenty years old.',
                  xp: 15, difficulty: 2, tags: ['nombres', 'âge'],
                  explanation: '«I am twenty years old» = j\'ai vingt ans. «Years old» = ans.',
                },
                {
                  id: 'fren-u1l3-e6', type: 'match-pairs', prompt: 'Relie le nombre à son nom en anglais',
                  pairs: [
                    { left: '1', right: 'one' },
                    { left: '2', right: 'two' },
                    { left: '3', right: 'three' },
                    { left: '5', right: 'five' },
                    { left: '10', right: 'ten' },
                  ],
                  xp: 20, difficulty: 2, tags: ['nombres', 'vocabulaire'],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default frEn;
