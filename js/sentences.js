// Example-sentence helpers (pure, tested): finding a word inside a sentence and blanking it out.
import { SENTENCES } from './data/sentences.js';
import { normalize, stripTo } from './check.js';

export const BLANK = '____';
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** RegExp matching `word` as a whole word (not inside another word), case-insensitive. */
export function wordRegex(word, flags = 'giu') {
  const w = String(word).trim().split(/\s+/).map(escapeRe).join('\\s+');
  return new RegExp(`(?<![\\p{L}\\p{N}])${w}(?![\\p{L}\\p{N}])`, flags);
}

/** True if the sentence contains the exact word form as a whole word. */
export function containsWord(sentence, word) {
  const w = String(word ?? '').trim();
  return !!w && wordRegex(w, 'iu').test(String(sentence ?? ''));
}

/** Replace every whole-word occurrence of `word` with the blank. */
export function blankSentence(sentence, word) {
  return String(sentence).replace(wordRegex(word), BLANK);
}

/** Split a sentence around the word occurrences, for highlighting: [{text, hit}]. */
export function splitSentence(sentence, word) {
  const out = [];
  let last = 0;
  for (const m of String(sentence).matchAll(wordRegex(word))) {
    if (m.index > last) out.push({ text: sentence.slice(last, m.index), hit: false });
    out.push({ text: m[0], hit: true });
    last = m.index + m[0].length;
  }
  if (last < sentence.length) out.push({ text: sentence.slice(last), hit: false });
  return out;
}

export const MAX_SENTENCE = 300;

/** A user-supplied example sentence, trimmed, or null if it is empty, too long or lacks the word. */
export function validSentence(sentence, word) {
  const s = typeof sentence === 'string' ? sentence.trim() : '';
  return s && s.length <= MAX_SENTENCE && containsWord(s, word) ? s : null;
}

/** Text of a sentence entry: a plain string, or {s, alt:[...]} (alt = other words that fit the blank equally well). */
export const sentenceText = (e) => (typeof e === 'string' ? e : String(e?.s ?? ''));
export const sentenceAlts = (e) => (e && typeof e === 'object' && Array.isArray(e.alt) ? e.alt : []);
/** Looser fits of an entry ({s, near:[...]}): never offered as wrong choices, but not accepted automatically. */
export const sentenceNear = (e) => (e && typeof e === 'object' && Array.isArray(e.near) ? e.near : []);

/** Usable sentences for a word as [{s, alt, near}] (a custom word's own sentence first, else the built-in data). [] if none. */
export function sentenceItemsFor(word, map = SENTENCES) {
  const list = [];
  if (typeof word.sentence === 'string' && word.sentence.trim()) list.push({ s: word.sentence.trim(), alt: [], near: [] });
  else {
    const key = word.en.trim().toLowerCase();
    if (Object.hasOwn(map, key) && Array.isArray(map[key])) {
      for (const e of map[key]) list.push({ s: sentenceText(e), alt: sentenceAlts(e), near: sentenceNear(e) });  // own keys only ("constructor" etc.)
    }
  }
  return list.filter((x) => containsWord(x.s, word.en));
}

/** Usable sentence strings for a word. [] if none. */
export function sentencesFor(word, map = SENTENCES) {
  return sentenceItemsFor(word, map).map((x) => x.s);
}

/** Normalized form of a typed/stored English word, as used for the "is it a real word" lookups. */
export const wordKey = (x) => stripTo(normalize(x));

/** Function words that are "real words" but can never be a fair answer to a content-word blank. */
const FUNCTION_WORDS = new Set(('a an the and or but nor so if as at by for from in into of off on onto out over to up with ' +
  'about than then that this these those there here what which who whom whose when where why how not no yes ' +
  'i me my mine you your yours he him his she her hers it its we us our ours they them their theirs ' +
  'is am are was were be been being do does did done have has had will would shall should can could may might must ' +
  'very too also just only all any some each every one dont doesnt didnt isnt arent cant wont').split(' '));  // wordKey form (no apostrophes)

/**
 * Set of every English word we know: word list entries, all `related` words, and every word in the sentence data
 * (incl. alternates), minus function words ("the", "is"). Used to decide whether a wrong typed answer is a real word ("my word fits too").
 */
export function knownWordSet(words, map = SENTENCES) {
  const set = new Set();
  const add = (x) => { const k = wordKey(x); if (k && k.length >= 2 && !FUNCTION_WORDS.has(k)) set.add(k); };
  for (const w of words) { add(w.en); for (const r of w.related || []) add(r); }
  for (const list of Object.values(map)) {
    if (!Array.isArray(list)) continue;
    for (const e of list) {
      for (const m of sentenceText(e).matchAll(/\p{L}+(?:'\p{L}+)?/gu)) add(m[0]);
      for (const a of [...sentenceAlts(e), ...sentenceNear(e)]) add(a);
    }
  }
  return set;
}
