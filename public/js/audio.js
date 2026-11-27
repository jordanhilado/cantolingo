// Speech (recorded clips, with the phone's own Cantonese voice as a fallback)
// and the small synthesised sound effects.
import { audioPath } from './course.js';
import { S } from './store.js';

// One shared player: once iOS has let it play after a tap, it may play again on its own.
const player = new Audio();
player.preload = 'auto';
const missing = new Set();
let current = null;

// Recorded clips are optional (see README). Without them, speak with the device's own voice
// straight away rather than waiting for each clip to fail to load.
let hasClips = true;
fetch(audioPath('你好'), { method: 'HEAD', cache: 'no-store' })
  .then((res) => (hasClips = res.ok))
  .catch(() => (hasClips = false));

const cantoneseVoice = () => {
  try {
    return speechSynthesis.getVoices().find((v) => /zh[-_]HK|yue/i.test(v.lang)) || null;
  } catch {
    return null;
  }
};
// Some browsers only fill in the voice list after it has been asked for once.
cantoneseVoice();

/** Where speech comes from right now: 'clips', 'device' or 'none'. */
export const speechSource = () => (hasClips ? 'clips' : cantoneseVoice() ? 'device' : 'none');

player.addEventListener('error', () => {
  if (!current) return;
  missing.add(current.url);
  tts(current.text, current.slow);
});

export function speak(text, { slow = false } = {}) {
  if (!text) return;
  const url = audioPath(text);
  current = { url, text, slow };
  try {
    speechSynthesis?.cancel();
  } catch {
    /* not available */
  }
  if (!hasClips || missing.has(url)) return tts(text, slow);
  player.pause();
  player.src = url;
  player.defaultPlaybackRate = slow ? 0.65 : 1;
  player.playbackRate = slow ? 0.65 : 1;
  player.play().catch(() => {});
}

export function stopSpeech() {
  current = null;
  player.pause();
  try {
    speechSynthesis?.cancel();
  } catch {
    /* not available */
  }
}

function tts(text, slow) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-HK';
  const voice = cantoneseVoice();
  if (voice) u.voice = voice;
  u.rate = slow ? 0.6 : 0.9;
  speechSynthesis.speak(u);
}

let ctx = null;
function audioCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// Sound effects need a tap before the phone allows them.
addEventListener('touchend', audioCtx, { passive: true });
addEventListener('click', audioCtx);

function tone(freq, at, len, type = 'sine', gain = 0.16) {
  const ac = audioCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + len + 0.02);
}

const EFFECTS = {
  // A mahjong-tile click.
  tap: () => tone(1500, 0, 0.035, 'triangle', 0.05),
  ok: () => {
    tone(784, 0, 0.14, 'triangle');
    tone(1175, 0.09, 0.26, 'triangle');
  },
  bad: () => {
    tone(233, 0, 0.16, 'triangle', 0.2);
    tone(175, 0.12, 0.3, 'triangle', 0.2);
  },
  pair: () => tone(988, 0, 0.12, 'triangle', 0.1),
  done: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.32, 'triangle', 0.14)),
};

export function sfx(name) {
  if (!S.settings.sfx) return;
  try {
    EFFECTS[name]?.();
  } catch {
    /* sound is a nicety */
  }
}
