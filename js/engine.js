// Level + spaced-repetition engine. Pure logic: no DOM, no localStorage.
// All state lives in a plain `progress` object passed in by the caller:
//   progress = { skill, placed, stats:{[wordId]:Stat}, streak:{last,count}, totals:{answered,correct} }
//   Stat     = { box, due, correct, wrong, seen, last }   (due = day index, last = ms timestamp)

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 6;
export const MAX_BOX = 5;
/** Days until next review, indexed by box. Box 0 = never learned. A wrong answer resets to box 1 and is due again today. */
export const INTERVALS = [0, 1, 3, 7, 14, 30];
export const LEARNED_BOX = 3;
export const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** Elo-like constants */
const K = 0.3;      // max step per answer
const SCALE = 0.5;  // steepness: 1 level difference ~ 76% expected success
/** Credit multipliers by hint tier (0 none, 1 related words, 2 first letter / length) */
export const HINT_CREDIT = [1, 0.6, 0.35];

export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const round1 = (x) => Math.round(x * 10) / 10;

export function levelLabel(skill) {
  return CEFR[clamp(Math.round(skill), MIN_LEVEL, MAX_LEVEL) - 1];
}

/** Local-calendar day number (days since 1970, in the user's timezone). */
export function dayIndex(date = new Date()) {
  return Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
}

export function newProgress() {
  return { skill: 3, placed: false, stats: {}, streak: { last: null, count: 0 }, totals: { answered: 0, correct: 0 } };
}

export function newStat(today = dayIndex()) {
  return { box: 0, due: today, correct: 0, wrong: 0, seen: 0, last: null };
}

// ---------------------------------------------------------------- skill (Elo-like)

/** Probability that a user of `skill` knows a word of `level`. */
export function expectedScore(skill, level) {
  return 1 / (1 + Math.pow(10, (level - skill) * SCALE));
}

/**
 * Credit for a correct answer (0..1): typo ("almost") and hints reduce it.
 * Typing English with a typo counts less than a typo in a Hebrew answer.
 */
export function creditFor({ almost = false, hintTier = 0, typedLang = 'en', credit = 1 } = {}) {
  let c = credit;
  if (almost) c *= typedLang === 'en' ? 0.6 : 0.85;
  c *= HINT_CREDIT[clamp(hintTier, 0, 2)];
  return c;
}

/**
 * New skill after an answer. Correct on a word above your level raises more
 * (1-expected is large); wrong on an easy word lowers more (expected is large).
 */
export function updateSkill(skill, level, correct, credit = 1) {
  const p = expectedScore(skill, level);
  const delta = correct ? K * (1 - p) * credit : -K * p;
  return clamp(skill + delta, MIN_LEVEL, MAX_LEVEL);
}

// ---------------------------------------------------------------- Leitner boxes

/** Returns an updated copy of the stat after an answer. */
/**
 * opts.learning: the word is being taught right now (Learn new words): a wrong answer still resets to box 1, but it is
 *   due tomorrow, not today (it was just practised and shown again in the same session).
 * opts.countWrong (default true): false = a wrong answer does not add to `wrong` (learning-mode retries, so a word missed
 *   twice while it was being taught does not top the "difficult words" list).
 */
export function updateStat(stat, correct, { hintTier = 0, holdBox = false, learning = false, countWrong = true } = {}, today = dayIndex(), now = Date.now()) {
  const s = { ...(stat || newStat(today)) };
  s.seen += 1;
  s.last = now;
  if (correct) {
    s.correct += 1;
    // Hint use (or holdBox): counts as correct but the box does not advance (min box 1).
    s.box = hintTier >= 1 || holdBox ? Math.max(1, s.box) : Math.min(MAX_BOX, s.box + 1);
    s.due = today + INTERVALS[s.box];
  } else {
    if (countWrong) s.wrong += 1;
    s.box = 1;
    s.due = learning ? today + INTERVALS[1] : today; // needs another look today (learning: tomorrow)
  }
  return s;
}

/** Streak bookkeeping. */
export function touchStreak(streak, today = dayIndex()) {
  const s = { last: streak?.last ?? null, count: streak?.count ?? 0 };
  if (s.last === today) return s;
  s.count = s.last === today - 1 ? s.count + 1 : 1;
  s.last = today;
  return s;
}

/** Streak to display (0 if the user missed yesterday). */
export function currentStreak(streak, today = dayIndex()) {
  if (!streak || streak.last == null) return 0;
  return streak.last >= today - 1 ? streak.count : 0;
}

/**
 * Apply one answer to progress (mutates it).
 * outcome = { correct, almost?, hintTier?, typedLang?, credit?, holdBox? (correct, but the Leitner box does not advance),
 *             skillUpdate? (default true), skillWeight? (0..1, default 1: scales the skill change),
 *             learning? (wrong -> due tomorrow, see updateStat), countWrong? (default true) }
 */
export function applyAnswer(progress, word, outcome, now = Date.now()) {
  const today = dayIndex(new Date(now));
  const prev = progress.stats[word.id];
  const wasNew = !prev || prev.box < 1;
  const skillBefore = progress.skill;
  const hintTier = outcome.hintTier || 0;
  progress.stats[word.id] = updateStat(prev, outcome.correct, { hintTier, holdBox: !!outcome.holdBox, learning: !!outcome.learning, countWrong: outcome.countWrong !== false }, today, now);
  if (outcome.skillUpdate !== false) {
    const next = updateSkill(skillBefore, word.level, outcome.correct, creditFor(outcome));
    const weight = clamp(outcome.skillWeight ?? 1, 0, 1); // learning mode: the user has never seen the word, so it says little about his level
    progress.skill = weight === 1 ? next : skillBefore + (next - skillBefore) * weight;
  }
  progress.streak = touchStreak(progress.streak, today);
  progress.totals.answered += 1;
  if (outcome.correct) progress.totals.correct += 1;
  return { skillBefore, skillAfter: progress.skill, delta: progress.skill - skillBefore, wasNew, stat: progress.stats[word.id] };
}

/** Credit multiplier when the user says "my word fits too" for a wrong answer (like an 'almost' answer). */
export const FITS_CREDIT = 0.6;
/** Cap for "my word fits too" after a wrong multiple-choice pick (trivial to claim: pick anything, tap the button). */
export const FITS_CHOICE_CREDIT = 0.3;

/**
 * Outcome of re-scoring a wrong answer as correct ("my word fits too"). Pure.
 * choice: the answer was a multiple-choice pick -> credit capped at FITS_CHOICE_CREDIT and the Leitner box does not advance.
 */
export function fitsOutcome(outcome, { choice = false } = {}) {
  const credit = (outcome.credit ?? 1) * FITS_CREDIT;
  const out = { ...outcome, correct: true, almost: false, credit };
  if (choice) { out.credit = Math.min(credit, FITS_CHOICE_CREDIT); out.holdBox = true; }
  return out;
}

/** Copy of everything applyAnswer touches for this word, so the answer can be undone with restoreProgress. */
export function snapshotProgress(progress, wordId) {
  return {
    stat: progress.stats[wordId] ? { ...progress.stats[wordId] } : undefined,
    skill: progress.skill, streak: { ...progress.streak }, totals: { ...progress.totals },
  };
}

/** Undo an applyAnswer (mutates progress). */
export function restoreProgress(progress, wordId, snap) {
  if (snap.stat) progress.stats[wordId] = { ...snap.stat }; else delete progress.stats[wordId];
  progress.skill = snap.skill;
  progress.streak = { ...snap.streak };
  progress.totals = { ...snap.totals };
}

/** Replace an already-recorded answer by another outcome without double counting (mutates progress). */
export function reviseAnswer(progress, word, snap, outcome, now = Date.now()) {
  restoreProgress(progress, word.id, snap);
  return applyAnswer(progress, word, outcome, now);
}

// ---------------------------------------------------------------- word selection

function weightedPick(items, weightFn, rng) {
  let total = 0;
  const ws = items.map((it) => { const w = Math.max(0, weightFn(it)); total += w; return w; });
  if (total <= 0) return items[Math.floor(rng() * items.length)];
  let r = rng() * total;
  for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r < 0) return items[i]; }
  return items[items.length - 1];
}

/** Weight of an unseen word for a given skill: mostly skill-1..skill+1, a few above, very few below. */
export function newWordWeight(level, skill) {
  const d = level - skill;
  if (d >= -1 && d <= 1) return 1;
  if (d > 1) return d <= 2 ? 0.12 : 0.03;
  return 0.05;
}

/**
 * Pick the next word. Mixes due (spaced repetition) and new words.
 * opts: { today, exclude:Set<id>, rng, filter(word), dueChance }
 */
export function pickWord(words, progress, opts = {}) {
  const { today = dayIndex(), exclude = new Set(), rng = Math.random, filter = null, dueChance = 0.5 } = opts;
  const due = [], fresh = [], later = [];
  for (const w of words) {
    if (exclude.has(w.id) || (filter && !filter(w))) continue;
    const s = progress.stats[w.id];
    if (!s || s.box < 1) fresh.push(w);
    else if (s.due <= today) due.push(w);
    else later.push(w);
  }
  const mostOverdue = (arr) => {
    const sorted = [...arr].sort((a, b) => progress.stats[a.id].due - progress.stats[b.id].due);
    const top = sorted.slice(0, 10);
    return top[Math.floor(rng() * top.length)];
  };
  if (due.length && (!fresh.length || rng() < dueChance)) return mostOverdue(due);
  if (fresh.length) return weightedPick(fresh, (w) => newWordWeight(w.level, progress.skill), rng);
  if (later.length) return mostOverdue(later);
  return null;
}

/** Pick an unused word at (or nearest to) a given level. */
export function pickWordAtLevel(words, level, used, rng = Math.random) {
  const pool = words.filter((w) => !used.has(w.id));
  if (!pool.length) return null;
  const best = Math.min(...pool.map((w) => Math.abs(w.level - level)));
  const near = pool.filter((w) => Math.abs(w.level - level) === best);
  return near[Math.floor(rng() * near.length)];
}

// ---------------------------------------------------------------- placement test

const PLACEMENT_STEPS = [1, 1, 0.8, 0.8, 0.6, 0.6, 0.5, 0.5, 0.4, 0.4, 0.3, 0.3];

/**
 * Adaptive staircase: start at level 3, correct -> estimate up, wrong -> down,
 * with shrinking step sizes. Result = final estimate.
 */
export function createPlacement({ total = 12, start = 3 } = {}) {
  let est = start;
  let n = 0;
  const used = new Set();
  const history = [];
  return {
    total,
    get count() { return n; },
    get done() { return n >= total; },
    get estimate() { return est; },
    get history() { return history; },
    nextLevel() { return clamp(Math.round(est), MIN_LEVEL, MAX_LEVEL); },
    pick(words, rng = Math.random) {
      const w = pickWordAtLevel(words, this.nextLevel(), used, rng);
      if (w) used.add(w.id);
      return w;
    },
    answer(word, correct) {
      const step = PLACEMENT_STEPS[Math.min(n, PLACEMENT_STEPS.length - 1)];
      est = clamp(est + (correct ? step : -step), MIN_LEVEL, MAX_LEVEL);
      n += 1;
      history.push({ id: word.id, level: word.level, correct });
    },
    result() { return round1(est); },
  };
}

// ---------------------------------------------------------------- stats for screens

export function summarize(words, stats, today = dayIndex()) {
  const byBox = [0, 0, 0, 0, 0, 0];
  let due = 0, learned = 0;
  for (const w of words) {
    const s = stats[w.id];
    const box = s ? s.box : 0;
    byBox[box] += 1;
    if (box >= LEARNED_BOX) learned += 1;
    if (s && s.box >= 1 && s.due <= today) due += 1;
  }
  return { byBox, learned, due, total: words.length };
}

/** Words with the most mistakes (wrong > 0), worst first. */
export function difficultWords(words, stats, limit = 15) {
  return words
    .map((w) => ({ word: w, stat: stats[w.id] }))
    .filter((x) => x.stat && x.stat.wrong > 0)
    .sort((a, b) => b.stat.wrong - a.stat.wrong || (a.stat.correct - b.stat.correct))
    .slice(0, limit);
}
