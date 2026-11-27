// Turns course content into the list of exercises for one sitting.
import { dict, lessons, allSentences, spokenText, TONES, TONE_SETS } from './course.js';
import { S } from './store.js';
import { shuffle, sample, pick } from './ui.js';

const realWords = [...dict.values()].filter((w) => !w.helper);

// ---------- English word tiles ----------

const enTokens = (en) => en.replace(/[?!.,]/g, '').split(/\s+/);

// Words that keep their capital letter on a tile: anything seen capitalised mid-sentence.
const PROPER = new Set(['I']);
for (const s of allSentences) for (const t of enTokens(s.en).slice(1)) if (/^[A-Z]/.test(t)) PROPER.add(t);

const tileCase = (t) => (PROPER.has(t) ? t : t.toLowerCase());
export const normalize = (en) => en.toLowerCase().replace(/[?!.,]/g, '').replace(/\s+/g, ' ').trim();

/** Every English answer we accept for a sentence. 佢 is "he" or "she", so both count. */
export function acceptedEnglish(s) {
  const out = new Set();
  for (const en of [s.en, ...s.alts]) {
    const n = normalize(en);
    out.add(n);
    if (s.tokens.includes('佢')) {
      out.add(n.replace(/\bhe\b/g, 'she').replace(/\bhim\b/g, 'her'));
      out.add(n.replace(/\bshe\b/g, 'he'));
    }
  }
  return out;
}

// ---------- choosing wrong answers ----------

/** Words up to and including this lesson, nearest first. */
function nearbyWords(lesson) {
  const upto = lesson ? lesson.index : lessons.length;
  const earlier = realWords.filter((w) => w.lesson.index <= upto);
  const sameLesson = lesson ? shuffle(lesson.words) : [];
  const sameUnit = lesson ? shuffle(earlier.filter((w) => w.lesson.unit === lesson.unit)) : [];
  const pool = [...new Set([...sameLesson, ...sameUnit, ...shuffle(earlier)])];
  // The very first lesson has only its own words to draw on.
  return pool.length >= 4 ? pool : [...new Set([...pool, ...realWords.slice(0, 8)])];
}

function distractors(target, n, lesson) {
  const out = [];
  for (const w of nearbyWords(lesson || target.lesson)) {
    if (w.zh === target.zh || w.en === target.en || out.some((o) => o.en === w.en)) continue;
    out.push(w);
    if (out.length === n) break;
  }
  return out;
}

// ---------- single exercises ----------

const wordOption = (w) => ({ id: w.zh, zh: w.zh, jp: w.jp });
const meaningOption = (w) => ({ id: w.zh, text: w.en });

/** See the word, choose what it means. */
function xMeaning(w, lesson, isNew = false) {
  return {
    type: 'choice',
    key: `w:${w.zh}`,
    word: w.zh,
    isNew,
    prompt: isNew ? 'New word' : 'What does this mean?',
    show: { zh: w.zh, jp: w.jp },
    speak: w.zh,
    layout: 'list',
    options: shuffle([w, ...distractors(w, 2, lesson)]).map(meaningOption),
    answer: w.zh,
    reveal: { zh: w.zh, jp: w.jp, en: w.en },
  };
}

/** See the English, choose the Cantonese. */
function xPick(w, lesson) {
  return {
    type: 'choice',
    key: `w:${w.zh}`,
    word: w.zh,
    prompt: `Which one means “${w.en}”?`,
    layout: 'grid',
    speakOnSelect: true,
    options: shuffle([w, ...distractors(w, 3, lesson)]).map(wordOption),
    answer: w.zh,
    reveal: { zh: w.zh, jp: w.jp, en: w.en },
  };
}

/** Hear the word, choose what it means. */
function xListen(w, lesson) {
  return {
    type: 'choice',
    key: `w:${w.zh}`,
    word: w.zh,
    prompt: 'What do you hear?',
    listen: true,
    speak: w.zh,
    layout: 'list',
    options: shuffle([w, ...distractors(w, 3, lesson)]).map(meaningOption),
    answer: w.zh,
    reveal: { zh: w.zh, jp: w.jp, en: w.en },
  };
}

/** Hear the word, choose its characters. Jyutping stays hidden so the ear does the work. */
function xListenPick(w, lesson) {
  return {
    type: 'choice',
    key: `w:${w.zh}`,
    word: w.zh,
    prompt: 'Tap what you hear',
    listen: true,
    speak: w.zh,
    layout: 'grid',
    hideJp: true,
    options: shuffle([w, ...distractors(w, 3, lesson)]).map(wordOption),
    answer: w.zh,
    reveal: { zh: w.zh, jp: w.jp, en: w.en },
  };
}

function xMatch(words) {
  return { type: 'match', pairs: words.map((w) => ({ zh: w.zh, jp: w.jp, en: w.en })) };
}

const sentenceReveal = (s) => ({ tokens: s.tokens, en: s.en });

/** Read (and hear) Cantonese, build the English. */
function xBuildEn(s) {
  const answer = enTokens(s.en).map((t, i) => (i === 0 ? tileCase(t) : t));
  const used = new Set(answer.map((t) => t.toLowerCase()));
  const others = shuffle(s.lesson.unit.sentences.filter((o) => o !== s).flatMap((o) => enTokens(o.en)).map(tileCase));
  const extra = [];
  for (const t of others) {
    if (used.has(t.toLowerCase())) continue;
    used.add(t.toLowerCase());
    extra.push(t);
    if (extra.length === Math.min(4, Math.max(2, 9 - answer.length))) break;
  }
  return {
    type: 'build',
    dir: 'en',
    key: `s:${s.id}`,
    sentence: s,
    prompt: 'Write this in English',
    speak: spokenText(s),
    bank: shuffle([...answer, ...extra]).map((text, i) => ({ i, text })),
    reveal: sentenceReveal(s),
  };
}

function zhBank(s, extraCount) {
  const used = new Set(s.tokens);
  const extra = [];
  for (const w of nearbyWords(s.lesson)) {
    // Skip anything that could slot in and still spell the right sentence.
    if (used.has(w.zh) || s.zh.includes(w.zh)) continue;
    used.add(w.zh);
    extra.push(w.zh);
    if (extra.length === extraCount) break;
  }
  return shuffle([...s.tokens, ...extra]).map((zh, i) => ({ i, zh, jp: dict.get(zh).jp }));
}

/** Read English, build the Cantonese. */
function xBuildZh(s) {
  return {
    type: 'build',
    dir: 'zh',
    key: `s:${s.id}`,
    sentence: s,
    prompt: 'Write this in Cantonese',
    text: s.en,
    bank: zhBank(s, s.tokens.length > 5 ? 2 : 3),
    reveal: sentenceReveal(s),
  };
}

/** Hear a sentence, build it from tiles. */
function xListenBuild(s) {
  return {
    type: 'build',
    dir: 'zh',
    listen: true,
    key: `s:${s.id}`,
    sentence: s,
    prompt: 'Tap what you hear',
    speak: spokenText(s),
    bank: zhBank(s, 2),
    reveal: sentenceReveal(s),
  };
}

/** Choose the word that completes the sentence. */
function xBlank(s) {
  const candidates = s.tokens.map((t, i) => ({ w: dict.get(t), i })).filter((c) => !c.w.helper);
  if (!candidates.length) return xBuildEn(s);
  const fromLesson = candidates.filter((c) => c.w.lesson === s.lesson);
  const { w, i } = pick(fromLesson.length ? fromLesson : candidates);
  const wrong = distractors(w, 7, s.lesson).filter((d) => !s.tokens.includes(d.zh)).slice(0, 3);
  return {
    type: 'choice',
    key: `s:${s.id}`,
    word: w.zh,
    prompt: 'Fill in the blank',
    blank: { sentence: s, index: i },
    layout: 'grid',
    speakOnSelect: true,
    options: shuffle([w, ...wrong]).map(wordOption),
    answer: w.zh,
    reveal: sentenceReveal(s),
    speakAfter: spokenText(s),
  };
}

/** Hear a syllable, choose its tone. */
function xTone() {
  const set = pick(TONE_SETS);
  const n = 1 + Math.floor(Math.random() * 6);
  return {
    type: 'choice',
    prompt: 'Which tone is this?',
    listen: true,
    speak: set.chars[n - 1],
    layout: 'tones',
    options: TONES.map((t) => ({ id: String(t.n), tone: t })),
    answer: String(n),
    reveal: { zh: set.chars[n - 1], jp: `${set.base}${n}`, en: `Tone ${n}: ${TONES[n - 1].name.toLowerCase()}` },
  };
}

// ---------- whole sessions ----------

const sentenceMakers = [xBuildEn, xBuildZh, xBlank, xListenBuild];
const wordMakers = [xPick, xListen, xMeaning, xListenPick];

/** Never show the same card twice in a row. */
function spread(items) {
  const out = [...items];
  for (let i = 1; i < out.length; i++) {
    if (out[i].key && out[i].key === out[i - 1].key) {
      const j = out.findIndex((o, k) => k > i && o.key !== out[i].key);
      if (j > 0) [out[i], out[j]] = [out[j], out[i]];
    }
  }
  return out;
}

function padForMatch(words, lesson) {
  const out = [...words];
  for (const w of nearbyWords(lesson)) {
    if (out.length >= 4) break;
    if (!out.some((o) => o.zh === w.zh || o.en === w.en)) out.push(w);
  }
  return sample(out, Math.min(5, out.length));
}

function firstTime(lesson) {
  const items = [];
  // Meet each word, with a quick recall of earlier ones mixed in.
  lesson.words.forEach((w, i) => {
    items.push(xMeaning(w, lesson, true));
    if (i % 2 === 1) items.push((i % 4 === 1 ? xPick : xListen)(lesson.words[i - 1], lesson));
  });
  items.push(xMatch(padForMatch(lesson.words, lesson)));

  const sentences = lesson.sentences.slice(0, 5);
  if (sentences.length) {
    // The first sentence is always read-and-translate, so the pattern is seen before it is produced.
    sentences.forEach((s, i) => items.push((i === 0 ? xBuildEn : sentenceMakers[i % sentenceMakers.length])(s)));
    const again = sample(lesson.words, 2);
    items.push(xListenPick(again[0], lesson));
    if (again[1]) items.push(xPick(again[1], lesson));
  } else {
    // Word-only lessons get a second and third pass in different forms.
    for (const w of sample(lesson.words, 4)) items.push(xListenPick(w, lesson));
    for (const w of sample(lesson.words, 3)) items.push(xPick(w, lesson));
  }
  return items;
}

function mixed(words, sentences, lesson) {
  const items = [];
  const order = shuffle(words);
  order.forEach((w, i) => items.push(wordMakers[i % wordMakers.length](w, lesson)));
  shuffle(sentences).forEach((s, i) => items.push(sentenceMakers[i % sentenceMakers.length](s)));
  // Short sets get a second look at each word in a different form.
  if (items.length < 10) order.forEach((w, i) => items.push(wordMakers[(i + 2) % wordMakers.length](w, lesson)));
  const out = spread(shuffle(items));
  if (words.length >= 4) out.splice(Math.floor(out.length / 2), 0, xMatch(sample(uniqueByMeaning(words), 5)));
  return out;
}

function uniqueByMeaning(words) {
  const seen = new Set();
  return words.filter((w) => !seen.has(w.en) && seen.add(w.en));
}

export function lessonSession(lesson) {
  const repeat = !!S.done[lesson.id];
  if (lesson.review) {
    return {
      kind: 'lesson',
      lesson,
      title: `${lesson.unit.title} review`,
      items: mixed(sample(lesson.words, 7), sample(lesson.sentences, 8), lesson),
      xp: repeat ? 10 : 20,
      coins: repeat ? 0 : 10,
      usesHearts: true,
    };
  }
  return {
    kind: 'lesson',
    lesson,
    title: lesson.title,
    items: repeat ? mixed(lesson.words, sample(lesson.sentences, 5), lesson) : firstTime(lesson),
    xp: repeat ? 5 : 10,
    coins: repeat ? 0 : 5,
    usesHearts: true,
  };
}

const finishedLessons = () => lessons.filter((l) => !l.review && S.done[l.id]);

/** Words you have met, the ones most in need of review first. */
function dueWords(n) {
  return Object.entries(S.words)
    .filter(([zh]) => dict.has(zh) && !dict.get(zh).helper)
    .sort((a, b) => a[1].due - b[1].due)
    .slice(0, n)
    .map(([zh]) => dict.get(zh));
}

export function practiceSession(kind) {
  const done = finishedLessons();
  const sentences = done.flatMap((l) => l.sentences);
  const base = { kind: 'practice', usesHearts: false, coins: 0, xp: 10 };

  if (kind === 'tones') {
    return { ...base, title: 'Tone trainer', xp: 5, items: Array.from({ length: 10 }, xTone) };
  }
  if (kind === 'listen') {
    const items = [
      ...dueWords(12).slice(0, 6).map((w, i) => (i % 2 ? xListen : xListenPick)(w)),
      ...sample(sentences, 6).map(xListenBuild),
    ];
    return { ...base, title: 'Listening practice', items: spread(shuffle(items)) };
  }
  if (kind === 'mistakes') {
    const items = [];
    for (const key of S.mistakes.slice(-12)) {
      const id = key.slice(2);
      if (key[0] === 'w' && dict.has(id)) items.push(pick([xPick, xListen, xMeaning])(dict.get(id)));
      const s = key[0] === 's' && allSentences.find((x) => x.id === id);
      if (s) items.push(pick([xBuildEn, xBuildZh])(s));
    }
    return { ...base, title: 'Fix your mistakes', items: shuffle(items) };
  }
  return { ...base, title: 'Daily review', items: mixed(dueWords(8), sample(sentences, 6)) };
}

export const canPractice = () => finishedLessons().length > 0;
