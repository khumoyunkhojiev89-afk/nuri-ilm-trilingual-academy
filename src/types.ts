export type Level = 'A0' | 'A1' | 'A2' | 'B1';

/** Shared card for English and Russian vocabulary. */
export interface WordCard {
  id: string;            // unique, e.g. "en-001", "ru-001"
  deck: string;          // Deck.id
  term: string;          // English word, or Russian word WITH stress mark (молоко́)
  uz: string;            // Uzbek meaning (Lotin)
  phon: string;          // Uzbek-Lotin phonetic guide, e.g. "epl"
  example: string;       // example sentence in target language
  exampleUz: string;     // Uzbek translation of the example
}

export interface Deck {
  id: string;
  title: string;         // Uzbek (Lotin)
  emoji: string;
  level?: Level;         // English and Russian decks, in teaching order
}

export interface DialogueLine {
  speaker: string;
  text: string;          // target language (Russian with stress marks)
  uz: string;
  phon: string;          // Uzbek-Lotin phonetic guide
}

export interface Dialogue {
  id: string;
  title: string;         // Uzbek (Lotin)
  emoji: string;
  lines: DialogueLine[];
}

/** Interactive sentence builder: user orders `answer` tiles (shuffled, plus `extra` distractors). */
export interface BuilderTask {
  uz: string;            // prompt in Uzbek
  answer: string[];      // correct tile order
  extra?: string[];      // distractor tiles
}

export interface GrammarLesson {
  id: string;
  title: string;         // Uzbek (Lotin)
  level: Level;
  body: string[];        // paragraphs of Uzbek (Lotin) explanation
  examples: { src: string; uz: string }[];
  builders: BuilderTask[];
}

export interface PathStep {
  level: Level;
  title: string;         // Uzbek
  goals: string[];       // Uzbek bullet points
}

/** Russian pronunciation trainer entry. */
export interface SoundDrill {
  letter: string;        // e.g. "ы"
  title: string;         // Uzbek
  tip: string;           // Uzbek explanation for Uzbek speakers
  words: { ru: string; uz: string; phon: string }[]; // ru has stress mark
}

export interface CyrLetter {
  upper: string;
  lower: string;
  name: string;          // Uzbek-Lotin reading of letter name
  sound: string;         // Uzbek approx sound
  example: string;       // word with stress
  exampleUz: string;
}

// ---------- Arabic ----------
export interface ArabicLetter {
  char: string;          // isolated form char, e.g. "ب"
  name: string;          // Arabic name written in Lotin e.g. "Ba"
  isolated: string;
  initial: string;
  medial: string;
  final: string;
  joinsNext: boolean;    // false for ا د ذ ر ز و
  sound: string;         // Uzbek-Lotin approximation (e.g. "b")
  makhrajGroup: string;  // e.g. "Halq", "Til", "Lab", "Jaw'f", "Xaysum"
  makhraj: string;       // simple Uzbek explanation of articulation point
}

export interface Harakat {
  id: string;            // fatha, kasra, damma, sukun, shadda, tanwin-fath, tanwin-kasr, tanwin-damm, madd
  name: string;          // Uzbek-Lotin name
  mark: string;          // combining mark(s), e.g. "َ"
  sound: string;         // how it changes sound, Uzbek
  explain: string;       // short Uzbek explanation
}

export type RuleId = 'qalqala' | 'idgham' | 'iqlab' | 'ikhfa' | 'izhar' | 'madd' | 'ghunna';

export interface TajweedSegment {
  t: string;             // Arabic text chunk (with harakat). Concatenation of all t = full ayah text
  rule?: RuleId;         // set when this chunk is the tajweed-relevant part
}
export interface TajweedExample {
  surah: number;
  ayah: number;
  segments: TajweedSegment[];
  uz: string;            // Uzbek explanation of what happens here
}
export interface TajweedRule {
  id: RuleId;
  name: string;          // Uzbek-Lotin e.g. "Qalqala"
  arName: string;        // Arabic name with harakat
  color: string;         // hex, distinct per rule
  summary: string;       // one-sentence Uzbek
  howTo: string[];       // Uzbek steps/paragraphs
  letters: string;       // Arabic letters involved, e.g. "قطب جد"
  examples: TajweedExample[];
}

export interface QuranWord {
  id: string;            // "qw-001"
  deck: string;          // Deck.id
  ar: string;            // with full harakat
  uz: string;
  translit: string;      // Uzbek-Lotin
  root: string;          // e.g. "ك ت ب"
  verse: { surah: number; ayah: number; ar: string; uz: string };
}

export interface SurahWord {
  ar: string;
  uz: string;
  translit: string;
}
export interface SurahAyah {
  n: number;             // real ayah number in surah
  words: SurahWord[];    // words in order; index+1 = word position for word audio
  uz: string;            // full-ayah Uzbek translation
}
export interface Surah {
  id: number;            // real surah number
  nameAr: string;
  nameUz: string;
  meaning: string;       // Uzbek meaning of name
  intro: string;         // 1-2 sentence Uzbek intro
  ayahs: SurahAyah[];
}

// ---------- Persistence ----------
export interface SrsCard {
  id: string;
  track: 'en' | 'ru' | 'ar';
  ease: number;
  interval: number;      // days
  reps: number;
  due: number;           // epoch ms
  at?: string;           // day it was added, YYYY-MM-DD
}
export interface AppState {
  xp: number;
  streak: number;
  lastActive: string;    // YYYY-MM-DD
  todayXp: number;
  todayDate: string;
  dailyGoal: number;
  mastered: string[];    // card ids
  srs: Record<string, SrsCard>;
  tajweed: string[];     // completed rule ids
  bookmarks: string[];
  cyr: boolean;          // show Uzbek explanations in Cyrillic
  recitationSpeed: number;
  level: { en?: string; ru?: string };
  miss: Record<string, number>; // card id -> wrong answers not yet corrected
  exams: { track: string; level: string; score: number; date: string }[];
  read: string[];        // finished texts and lessons
  done: { d: string; ids: string[]; n?: number }; // parts of today's plan that are finished; n = cards reviewed today
  newDay: string; // last day the daily new words were added
  focus: string;         // language that gets the daily story: 'en', 'ru' or '' = in turns
  step: Record<string, number>;  // episode id -> steps finished
  notes: Record<string, string>; // episode id -> what she wrote
  mins: Record<string, number>;  // track -> minutes of films, books and talks outside the app
  speed: import('./lib/speed').SpeedLog[]; // timed readings of Arabic, oldest first
  rl: Partial<import('./lib/levels').ReadPlace>; // her place in the eight reading levels
  hear: boolean;         // speech recognition is allowed: it may send her voice to Google or Apple
  hifz: Record<string, SrsCard>; // ayahs known by heart, "surah:ayah" -> when to recite it again
  own: { id: string; track: 'en' | 'ru' | 'ar'; term: string; uz: string }[]; // words she met outside the app
}
