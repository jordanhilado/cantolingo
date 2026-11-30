// Jyutping, and rough English sound-alikes for it ("nei5 hou2" -> "nay-hoh").
// The sound-alikes are only a first guide for English speakers; the audio is the real thing.

// Longest first, so "gw" wins over "g" and "ng" over "n".
const INITIALS = ['gw', 'kw', 'ng', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'w', 'z', 'c', 's', 'j'];
const INITIAL_SAY = { z: 'j', c: 'ch', j: 'y' };

// Every Jyutping final, spelled the way an English reader would say it.
// "eu" stands for the rounded vowel in 去 heoi3 or 香 hoeng1, and "ü" for the one in 書 syu1.
const FINAL_SAY = {
  aa: 'ah', aai: 'ai', aau: 'ow', aam: 'ahm', aan: 'ahn', aang: 'ahng', aap: 'ahp', aat: 'aht', aak: 'ahk',
  ai: 'ai', au: 'ow', am: 'um', an: 'un', ang: 'ung', ap: 'up', at: 'ut', ak: 'uk',
  e: 'eh', ei: 'ay', eu: 'eoo', em: 'em', en: 'en', eng: 'eng', ep: 'ep', et: 'et', ek: 'ek',
  i: 'ee', iu: 'eew', im: 'eem', in: 'een', ing: 'ing', ip: 'eep', it: 'eet', ik: 'ik',
  o: 'aw', oi: 'oy', ou: 'oh', on: 'awn', ong: 'awng', ot: 'awt', ok: 'awk',
  oe: 'eu', oeng: 'eung', oet: 'eut', oek: 'euk',
  eoi: 'eui', eon: 'eun', eot: 'eut',
  u: 'oo', ui: 'ooey', un: 'oon', ung: 'oong', ut: 'oot', uk: 'ook',
  yu: 'ü', yun: 'ün', yut: 'üt',
};

/** Splits one syllable such as "hoeng1" into its parts, or returns null if it isn't valid Jyutping. */
export function parseSyllable(syl) {
  const m = /^([a-z]+)([1-6])$/.exec(syl);
  if (!m) return null;
  const [, sound, tone] = m;
  // A hum on its own: 唔 m4, 五 ng5.
  if (sound === 'm' || sound === 'ng') return { initial: '', final: sound, tone: Number(tone), syllabic: true };
  for (const initial of ['', ...INITIALS]) {
    if (!sound.startsWith(initial)) continue;
    const final = sound.slice(initial.length);
    if (FINAL_SAY[final]) return { initial, final, tone: Number(tone), syllabic: false };
  }
  return null;
}

function saySyllable(syl) {
  const p = parseSyllable(syl);
  if (!p) return syl;
  if (p.syllabic) return p.final;
  return (INITIAL_SAY[p.initial] ?? p.initial) + FINAL_SAY[p.final];
}

/** "nei5 hou2" -> "nay-hoh" */
export const soundsLike = (jp) => jp.split(/\s+/).filter(Boolean).map(saySyllable).join('-');
