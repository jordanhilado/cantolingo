import { COURSE_TEXT } from './course-data.js';
import { soundsLike } from './jyutping.js';

/** Every word and helper, keyed by its characters. */
export const dict = new Map();
/** Units in order. Each has lessons, and the last lesson of each unit is its review. */
export const units = [];
/** All lessons (including reviews) in path order. */
export const lessons = [];
/** Lessons keyed by id, e.g. "3.2" or "3.r". */
export const lessonById = new Map();
/** Every sentence in the course. */
export const allSentences = [];

function parse(text) {
  let unit = null;
  let lesson = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('@ ')) {
      addWord(line.slice(2), null, true);
    } else if (line.startsWith('## ')) {
      lesson = {
        id: `${unit.n}.${unit.lessons.length + 1}`,
        n: unit.lessons.length + 1,
        title: line.slice(3).trim(),
        unit,
        words: [],
        sentences: [],
        notes: [],
        drill: null,
        review: false,
      };
      unit.lessons.push(lesson);
    } else if (line.startsWith('# ')) {
      const [title, desc = ''] = line.slice(2).split('|').map((s) => s.trim());
      unit = { n: units.length + 1, title, desc, tips: [], lessons: [] };
      units.push(unit);
      lesson = null;
    } else if (line.startsWith('! ')) {
      unit.tips.push(line.slice(2).trim());
    } else if (line.startsWith('~ ')) {
      const [title, text = '', examples = ''] = line.slice(2).split('|').map((s) => s.trim());
      // `at` is how many of the lesson's words come before this screen.
      lesson.notes.push({ title, text, examples: examples ? examples.split(/\s+/) : [], at: lesson.words.length });
    } else if (line.startsWith('* ')) {
      lesson.drill = line.slice(2).trim();
    } else if (line.startsWith('> ')) {
      const cut = line.indexOf(' = ');
      const tokens = line.slice(2, cut).trim().split(/\s+/);
      const [en, ...alts] = line.slice(cut + 3).split('|').map((s) => s.trim());
      const sentence = { id: tokens.join(''), tokens, zh: tokens.join(''), en, alts, lesson };
      lesson.sentences.push(sentence);
      allSentences.push(sentence);
    } else {
      lesson.words.push(addWord(line, lesson, false));
    }
  }

  for (const u of units) {
    u.words = u.lessons.flatMap((l) => l.words);
    u.sentences = u.lessons.flatMap((l) => l.sentences);
    u.lessons.push({
      id: `${u.n}.r`,
      n: u.lessons.length + 1,
      title: 'Unit review',
      unit: u,
      words: u.words,
      sentences: u.sentences,
      notes: [],
      drill: u.lessons.find((l) => l.drill)?.drill || null,
      review: true,
    });
    for (const l of u.lessons) {
      l.index = lessons.length;
      lessons.push(l);
      lessonById.set(l.id, l);
    }
  }
}

function addWord(line, lesson, helper) {
  const cut = line.indexOf(' = ');
  const [zh, ...syllables] = line.slice(0, cut).trim().split(/\s+/);
  const [en, parts = ''] = line.slice(cut + 3).split(' ; ').map((s) => s.trim());
  const jp = syllables.join(' ');
  const word = { zh, jp, say: soundsLike(jp), en, parts, lesson, helper };
  if (dict.has(zh)) throw new Error(`Course data defines ${zh} twice`);
  dict.set(zh, word);
  return word;
}

parse(COURSE_TEXT);

export const word = (zh) => dict.get(zh);

/** Jyutping for a whole sentence. */
export const sentenceJp = (s) => s.tokens.map((t) => dict.get(t)?.jp || '?').join(' ');

/** What the voice should read, with a question mark so questions get the right melody. */
export const spokenText = (s) => s.zh + (s.en.endsWith('?') ? '？' : '');

/** Audio clip path for any piece of Cantonese text. Mirrors scripts/gen-audio.mjs. */
export function audioPath(text) {
  const name = [...text.replace(/[？?！!，,。.\s]/g, '')].map((c) => c.codePointAt(0).toString(16)).join('-');
  return `audio/${name}.m4a`;
}

/** The six tones, each with example syllables that differ only by tone. */
export const TONES = [
  { n: 1, name: 'High level', shape: [5, 5] },
  { n: 2, name: 'High rising', shape: [3, 5] },
  { n: 3, name: 'Mid level', shape: [3, 3] },
  { n: 4, name: 'Low falling', shape: [2, 1] },
  { n: 5, name: 'Low rising', shape: [2, 3] },
  { n: 6, name: 'Low level', shape: [2, 2] },
];
export const TONE_SETS = [
  { base: 'si', chars: ['詩', '史', '試', '時', '市', '事'] },
  { base: 'fan', chars: ['分', '粉', '訓', '墳', '憤', '份'] },
  { base: 'ji', chars: ['衣', '椅', '意', '兒', '耳', '二'] },
  { base: 'fu', chars: ['夫', '苦', '富', '扶', '婦', '父'] },
  { base: 'se', chars: ['些', '寫', '瀉', '蛇', '社', '射'] },
];

/** Everything that needs an audio clip. */
export function allSpokenTexts() {
  const out = new Set();
  for (const w of dict.values()) out.add(w.zh);
  for (const s of allSentences) out.add(spokenText(s));
  for (const set of TONE_SETS) for (const c of set.chars) out.add(c);
  return [...out];
}
