// Modelo de datos global de LINGO.
// Todo el contenido pedagógico vive separado de la interfaz (ver src/content).

export type UILang = 'es' | 'en' | 'it' | 'fr' | 'de' | 'pt';

export const UI_LANGS: UILang[] = ['es', 'en', 'it', 'fr', 'de', 'pt'];

/** Idioma del catálogo (puede ser de interfaz o de destino de aprendizaje). */
export interface LanguageDef {
  code: string; // ISO 639-1
  nameNative: string;
  flag: string; // emoji de bandera
  dir: 'ltr' | 'rtl';
  voice: string; // código BCP-47 para speechSynthesis
  hasTts: boolean;
}

export type CourseStatus = 'available' | 'sample' | 'in-development';

export interface CourseDef {
  id: string; // `${from}-${to}`, ej. "es-it"
  from: string; // idioma base (uno de los 6)
  to: string; // idioma de destino
  status: CourseStatus;
  levels: string[]; // niveles MCER con contenido real, ej. ["A1"]
}

// ---------- Ejercicios ----------

export type ExerciseType =
  | 'translate'
  | 'choice'
  | 'fill-blank'
  | 'order-words'
  | 'match-pairs'
  | 'image-match'
  | 'error-spot'
  | 'listening'
  | 'reading'
  | 'conversation'
  | 'dictation'
  | 'verb-tense'
  | 'dialogue';

export interface VocabItem {
  word: string; // en el idioma de destino
  translation: string; // en el idioma base
}

interface ExerciseBase {
  id: string;
  type: ExerciseType;
  /** Instrucción pedagógica (en el idioma base del curso). */
  prompt: string;
  xp: number;
  difficulty: 1 | 2 | 3;
  tags: string[];
  explanation?: string;
  vocabulary?: VocabItem[];
}

export interface TranslateExercise extends ExerciseBase {
  type: 'translate';
  text: string;
  /** 'to-target': base → destino. 'to-base': destino → base. */
  direction: 'to-target' | 'to-base';
  accepted: string[];
  hint?: string;
}

export interface ChoiceExercise extends ExerciseBase {
  type: 'choice';
  question: string;
  options: string[];
  answer: number;
}

export interface FillBlankExercise extends ExerciseBase {
  type: 'fill-blank';
  sentence: string; // contiene "___"
  options?: string[]; // si hay opciones, es selección; si no, texto libre
  accepted: string[]; // respuestas válidas (minúsculas normalizadas)
  answerIndex?: number; // índice correcto cuando hay opciones
}

export interface OrderWordsExercise extends ExerciseBase {
  type: 'order-words';
  words: string[]; // desordenadas
  answer: string; // oración correcta (unida con espacios)
}

export interface MatchPairsExercise extends ExerciseBase {
  type: 'match-pairs';
  pairs: { left: string; right: string }[];
}

export interface ImageMatchExercise extends ExerciseBase {
  type: 'image-match';
  word: string; // palabra en idioma destino
  images: string[]; // emojis opciones
  answer: number; // índice del emoji correcto
}

export interface ErrorSpotExercise extends ExerciseBase {
  type: 'error-spot';
  sentence: string; // oración con un error (se muestra por palabras)
  errorIndex: number; // índice de la palabra incorrecta
  correction: string; // palabra correcta
}

export interface ListeningExercise extends ExerciseBase {
  type: 'listening';
  audioText: string; // texto que se lee en voz alta (idioma destino)
  options: string[];
  answer: number;
  translation?: string;
}

export interface ReadingExercise extends ExerciseBase {
  type: 'reading';
  passage: string;
  question: string;
  options: string[];
  answer: number;
}

export interface ConversationStep {
  speaker: 'tutor' | 'user';
  text?: string; // lo que dice el tutor
  options?: { text: string; correct: boolean }[]; // opciones del usuario
}

export interface ConversationExercise extends ExerciseBase {
  type: 'conversation';
  steps: ConversationStep[];
}

export interface DictationExercise extends ExerciseBase {
  type: 'dictation';
  audioText: string;
  accepted: string[];
}

export interface VerbTenseExercise extends ExerciseBase {
  type: 'verb-tense';
  sentence: string; // con el verbo marcado entre ** **
  options: string[]; // nombres de tiempos verbales
  answer: number;
}

export interface DialogueExercise extends ExerciseBase {
  type: 'dialogue';
  lines: { speaker: string; text: string | null }[]; // null = hueco a completar
  missingIndex: number;
  options: string[];
  answer: number;
}

export type Exercise =
  | TranslateExercise
  | ChoiceExercise
  | FillBlankExercise
  | OrderWordsExercise
  | MatchPairsExercise
  | ImageMatchExercise
  | ErrorSpotExercise
  | ListeningExercise
  | ReadingExercise
  | ConversationExercise
  | DictationExercise
  | VerbTenseExercise
  | DialogueExercise;

// ---------- Curso / contenido ----------

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string; // emoji
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface LevelContent {
  level: string; // "A1"
  label: string; // descripción del nivel
  units: Unit[];
}

export interface CourseContent {
  courseId: string;
  levels: LevelContent[];
}

// ---------- Progreso del usuario ----------

export type VocabState = 'new' | 'learning' | 'progressing' | 'mastered' | 'needs-review';

export interface VocabProgress {
  word: string;
  translation: string;
  state: VocabState;
  correct: number;
  errors: number;
  repetitions: number;
  lastPracticed: string; // ISO
  nextReview: string; // ISO
  ease: number;
  intervalDays: number;
}

export interface CourseProgress {
  courseId: string;
  level: string; // nivel MCER actual declarado
  completedLessons: string[];
  unlockedLessons: string[];
  completedUnits: string[];
  vocabulary: Record<string, VocabProgress>; // clave: palabra en destino (minúsculas)
  totals: {
    exercises: number;
    correct: number;
    xp: number;
    lessons: number;
    units: number;
    seconds: number;
    skills: Record<string, number>; // ejercicios por etiqueta de habilidad
  };
  lastSession: { lessonId: string; exerciseIndex: number } | null;
  startedAt: string;
}

export interface SessionRecord {
  id?: number;
  date: string; // ISO (día local)
  courseId: string;
  lessonId: string | null;
  xp: number;
  correct: number;
  total: number;
  seconds: number;
}

export type ThemePref = 'light' | 'dark' | 'system';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string; // emoji
  uiLanguage: UILang;
  createdAt: string;
  goal: string; // clave de objetivo de aprendizaje
  dailyMinutes: number;
  dailyXpGoal: number;
  preferences: {
    hearts: boolean;
    sound: boolean;
    reduceMotion: boolean;
    theme: ThemePref;
  };
  courses: Record<string, CourseProgress>; // por courseId
  activeCourseId: string | null;
  xp: number;
  coins: number;
  dailyXp: Record<string, number>; // "YYYY-MM-DD" → xp
  lastActiveDate: string | null; // "YYYY-MM-DD" local
  streak: number;
  bestStreak: number;
  badges: string[];
}
