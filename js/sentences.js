// Example-sentence helpers (pure, tested): finding a word inside a sentence and blanking it out.
import { SENTENCES } from './data/sentences.js';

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

/** Usable sentences for a word (a custom word's own sentence first, else the built-in data). [] if none. */
export function sentencesFor(word, map = SENTENCES) {
  const list = [];
  if (typeof word.sentence === 'string' && word.sentence.trim()) list.push(word.sentence.trim());
  else {
    const key = word.en.trim().toLowerCase();
    if (Object.hasOwn(map, key) && Array.isArray(map[key])) list.push(...map[key]); // own keys only ("constructor" etc.)
  }
  return list.filter((s) => containsWord(s, word.en));
}
