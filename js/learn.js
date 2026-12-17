// "Learn new words" mode: pure logic (no DOM, no storage) so it can be unit-tested in Node.
//   - which words are offered (never seen = no stats / box 0), near a chosen or automatic level
//   - the practice queue: round A (recognition, 4 choices) then round B (recall, typing), with the requeue rule
//   - "I already know this", the summary numbers
import { clamp, dayIndex, touchStreak, newStat, INTERVALS, MIN_LEVEL, MAX_LEVEL } from './engine.js';
import { normalize } from './check.js';
import { sentenceItemsFor } from './sentences.js';

export const LEARN_COUNTS = [5, 10, 15, 20];
export const DEFAULT_LEARN_COUNT = 10;
/** A wrong answer puts the word back into the queue at most this many extra times (per round). */
export const MAX_REQUEUE = 2;
/** "I already know this" puts the word straight into this Leitner box. */
export const KNOWN_BOX = 3;
/** Learning-mode answers move the skill estimate only this much (the user has never seen these words). */
export const LEARN_SKILL_WEIGHT = 0.3;
/** One learning session can move the skill estimate at most this much (up or down). */
export const LEARN_SKILL_CAP = 0.2;
/** How far above the skill estimate the automatic mode aims. */
export const AUTO_OFFSET = 0.5;

export function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------------------------------------------------------------- choosing words

/** Never answered: no stats, or box 0. */
export const isUnseen = (progress, word) => {
  const s = progress.stats[word.id];
  return !s || s.box < 1;
};

export const unseenWords = (words, progress) => words.filter((w) => isUnseen(progress, w));

/** Unseen words per level, as an array indexed by level - 1 (6 entries). */
export function unseenByLevel(words, progress) {
  const counts = [0, 0, 0, 0, 0, 0];
  for (const w of words) if (isUnseen(progress, w)) counts[clamp(w.level, MIN_LEVEL, MAX_LEVEL) - 1] += 1;
  return counts;
}

/** Level the automatic mode aims at: around the skill estimate, slightly above. */
export const targetLevel = (skill) => clamp(skill + AUTO_OFFSET, MIN_LEVEL, MAX_LEVEL);

/** Unseen words close to the automatic target (the number shown on the home screen). */
export function waitingAtLevel(words, progress) {
  const target = targetLevel(progress.skill);
  return words.filter((w) => isUnseen(progress, w) && Math.abs(w.level - target) <= 1).length;
}

/** Nearest level (other than `level`) that still has unseen words; null if none. counts = unseenByLevel(). */
export function nearestLevelWithWords(counts, level) {
  let best = null;
  for (let l = MIN_LEVEL; l <= MAX_LEVEL; l++) {
    if (l === level || !counts[l - 1]) continue;
    if (best === null || Math.abs(l - level) < Math.abs(best - level)) best = l;
  }
  return best;
}

/**
 * Pick `count` unseen words. focus = 'auto' (around the skill estimate, slightly above: a soft preference) or a
 * level 1-6 (that level first, then the nearest ones if it has too few). Words with example sentences are
 * preferred; the rest is random. Returned in random order.
 */
export function chooseNewWords(words, progress, { count = DEFAULT_LEARN_COUNT, focus = 'auto', rng = Math.random, hasSentence = (w) => sentenceItemsFor(w).length > 0 } = {}) {
  const auto = focus === 'auto' || !Number.isFinite(Number(focus));
  const target = auto ? targetLevel(progress.skill) : clamp(Math.round(Number(focus)), MIN_LEVEL, MAX_LEVEL);
  const scored = unseenWords(words, progress).map((w) => {
    const d = Math.abs(w.level - target);
    // auto: a soft preference (sentence or luck can move a word by about one level); fixed level: strictly nearest first
    const key = auto ? d + (hasSentence(w) ? 0 : 0.5) + rng() * 0.4 : d * 10 + (hasSentence(w) ? 0 : 1) + rng() * 0.5;
    return { w, key };
  });
  scored.sort((a, b) => a.key - b.key);
  return shuffle(scored.slice(0, Math.max(0, count)).map((x) => x.w), rng);
}

// ---------------------------------------------------------------- "I already know this"

/** Stat for a word the user says he knows: box KNOWN_BOX, due after that box's interval. */
export function knownStat(stat, today = dayIndex(), now = Date.now()) {
  const s = { ...(stat || newStat(today)) };
  s.box = Math.max(s.box, KNOWN_BOX);
  s.due = today + INTERVALS[s.box];
  s.last = now;
  return s;
}

/** Undo "I already know this" for one word: put back the stat it had before (none = unseen again). Mutates progress. */
export function unmarkKnown(progress, wordId, prevStat) {
  if (prevStat) progress.stats[wordId] = { ...prevStat }; else delete progress.stats[wordId];
}

/**
 * Outcome passed to ctx.record() for a practice answer. Practised words stay in box 1 due tomorrow (holdBox +
 * learning), the level estimate moves only LEARN_SKILL_WEIGHT as much, and a retry (the answer was just shown) neither
 * moves the level nor adds another mistake to the word's stats.
 */
export function learnOutcome(extra, { retry = false, recognition = false } = {}) {
  const o = { ...extra, holdBox: true, learning: true, skillWeight: LEARN_SKILL_WEIGHT };
  // recognition (round A) comes seconds after the study card: it says nothing about the level
  if (retry || recognition) o.skillUpdate = false;
  if (retry) o.countWrong = false;
  return o;
}

/** Keep the skill estimate within LEARN_SKILL_CAP of its value when the session started. */
export const capSkill = (skill, start, cap = LEARN_SKILL_CAP) => clamp(skill, Math.max(MIN_LEVEL, start - cap), Math.min(MAX_LEVEL, start + cap));

/** Mark a word known (mutates progress; counts as activity for the streak, not as an answer). */
export function applyKnown(progress, word, now = Date.now()) {
  const today = dayIndex(new Date(now));
  progress.stats[word.id] = knownStat(progress.stats[word.id], today, now);
  progress.streak = touchStreak(progress.streak, today);
  return progress.stats[word.id];
}

// ---------------------------------------------------------------- practice material

/** Hebrew side shown on a choice button: the first two translations. */
export const meaningLabel = (w) => w.he.slice(0, 2).join(' / ');

const heSet = (w) => new Set(w.he.map(normalize));
// trailing Hebrew prepositions that do not change the core meaning ("לטפל ב" ~ "לטפל", "להסתדר עם" ~ "להסתדר")
// (normalized text: final letters are folded, so "עם" is "עמ" and "מן" is "מנ")
const TRAILING_PREP = /\s+(ב|ל|מ|את|עמ|על|אל|של|כ|מנ|לגבי)$/;
/**
 * Comparison keys of a word's Hebrew side, looser than heSet: notes in parentheses dropped ("להפעיל (מאמץ)" ->
 * "להפעיל") and a trailing preposition dropped. Two words sharing a key would both look right as a meaning choice.
 */
export function heKeys(w) {
  const keys = new Set();
  for (const raw of w.he) {
    for (const v of [raw, String(raw).replace(/[(\[][^)\]]*[)\]]/g, ' ')]) {
      const n = normalize(v);
      if (!n) continue;
      keys.add(n);
      keys.add(n.replace(TRAILING_PREP, ''));
    }
  }
  return keys;
}
const looksLikeVerb = (w) => /^ל[א-ת]{2,}/.test(String(w.he[0] || '').trim());

/**
 * Wrong choices for round A: words of the same (or the nearest) level and similar shape (verb / not verb) that
 * share NO Hebrew translation with the answer or with each other (so exactly one choice is right; compared with
 * heKeys, so "לטפל ב" and "לטפל" count as the same).
 */
export function pickMeaningDistractors(word, words, { n = 3, rng = Math.random } = {}) {
  const mine = heKeys(word);
  const verb = looksLikeVerb(word);
  const cands = words
    .filter((x) => x.id !== word.id && x.en.trim().toLowerCase() !== word.en.trim().toLowerCase() && x.he.length)
    .map((x) => ({ x, key: Math.abs(x.level - word.level) * 2 + (looksLikeVerb(x) === verb ? 0 : 1) + rng() * 0.9 }))
    .sort((a, b) => a.key - b.key);
  const taken = new Set(mine);
  const out = [];
  for (const { x } of cands) {
    if (out.length >= n) break;
    const set = heKeys(x);
    if ([...set].some((s) => taken.has(s))) continue;
    set.forEach((s) => taken.add(s));
    out.push(x);
  }
  return out;
}

/** Accepted English answers for round B: the word itself plus other words with the same Hebrew translation. */
export function englishAnswers(word, words) {
  const mine = heSet(word);
  const alts = new Set();
  for (const x of words) {
    if (x.id === word.id || x.en.trim().toLowerCase() === word.en.trim().toLowerCase()) continue;
    if (x.he.some((s) => mine.has(normalize(s)))) alts.add(x.en);
  }
  return [word.en, ...alts];
}

// ---------------------------------------------------------------- practice queue

/**
 * Practice state machine over the studied words. Round 'A' (recognition) first, then 'B' (recall).
 * A wrong answer re-queues the word a few places later in the same round, at most `maxRequeue` extra times; after
 * that it is let go (counted as failed) so a round always ends. A round ends when every word was answered right once
 * (or let go).
 *   current() -> { word, round, retry } | null     answer(correct) -> { requeued, failed }
 */
export function createPractice(words, { rng = Math.random, maxRequeue = MAX_REQUEUE, gap = 3 } = {}) {
  const rounds = ['A', 'B'];
  let r = 0;
  let queue = [];
  let doneItems = 0;
  const history = [];   // [{id, round, correct}]
  const failed = new Set();
  const newQueue = () => shuffle(words, rng).map((word) => ({ word, extra: 0 }));
  const total = words.length;
  queue = words.length ? newQueue() : [];
  if (!words.length) r = rounds.length;
  return {
    get done() { return r >= rounds.length; },
    get history() { return history; },
    get failedIds() { return failed; },
    get round() { return Math.min(r, rounds.length - 1) + 1; },
    get totalItems() { return total * rounds.length; },
    get doneItems() { return doneItems; },
    get roundSize() { return total; },
    /** Words finished in the current round. */
    get roundDone() { return total - new Set(queue.map((q) => q.word.id)).size; },
    current() {
      if (r >= rounds.length || !queue.length) return null;
      const q = queue[0];
      return { word: q.word, round: rounds[r], retry: q.extra > 0 };
    },
    answer(correct) {
      const q = queue.shift();
      if (!q) return { requeued: false, failed: false };
      history.push({ id: q.word.id, round: rounds[r], correct: !!correct });
      let requeued = false, gaveUp = false;
      if (!correct) {
        if (q.extra < maxRequeue) {
          q.extra += 1;
          queue.splice(Math.min(gap, queue.length), 0, q);
          requeued = true;
        } else { gaveUp = true; failed.add(q.word.id); }
      }
      if (!requeued) doneItems += 1;
      if (!queue.length) {
        r += 1;
        if (r < rounds.length) { queue = newQueue(); if (queue.length > 1 && queue[0].word.id === q.word.id) queue.push(queue.shift()); }
      }
      return { requeued, failed: gaveUp };
    },
  };
}

// ---------------------------------------------------------------- summary

/**
 * Numbers for the summary screen. history = practice.history ([{id, round, correct}]), studied = words that were
 * practised, knownCount = words marked "I already know this".
 */
export function learnSummary({ history = [], studied = [], knownCount = 0 }) {
  const answers = history.length;
  const right = history.filter((x) => x.correct).length;
  return { learned: studied.length, known: knownCount, answers, right, accuracy: answers ? Math.round((right / answers) * 100) : 0 };
}
