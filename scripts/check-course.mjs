// Checks the course for words used before they are taught, misspelt Jyutping and
// broken explainer examples, and prints its size.
import { units, dict, allSentences } from '../public/js/course.js';
import { parseSyllable } from '../public/js/jyutping.js';

let problems = 0;
for (const w of dict.values()) {
  for (const syl of w.jp.split(' ')) {
    if (!parseSyllable(syl)) {
      console.log(`${w.zh}: "${syl}" is not a Jyutping syllable`);
      problems++;
    }
  }
}
const taught = new Set();
for (const unit of units) {
  for (const lesson of unit.lessons) {
    if (lesson.review) continue;
    for (const w of lesson.words) taught.add(w.zh);
    for (const s of lesson.sentences) {
      for (const t of s.tokens) {
        const w = dict.get(t);
        if (!w) {
          console.log(`${lesson.id} "${s.zh}": ${t} is not defined anywhere`);
          problems++;
        } else if (!w.helper && !taught.has(t)) {
          console.log(`${lesson.id} "${s.zh}": ${t} is used before it is taught (${w.lesson.id})`);
          problems++;
        }
      }
    }
    for (const note of lesson.notes) {
      for (const ex of note.examples) {
        if (ex !== 'tones' && !dict.has(ex)) {
          console.log(`${lesson.id} note "${note.title}": example ${ex} is not defined anywhere`);
          problems++;
        }
      }
    }
    if (lesson.words.length < 4 && !lesson.drill) {
      console.log(`${lesson.id} "${lesson.title}" has fewer than 4 words`);
      problems++;
    }
  }
}

const seen = new Map();
for (const s of allSentences) {
  if (seen.has(s.id)) {
    console.log(`Sentence "${s.zh}" appears in both ${seen.get(s.id)} and ${s.lesson.id}`);
    problems++;
  }
  seen.set(s.id, s.lesson.id);
}

const words = [...dict.values()].filter((w) => !w.helper).length;
console.log(`\n${units.length} units, ${units.reduce((n, u) => n + u.lessons.length, 0)} lessons, ${words} words, ${allSentences.length} sentences.`);
console.log(problems ? `${problems} problem(s) to fix.` : 'No problems found.');
process.exit(problems ? 1 : 0);
