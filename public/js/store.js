// Progress: kept on the phone for speed and copied to the server so it survives
// Safari clearing its storage.
import { lessons, lessonById, dict } from './course.js';

const KEY = 'cantolingo.v1';
export const MAX_HEARTS = 5;
export const HEART_MS = 30 * 60 * 1000; // one heart grows back every 30 minutes
export const MAX_FREEZES = 2;
export const PRICE = { hearts: 30, freeze: 50 };
// Days until a word is due again, by strength 0 to 5.
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
const DAY_MS = 86_400_000;

// Version 2 added the Start here unit at the front, so lesson ids moved (see migrateDone).
const fresh = () => ({
  v: 2,
  xp: 0,
  coins: 0,
  hearts: MAX_HEARTS,
  heartAt: 0,
  streak: 0,
  best: 0,
  lastDay: '',
  freezes: 0,
  days: {}, // 'YYYY-MM-DD' -> XP earned that day
  done: {}, // lesson id -> times completed
  words: {}, // characters -> { s: strength, due: ms, last: day, c: correct, w: wrong }
  mistakes: [], // 'w:你好' or 's:我係阿明'
  settings: { jp: true, say: true, goal: 20, sfx: true, unlimited: false },
  createdAt: Date.now(),
  updatedAt: 0,
});

/** The live progress object. Always mutated in place so importers stay current. */
export const S = fresh();
export const sync = { state: 'local' }; // 'local' | 'saved' | 'offline'

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
const int = (v, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const record = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

/**
 * Saved progress is rebuilt field by field, never trusted as-is. Whatever is in the
 * browser's storage or the server's file, only numbers, known lesson ids, known words
 * and valid dates come through, so a tampered file can't put markup on the page.
 */
function clean(data) {
  const d = record(data);
  const out = fresh();
  out.xp = int(d.xp);
  out.coins = int(d.coins);
  out.hearts = int(d.hearts, MAX_HEARTS, 0, MAX_HEARTS);
  out.heartAt = int(d.heartAt);
  out.streak = int(d.streak);
  out.best = Math.max(out.streak, int(d.best));
  out.lastDay = DAY_KEY.test(d.lastDay) ? d.lastDay : '';
  out.freezes = int(d.freezes, 0, 0, MAX_FREEZES);
  for (const [day, xp] of Object.entries(record(d.days))) if (DAY_KEY.test(day)) out.days[day] = int(xp);
  const done = d.v === 2 ? record(d.done) : migrateDone(record(d.done));
  for (const [id, times] of Object.entries(done)) if (lessonById.has(id)) out.done[id] = int(times, 1, 1);
  for (const [zh, w] of Object.entries(record(d.words))) {
    if (!dict.has(zh)) continue;
    const r = record(w);
    out.words[zh] = { s: int(r.s, 0, 0, 5), due: int(r.due), last: DAY_KEY.test(r.last) ? r.last : '', c: int(r.c), w: int(r.w) };
  }
  if (Array.isArray(d.mistakes)) {
    out.mistakes = d.mistakes.filter((k) => typeof k === 'string' && /^[ws]:/.test(k) && k.length <= 60).slice(-60);
  }
  const set = record(d.settings);
  out.settings = {
    jp: set.jp !== false,
    say: set.say !== false,
    goal: [10, 20, 30, 50].includes(set.goal) ? set.goal : 20,
    sfx: set.sfx !== false,
    unlimited: set.unlimited === true,
  };
  out.createdAt = int(d.createdAt, Date.now());
  out.updatedAt = int(d.updatedAt);
  return out;
}

/**
 * Lesson ids from version 1 of the course, which had no Start here unit. Every unit moved
 * down by one, and "One to five" and "Six to ten" (old 3.1 and 3.2) now open the course.
 */
function migrateDone(old) {
  const out = {};
  for (const [id, times] of Object.entries(old)) {
    const [u, l] = id.split('.');
    let next;
    if (u === '3' && (l === '1' || l === '2')) next = `1.${l}`;
    else if (u === '3') next = `4.${l === 'r' ? 'r' : Number(l) - 2}`;
    else next = `${Number(u) + 1}.${l}`;
    out[next] = times;
  }
  return out;
}

function adopt(data) {
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, clean(data));
}

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const dayNumber = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
};
export const daysBetween = (a, b) => dayNumber(b) - dayNumber(a);

export function loadLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) adopt(JSON.parse(raw));
  } catch {
    /* start fresh */
  }
  reconcile();
}

let pushTimer = 0;
export function save() {
  S.updatedAt = Date.now();
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {
    /* storage full or blocked: the server copy still works */
  }
  clearTimeout(pushTimer);
  pushTimer = setTimeout(push, 600);
}

async function push() {
  try {
    const res = await fetch('api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(S),
      keepalive: true,
    });
    sync.state = res.ok ? 'saved' : 'offline';
  } catch {
    sync.state = 'offline';
  }
}

/** Fetch the server copy and use it if it is newer. Returns true if progress changed. */
export async function pull() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch('api/progress', { signal: ctrl.signal, cache: 'no-store' });
    clearTimeout(timer);
    if (!res.ok) throw new Error('bad status');
    const remote = await res.json();
    sync.state = 'saved';
    if (remote && (remote.updatedAt || 0) > (S.updatedAt || 0)) {
      adopt(remote);
      reconcile();
      localStorage.setItem(KEY, JSON.stringify(S));
      return true;
    }
    if ((S.updatedAt || 0) > (remote?.updatedAt || 0)) push();
  } catch {
    sync.state = 'offline';
  }
  return false;
}

// If the page is closed right after a lesson, make sure the last save goes out.
addEventListener('pagehide', () => {
  if (pushTimer) navigator.sendBeacon?.('api/progress', new Blob([JSON.stringify(S)], { type: 'application/json' }));
});

/** Bring hearts and the streak up to date with the clock. */
export function reconcile() {
  // Hearts grow back over time.
  if (S.hearts >= MAX_HEARTS) {
    S.heartAt = 0;
  } else if (S.heartAt) {
    const grown = Math.floor((Date.now() - S.heartAt) / HEART_MS);
    if (grown > 0) {
      S.hearts = Math.min(MAX_HEARTS, S.hearts + grown);
      S.heartAt = S.hearts >= MAX_HEARTS ? 0 : S.heartAt + grown * HEART_MS;
    }
  }
  // A missed day ends the streak unless a streak freeze covers it.
  if (S.lastDay && S.streak > 0) {
    const missed = daysBetween(S.lastDay, dayKey()) - 1;
    if (missed > 0) {
      if (S.freezes >= missed) {
        S.freezes -= missed;
        S.lastDay = dayKey(new Date(Date.now() - DAY_MS));
      } else {
        S.streak = 0;
      }
    }
  }
}

export const hasHearts = () => S.settings.unlimited || S.hearts > 0;

export function loseHeart() {
  if (S.settings.unlimited || S.hearts <= 0) return;
  if (S.hearts === MAX_HEARTS) S.heartAt = Date.now();
  S.hearts--;
}

export function gainHearts(n = 1) {
  S.hearts = Math.min(MAX_HEARTS, S.hearts + n);
  if (S.hearts >= MAX_HEARTS) S.heartAt = 0;
}

/** Milliseconds until the next heart, or 0 when full. */
export const nextHeartIn = () => (S.hearts >= MAX_HEARTS || !S.heartAt ? 0 : Math.max(0, S.heartAt + HEART_MS - Date.now()));

export const todayXp = () => S.days[dayKey()] || 0;

/** Add XP for today. Returns true when this extended the streak. */
export function earn(xp, coins = 0) {
  const today = dayKey();
  S.xp += xp;
  S.coins += coins;
  S.days[today] = (S.days[today] || 0) + xp;
  let streakUp = false;
  if (S.lastDay !== today) {
    S.streak = S.lastDay && daysBetween(S.lastDay, today) === 1 ? S.streak + 1 : 1;
    S.lastDay = today;
    S.best = Math.max(S.best, S.streak);
    streakUp = true;
  }
  return streakUp;
}

export function wordResult(zh, ok) {
  const today = dayKey();
  const w = (S.words[zh] ||= { s: 0, due: 0, last: '', c: 0, w: 0 });
  if (ok) {
    w.c++;
    // Strength only climbs once per day past the first step, so one long session can't max a word out.
    if (w.s < 2 || w.last !== today) w.s = Math.min(5, w.s + 1);
  } else {
    w.w++;
    w.s = Math.max(1, w.s - 1);
  }
  w.last = today;
  w.due = ok ? Date.now() + INTERVAL_DAYS[w.s] * DAY_MS : Date.now();
}

/** 0 to 5 bars for the word list. A word that is overdue shows one bar fewer. */
export function strength(zh) {
  const w = S.words[zh];
  if (!w) return 0;
  return Math.max(1, w.s - (w.due < Date.now() ? 1 : 0));
}

export function noteMistake(key, wrong) {
  const i = S.mistakes.indexOf(key);
  if (wrong && i < 0) S.mistakes.push(key);
  if (!wrong && i >= 0) S.mistakes.splice(i, 1);
  if (S.mistakes.length > 60) S.mistakes.splice(0, S.mistakes.length - 60);
}

/** Index of the first lesson not yet finished (or lessons.length when the course is done). */
export function currentIndex() {
  const i = lessons.findIndex((l) => !S.done[l.id]);
  return i < 0 ? lessons.length : i;
}

export const learnedCount = () => Object.keys(S.words).length;

export function resetAll() {
  adopt({});
  save();
}
