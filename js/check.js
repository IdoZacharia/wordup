// Answer checking. Pure functions, no DOM / storage access (runs in Node tests).

const FINAL_FORMS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };

/**
 * Normalize text for comparison:
 *  - lower-case, NFKC
 *  - Hebrew maqaf -> space, nikud / cantillation marks stripped
 *  - Hebrew final letters folded to their regular forms
 *  - hyphens/underscores/slashes -> space, other punctuation removed
 *  - whitespace collapsed + trimmed
 */
export function normalize(input) {
  let s = String(input ?? '').normalize('NFKC').toLowerCase();
  s = s.replace(/\u05BE/g, ' ').replace(/[\u0591-\u05C7]/g, '');
  s = s.replace(/[ךםןףץ]/g, (c) => FINAL_FORMS[c]);
  s = s.replace(/[-\u2010-\u2015_\/]/g, ' ');
  s = s.replace(/[^\p{L}\p{N}\s]/gu, '');
  return s.replace(/\s+/g, ' ').trim();
}

/** Remove an optional English infinitive marker ("to run" -> "run"). Expects normalized text. */
export function stripTo(n) {
  return n.startsWith('to ') && n.length > 3 ? n.slice(3) : n;
}

/** Classic Levenshtein edit distance (iterative, O(n*m)). */
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Turn the list of accepted answers into [{norm, original}] incl. variants (no parentheses, no "to "). */
function candidates(answers, lang) {
  const out = [];
  const seen = new Set();
  const add = (text, original) => {
    let n = normalize(text);
    if (lang === 'en') n = stripTo(n);
    if (n && !seen.has(n)) { seen.add(n); out.push({ norm: n, original }); }
  };
  for (const a of answers) {
    add(a, a);
    if (/[(\[]/.test(a)) add(a.replace(/[(\[][^)\]]*[)\]]/g, ' '), a); // "word (note)" -> "word"
  }
  return out;
}

/**
 * Check a typed answer.
 * @param {string} input     what the user typed
 * @param {string[]} answers accepted answers (any one is enough)
 * @param {'en'|'he'} lang   language of the answers (en: optional "to " prefix is ignored)
 * @returns {{result:'empty'|'correct'|'almost'|'wrong', matched:string|null, distance:number}}
 *   'almost' = exactly one typo and the answer is >= 5 chars; callers treat it as correct with less credit.
 * opts.reject: Set of normalized words (e.g. every other word in the list). If the input is exactly one of
 *   them it is a different real word ("affect" for "effect"), not a typo, so no 'almost' credit.
 */
export function checkAnswer(input, answers, lang = 'en', opts = {}) {
  const { allowAlmost = true, reject = null } = opts;
  let n = normalize(input);
  if (lang === 'en') n = stripTo(n);
  if (!n) return { result: 'empty', matched: null, distance: Infinity };
  const cands = candidates(answers, lang);
  for (const c of cands) {
    if (c.norm === n) return { result: 'correct', matched: c.original, distance: 0 };
  }
  if (allowAlmost && !(reject && reject.has(n))) {
    for (const c of cands) {
      if (c.norm.length >= 5 && Math.abs(c.norm.length - n.length) <= 1 && levenshtein(c.norm, n) === 1) {
        return { result: 'almost', matched: c.original, distance: 1 };
      }
    }
  }
  return { result: 'wrong', matched: null, distance: Infinity };
}

/** Set of normalized forms (as checkAnswer compares them) of all words in a language, for opts.reject. */
export function vocabularySet(words, lang) {
  const set = new Set();
  for (const w of words) {
    for (const x of lang === 'en' ? [w.en] : w.he) {
      const n = normalize(x);
      if (n) set.add(lang === 'en' ? stripTo(n) : n);
    }
  }
  return set;
}
