// Word model + parsing of the pipe format:  english|hebrew1/hebrew2|level 1-6 (or auto/empty)|related1,related2|example sentence (optional)
// Pure module (no DOM / storage).
import { RAW_WORDS } from './data/words.js';
import { clamp } from './engine.js';

/**
 * Parse one line. Returns null for blank / comment lines or invalid lines.
 * level is null when 'auto' / missing (caller decides).
 */
export function parseLine(line) {
  const text = String(line ?? '').trim();
  if (!text || text.startsWith('//') || text.startsWith('#')) return null;
  const parts = text.split('|').map((p) => p.trim());
  const en = parts[0];
  const he = (parts[1] || '').split('/').map((s) => s.trim()).filter(Boolean);
  if (!en || !he.length) return null;
  const lv = parseInt(parts[2], 10);
  const level = Number.isFinite(lv) ? clamp(lv, 1, 6) : null;
  const related = (parts[3] || '').split(',').map((s) => s.trim()).filter(Boolean);
  const sentence = parts.slice(4).join('|').trim();
  return sentence ? { en, he, level, related, sentence } : { en, he, level, related };
}

/** Parse many lines. Returns { words:[{en,he,level|null,related}], bad:[lineNumbers] } */
export function parseLines(text) {
  const words = [];
  const bad = [];
  String(text ?? '').split(/\r?\n/).forEach((line, i) => {
    const t = line.trim();
    if (!t || t.startsWith('//') || t.startsWith('#')) return;
    const w = parseLine(t);
    if (w) words.push(w); else bad.push(i + 1);
  });
  return { words, bad };
}

/** Serialize a word back to the pipe format. */
export function formatLine(w) {
  const parts = [w.en, w.he.join('/'), w.level ?? 'auto', (w.related || []).join(',')];
  if (w.sentence) parts.push(w.sentence);
  return parts.join('|');
}

let builtInCache = null;
/** Built-in words. ids are stable: "b:" + lower-cased English (suffix #2.. for duplicates). */
export function builtInWords() {
  if (builtInCache) return builtInCache;
  const seen = new Map();
  builtInCache = parseLines(RAW_WORDS).words.map((w) => {
    const key = w.en.toLowerCase();
    const n = (seen.get(key) || 0) + 1;
    seen.set(key, n);
    return { id: `b:${key}${n > 1 ? '#' + n : ''}`, en: w.en, he: w.he, level: w.level ?? 3, related: w.related, custom: false };
  });
  return builtInCache;
}

/** Custom words are stored as-is in state.custom (already in the word model). */
export function allWords(custom = []) {
  return builtInWords().concat(custom);
}

/** Level for a custom word with level 'auto': same as the built-in word if known, else the user's current level. */
export function autoLevel(en, skill) {
  const key = en.trim().toLowerCase();
  const hit = builtInWords().find((w) => w.en.toLowerCase() === key);
  return hit ? hit.level : clamp(Math.round(skill), 1, 6);
}

export function newCustomId() {
  return 'c:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
