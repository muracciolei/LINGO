import type { CourseContent } from '../../../types';

/**
 * Muestra funcional Português → Italiano A1 (curso "sample"):
 * 1 unidad, 3 lecciones. Las instrucciones y explicaciones van en portugués
 * (lengua base del curso); el contenido objetivo es el italiano.
 */
const ptIt: CourseContent = {
  courseId: 'pt-it',
  levels: [
    {
      level: 'A1',
      label: 'Iniciante: saudar, apresentar-se e contar até 10 em italiano.',
      units: [
        {
          id: 'pt-it-a1-u1',
          title: 'Primeiros passos',
          description: 'Saudações, apresentações e números básicos em italiano.',
          lessons: [
            {
              id: 'pt-it-a1-u1-l1',
              title: 'Saudações',
              description: 'As primeiras palavras em italiano.',
              icon: '👋',
              exercises: [
                {
                  id: 'ptit-u1l1-e1', type: 'translate', prompt: 'Traduz para o italiano',
                  text: 'Olá', direction: 'to-target', accepted: ['ciao', 'salve'],
                  xp: 10, difficulty: 1, tags: ['saudações', 'vocabulário'],
                  explanation: '«Ciao» = olá/adeus (informal). «Salve» = olá (um pouco mais formal).',
                  vocabulary: [{ word: 'ciao', translation: 'olá / adeus' }],
                },
                {
                  id: 'ptit-u1l1-e2', type: 'translate', prompt: 'Traduz para o italiano',
                  text: 'Obrigado', direction: 'to-target', accepted: ['grazie'],
                  xp: 10, difficulty: 1, tags: ['saudações', 'cortesia'],
                  vocabulary: [{ word: 'grazie', translation: 'obrigado' }],
                },
                {
                  id: 'ptit-u1l1-e3', type: 'choice', prompt: 'Escolhe a tradução correta',
                  question: 'Como se diz « adeus » em italiano?',
                  options: ['Grazie', 'Per favore', 'Arrivederci', 'Ciao'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['saudações', 'vocabulário'],
                  explanation: '«Arrivederci» = adeus (padrão). «Ciao» também serve para despedir-se, informalmente.',
                  vocabulary: [{ word: 'arrivederci', translation: 'adeus' }],
                },
                {
                  id: 'ptit-u1l1-e4', type: 'listening', prompt: 'Ouve e escolhe a tradução',
                  audioText: 'Buongiorno', options: ['Bom dia', 'Boa noite', 'Adeus', 'Obrigado'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escuta', 'saudações'],
                  explanation: '«Buongiorno» = bom dia (até ao meio-dia). À tarde diz-se «buonasera».',
                  translation: 'bom dia',
                },
                {
                  id: 'ptit-u1l1-e5', type: 'order-words', prompt: 'Ordena as palavras',
                  words: ['stai', 'Come', '?'], answer: 'Come stai?',
                  xp: 15, difficulty: 2, tags: ['saudações', 'perguntas'],
                  explanation: '«Come stai?» = como vai? (informal).',
                },
                {
                  id: 'ptit-u1l1-e6', type: 'match-pairs', prompt: 'Relaciona português com italiano',
                  pairs: [
                    { left: 'Olá', right: 'Ciao' },
                    { left: 'Adeus', right: 'Arrivederci' },
                    { left: 'Por favor', right: 'Per favore' },
                    { left: 'Desculpe', right: 'Scusi' },
                  ],
                  xp: 20, difficulty: 2, tags: ['vocabulário', 'cortesia'],
                },
              ],
            },
            {
              id: 'pt-it-a1-u1-l2',
              title: 'Apresentar-se',
              description: 'Dizer o nome com «mi chiamo».',
              icon: '🙂',
              exercises: [
                {
                  id: 'ptit-u1l2-e1', type: 'fill-blank', prompt: 'Completa a frase',
                  sentence: '___ chiamo Ana.', options: ['Mi', 'Ti', 'Si'], answerIndex: 0, accepted: ['mi'],
                  xp: 10, difficulty: 1, tags: ['apresentação', 'gramática'],
                  explanation: '«Mi chiamo Ana» = chamo-me Ana. Vai com «mi», não com «io sono».',
                  vocabulary: [{ word: 'mi chiamo', translation: 'chamo-me' }],
                },
                {
                  id: 'ptit-u1l2-e2', type: 'translate', prompt: 'Traduz para o italiano',
                  text: 'Chamo-me Ana.', direction: 'to-target', accepted: ['mi chiamo ana'],
                  xp: 10, difficulty: 1, tags: ['apresentação', 'vocabulário'],
                },
                {
                  id: 'ptit-u1l2-e3', type: 'choice', prompt: 'Escolhe o significado correto',
                  question: 'O que significa «Sono di Madrid»?',
                  options: ['Sou de Madrid', 'Moro em Madrid', 'Chamo-me Madrid', 'Tenho Madrid anos'], answer: 0,
                  xp: 10, difficulty: 2, tags: ['apresentação', 'origem'],
                  explanation: '«Sono di + cidade» = sou de. «Vivo a…» = moro em…',
                  vocabulary: [{ word: 'sono di', translation: 'sou de' }],
                },
                {
                  id: 'ptit-u1l2-e4', type: 'dialogue', prompt: 'Completa o diálogo',
                  lines: [
                    { speaker: 'Marco', text: 'Ciao! Come ti chiami?' },
                    { speaker: 'Ana', text: null },
                    { speaker: 'Marco', text: 'Piacere!' },
                  ],
                  missingIndex: 1,
                  options: ['Mi chiamo Ana', 'Sono di Roma', 'Grazie mille'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['conversa', 'apresentação'],
                  explanation: 'A «Come ti chiami?» responde-se «Mi chiamo…». «Piacere» = prazer / muito gosto.',
                },
                {
                  id: 'ptit-u1l2-e5', type: 'error-spot', prompt: 'Encontra o erro',
                  sentence: 'Mi chiamo sono Ana', errorIndex: 2, correction: 'tirar «sono»',
                  xp: 15, difficulty: 3, tags: ['gramática', 'erros'],
                  explanation: 'Não se mistura «mi chiamo» com «sono». Correto: «Mi chiamo Ana».',
                },
                {
                  id: 'ptit-u1l2-e6', type: 'listening', prompt: 'Ouve e escolhe',
                  audioText: 'Mi chiamo Luca', options: ['Chamo-me Luca', 'Sou de Luca', 'Moro em Luca', 'Tenho Luca anos'], answer: 0,
                  xp: 15, difficulty: 2, tags: ['escuta', 'apresentação'],
                  translation: 'chamo-me Luca',
                },
              ],
            },
            {
              id: 'pt-it-a1-u1-l3',
              title: 'Os números',
              description: 'Contar de 1 a 10 e dizer a idade.',
              icon: '🔢',
              exercises: [
                {
                  id: 'ptit-u1l3-e1', type: 'translate', prompt: 'Traduz para o italiano',
                  text: 'um', direction: 'to-target', accepted: ['uno'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulário'],
                  vocabulary: [{ word: 'uno', translation: 'um' }],
                },
                {
                  id: 'ptit-u1l3-e2', type: 'choice', prompt: 'Escolhe a tradução correta',
                  question: 'Como se diz « cinco » em italiano?',
                  options: ['Quattro', 'Sei', 'Cinque', 'Sette'], answer: 2,
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulário'],
                  explanation: 'Cinque = 5 ; quattro = 4, sei = 6, sette = 7.',
                  vocabulary: [{ word: 'cinque', translation: 'cinco' }],
                },
                {
                  id: 'ptit-u1l3-e3', type: 'translate', prompt: 'Traduz para o italiano',
                  text: 'dez', direction: 'to-target', accepted: ['dieci'],
                  xp: 10, difficulty: 1, tags: ['números', 'vocabulário'],
                  vocabulary: [{ word: 'dieci', translation: 'dez' }],
                },
                {
                  id: 'ptit-u1l3-e4', type: 'fill-blank', prompt: 'Completa a frase',
                  sentence: 'Quanti ___ hai?', options: ['anni', 'nome', 'città'], answerIndex: 0, accepted: ['anni'],
                  xp: 10, difficulty: 2, tags: ['números', 'idade'],
                  explanation: '«Quanti anni hai?» = quantos anos tens? «Anni» = anos.',
                  vocabulary: [{ word: 'anni', translation: 'anos' }],
                },
                {
                  id: 'ptit-u1l3-e5', type: 'order-words', prompt: 'Ordena as palavras',
                  words: ['anni', 'Ho', 'venti', '.'], answer: 'Ho venti anni.',
                  xp: 15, difficulty: 2, tags: ['números', 'idade'],
                  explanation: '«Ho venti anni» = tenho 20 anos. «Ho» = tenho.',
                },
                {
                  id: 'ptit-u1l3-e6', type: 'match-pairs', prompt: 'Relaciona o número com o nome em italiano',
                  pairs: [
                    { left: '1', right: 'uno' },
                    { left: '2', right: 'due' },
                    { left: '3', right: 'tre' },
                    { left: '5', right: 'cinque' },
                    { left: '10', right: 'dieci' },
                  ],
                  xp: 20, difficulty: 2, tags: ['números', 'vocabulário'],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default ptIt;
