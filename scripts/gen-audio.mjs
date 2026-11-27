// Records a Cantonese audio clip for every word and sentence in the course.
// macOS only: uses the built-in "Sinji" Hong Kong voice. Existing clips are kept,
// so after adding course content this only records what is new.
//
// The clips are for your own use. Apple's macOS licence allows its system voices for
// personal, non-commercial projects and does not allow publishing or redistributing
// recordings of them, which is why public/audio/ is not part of this repository.
//   node scripts/gen-audio.mjs          record missing clips
//   node scripts/gen-audio.mjs --force  record everything again
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { allSpokenTexts, audioPath } from '../public/js/course.js';

const run = promisify(execFile);
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const VOICE = process.env.VOICE || 'Sinji';
const force = process.argv.includes('--force');

if (process.platform !== 'darwin') {
  console.error('Audio recording needs macOS (it uses the built-in Cantonese voice).');
  process.exit(1);
}

fs.mkdirSync(path.join(PUBLIC, 'audio'), { recursive: true });
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cantolingo-'));

const texts = allSpokenTexts();
const wanted = new Set(texts.map((t) => path.basename(audioPath(t))));
const todo = texts.filter((t) => force || !fs.existsSync(path.join(PUBLIC, audioPath(t))));
console.log(`${texts.length} clips in the course, ${todo.length} to record.`);

let done = 0;
let failed = 0;
async function record(text, i) {
  const out = path.join(PUBLIC, audioPath(text));
  const aiff = path.join(tmpDir, `${i}.aiff`);
  try {
    await run('say', ['-v', VOICE, '-o', aiff, text]);
    await run('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', '-c', '1', aiff, out]);
  } catch (err) {
    failed++;
    console.error(`Could not record "${text}": ${err.message.split('\n')[0]}`);
  } finally {
    fs.rmSync(aiff, { force: true });
    if (++done % 50 === 0) console.log(`${done}/${todo.length}`);
  }
}

let next = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (next < todo.length) {
      const i = next++;
      await record(todo[i], i);
    }
  }),
);
fs.rmSync(tmpDir, { recursive: true, force: true });

// Remove clips for text that is no longer in the course.
let removed = 0;
for (const file of fs.readdirSync(path.join(PUBLIC, 'audio'))) {
  if (file.endsWith('.m4a') && !wanted.has(file)) {
    fs.rmSync(path.join(PUBLIC, 'audio', file));
    removed++;
  }
}

console.log(`Done. ${todo.length - failed} recorded, ${failed} failed, ${removed} old clips removed.`);
process.exit(failed ? 1 : 0);
