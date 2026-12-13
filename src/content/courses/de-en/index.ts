import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Deutsch → Englisch A1 (curso "sample"):
 * 1 unidad, 3 lecciones. Las instrucciones y explicaciones van en alemán
 * (lengua base del curso); el contenido objetivo es el inglés.
 */
const deEn: CourseContent = {
  courseId: 'de-en',
  levels: [
    {
      level: 'A1',
      label: 'Anfänger: grüßen, sich vorstellen und bis 10 zählen auf Englisch.',
      units: [
        {
          id: 'de-en-a1-u1',
          title: 'Erste Schritte',
          description: 'Begrüßungen, Vorstellungen und Grundzahlen auf Englisch.',
          lessons: [
            {
              id: 'de-en-a1-u1-l1',
              title: 'Begrüßungen',
              description: 'Die ersten Wörter auf Englisch.',
              icon: '👋',
              exercises: [
                {
                  id: 'deen-u1l1-e1', type: 'translate', prompt: 'Übersetze ins Englische',
                  text: 'Hallo', direction: 'to-target', accepted: ['hello', 'hi'],
                  xp: 10, difficulty: 1, tags: ['begrüßungen', 'wortschatz'],
                  explanation: '«Hello» = hallo (allgemein). «Hi» ist informeller.',
                  vocabulary: [{ word: 'hello', translation: 'hallo' }],
                },
                {
                  id: 'deen-u1l1-e2', type: 'translate', prompt: 'Übersetze ins Englische',
                  text: 'Danke', direction: 'to-target', accepted: ['thank you', 'thanks'],
                  xp: 10, difficulty: 1, tags: ['begrüßungen', 'höflichkeit'],
                  vocabulary: [{ word: 'thank you', translation: 'danke' }],
                },
                {
                  id: 'deen-u1l1-e3', type: 'choice', prompt: 'Wähle die richtige Übersetzung',
                  question: 'Wie sagt man « guten Tag » auf Englisch?',
                  options: ['Good night', 'Goodbye', 'Good morning', 'Hello'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['begrüßungen', 'wortschatz'],
                  explanation: '«Good morning» = guten Morgen. «Good afternoon» = guten Tag (Nachmittag). «Good night» = gute Nacht.',
                  vocabulary: [{ word: 'good morning', translation: 'guten Morgen' }],
                },
                {
                  id: 'deen-u1l1-e4', type: 'listening', prompt: 'Höre zu und wähle die Übersetzung',
                  audioText: 'Goodbye', options: ['Hallo', 'Danke', 'Tschüss', 'Guten Tag'], answer: 2,
                  xp: 15, difficulty: 2, tags: ['hören', 'begrüßungen'],
                  explanation: '«Goodbye» = tschüss / auf Wiedersehen. «Bye» ist informeller.',
                  translation: 'tschüss / auf wiedersehen',
                },
                {
                  id: 'deen-u1l1-e5', type: 'order-words', prompt: 'Ordne die Wörter',
                  words: ['are', 'How', 'you', '?'], answer: 'How are you?',
                  xp: 15, difficulty: 2, tags: ['begrüßungen', 'fragen'],
                  explanation: '«How are you?» = wie geht es dir?',
                },
                {
                  id: 'deen-u1l1-e6', type: 'match-pairs', prompt: 'Verbinde Deutsch mit Englisch',
                  pairs: [
                    { left: 'Hallo', right: 'Hello' },
                    { left: 'Danke', right: 'Thank you' },
                    { left: 'Bitte', right: 'Please' },
                    { left: 'Entschuldigung', right: 'Sorry' },
                  ],
                  xp: 20, difficulty: 2, tags: ['wortschatz', 'höflichkeit'],
                },
              ],
            },
            {
              id: 'de-en-a1-u1-l2',
              title: 'Sich vorstellen',
              description: 'Seinen Namen mit «my name is» sagen.',
              icon: '🙂',
              exercises: [
                {
                  id: 'deen-u1l2-e1', type: 'fill-blank', prompt: 'Ergänze den Satz',
                  sentence: '___ name is Ana.', options: ['My', 'Your', 'Her'], answerIndex: 0, accepted: ['my'],
                  xp: 10, difficulty: 1, tags: ['vorstellung', 'grammatik'],
                  explanation: '«My name is Ana» = ich heiße Ana. «My» = mein/meine.',
                  vocabulary: [{ word: 'my name is', translation: 'ich heiße' }],
                },
                {
                  id: 'deen-u1l2-e2', type: 'translate', prompt: 'Übersetze ins Englische',
                  text: 'Ich heiße Ana.', direction: 'to-target', accepted: ['my name is ana'],
                  xp: 10, difficulty: 1, tags: ['vorstellung', 'wortschatz'],
                },
                {
                  id: 'deen-u1l2-e3', type: 'choice', prompt: 'Wähle die richtige Bedeutung',
                  question: 'Was bedeutet « I come from Spain »?',
                  options: ['Ich komme aus Spanien', 'Ich wohne in Spanien', 'Ich heiße Spanien', 'Ich bin Spanien Jahre alt'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['vorstellung', 'herkunft'],
                  explanation: '«I come from Spain» = ich komme aus Spanien. «I live in…» = ich wohne in…',
                  vocabulary: [{ word: 'i come from', translation: 'ich komme aus' }],
                },
                {
                  id: 'deen-u1l2-e4', type: 'dialogue', prompt: 'Ergänze den Dialog',
                  lines: [
                    { speaker: 'Lena', text: 'Hi! What\'s your name?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Lena', text: 'Nice to meet you!' },
                  ],
                  missingIndex: 1,
                  options: ['My name is Ana', 'I come from Spain', 'Thank you'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['gespräch', 'vorstellung'],
                  explanation: 'Auf «What\'s your name?» antwortet man «My name is…». «Nice to meet you» = schön, dich kennenzulernen.',
                },
                {
                  id: 'deen-u1l2-e5', type: 'error-spot', prompt: 'Finde den Fehler',
                  sentence: 'I am from from Spain', errorIndex: 3, correction: 'ein «from» streichen',
                  xp: 15, difficulty: 3, tags: ['grammatik', 'fehler'],
                  explanation: 'Richtig heißt es «I am from Spain» — «from» steht nur einmal.',
                },
                {
                  id: 'deen-u1l2-e6', type: 'listening', prompt: 'Höre zu und wähle',
                  audioText: 'I live in Berlin', options: ['Ich wohne in Berlin', 'Ich komme aus Berlin', 'Ich heiße Berlin', 'Ich bin Berlin Jahre alt'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['hören', 'vorstellung'],
                  translation: 'ich wohne in Berlin',
                },
              ],
            },
            {
              id: 'de-en-a1-u1-l3',
              title: 'Zahlen',
              description: 'Von 1 bis 10 zählen und das Alter sagen.',
              icon: '🔢',
              exercises: [
                {
                  id: 'deen-u1l3-e1', type: 'translate', prompt: 'Übersetze ins Englische',
                  text: 'eins', direction: 'to-target', accepted: ['one'],
                  xp: 10, difficulty: 1, tags: ['zahlen', 'wortschatz'],
                  vocabulary: [{ word: 'one', translation: 'eins' }],
                },
                {
                  id: 'deen-u1l3-e2', type: 'choice', prompt: 'Wähle die richtige Übersetzung',
                  question: 'Wie sagt man « fünf » auf Englisch?',
                  options: ['Four', 'Six', 'Five', 'Seven'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['zahlen', 'wortschatz'],
                  explanation: 'Five = 5 ; four = 4, six = 6, seven = 7.',
                  vocabulary: [{ word: 'five', translation: 'fünf' }],
                },
                {
                  id: 'deen-u1l3-e3', type: 'translate', prompt: 'Übersetze ins Englische',
                  text: 'zehn', direction: 'to-target', accepted: ['ten'],
                  xp: 10, difficulty: 1, tags: ['zahlen', 'wortschatz'],
                  vocabulary: [{ word: 'ten', translation: 'zehn' }],
                },
                {
                  id: 'deen-u1l3-e4', type: 'fill-blank', prompt: 'Ergänze den Satz',
                  sentence: 'How ___ are you?', options: ['old', 'big', 'new'], answerIndex: 0, accepted: ['old'],
                  xp: 10, difficulty: 2, tags: ['zahlen', 'alter'],
                  explanation: '«How old are you?» = wie alt bist du? «Old» = alt.',
                  vocabulary: [{ word: 'old', translation: 'alt' }],
                },
                {
                  id: 'deen-u1l3-e5', type: 'order-words', prompt: 'Ordne die Wörter',
                  words: ['am', 'I', 'years', 'twenty', 'old', '.'], answer: 'I am twenty years old.',
                  xp: 15, difficulty: 2, tags: ['zahlen', 'alter'],
                  explanation: '«I am twenty years old» = ich bin zwanzig Jahre alt.',
                },
                {
                  id: 'deen-u1l3-e6', type: 'match-pairs', prompt: 'Verbinde die Zahl mit dem englischen Namen',
                  pairs: [
                    { left: '1', right: 'one' },
                    { left: '2', right: 'two' },
                    { left: '3', right: 'three' },
                    { left: '5', right: 'five' },
                    { left: '10', right: 'ten' },
                  ],
                  xp: 20, difficulty: 2, tags: ['zahlen', 'wortschatz'],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default deEn;
