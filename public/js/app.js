// The four tabs (Learn, Practice, Words, Progress) and the sheets that open over them.
import { units, lessons, lessonById, dict, TONES, TONE_SETS } from './course.js';
import {
  S, save, loadLocal, pull, reconcile, sync, todayXp, currentIndex, strength, learnedCount, hasHearts,
  gainHearts, nextHeartIn, resetAll, dayKey, MAX_HEARTS, MAX_FREEZES, PRICE,
} from './store.js';
import { lessonSession, practiceSession, canPractice } from './exercises.js';
import { startSession, inSession, noHeartsHtml, heartPractice } from './lesson.js';
import { speak, sfx, speechSource } from './audio.js';
import { $, $$, esc, icons, bun, zhHtml, toneGlyph } from './ui.js';

const app = $('#app');
const sheetEl = $('#sheet');
let tab = 'learn';
let pendingLesson = null;

const COLORS = ['jade', 'blue', 'red', 'amber', 'violet', 'teal'];
// Sideways drift of the tiles down the path.
const DRIFT = [0, 46, 72, 46, 0, -46, -72, -46];
const TABS = [
  ['learn', 'Learn'],
  ['practice', 'Practice'],
  ['words', 'Words'],
  ['me', 'Progress'],
];

// ---------- Learn ----------

function learnView() {
  const cur = currentIndex();
  const goal = S.settings.goal;
  const xp = todayXp();
  return `
    <header class="status">
      <button class="stat flame ${S.lastDay === dayKey() ? '' : 'idle'}" data-act="streak-info" aria-label="Streak">${icons.flame}<b>${S.streak}</b></button>
      <button class="stat coin" data-act="shop" aria-label="Coins">${icons.coin}<b>${S.coins}</b></button>
      <button class="stat heart" data-act="hearts-info" aria-label="Hearts">${icons.heart}<b>${S.settings.unlimited ? '∞' : S.hearts}</b></button>
    </header>
    <div class="goal">
      <div class="goal-bar"><i style="width:${Math.min(100, (xp / goal) * 100)}%"></i></div>
      <span>${xp >= goal ? 'Daily goal reached' : `${xp} of ${goal} XP today`}</span>
    </div>
    ${units.map((u) => unitHtml(u, cur)).join('')}
    ${cur >= lessons.length ? `<div class="course-done">${bun('cheer')}<h2>You finished the course</h2><p>Keep your Cantonese warm with a daily review.</p></div>` : ''}`;
}

function unitHtml(u, cur) {
  return `
    <section class="unit c-${COLORS[(u.n - 1) % COLORS.length]}">
      <div class="unit-head">
        <div class="unit-text"><span>Unit ${u.n}</span><h2>${esc(u.title)}</h2></div>
        <button class="guide-btn" data-act="guide" data-unit="${u.n}">${icons.book}<span>Guide</span></button>
      </div>
      <div class="path">${u.lessons.map((l) => tileHtml(l, cur)).join('')}</div>
    </section>`;
}

function tileHtml(l, cur) {
  const state = S.done[l.id] ? 'done' : l.index === cur ? 'current' : 'locked';
  // A lesson's tile shows the first character it teaches. The tone lesson shows 聲, "sound".
  const face = l.review ? icons.star : esc(l.words.length ? [...l.words[0].zh][0] : '聲');
  const label = `${l.title}, ${state === 'done' ? 'finished' : state === 'current' ? 'next up' : 'locked'}`;
  return `
    <div class="tile-row" style="--x:${DRIFT[l.index % DRIFT.length]}px">
      ${state === 'current' ? '<span class="start-flag">Start</span>' : ''}
      <button class="tile ${state} ${l.review ? 'review' : ''}" data-act="lesson" data-id="${l.id}" aria-label="${esc(label)}">
        <span class="tile-face">${state === 'locked' ? icons.lock : face}</span>
        ${state === 'done' ? `<span class="tile-check">${icons.check}</span>` : ''}
      </button>
    </div>`;
}

function lessonSheet(id) {
  const l = lessonById.get(id);
  const done = !!S.done[l.id];
  const locked = !done && l.index > currentIndex();
  const xp = lessonSession(l).xp;
  openSheet(`
    <p class="sheet-where">Unit ${l.unit.n}, lesson ${l.n} of ${l.unit.lessons.length}</p>
    <h2>${esc(l.review ? `${l.unit.title} review` : l.title)}</h2>
    ${
      l.review
        ? `<p>Everything from this unit, mixed together.</p>`
        : !l.words.length
          ? `<p>${l.drill === 'tones' ? 'Hear the six tones and learn to tell them apart. This lesson never costs hearts.' : ''}</p>`
          : `<div class="word-chips">${l.words.map((w) => `<button class="wchip" data-say="${esc(w.zh)}">${zhHtml(w.zh, w.jp)}</button>`).join('')}</div>`
    }
    ${
      locked
        ? '<p class="muted">Finish the lessons before this one to unlock it.</p>'
        : `<button class="btn primary" data-act="start" data-id="${l.id}">${done ? 'Practise again' : 'Start lesson'}<span class="xp-tag">+${xp} XP</span></button>`
    }`);
}

function startLesson(id) {
  closeSheet();
  if (!hasHearts()) {
    pendingLesson = id;
    return openSheet(noHeartsHtml());
  }
  startSession(lessonSession(lessonById.get(id)), afterSession);
}

function startPractice(kind) {
  closeSheet();
  const session = practiceSession(kind);
  if (!session.items.length) return;
  startSession(session, afterSession);
}

function afterSession() {
  render();
}

function guideSheet(n) {
  const u = units[n - 1];
  openSheet(
    `
    <p class="sheet-where">Unit ${u.n} guide</p>
    <h2>${esc(u.title)}</h2>
    <p>${esc(u.desc)}.</p>
    ${u.tips.length ? `<ul class="tips">${u.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${u.lessons
      .filter((l) => !l.review)
      .map(
        (l) => `
        <h3>${esc(l.title)}</h3>
        ${l.notes.map((n) => `<div class="guide-note"><b>${esc(n.title)}</b><p>${esc(n.text)}</p></div>`).join('')}
        <div class="rows">
          ${l.words.map((w) => wordRow(w, false)).join('')}
          ${l.sentences
            .slice(0, 3)
            .map(
              (s) => `<button class="word-row phrase" data-say="${esc(s.zh)}${s.en.endsWith('?') ? '？' : ''}">
                <span class="row-zh">${s.tokens.map((t) => zhHtml(t, dict.get(t).jp)).join('')}</span><span class="w-en">${esc(s.en)}</span></button>`,
            )
            .join('')}
        </div>`,
      )
      .join('')}`,
    'tall',
  );
}

// ---------- Practice ----------

function practiceView() {
  const ready = canPractice();
  const mistakes = S.mistakes.length;
  const card = (kind, glyph, title, text, enabled = ready) => `
    <button class="pcard" data-act="practice" data-kind="${kind}" ${enabled ? '' : 'disabled'}>
      <span class="pglyph ${kind}">${glyph}</span>
      <span class="ptext"><b>${title}</b><small>${text}</small></span>
      ${icons.chevron}
    </button>`;
  return `
    <header class="page-head"><h1>Practice</h1><p>Short sessions that keep what you know from fading. Practice never costs hearts, and finishing one earns a heart back.</p></header>
    <div class="page">
      ${ready ? '' : '<p class="note">Finish your first lesson to unlock review, mistakes and listening.</p>'}
      ${card('review', icons.redo, 'Daily review', 'The words you are closest to forgetting, plus sentences from finished lessons.')}
      ${card('mistakes', icons.close, 'Fix your mistakes', mistakes ? `${mistakes} word${mistakes === 1 ? '' : 's'} and sentences to go over.` : 'Nothing to fix right now.', ready && mistakes > 0)}
      ${card('listen', icons.ear, 'Listening', 'Audio only. Train your ear without reading.')}

      <h2>The six tones</h2>
      <p class="lead">One syllable, six meanings. Pitch is what tells them apart. Tap each tile to hear “si”.</p>
      <div class="tone-grid">
        ${TONES.map(
          (t) => `<button class="tone-card" data-say="${TONE_SETS[0].chars[t.n - 1]}">
            ${toneGlyph(t.shape)}<span class="hz">${TONE_SETS[0].chars[t.n - 1]}</span><b>si${t.n}</b><small>${t.name}</small></button>`,
        ).join('')}
      </div>
      <button class="btn primary" data-act="practice" data-kind="tones">Start tone drill<span class="xp-tag">+5 XP</span></button>
    </div>`;
}

// ---------- Words ----------

function wordRow(w, meter = true) {
  const s = strength(w.zh);
  return `<button class="word-row" data-say="${esc(w.zh)}" data-find="${esc(`${w.en} ${w.jp} ${w.jp.replace(/\d/g, '')} ${w.say} ${w.zh}`.toLowerCase())}">
    ${zhHtml(w.zh, w.jp)}<span class="w-en">${esc(w.en)}<small class="w-say">sounds like ${esc(w.say)}</small></span>
    ${meter ? `<span class="meter" aria-label="Strength ${s} of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</span>` : ''}
  </button>`;
}

function wordsView() {
  const total = [...dict.values()].filter((w) => !w.helper).length;
  const groups = units
    .map((u) => ({ u, words: u.words.filter((w) => S.words[w.zh]) }))
    .filter((g) => g.words.length);
  return `
    <header class="page-head"><h1>Words</h1><p>${learnedCount()} of ${total} learned. Tap a word to hear it. The bars show how well you know it.</p></header>
    <div class="page">
      ${
        groups.length
          ? `<input class="search" type="search" placeholder="Search English or Jyutping" autocomplete="off" autocapitalize="off" spellcheck="false">
             ${groups.map((g) => `<div class="word-group"><h2>${esc(g.u.title)}</h2><div class="rows">${g.words.map((w) => wordRow(w)).join('')}</div></div>`).join('')}
             <p class="note none" hidden>No words match that search.</p>`
          : `<div class="empty">${bun('happy')}<h2>Your words will collect here</h2><p>Every word you meet in a lesson is saved with its sound and meaning.</p>
             <button class="btn primary" data-act="tab" data-tab="learn">Go to your first lesson</button></div>`
      }
    </div>`;
}

function filterWords(q) {
  q = q.trim().toLowerCase();
  let shown = 0;
  for (const group of $$('.word-group', app)) {
    let any = false;
    for (const row of $$('.word-row', group)) {
      const hit = !q || row.dataset.find.includes(q);
      row.hidden = !hit;
      any ||= hit;
      shown += hit ? 1 : 0;
    }
    group.hidden = !any;
  }
  const none = $('.note.none', app);
  if (none) none.hidden = shown > 0;
}

// ---------- Progress ----------

function shopHtml() {
  const full = S.hearts >= MAX_HEARTS || S.settings.unlimited;
  return `
    <div class="rows">
      <div class="set-row"><span><b>Refill hearts</b><small>${full ? 'Your hearts are full.' : `Back to ${MAX_HEARTS} hearts right away.`}</small></span>
        <button class="btn small" data-act="buy" data-item="hearts" ${full || S.coins < PRICE.hearts ? 'disabled' : ''}>${PRICE.hearts} coins</button></div>
      <div class="set-row"><span><b>Streak freeze</b><small>Covers one missed day. You have ${S.freezes} of ${MAX_FREEZES}.</small></span>
        <button class="btn small" data-act="buy" data-item="freeze" ${S.freezes >= MAX_FREEZES || S.coins < PRICE.freeze ? 'disabled' : ''}>${PRICE.freeze} coins</button></div>
    </div>`;
}

function calendarHtml() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() - 21);
  let cells = '';
  for (let i = 0; i < 28; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = dayKey(d);
    const xp = S.days[key] || 0;
    const level = xp >= S.settings.goal ? 2 : xp > 0 ? 1 : 0;
    cells += `<i class="l${level} ${key === dayKey(today) ? 'today' : ''} ${d > today ? 'future' : ''}" title="${key}: ${xp} XP"></i>`;
  }
  return `<div class="cal-head">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => `<span>${d}</span>`).join('')}</div><div class="cal">${cells}</div>`;
}

function meView() {
  const done = Object.keys(S.done).length;
  const toggle = (key, title, text) => `
    <div class="set-row"><span><b>${title}</b><small>${text}</small></span>
      <button class="switch ${S.settings[key] ? 'on' : ''}" role="switch" aria-checked="${!!S.settings[key]}" aria-label="${title}" data-act="toggle" data-key="${key}"><i></i></button></div>`;
  return `
    <header class="page-head"><h1>Progress</h1><p>${S.streak ? `${S.streak} day streak. Your longest is ${S.best}.` : 'Finish a lesson today to start a streak.'}</p></header>
    <div class="page">
      <div class="stat-grid">
        <div class="sg flame">${icons.flame}<b>${S.streak}</b><small>Day streak</small></div>
        <div class="sg gold">${icons.star}<b>${S.xp}</b><small>Total XP</small></div>
        <div class="sg jade">${icons.words}<b>${learnedCount()}</b><small>Words learned</small></div>
        <div class="sg blue">${icons.learn}<b>${done}<em> of ${lessons.length}</em></b><small>Lessons finished</small></div>
      </div>

      <h2>Last four weeks</h2>
      <div class="panel">${calendarHtml()}<p class="cal-key"><i class="l1"></i>Practised<i class="l2"></i>Reached your goal</p></div>

      <h2>Settings</h2>
      <div class="rows">
        ${toggle('jp', 'Show Jyutping', 'The sounds spelled in English letters, above each character.')}
        ${toggle('say', 'Sound-alike hints', 'A rough English spelling of each word, like "nay-hoh" for 你好.')}
        ${toggle('sfx', 'Sound effects', 'Chimes for right and wrong answers.')}
        ${toggle('unlimited', 'Unlimited hearts', 'Mistakes never stop a lesson.')}
        <div class="set-row stack"><span><b>Daily goal</b><small>How much XP makes a good day.</small></span>
          <div class="seg">${[10, 20, 30, 50].map((g) => `<button class="${S.settings.goal === g ? 'on' : ''}" data-act="goal" data-goal="${g}">${g}</button>`).join('')}</div></div>
      </div>

      <h2>Shop</h2>
      <p class="lead">You have ${S.coins} coin${S.coins === 1 ? '' : 's'}. New lessons and unit reviews earn more.</p>
      ${shopHtml()}

      <p class="sync ${sync.state}">${
        sync.state === 'offline'
          ? 'The server is out of reach, so progress is saved on this phone for now. It will copy across when the server is back.'
          : 'Progress is saved on this phone and on your server.'
      }</p>
      <p class="sync">${
        {
          clips: 'Speech uses recorded Cantonese clips.',
          device: "Speech uses this device's built-in Cantonese voice.",
          none: 'This browser has no Cantonese voice, so words will be silent. An iPhone or a Mac has one built in.',
        }[speechSource()]
      }</p>
      <button class="btn ghost danger-text" data-act="reset">Reset all progress</button>
    </div>`;
}

// ---------- sheets ----------

function openSheet(html, size = '') {
  sheetEl.innerHTML = `<div class="sheet-card ${size}"><button class="sheet-x" data-act="close-sheet" aria-label="Close">${icons.close}</button>${html}</div>`;
  sheetEl.hidden = false;
}
function closeSheet() {
  sheetEl.hidden = true;
  sheetEl.innerHTML = '';
}

function streakSheet() {
  const practised = S.lastDay === dayKey();
  openSheet(`
    <div class="sheet-art flame">${icons.flame}</div>
    <h2>${S.streak} day streak</h2>
    <p>${practised ? 'You have practised today. Come back tomorrow to keep it going.' : S.streak ? 'Finish a lesson or a practice today to keep your streak.' : 'Finish a lesson or a practice to start a streak.'}
    ${S.freezes ? ` You have ${S.freezes} streak freeze${S.freezes === 1 ? '' : 's'} ready.` : ''}</p>
    <div class="panel">${calendarHtml()}</div>`);
}

function heartsSheet() {
  const mins = Math.ceil(nextHeartIn() / 60000);
  openSheet(`
    <div class="sheet-art heart">${icons.heart}</div>
    <h2>${S.settings.unlimited ? 'Unlimited hearts' : `${S.hearts} of ${MAX_HEARTS} hearts`}</h2>
    <p>${
      S.settings.unlimited
        ? 'Mistakes never stop a lesson. You can change this in Progress.'
        : `Each mistake in a lesson costs a heart. ${mins ? `The next one grows back in ${mins} minute${mins === 1 ? '' : 's'}.` : 'Yours are full.'}`
    }</p>
    ${!S.settings.unlimited && S.hearts < MAX_HEARTS ? '<button class="btn primary" data-act="earn-heart">Practice to earn a heart</button>' : ''}
    ${shopHtml()}`);
}

function buy(item) {
  if (item === 'hearts' && S.coins >= PRICE.hearts) {
    S.coins -= PRICE.hearts;
    gainHearts(MAX_HEARTS);
  } else if (item === 'freeze' && S.coins >= PRICE.freeze && S.freezes < MAX_FREEZES) {
    S.coins -= PRICE.freeze;
    S.freezes++;
  } else return;
  sfx('ok');
  save();
  closeSheet();
  render(true);
}

// ---------- shell ----------

const views = { learn: learnView, practice: practiceView, words: wordsView, me: meView };

function render(keepScroll = false) {
  reconcile();
  const old = $('.screen', app);
  const top = keepScroll && old ? old.scrollTop : null;
  document.body.classList.toggle('jp-off', !S.settings.jp);
  document.body.classList.toggle('say-off', !S.settings.say);
  app.innerHTML = `
    <div class="screen ${tab}">${views[tab]()}</div>
    <nav class="tabbar">${TABS.map(([id, label]) => `<button class="${tab === id ? 'on' : ''}" data-act="tab" data-tab="${id}">${icons[id]}<span>${label}</span></button>`).join('')}</nav>`;
  const screen = $('.screen', app);
  if (top !== null) screen.scrollTop = top;
  else if (tab === 'learn') ($('.tile.current', app) || $('.course-done', app))?.scrollIntoView({ block: 'center' });
}

document.addEventListener('click', (e) => {
  const overlay = $('#overlay');
  // Taps inside a lesson belong to lesson.js, including ones whose button it has since removed.
  if (overlay.contains(e.target) || !document.contains(e.target)) return;
  if (e.target === sheetEl) return closeSheet();

  const say = e.target.closest('[data-say]');
  if (say) return speak(say.dataset.say);
  const t = e.target.closest('[data-act]');
  if (!t || t.disabled) return;
  const d = t.dataset;
  switch (d.act) {
    case 'tab':
      if (tab === d.tab) return $('.screen', app).scrollTo({ top: 0, behavior: 'smooth' });
      tab = d.tab;
      closeSheet();
      return render();
    case 'lesson':
      sfx('tap');
      return lessonSheet(d.id);
    case 'start':
      return startLesson(d.id);
    case 'guide':
      return guideSheet(Number(d.unit));
    case 'practice':
      return startPractice(d.kind);
    case 'earn-heart':
      closeSheet();
      return startSession(heartPractice(), afterSession);
    case 'refill':
      if (S.coins < PRICE.hearts) return;
      S.coins -= PRICE.hearts;
      gainHearts(MAX_HEARTS);
      save();
      if (pendingLesson) return startLesson(pendingLesson);
      closeSheet();
      return render(true);
    case 'streak-info':
      return streakSheet();
    case 'hearts-info':
      return heartsSheet();
    case 'shop':
      return openSheet(`<div class="sheet-art coin">${icons.coin}</div><h2>${S.coins} coins</h2><p>New lessons earn 5 coins and unit reviews earn 10.</p>${shopHtml()}`);
    case 'buy':
      return buy(d.item);
    case 'toggle':
      S.settings[d.key] = !S.settings[d.key];
      save();
      return render(true);
    case 'goal':
      S.settings.goal = Number(d.goal);
      save();
      return render(true);
    case 'reset':
      return openSheet(`
        <h2>Reset all progress?</h2>
        <p>This clears your streak, XP, coins and every word you have learned, on this phone and on your server. It can't be undone.</p>
        <button class="btn danger" data-act="reset-yes">Reset everything</button>
        <button class="btn ghost" data-act="close-sheet">Keep my progress</button>`);
    case 'reset-yes':
      resetAll();
      tab = 'learn';
      closeSheet();
      return render();
    case 'close-sheet':
      pendingLesson = null;
      return closeSheet();
  }
});

document.addEventListener('input', (e) => {
  if (e.target.matches('.search')) filterWords(e.target.value);
});

// Coming back to the app: hearts may have grown back and the day may have changed.
document.addEventListener('visibilitychange', () => {
  if (document.hidden || inSession()) return;
  render(true);
  pull().then((changed) => changed && !inSession() && render(true));
});

loadLocal();
render();
pull().then((changed) => changed && !inSession() && render());
