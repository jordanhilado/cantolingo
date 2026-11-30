// Runs one sitting: shows each exercise, checks answers, and wraps up with XP and streak.
import { S, save, loseHeart, hasHearts, gainHearts, earn, wordResult, noteMistake, nextHeartIn, MAX_HEARTS, PRICE } from './store.js';
import { speak, sfx, stopSpeech } from './audio.js';
import { dict, spokenText, TONES, TONE_SETS } from './course.js';
import { acceptedEnglish, normalize, canPractice, practiceSession } from './exercises.js';
import { $, $$, esc, icons, bun, zhHtml, shuffle, toneGlyph } from './ui.js';

let run = null;
// Screens that teach rather than ask: they are never right or wrong.
const isLesson = (ex) => ex.type === 'teach' || ex.type === 'note';
const root = () => document.getElementById('overlay');

export const inSession = () => !!run;
// Open the app with ?debug to inspect the running session from the console.
if (location.search.includes('debug')) window.__session = () => run;

export function startSession(session, onClose) {
  if (!session.items.length) return;
  run = {
    session,
    queue: [...session.items],
    total: session.items.length,
    questions: session.items.filter((ex) => !isLesson(ex)).length,
    solved: 0,
    wrong: 0,
    firstTry: 0,
    startedAt: Date.now(),
    onClose,
    ex: null,
    ui: null,
    checked: false,
  };
  const el = root();
  el.hidden = false;
  el.className = 'overlay lesson';
  el.innerHTML = `
    <header class="l-top">
      <button class="icon-btn" data-act="quit" aria-label="Leave">${icons.close}</button>
      <div class="bar" role="progressbar" aria-label="Lesson progress"><i></i></div>
      ${session.usesHearts ? `<span class="l-hearts">${icons.heart}<b></b></span>` : ''}
    </header>
    <main class="l-body"></main>
    <footer class="l-foot"><button class="btn primary" data-act="check" disabled>Check</button></footer>
    <div class="feedback" hidden></div>
    <div class="l-sheet" hidden></div>`;
  paintHearts();
  nextExercise();
}

function paintHearts() {
  const b = $('.l-hearts b', root());
  if (b) b.textContent = S.settings.unlimited ? '∞' : S.hearts;
}

function paintBar() {
  $('.bar i', root()).style.width = `${Math.max(4, (run.solved / run.total) * 100)}%`;
}

// ---------- rendering ----------

function nextExercise() {
  if (!run.queue.length) return finish();
  const ex = (run.ex = run.queue.shift());
  run.ui = { sel: null, picked: [], open: null, left: 0 };
  run.checked = false;
  if (ex.retry && ex.options) ex.options = shuffle(ex.options);

  const el = root();
  const body = $('.l-body', el);
  $('.feedback', el).hidden = true;
  el.classList.remove('is-checked');
  const foot = $('.l-foot', el);
  foot.hidden = ex.type === 'match';
  const btn = $('[data-act="check"]', el);
  btn.disabled = !isLesson(ex);
  btn.textContent = isLesson(ex) ? 'Continue' : 'Check';
  paintBar();

  body.className = `l-body x-${ex.type}`;
  const html = { choice: choiceHtml, build: buildHtml, match: matchHtml, teach: teachHtml, note: noteHtml }[ex.type];
  body.innerHTML = html(ex);
  body.scrollTop = 0;
  if (ex.speak) speak(ex.speak);
}

const promptHtml = (ex) => `<h1 class="prompt">${esc(ex.prompt)}</h1>`;

const sayLine = (w) => `<p class="say-line">Sounds like <b>${esc(w.say)}</b></p>`;

function teachHtml(ex) {
  const w = ex.show;
  return `<h1 class="prompt"><span class="new-badge">New word</span></h1>
    <button class="say-card" data-act="say">${icons.speaker}${zhHtml(w.zh, w.jp, 'big')}</button>
    <div class="teach">
      <p class="t-en">${esc(w.en)}</p>
      ${sayLine(w)}
      ${w.parts ? `<p class="t-parts">${esc(w.parts)}</p>` : ''}
    </div>
    <p class="t-hint">Tap the card to hear it again. Say it out loud.</p>`;
}

function noteHtml(ex) {
  const { title, text, examples } = ex.note;
  let extra = '';
  if (examples.includes('tones')) {
    const set = TONE_SETS[0];
    extra = `<div class="tone-grid">${TONES.map(
      (t) => `<button class="tone-card" data-act="say-text" data-text="${set.chars[t.n - 1]}">
        ${toneGlyph(t.shape)}<span class="hz">${set.chars[t.n - 1]}</span><b>${set.base}${t.n}</b><small>${esc(t.name)}</small></button>`,
    ).join('')}</div>`;
  } else if (examples.length) {
    extra = `<div class="note-ex">${examples
      .map((zh) => {
        const w = dict.get(zh);
        return `<button class="ex-chip" data-act="say-text" data-text="${esc(zh)}">${icons.speaker}${zhHtml(zh, w.jp)}<span class="ex-say">${esc(w.say)}</span></button>`;
      })
      .join('')}</div>`;
  }
  return `<div class="note-card">
      <p class="note-kicker">${icons.book}<span>How it works</span></p>
      <h1 class="prompt">${esc(title)}</h1>
      <p class="note-text">${esc(text)}</p>
    </div>${extra}`;
}

const listenHtml = () => `
  <div class="listen">
    <button class="say-big" data-act="say" aria-label="Play audio">${icons.speaker}</button>
    <button class="say-slow" data-act="say-slow">Slow</button>
  </div>`;

function optionHtml(ex, o) {
  if (o.spell) return `<button class="opt spell" data-id="${esc(o.id)}">${esc(o.spell)}</button>`;
  if (o.tone) return `<button class="opt tone" data-id="${o.id}">${toneGlyph(o.tone.shape)}<b>${o.tone.n}</b><small>${esc(o.tone.name)}</small></button>`;
  if (o.zh) return `<button class="opt card" data-id="${esc(o.id)}">${zhHtml(o.zh, o.jp)}</button>`;
  return `<button class="opt" data-id="${esc(o.id)}">${esc(o.text)}</button>`;
}

function choiceHtml(ex) {
  let stimulus = '';
  if (ex.blank) {
    const { sentence, index } = ex.blank;
    stimulus = `<div class="blank-line">${sentence.tokens
      .map((t, i) => (i === index ? '<span class="slot"></span>' : zhHtml(t, dict.get(t).jp)))
      .join('')}</div><p class="gloss">${esc(sentence.en)}</p>`;
  } else if (ex.listen) {
    stimulus = listenHtml();
  } else if (ex.show) {
    stimulus = `<button class="say-card" data-act="say">${icons.speaker}${zhHtml(ex.show.zh, ex.show.jp, 'big')}</button>`;
  }
  return `${promptHtml(ex)}${stimulus}
    <div class="opts ${ex.layout} ${ex.hideJp ? 'no-jp' : ''}">${ex.options.map((o) => optionHtml(ex, o)).join('')}</div>`;
}

function bankTileHtml(ex, t) {
  return `<button class="chip" data-i="${t.i}">${ex.dir === 'zh' ? zhHtml(t.zh, t.jp) : esc(t.text)}</button>`;
}

function buildHtml(ex) {
  const s = ex.sentence;
  let stimulus;
  if (ex.listen) stimulus = listenHtml();
  else if (ex.dir === 'en')
    stimulus = `<div class="source">
      <button class="say-small" data-act="say" aria-label="Play audio">${icons.speaker}</button>
      <div class="src-tokens">${s.tokens.map((t) => `<button class="tok" data-tok="${esc(t)}">${zhHtml(t, dict.get(t).jp)}</button>`).join('')}</div>
    </div>`;
  else stimulus = `<p class="source-en">${esc(ex.text)}</p>`;
  return `${promptHtml(ex)}${stimulus}
    <div class="answer-line ${ex.dir} ${ex.hideJp ? 'no-jp' : ''}" data-empty="Tap the tiles to build your answer"></div>
    <div class="bank ${ex.dir} ${ex.hideJp ? 'no-jp' : ''}">${ex.bank.map((t) => `<span class="cell">${bankTileHtml(ex, t)}</span>`).join('')}</div>`;
}

function matchHtml(ex) {
  const left = shuffle(ex.pairs);
  const right = shuffle(ex.pairs);
  run.ui.left = ex.pairs.length;
  return `<h1 class="prompt">Match the pairs</h1>
    <div class="match">
      <div class="col">${left.map((p) => `<button class="opt card m" data-side="zh" data-id="${esc(p.zh)}">${zhHtml(p.zh, p.jp)}</button>`).join('')}</div>
      <div class="col">${right.map((p) => `<button class="opt m" data-side="en" data-id="${esc(p.zh)}">${esc(p.en)}</button>`).join('')}</div>
    </div>`;
}

function revealHtml(r) {
  if (!r) return '';
  const zh = r.tokens ? r.tokens.map((t) => zhHtml(t, dict.get(t).jp)).join('') : zhHtml(r.zh, r.jp);
  const w = !r.tokens && dict.get(r.zh);
  return `<div class="rv"><div class="rv-zh">${zh}</div><div class="rv-en">${esc(r.en)}</div>${w ? sayLine(w) : ''}</div>`;
}

// ---------- interaction ----------

function onClick(e) {
  if (!run) return;
  const el = root();
  const t = e.target.closest('button');
  if (!t || !el.contains(t)) {
    closeHint();
    return;
  }
  const act = t.dataset.act;
  if (act === 'say') return speak(run.ex.speak);
  if (act === 'say-slow') return speak(run.ex.speak, { slow: true });
  if (act === 'say-text') return speak(t.dataset.text);
  if (act === 'quit') return confirmQuit();
  if (act === 'check') return check();
  if (act === 'next') return afterFeedback();
  if (act === 'sheet-close') return closeSheet();
  if (act === 'leave') return close(false);
  if (act === 'refill') return refill();
  if (act === 'earn-heart') return swapToPractice();
  if (act === 'done-next') return afterComplete();
  if (act === 'streak-next') return close(true);
  if (run.checked) return;

  if (t.classList.contains('tok')) return showHint(t);
  closeHint();
  const ex = run.ex;
  if (ex.type === 'choice' && t.classList.contains('opt')) return selectOption(t);
  if (ex.type === 'match' && t.classList.contains('m')) return selectMatch(t);
  if (ex.type === 'build' && t.classList.contains('chip')) return moveChip(t);
}

function showHint(tok) {
  const zh = tok.dataset.tok;
  const open = run.ui.open === zh;
  closeHint();
  speak(zh);
  if (open) return;
  run.ui.open = zh;
  tok.classList.add('open');
  tok.insertAdjacentHTML('beforeend', `<span class="hint">${esc(dict.get(zh).en)}</span>`);
}

function closeHint() {
  if (!run?.ui?.open) return;
  run.ui.open = null;
  for (const el of $$('.tok.open', root())) {
    el.classList.remove('open');
    $('.hint', el)?.remove();
  }
}

function selectOption(btn) {
  const ex = run.ex;
  sfx('tap');
  for (const o of $$('.opts .opt', root())) o.classList.toggle('sel', o === btn);
  run.ui.sel = btn.dataset.id;
  if (ex.speakOnSelect) speak(btn.dataset.id);
  if (ex.blank) {
    const o = ex.options.find((x) => x.id === btn.dataset.id);
    $('.blank-line .slot', root()).innerHTML = zhHtml(o.zh, o.jp);
    $('.blank-line .slot', root()).classList.add('filled');
  }
  $('[data-act="check"]', root()).disabled = false;
}

function moveChip(chip) {
  const ex = run.ex;
  const line = $('.answer-line', root());
  const i = Number(chip.dataset.i);
  sfx('tap');
  if (chip.parentElement === line) {
    chip.remove();
    run.ui.picked = run.ui.picked.filter((x) => x !== i);
    $(`.bank .chip[data-i="${i}"]`, root()).classList.remove('used');
  } else {
    if (chip.classList.contains('used')) return;
    chip.classList.add('used');
    run.ui.picked.push(i);
    line.insertAdjacentHTML('beforeend', bankTileHtml(ex, ex.bank.find((b) => b.i === i)));
    if (ex.dir === 'zh') speak(ex.bank.find((b) => b.i === i).zh);
  }
  $('[data-act="check"]', root()).disabled = run.ui.picked.length === 0;
}

function selectMatch(btn) {
  if (btn.classList.contains('gone')) return;
  const ui = run.ui;
  const side = btn.dataset.side;
  if (side === 'zh') speak(btn.dataset.id);
  const prev = ui.sel;
  // Tapping within the same column just moves the selection.
  if (!prev || prev.dataset.side === side) {
    prev?.classList.remove('sel');
    ui.sel = prev === btn ? null : btn;
    if (ui.sel) btn.classList.add('sel');
    sfx('tap');
    return;
  }
  ui.sel = null;
  prev.classList.remove('sel');
  if (prev.dataset.id === btn.dataset.id) {
    sfx('pair');
    for (const b of [prev, btn]) b.classList.add('right', 'gone');
    if (--ui.left === 0) setTimeout(() => run && run.ex.type === 'match' && resolve(true), 350);
  } else {
    for (const b of [prev, btn]) {
      b.classList.add('wrong');
      setTimeout(() => b.classList.remove('wrong'), 450);
    }
  }
}

// ---------- checking ----------

function check() {
  const ex = run.ex;
  if (run.checked) return;
  if (isLesson(ex)) {
    run.solved++;
    return nextExercise();
  }
  let ok;
  if (ex.type === 'choice') {
    ok = run.ui.sel === ex.answer;
    for (const o of $$('.opts .opt', root())) {
      if (o.dataset.id === ex.answer) o.classList.add('right');
      else if (o.classList.contains('sel')) o.classList.add('wrong');
    }
  } else {
    const picked = run.ui.picked.map((i) => ex.bank.find((b) => b.i === i));
    ok =
      ex.dir === 'zh'
        ? picked.map((p) => p.zh).join('') === ex.sentence.zh
        : acceptedEnglish(ex.sentence).has(normalize(picked.map((p) => p.text).join(' ')));
    $('.answer-line', root()).classList.add(ok ? 'right' : 'wrong');
  }
  resolve(ok);
}

function resolve(ok) {
  const ex = run.ex;
  const el = root();
  run.checked = true;
  closeHint();
  el.classList.add('is-checked');

  if (ok) {
    run.solved++;
    if (!ex.retry) run.firstTry++;
  } else {
    run.wrong++;
    run.queue.push({ ...ex, retry: true });
    if (run.session.usesHearts) loseHeart();
  }
  if (ex.word) wordResult(ex.word, ok);
  if (ex.key && (!ok || !ex.retry)) noteMistake(ex.key, !ok);
  save();
  paintBar();
  paintHearts();
  if (!ok) $('.l-hearts', el)?.classList.add('hit');
  setTimeout(() => $('.l-hearts', el)?.classList.remove('hit'), 500);

  sfx(ok ? 'ok' : 'bad');
  // Let the answer be heard once more where the exercise itself was silent.
  const after = ex.speakAfter || (ex.type === 'build' && ex.dir === 'zh' && !ex.listen ? spokenText(ex.sentence) : null);
  if (after) setTimeout(() => run && run.ex === ex && speak(after), ok ? 350 : 500);

  const fb = $('.feedback', el);
  fb.className = `feedback ${ok ? 'ok' : 'bad'}`;
  fb.innerHTML = `
    <div class="fb-head"><span class="fb-mark">${ok ? icons.check : icons.close}</span><b>${ok ? 'Correct' : 'Not quite'}</b></div>
    ${ex.type === 'match' ? '' : `${ok ? '' : '<p class="fb-label">Answer</p>'}${revealHtml(ex.reveal)}`}
    <button class="btn ${ok ? 'primary' : 'danger'}" data-act="next">Continue</button>`;
  fb.hidden = false;
}

function afterFeedback() {
  if (!run.checked) return;
  if (run.session.usesHearts && !hasHearts() && run.queue.length) return noHearts();
  nextExercise();
}

// ---------- sheets inside a lesson ----------

function sheet(html) {
  const s = $('.l-sheet', root());
  s.innerHTML = `<div class="sheet-card">${html}</div>`;
  s.hidden = false;
}
function closeSheet() {
  $('.l-sheet', root()).hidden = true;
}

function confirmQuit() {
  stopSpeech();
  sheet(`
    <h2>Leave this lesson?</h2>
    <p>You'll start it from the beginning next time.</p>
    <button class="btn primary" data-act="sheet-close">Keep learning</button>
    <button class="btn ghost danger-text" data-act="leave">Leave</button>`);
}

export function noHeartsHtml() {
  const mins = Math.ceil(nextHeartIn() / 60000);
  return `
    <div class="sheet-art">${bun('sad')}</div>
    <h2>You're out of hearts</h2>
    <p>${mins ? `The next one grows back in ${mins} minute${mins === 1 ? '' : 's'}. ` : ''}A quick practice earns one back right away.</p>
    <button class="btn primary" data-act="earn-heart">Practice to earn a heart</button>
    <button class="btn outline" data-act="refill" ${S.coins < PRICE.hearts ? 'disabled' : ''}>
      Refill hearts for ${PRICE.hearts} coins${S.coins < PRICE.hearts ? ` (you have ${S.coins})` : ''}
    </button>`;
}

/** The practice that wins a heart back: a review once there is something to review, the tone drill before that. */
export const heartPractice = () => practiceSession(canPractice() ? 'review' : 'tones');

function noHearts() {
  sheet(`${noHeartsHtml()}<button class="btn ghost" data-act="leave">Leave lesson</button>`);
}

function refill() {
  if (S.coins < PRICE.hearts) return;
  S.coins -= PRICE.hearts;
  gainHearts(MAX_HEARTS);
  save();
  paintHearts();
  closeSheet();
  nextExercise();
}

function swapToPractice() {
  const onClose = run.onClose;
  run = null;
  startSession(heartPractice(), onClose);
}

// ---------- finishing ----------

function finish() {
  const s = run.session;
  const perfect = run.wrong === 0;
  const xp = s.xp + (perfect && s.kind === 'lesson' ? 5 : 0);
  if (s.lesson) S.done[s.lesson.id] = (S.done[s.lesson.id] || 0) + 1;
  const heartBack = s.kind === 'practice' && !S.settings.unlimited && S.hearts < MAX_HEARTS;
  if (heartBack) gainHearts(1);
  run.streakUp = earn(xp, s.coins);
  save();
  stopSpeech();
  sfx('done');

  const secs = Math.round((Date.now() - run.startedAt) / 1000);
  const accuracy = run.questions ? Math.round((run.firstTry / run.questions) * 100) : 100;
  const extras = [s.coins ? `+${s.coins} coins` : '', heartBack ? '+1 heart' : ''].filter(Boolean).join(' and ');
  const el = root();
  el.className = 'overlay finish';
  el.innerHTML = `
    <div class="finish-body">
      <div class="finish-art">${bun('cheer')}</div>
      <h1>${perfect ? 'Perfect, no mistakes' : s.kind === 'practice' ? 'Practice complete' : 'Lesson complete'}</h1>
      <p class="finish-sub">${esc(s.title)}</p>
      ${extras ? `<p class="finish-extra">${extras}</p>` : ''}
      <div class="finish-stats">
        <div class="fs gold"><small>XP earned</small><b>+${xp}</b></div>
        <div class="fs jade"><small>Accuracy</small><b>${accuracy}%</b></div>
        <div class="fs blue"><small>Time</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div>
      </div>
    </div>
    <footer class="l-foot"><button class="btn primary" data-act="done-next">Continue</button></footer>`;
}

function afterComplete() {
  if (!run.streakUp) return close(true);
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const today = new Date();
  const week = days
    .map((d, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - today.getDay() + i);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      return `<div class="wd ${S.days[key] ? 'on' : ''} ${i === today.getDay() ? 'today' : ''}"><i>${S.days[key] ? icons.check : ''}</i><small>${d}</small></div>`;
    })
    .join('');
  sfx('ok');
  const el = root();
  el.className = 'overlay finish streak';
  el.innerHTML = `
    <div class="finish-body">
      <div class="streak-flame">${icons.flame}</div>
      <div class="streak-num">${S.streak}</div>
      <h1>day streak</h1>
      <div class="week">${week}</div>
      <p class="finish-sub">${S.streak === 1 ? 'A streak counts the days in a row you practise. Come back tomorrow to make it 2.' : `Come back tomorrow to make it ${S.streak + 1}.`}</p>
    </div>
    <footer class="l-foot"><button class="btn primary" data-act="streak-next">Continue</button></footer>`;
}

function close(finished) {
  stopSpeech();
  const onClose = run?.onClose;
  run = null;
  const el = root();
  el.hidden = true;
  el.innerHTML = '';
  onClose?.(finished);
}

document.addEventListener('click', (e) => {
  if (run && root().contains(e.target)) onClick(e);
});
document.addEventListener('keydown', (e) => {
  if (!run || e.key !== 'Enter') return;
  const btn = $$('[data-act="next"], [data-act="done-next"], [data-act="streak-next"], [data-act="check"]:not(:disabled)', root()).find(
    (b) => !b.closest('[hidden]'),
  );
  btn?.click();
});
