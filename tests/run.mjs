// Dependency-free tests:  node tests/run.mjs
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize, checkAnswer, levenshtein, vocabularySet } from '../js/check.js';
import { safeRelated, givesAway } from '../js/games/hint.js';
import * as E from '../js/engine.js';
import { parseLine, parseLines, builtInWords, formatLine } from '../js/words.js';
import { createStorage } from '../js/storage.js';
import { normalizeState } from '../js/state.js';
import { containsWord, blankSentence, splitSentence, sentencesFor, sentenceItemsFor, sentenceText, sentenceAlts, sentenceNear, knownWordSet, validSentence, wordRegex, BLANK } from '../js/sentences.js';
import { SENTENCES } from '../js/data/sentences.js';
import { buildBoard, boardPoints, shuffled } from '../js/games/match.js';
import { pickDistractors, wordShape } from '../js/games/context.js';
import * as L from '../js/learn.js';

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok   ' + name); } catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + (e && e.message)); }
}
// deterministic rng
function seeded(seed = 1) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }

console.log('check.js');
test('normalize: case, whitespace, punctuation', () => {
  assert.equal(normalize('  Hello,   World! '), 'hello world');
  assert.equal(normalize("Don't"), 'dont');
  assert.equal(normalize('well-known'), 'well known');
});
test('normalize: strips nikud and folds final letters', () => {
  assert.equal(normalize('שָׁלוֹם'), normalize('שלום'));
  assert.equal(normalize('מים'), normalize('מימ'));
  assert.equal(normalize('ספר'), 'ספר');
  assert.equal(normalize('ךםןףץ'), 'כמנפצ');
});
test('levenshtein', () => {
  assert.equal(levenshtein('kitten', 'sitting'), 3);
  assert.equal(levenshtein('', 'abc'), 3);
  assert.equal(levenshtein('same', 'same'), 0);
});
test('exact + any translation accepted', () => {
  assert.equal(checkAnswer('מצוין', ['נהדר', 'מצוין'], 'he').result, 'correct');
  assert.equal(checkAnswer('נהדר', ['נהדר', 'מצוין'], 'he').matched, 'נהדר');
});
test('final letters equal (user types regular letter at word end)', () => {
  assert.equal(checkAnswer('שלומ', ['שלום'], 'he').result, 'correct');
  assert.equal(checkAnswer('מיים', ['מים'], 'he').result, 'wrong');
});
test('nikud in answer or input', () => {
  assert.equal(checkAnswer('שלום', ['שָׁלוֹם'], 'he').result, 'correct');
});
test('English: optional "to " prefix both ways', () => {
  assert.equal(checkAnswer('run', ['to run'], 'en').result, 'correct');
  assert.equal(checkAnswer('to run', ['run'], 'en').result, 'correct');
  assert.equal(checkAnswer('TO RUN ', ['to run'], 'en').result, 'correct');
});
test('almost: distance 1 on words >= 5 chars', () => {
  const r = checkAnswer('recieve', ['receive'], 'en');
  assert.equal(r.result, 'wrong'); // transposition = distance 2
  const r2 = checkAnswer('recive', ['receive'], 'en');
  assert.equal(r2.result, 'almost'); assert.equal(r2.matched, 'receive');
  assert.equal(checkAnswer('appel', ['apple'], 'en').result, 'wrong'); // swap = 2
  assert.equal(checkAnswer('aple', ['apple'], 'en').result, 'almost');
});
test('no "almost" for short words', () => {
  assert.equal(checkAnswer('cta', ['cat'], 'en').result, 'wrong');
  assert.equal(checkAnswer('dag', ['dog'], 'en').result, 'wrong');
});
test('almost can be disabled', () => {
  assert.equal(checkAnswer('aple', ['apple'], 'en', { allowAlmost: false }).result, 'wrong');
});
test('empty input', () => {
  assert.equal(checkAnswer('   ', ['x'], 'en').result, 'empty');
  assert.equal(checkAnswer('!!', ['x'], 'en').result, 'empty');
});
test('parenthetical notes in answers are optional', () => {
  assert.equal(checkAnswer('לדעוך', ['לדעוך (פועל)'], 'he').result, 'correct');
});
test('wrong answer', () => {
  assert.equal(checkAnswer('banana', ['apple'], 'en').result, 'wrong');
});
test('typing a different real word is wrong, not "almost" (affect vs effect)', () => {
  const vocab = vocabularySet([{ en: 'effect', he: ['השפעה'] }, { en: 'affect', he: ['להשפיע'] }, { en: 'to advise', he: ['לייעץ'] }], 'en');
  assert.equal(checkAnswer('affect', ['effect'], 'en', { reject: vocab }).result, 'wrong');
  assert.equal(checkAnswer('efect', ['effect'], 'en', { reject: vocab }).result, 'almost');
  assert.equal(checkAnswer('effect', ['effect'], 'en', { reject: vocab }).result, 'correct');
  assert.ok(vocab.has('advise'));
  const heVocab = vocabularySet([{ en: 'x', he: ['להשפיע'] }], 'he');
  assert.equal(checkAnswer('להשפיע', ['להשפיעה'], 'he', { reject: heVocab }).result, 'wrong');
});

console.log('hint.js');
test('related-word hints never give the answer away', () => {
  assert.ok(givesAway('disagree', 'agree')); assert.ok(givesAway('building', 'build')); assert.ok(givesAway('invitation', 'invite'));
  assert.ok(givesAway('to run', 'run')); assert.ok(!givesAway('decision', 'decide')); assert.ok(!givesAway('cat', 'catch'));
  const w = { en: 'agree', related: ['accept', 'consent', 'disagree', 'Agree'] };
  assert.deepEqual(safeRelated(w, ['agree']), ['accept', 'consent']);
  assert.deepEqual(safeRelated({ en: 'x', related: ['big', 'large'] }, ['large']), ['big']); // synonyms accepted as answers are hidden too
});
for (const w of builtInWords()) {
  for (const r of safeRelated(w, [w.en])) if (normalize(r) === normalize(w.en)) throw new Error('hint leaks answer: ' + w.en);
}

test('built-in word list: 1500+ words, well-formed, no duplicates, clean related words', () => {
  const ws = builtInWords();
  assert.ok(ws.length >= 1500, 'only ' + ws.length);
  const seen = new Set();
  for (const w of ws) {
    const k = w.en.toLowerCase();
    assert.ok(!seen.has(k), 'duplicate: ' + w.en); seen.add(k);
    assert.ok(w.level >= 1 && w.level <= 6, 'level: ' + w.en);
    for (const x of w.he) assert.ok(/^[א-ת][א-ת '"()-]*$/.test(x), 'odd Hebrew in ' + w.en + ': ' + x);
    assert.ok(w.related.length >= 2, 'related: ' + w.en);
    for (const r of w.related) assert.ok(/^[A-Za-z']+$/.test(r), 'related must be one plain word: ' + w.en + ' / ' + r);
  }
  for (const [uk, us] of [['neighbour', 'neighbor'], ['colour', 'color'], ['centre', 'center'], ['favour', 'favor']])
    assert.ok(!(seen.has(uk) && seen.has(us)), 'British + American duplicate: ' + uk);
});

console.log('engine.js');
test('levelLabel', () => {
  assert.equal(E.levelLabel(1), 'A1'); assert.equal(E.levelLabel(3.4), 'B1'); assert.equal(E.levelLabel(3.6), 'B2'); assert.equal(E.levelLabel(6), 'C2');
});
test('expectedScore decreases with level', () => {
  assert.ok(E.expectedScore(3, 1) > E.expectedScore(3, 3));
  assert.ok(E.expectedScore(3, 3) > E.expectedScore(3, 5));
  assert.ok(Math.abs(E.expectedScore(3, 3) - 0.5) < 1e-9);
});
test('correct on harder word raises more', () => {
  const hard = E.updateSkill(3, 5, true) - 3, easy = E.updateSkill(3, 1, true) - 3;
  assert.ok(hard > easy && easy >= 0);
});
test('wrong on easier word lowers more', () => {
  const easy = 3 - E.updateSkill(3, 1, false), hard = 3 - E.updateSkill(3, 5, false);
  assert.ok(easy > hard && hard > 0);
});
test('hint / almost reduce gain', () => {
  const full = E.updateSkill(3, 4, true, E.creditFor({}));
  const h1 = E.updateSkill(3, 4, true, E.creditFor({ hintTier: 1 }));
  const h2 = E.updateSkill(3, 4, true, E.creditFor({ hintTier: 2 }));
  const al = E.updateSkill(3, 4, true, E.creditFor({ almost: true, typedLang: 'en' }));
  assert.ok(full > h1 && h1 > h2 && h2 > 3);
  assert.ok(full > al);
  assert.ok(E.creditFor({ almost: true, typedLang: 'en' }) < E.creditFor({ almost: true, typedLang: 'he' }));
});
test('skill is clamped to 1..6', () => {
  assert.equal(E.updateSkill(1, 1, false), 1);
  assert.ok(E.updateSkill(6, 6, true) <= 6);
  let s = 5.99; for (let i = 0; i < 50; i++) s = E.updateSkill(s, 6, true); assert.ok(s <= 6);
});
test('Leitner: correct advances box and schedules by interval', () => {
  let s = E.updateStat(null, true, {}, 100, 0);
  assert.equal(s.box, 1); assert.equal(s.due, 101);
  s = E.updateStat(s, true, {}, 101, 0); assert.equal(s.box, 2); assert.equal(s.due, 104);
  s = E.updateStat(s, true, {}, 104, 0); assert.equal(s.box, 3); assert.equal(s.due, 111);
  s = E.updateStat(s, true, {}, 111, 0); s = E.updateStat(s, true, {}, 125, 0);
  assert.equal(s.box, 5); assert.equal(s.due, 125 + 30);
  s = E.updateStat(s, true, {}, 155, 0); assert.equal(s.box, 5);
  assert.equal(s.correct, 6);
});
test('Leitner: wrong answer goes back to box 1, due today', () => {
  let s = { box: 4, due: 50, correct: 3, wrong: 0, seen: 3, last: null };
  s = E.updateStat(s, false, {}, 60, 5);
  assert.equal(s.box, 1); assert.equal(s.due, 60); assert.equal(s.wrong, 1); assert.equal(s.last, 5);
});
test('Leitner: hint use does not advance box', () => {
  let s = E.updateStat({ box: 2, due: 0, correct: 1, wrong: 0, seen: 1, last: null }, true, { hintTier: 1 }, 10, 0);
  assert.equal(s.box, 2);
  s = E.updateStat(null, true, { hintTier: 2 }, 10, 0); assert.equal(s.box, 1);
});
test('streak', () => {
  let s = E.touchStreak({ last: null, count: 0 }, 10); assert.deepEqual(s, { last: 10, count: 1 });
  s = E.touchStreak(s, 10); assert.equal(s.count, 1);
  s = E.touchStreak(s, 11); assert.equal(s.count, 2);
  s = E.touchStreak(s, 14); assert.equal(s.count, 1);
  assert.equal(E.currentStreak({ last: 10, count: 5 }, 11), 5);
  assert.equal(E.currentStreak({ last: 10, count: 5 }, 12), 0);
});
test('applyAnswer updates skill, stats, totals, streak', () => {
  const p = E.newProgress();
  const w = { id: 'x', level: 5 };
  const r = E.applyAnswer(p, w, { correct: true }, Date.UTC(2026, 0, 10, 12));
  assert.ok(r.wasNew && r.delta > 0 && p.skill > 3);
  assert.equal(p.totals.answered, 1); assert.equal(p.totals.correct, 1);
  assert.equal(p.stats.x.box, 1); assert.equal(p.streak.count, 1);
  const before = p.skill;
  E.applyAnswer(p, w, { correct: true, skillUpdate: false }, Date.UTC(2026, 0, 10, 13));
  assert.equal(p.skill, before);
});
test('pickWord: new words mostly near skill; some above', () => {
  const words = [];
  for (let l = 1; l <= 6; l++) for (let i = 0; i < 40; i++) words.push({ id: `w${l}_${i}`, level: l });
  const p = E.newProgress(); p.skill = 3.4;
  const rng = seeded(7); const counts = [0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 2000; i++) counts[E.pickWord(words, p, { rng }).level] += 1;
  const near = counts[3] + counts[4] + counts[2];
  assert.ok(near / 2000 > 0.8, 'near=' + near);
  assert.ok(counts[5] + counts[6] > 0, 'some above expected');
});
test('pickWord: due words are mixed in; respects exclude and filter', () => {
  const words = Array.from({ length: 30 }, (_, i) => ({ id: 'a' + i, level: 3 }));
  const p = E.newProgress();
  p.stats.a0 = { box: 2, due: 5, correct: 1, wrong: 0, seen: 1, last: 0 };
  p.stats.a1 = { box: 2, due: 99, correct: 1, wrong: 0, seen: 1, last: 0 }; // not due
  const rng = seeded(3); let dueHits = 0;
  for (let i = 0; i < 400; i++) { const w = E.pickWord(words, p, { today: 10, rng }); if (w.id === 'a0') dueHits++; assert.notEqual(w.id, 'a1'); }
  assert.ok(dueHits > 120 && dueHits < 280, 'dueHits=' + dueHits);
  const ex = new Set(['a0']);
  for (let i = 0; i < 100; i++) assert.notEqual(E.pickWord(words, p, { today: 10, rng, exclude: ex }).id, 'a0');
  assert.equal(E.pickWord(words, p, { filter: () => false }), null);
});
test('pickWord: falls back to not-yet-due words when nothing else', () => {
  const words = [{ id: 'a', level: 1 }];
  const p = E.newProgress(); p.stats.a = { box: 3, due: 500, correct: 1, wrong: 0, seen: 1, last: 0 };
  assert.equal(E.pickWord(words, p, { today: 1 }).id, 'a');
});
test('placement: all correct -> high, all wrong -> low, 12 questions', () => {
  const words = builtInWords();
  const run = (fn) => {
    const pl = E.createPlacement(); const rng = seeded(5); let n = 0;
    while (!pl.done) { const w = pl.pick(words, rng); pl.answer(w, fn(w, n)); n++; }
    assert.equal(n, 12); return pl.result();
  };
  assert.ok(run(() => true) >= 5.5);
  assert.ok(run(() => false) <= 1.5);
  const mid = run((w) => w.level <= 4); // knows up to level 4
  assert.ok(mid >= 3.2 && mid <= 5, 'mid=' + mid);
  const low = run((w) => w.level <= 2);
  assert.ok(low >= 1.5 && low <= 3.2, 'low=' + low);
});
test('placement: goes up on correct, down on wrong, no repeated words', () => {
  const words = builtInWords(); const pl = E.createPlacement(); const rng = seeded(9);
  const w1 = pl.pick(words, rng); const l0 = pl.nextLevel(); pl.answer(w1, true); assert.ok(pl.nextLevel() >= l0);
  const l1 = pl.nextLevel(); const w2 = pl.pick(words, rng); pl.answer(w2, false); assert.ok(pl.nextLevel() <= l1);
  assert.notEqual(w1.id, w2.id);
});
test('summarize + difficultWords', () => {
  const words = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const stats = { a: { box: 4, due: 0, correct: 4, wrong: 0 }, b: { box: 1, due: 0, correct: 0, wrong: 3 }, c: { box: 2, due: 99, correct: 1, wrong: 1 } };
  const s = E.summarize(words, stats, 5);
  assert.deepEqual(s.byBox, [0, 1, 1, 0, 1, 0]); assert.equal(s.learned, 1); assert.equal(s.due, 2);
  assert.deepEqual(E.difficultWords(words, stats).map((x) => x.word.id), ['b', 'c']);
});

console.log('words.js / state / storage');
test('parseLine', () => {
  assert.deepEqual(parseLine('dog|כלב|1|cat,pet'), { en: 'dog', he: ['כלב'], level: 1, related: ['cat', 'pet'] });
  assert.deepEqual(parseLine(' wane | לדעוך / להתמעט |auto'), { en: 'wane', he: ['לדעוך', 'להתמעט'], level: null, related: [] });
  assert.equal(parseLine('// comment'), null); assert.equal(parseLine('nohebrew|'), null); assert.equal(parseLine(''), null);
  assert.equal(parseLine('a|ב|9').level, 6);
});
test('parseLines reports bad lines; formatLine round-trips', () => {
  const r = parseLines('a|ב|2|x\n\nbroken\nc|ד/ה|4|y,z');
  assert.equal(r.words.length, 2); assert.deepEqual(r.bad, [3]);
  assert.deepEqual(parseLine(formatLine({ en: 'c', he: ['ד', 'ה'], level: 4, related: ['y', 'z'] })), r.words[1]);
});
test('built-in word list is sane', () => {
  const ws = builtInWords();
  assert.ok(ws.length >= 400);
  const ids = new Set(ws.map((w) => w.id)); assert.equal(ids.size, ws.length, 'unique ids');
  for (const w of ws) { assert.ok(w.en && w.he.length && w.level >= 1 && w.level <= 6, w.id); assert.equal(w.custom, false); }
  for (let l = 1; l <= 6; l++) assert.ok(ws.some((w) => w.level === l), 'level ' + l);
});
test('storage with injected backend + failure fallback', () => {
  const m = new Map();
  const st = createStorage({ getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) });
  st.setJSON('k', { a: 1 }); assert.deepEqual(st.getJSON('k'), { a: 1 }); assert.equal(st.getJSON('nope', 5), 5);
  const bad = createStorage({ getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('quota'); }, removeItem() {} });
  assert.equal(bad.setJSON('k', 1), false); assert.equal(bad.getJSON('k', 'fb'), 'fb');
});
test('normalizeState repairs junk and keeps valid data', () => {
  const d = normalizeState({ settings: { lang: 'zz', direction: 'he-en' }, progress: { skill: 99, placed: 1 }, custom: [{ en: 'x', he: ['ב'], level: 99 }, { bad: true }] });
  assert.equal(d.settings.lang, 'he'); assert.equal(d.settings.direction, 'he-en'); assert.equal(d.progress.skill, 3);
  assert.equal(d.custom.length, 1); assert.equal(d.custom[0].level, 6); assert.equal(d.custom[0].custom, true);
  assert.equal(normalizeState(null).custom.length, 0);
});
test('normalizeState sanitizes junk stats / streak / custom words from an imported file', () => {
  const d = normalizeState({
    progress: { stats: { a: { box: 'x', due: '5', correct: -2 }, b: null, c: { box: 99, due: 10.5, last: 'y' } }, streak: { last: 'yesterday', count: 'z' }, totals: { answered: 3, correct: 9 } },
    custom: [{ id: 'c:1', en: ' cat ', he: ['חתול', '', 5] }, { id: 'c:1', en: 'dog', he: ['כלב'], related: 'oops' }, { en: '   ', he: ['x'] }, { en: 'y', he: [null, ''] }],
  });
  assert.deepEqual(d.progress.stats.a, { box: 0, due: 0, correct: 0, wrong: 0, seen: 0, last: null });
  assert.equal(d.progress.stats.b, undefined);
  assert.equal(d.progress.stats.c.box, 5); assert.equal(d.progress.stats.c.due, 10);
  assert.deepEqual(d.progress.streak, { last: null, count: 0 });
  assert.deepEqual(d.progress.totals, { answered: 3, correct: 3 });
  assert.equal(d.custom.length, 2);
  assert.equal(d.custom[0].en, 'cat'); assert.deepEqual(d.custom[0].he, ['חתול', '5']);
  assert.notEqual(d.custom[0].id, d.custom[1].id, 'duplicate ids made unique');
  assert.deepEqual(d.custom[1].related, []);
  // the engine keeps working on sanitized data (no NaN)
  const p = d.progress; E.applyAnswer(p, { id: 'a', level: 3 }, { correct: true });
  assert.ok(Number.isFinite(p.stats.a.due) && Number.isFinite(p.skill));
  assert.equal(E.summarize([{ id: 'c' }], p.stats, 0).byBox.length, 6);
});

console.log('sentences + new games');
test('containsWord: whole word only, case-insensitive', () => {
  assert.ok(containsWord('They decided to abandon the plan.', 'abandon'));
  assert.ok(containsWord('Abandon ship!', 'abandon'));
  assert.ok(!containsWord('They abandoned the plan.', 'abandon'));
  assert.ok(!containsWord('The cat sat.', 'at'));
  assert.ok(!containsWord('anything', ''));
  assert.ok(containsWord('He said it\'s fine, so agree.', 'agree'));
});
test('blankSentence replaces the exact word (all occurrences) and keeps the rest', () => {
  assert.equal(blankSentence('They decided to abandon the plan.', 'abandon'), `They decided to ${BLANK} the plan.`);
  assert.equal(blankSentence('Abandon it, do not abandon me.', 'abandon'), `${BLANK} it, do not ${BLANK} me.`);
  assert.equal(blankSentence('They abandoned it.', 'abandon'), 'They abandoned it.');
  assert.equal(blankSentence('Fish (raw) is fine.', 'fish (raw)'), `${BLANK} is fine.`);
  assert.deepEqual(splitSentence('Do not abandon me', 'abandon'), [{ text: 'Do not ', hit: false }, { text: 'abandon', hit: true }, { text: ' me', hit: false }]);
});
test('sentencesFor: built-in data, custom sentence, invalid sentence ignored', () => {
  assert.ok(sentencesFor({ en: 'abandon' }).length >= 1);
  assert.equal(sentencesFor({ en: 'zzzunknown' }).length, 0);
  assert.deepEqual(sentencesFor({ en: 'foo', custom: true, sentence: 'I like foo a lot.' }), ['I like foo a lot.']);
  assert.deepEqual(sentencesFor({ en: 'foo', custom: true, sentence: 'I like food.' }), []);
});
test('sentencesFor: object-prototype names are not sentence keys', () => {
  for (const en of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) assert.deepEqual(sentencesFor({ en, he: ['x'] }), []);
});
test('validSentence: trimmed, must contain the word, length limit', () => {
  assert.equal(validSentence('  I like foo.  ', 'foo'), 'I like foo.');
  assert.equal(validSentence('I like food.', 'foo'), null);
  assert.equal(validSentence('', 'foo'), null);
  assert.equal(validSentence(42, 'foo'), null);
  assert.equal(validSentence('foo ' + 'x'.repeat(400), 'foo'), null);
  // a long stored sentence is dropped, not cut (cutting could remove the word)
  assert.equal('sentence' in normalizeState({ custom: [{ id: 'c:1', en: 'foo', he: ['א'], sentence: 'x'.repeat(320) + ' foo.' }] }).custom[0], false);
});
test('sentence data: 300+ words, each sentence has its word as a whole word, 1-2 per word', () => {
  const keys = Object.keys(SENTENCES);
  assert.ok(keys.length >= 300, 'only ' + keys.length);
  const known = new Set(builtInWords().map((w) => w.en.toLowerCase()));
  let covered = 0;
  for (const k of keys) {
    assert.equal(k, k.toLowerCase());
    const list = SENTENCES[k];
    assert.ok(Array.isArray(list) && list.length >= 1 && list.length <= 2, 'count: ' + k);
    for (const entry of list) {
      const sn = sentenceText(entry);
      assert.ok(containsWord(sn, k), `"${sn}" must contain "${k}"`);
      assert.ok(blankSentence(sn, k).includes(BLANK), 'blank: ' + k);
      assert.ok(!blankSentence(sn, k).toLowerCase().match(new RegExp('\\b' + k + '\\b')), 'leaks: ' + k);
      assert.ok(sn.length >= 20 && sn.length <= 140 && /[.!?]$/.test(sn), 'shape: ' + sn);
    }
    if (known.has(k)) covered += 1;
  }
  assert.ok(covered >= 300, 'built-in words with a sentence: ' + covered);
});
test('sentence alternates: valid shape, not the word itself, not already in the sentence', () => {
  let n = 0;
  for (const [k, list] of Object.entries(SENTENCES)) for (const e of list) {
    if (typeof e === 'string') continue;
    n += 1;
    const alt = sentenceAlts(e), near = sentenceNear(e);
    assert.ok(typeof e.s === 'string' && alt.length + near.length >= 1 && alt.length <= 8 && near.length <= 12, 'shape: ' + k);
    assert.ok(e.alt === undefined || Array.isArray(e.alt), 'alt array: ' + k);
    assert.ok(e.near === undefined || Array.isArray(e.near), 'near array: ' + k);
    // "a ____" / "an ____": full-credit alternates must take the same article as the answer
    const m = wordRegex(k, 'iu').exec(e.s);
    const art = e.s.slice(0, m.index).match(/(an?)\s+$/i)?.[1].toLowerCase();
    for (const a of [...alt, ...near]) {
      assert.ok(/^[a-z]+( [a-z]+)?$/.test(a), 'alt format: ' + a);
      assert.notEqual(a, k);
      assert.ok(!containsWord(e.s, a), `alt "${a}" already in "${e.s}"`);
      assert.ok(!givesAway(a, k), `alt "${a}" is just a form of "${k}"`);
    }
    for (const a of alt) {
      if (art) assert.equal(art === 'an', /^[aeiou]/.test(a), `"${art} ${a}" in "${e.s}"`);
    }
    const all = [...alt, ...near];
    assert.equal(new Set(all).size, all.length, 'duplicate alt/near: ' + k);
    // nothing else in the sentence gives the answer away (e.g. "achievement" next to the "achieve" blank)
    for (const x of blankSentence(e.s, k).match(/\p{L}{4,}/gu) || []) assert.ok(!givesAway(x, k), `"${x}" gives away "${k}"`);
  }
  assert.ok(n >= 40, 'alternates: ' + n);
});
test('sentenceItemsFor: plain strings and {s, alt} both work; sentencesFor returns text', () => {
  const map = { foo: ['I like foo a lot.', { s: 'We often foo in the park.', alt: ['bar', 'baz'] }] };
  assert.deepEqual(sentenceItemsFor({ en: 'foo' }, map), [{ s: 'I like foo a lot.', alt: [], near: [] }, { s: 'We often foo in the park.', alt: ['bar', 'baz'], near: [] }]);
  assert.deepEqual(sentenceItemsFor({ en: 'foo' }, { foo: [{ s: 'We foo here.', near: ['qux'] }] }), [{ s: 'We foo here.', alt: [], near: ['qux'] }]);
  assert.deepEqual(sentenceNear('x'), []);
  assert.deepEqual(sentencesFor({ en: 'foo' }, map), ['I like foo a lot.', 'We often foo in the park.']);
  assert.deepEqual(sentenceAlts('x'), []);
  assert.deepEqual(sentenceItemsFor({ en: 'hinder' }).map((x) => x.alt).flat().slice(0, 2), ['hamper', 'impede']);
  assert.deepEqual(sentenceItemsFor({ en: 'foo', custom: true, sentence: 'I like foo.' }), [{ s: 'I like foo.', alt: [], near: [] }]);
});
test('alt answers are accepted by checkAnswer as fully correct (with "to", case)', () => {
  const r = checkAnswer(' To Hamper ', ['hinder', 'hamper', 'impede'], 'en', { reject: new Set(['hamper', 'hinder']) });
  assert.equal(r.result, 'correct'); assert.equal(r.matched, 'hamper');
  assert.equal(checkAnswer('hamperr', ['hinder', 'hamper'], 'en').result, 'almost');
  assert.equal(checkAnswer('block', ['hinder', 'hamper'], 'en').result, 'wrong');
});
test('knownWordSet: list words, related words, sentence words and alts', () => {
  const k = knownWordSet([{ en: 'Abandon', related: ['desert', 'leave behind'] }, { en: 'to run', related: [] }], { foo: ['The cat sat down.', { s: 'It is a foo.', alt: ['zzalt'] }] });
  for (const w of ['abandon', 'desert', 'leave behind', 'run', 'cat', 'sat', 'zzalt', 'foo']) assert.ok(k.has(w), w);
  assert.ok(!k.has('qwertyx'));
  assert.ok(knownWordSet([]).has('rescue'));
  assert.ok(knownWordSet([], { foo: [{ s: 'It is a foo.', near: ['zznear'] }] }).has('zznear'));
  // function words are not "real answers": typing "the" or "is" must not offer "my word fits too"
  const all = knownWordSet(builtInWords());
  for (const fw of ['the', 'a', 'is', 'and', 'to', 'you', 'dont', "don't"]) assert.ok(!all.has(fw.replace("'", '')), fw);
});
test('pickDistractors never offers an alternate of the sentence', () => {
  const words = builtInWords();
  const w = words.find((x) => x.en === 'hinder');
  const alts = ['hamper', 'impede', 'obstruct', 'delay'];
  const extra = [...words, ...alts.map((a, i) => ({ id: 'x' + i, en: a, he: ['x' + a], level: w.level, related: [] }))];
  for (let s = 1; s <= 30; s++) {
    const d = pickDistractors(w, extra, 'Bad weather may ____ the rescue work.', seeded(s), 3, alts);
    assert.ok(d.every((x) => !alts.includes(x.en)), 'alt offered: ' + d.map((x) => x.en));
  }
  // tiny pool: without the exclusion the alternates are the nearest options, with it they vanish
  const tiny = [w, ...alts.map((a, i) => ({ id: 'y' + i, en: a, he: ['y' + a], level: w.level })), { id: 'z1', en: 'ponder', he: ['zz1'], level: w.level }, { id: 'z2', en: 'muster', he: ['zz2'], level: w.level }];
  assert.ok(pickDistractors(w, tiny, '', seeded(1), 3).some((x) => alts.includes(x.en)));
  assert.deepEqual(pickDistractors(w, tiny, '', seeded(1), 3, alts).map((x) => x.en).sort(), ['muster', 'ponder']);
});
test('"my word fits too": outcome is correct with 0.6 credit; revise counts the answer once', () => {
  const o = E.fitsOutcome({ correct: false, hintTier: 0, typedLang: 'en' });
  assert.equal(o.correct, true); assert.equal(o.almost, false); assert.equal(E.creditFor(o), E.FITS_CREDIT);
  assert.equal(E.creditFor(E.fitsOutcome({ correct: false, typedLang: 'en', credit: 0.8 })), 0.8 * E.FITS_CREDIT);
  const w = { id: 'b:x', level: 4 };
  const now = Date.UTC(2026, 0, 10, 12);
  const mk = () => { const p = E.newProgress(); E.applyAnswer(p, { id: 'b:y', level: 3 }, { correct: true }, now); return p; };
  const p = mk(); const before = JSON.parse(JSON.stringify(p));
  const snap = E.snapshotProgress(p, w.id);
  E.applyAnswer(p, w, { correct: false, typedLang: 'en' }, now);
  assert.ok(p.skill < before.skill && p.stats[w.id].wrong === 1);
  E.reviseAnswer(p, w, snap, o, now);
  const direct = mk(); E.applyAnswer(direct, w, o, now);
  assert.deepEqual(p, direct);                       // same as if the answer had been "fits" from the start
  assert.equal(p.totals.answered, before.totals.answered + 1);
  assert.equal(p.totals.correct, before.totals.correct + 1);
  assert.equal(p.stats[w.id].wrong, 0); assert.equal(p.stats[w.id].correct, 1);
  assert.ok(p.skill > before.skill);
  E.restoreProgress(p, w.id, snap);                  // a word never seen before is removed again
  assert.deepEqual(p, before);
});
test('"my word fits too" in choices mode: credit capped at 0.3, Leitner box does not advance', () => {
  const o = E.fitsOutcome({ correct: false, hintTier: 0, typedLang: 'en', credit: 0.8 }, { choice: true });
  assert.equal(o.correct, true); assert.equal(o.holdBox, true);
  assert.ok(E.creditFor(o) <= E.FITS_CHOICE_CREDIT + 1e-9 && E.FITS_CHOICE_CREDIT <= 0.3);
  assert.equal(E.fitsOutcome({ correct: false }).holdBox, undefined);          // typing mode: unchanged
  const now = Date.UTC(2026, 0, 10, 12);
  const today = E.dayIndex(new Date(now));
  const w = { id: 'b:x', level: 4 };
  for (const startBox of [0, 2, 5]) {
    const p = E.newProgress();
    if (startBox) p.stats[w.id] = { ...E.newStat(today - 10), box: startBox, due: today, seen: 3, correct: 2 };
    const before = JSON.parse(JSON.stringify(p));
    const snap = E.snapshotProgress(p, w.id);
    E.applyAnswer(p, w, { correct: false, credit: 0.8 }, now);
    E.reviseAnswer(p, w, snap, o, now);
    assert.equal(p.stats[w.id].box, Math.max(1, startBox), 'box held: ' + startBox);
    assert.equal(p.stats[w.id].wrong, 0); assert.equal(p.totals.answered, 1); assert.equal(p.totals.correct, 1);
    assert.equal(p.streak.count, 1);
    // skill gain is smaller than a normal correct choice answer
    const q = JSON.parse(JSON.stringify(before)); E.applyAnswer(q, w, { correct: true, credit: 0.8 }, now);
    assert.ok(p.skill > before.skill && p.skill < q.skill);
    E.restoreProgress(p, w.id, snap); assert.deepEqual(p, before);         // undo is exact
  }
  // revising twice from the same snapshot still counts once
  const p = E.newProgress(); const snap = E.snapshotProgress(p, w.id);
  E.applyAnswer(p, w, { correct: false }, now); E.reviseAnswer(p, w, snap, o, now); E.reviseAnswer(p, w, snap, o, now);
  assert.equal(p.totals.answered, 1); assert.equal(p.stats[w.id].seen, 1);
});
test('normalizeState keeps a valid custom sentence, drops one without the word, validates contextMode', () => {
  const d = normalizeState({ settings: { contextMode: 'type' }, custom: [
    { id: 'c:1', en: 'foo', he: ['א'], level: 3, sentence: ' I like foo. ' },
    { id: 'c:2', en: 'bar', he: ['ב'], level: 3, sentence: 'Nothing here.' }] });
  assert.equal(d.settings.contextMode, 'type');
  assert.equal(d.custom[0].sentence, 'I like foo.');
  assert.equal('sentence' in d.custom[1], false);
  assert.equal(normalizeState({ settings: { contextMode: 'zzz' } }).settings.contextMode, 'mixed');
  assert.equal(normalizeState(null).settings.contextMode, 'mixed');
});
test('parseLine: optional 5th field is the example sentence', () => {
  assert.equal(parseLine('foo|פו|3|a,b|I like foo.').sentence, 'I like foo.');
  assert.equal('sentence' in parseLine('foo|פו|3|a,b'), false);
  assert.equal(parseLine(formatLine({ en: 'foo', he: ['פו'], level: 3, related: [], sentence: 'I like foo.' })).sentence, 'I like foo.');
});
test('pickDistractors: 3 distinct wrong options near the level, no synonyms / answer', () => {
  const words = builtInWords();
  const w = words.find((x) => x.en === 'abandon');
  const d = pickDistractors(w, words, SENTENCES.abandon[0], seeded(3));
  assert.equal(d.length, 3);
  assert.equal(new Set(d.map((x) => x.en)).size, 3);
  assert.ok(d.every((x) => x.id !== w.id && Math.abs(x.level - w.level) <= 1));
  const syn = [{ id: 'a', en: 'big', he: ['גדול'], level: 1 }, { id: 'b', en: 'large', he: ['גדול'], level: 1 }, { id: 'c', en: 'tiny', he: ['זעיר'], level: 1 }];
  assert.deepEqual(pickDistractors(syn[0], syn, '', seeded(1)).map((x) => x.en), ['tiny']);
});
test('buildBoard: 6 distinct words, no duplicate first-Hebrew or English, respects exclude', () => {
  const words = builtInWords().concat([
    { id: 'c:x', en: 'Dog', he: ['כלב'], level: 1, related: [], custom: true },   // duplicates built-in dog (EN + first HE)
    { id: 'c:y', en: 'hound', he: ['כלב', 'חיה'], level: 1, related: [], custom: true }]);
  const p = E.newProgress();
  for (let seed = 1; seed <= 25; seed++) {
    const b = buildBoard(words, p, { rng: seeded(seed) });
    assert.equal(b.length, 6);
    assert.equal(new Set(b.map((x) => x.id)).size, 6);
    assert.equal(new Set(b.map((x) => x.he[0])).size, 6);
    assert.equal(new Set(b.map((x) => x.en.toLowerCase())).size, 6);
  }
  const first = buildBoard(words, p, { rng: seeded(5) });
  const second = buildBoard(words, p, { rng: seeded(5), exclude: new Set(first.map((x) => x.id)) });
  assert.ok(second.every((x) => !first.some((y) => y.id === x.id)));
  assert.equal(buildBoard(words.slice(0, 3), p).length, 3);
});
test('buildBoard: no tile can also be a correct translation of another word on the board', () => {
  const words = [
    { id: '1', en: 'big', he: ['גדול'], level: 1 }, { id: '2', en: 'large', he: ['רחב', 'גדול'], level: 1 },
    { id: '3', en: 'wide', he: ['רחב'], level: 1 }, { id: '4', en: 'cat', he: ['חתול'], level: 1 }, { id: '5', en: 'dog', he: ['כלב'], level: 1 }];
  for (let seed = 1; seed <= 20; seed++) {
    const b = buildBoard(words, E.newProgress(), { rng: seeded(seed) });
    for (const x of b) for (const y of b) if (x !== y) assert.ok(!y.he.map(normalize).includes(normalize(x.he[0])), x.en + ' / ' + y.en);
    assert.ok(b.length >= 3);
  }
});
test('pickDistractors: phrasal verbs get phrasal options, verbs get verbs', () => {
  const words = builtInWords();
  assert.deepEqual(wordShape({ en: 'give up', he: ['לוותר'] }), { multi: true, verb: true, adv: false });
  assert.deepEqual(wordShape({ en: 'rarely', he: ['לעיתים נדירות'] }), { multi: false, verb: false, adv: true });
  const gu = words.find((x) => x.en === 'give up');
  for (let s = 1; s <= 10; s++) assert.ok(pickDistractors(gu, words, '', seeded(s)).every((x) => /\s/.test(x.en)));
  const ab = words.find((x) => x.en === 'abandon');
  for (let s = 1; s <= 10; s++) assert.ok(pickDistractors(ab, words, SENTENCES.abandon[0], seeded(s)).every((x) => wordShape(x).verb && !/\s/.test(x.en)));
  // "an ____": options start with a vowel sound too, so the article does not give the answer away
  const ex = words.find((x) => x.en === 'exhibition');
  for (let s = 1; s <= 10; s++) assert.ok(pickDistractors(ex, words, 'We visited an exhibition of modern art.', seeded(s)).every((x) => /^[aeiou]/i.test(x.en)));
  assert.deepEqual(wordShape({ en: 'attempt', he: ['ניסיון', 'לנסות'] }).verb, false); // main translation decides
});
test('buildBoard: prefers due words and words near the level', () => {
  const words = builtInWords();
  const p = E.newProgress(); p.skill = 5;
  const due = words.filter((w) => w.level === 5).slice(0, 4);
  for (const w of due) p.stats[w.id] = { box: 1, due: -5, correct: 1, wrong: 0, seen: 1, last: 0 };
  let hits = 0, nearTotal = 0, n = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const b = buildBoard(words, p, { rng: seeded(seed), today: 0 });
    hits += b.filter((w) => due.includes(w)).length;
    nearTotal += b.filter((w) => Math.abs(w.level - 5) <= 1).length; n += b.length;
  }
  assert.ok(hits > 30 * 1.5, 'due words included: ' + hits);
  assert.ok(nearTotal / n > 0.6, 'near level share ' + nearTotal / n);
});
test('boardPoints: pairs, mistakes and speed bonus', () => {
  assert.deepEqual(boardPoints({ pairs: 6, mistakes: 0, seconds: 10 }), { base: 60, bonus: 30, total: 90 });
  assert.equal(boardPoints({ pairs: 6, mistakes: 2, seconds: 45 }).total, 50);
  assert.equal(boardPoints({ pairs: 6, mistakes: 20, seconds: 99 }).total, 0);
  assert.ok(boardPoints({ pairs: 6, mistakes: 0, seconds: 20 }).bonus > boardPoints({ pairs: 6, mistakes: 0, seconds: 30 }).bonus);
});
test('shuffled keeps all items', () => {
  assert.deepEqual([...shuffled([1, 2, 3, 4, 5], seeded(2))].sort(), [1, 2, 3, 4, 5]);
});

console.log('learn.js');
const lw = (id, level, he = [id + '-he'], extra = {}) => ({ id, en: id, he, level, related: [], ...extra });
test('unseenWords / unseenByLevel: only words without stats or box 0', () => {
  const words = [lw('a', 1), lw('b', 2), lw('c', 2), lw('d', 6)];
  const p = E.newProgress();
  p.stats.b = { box: 1, due: 0, correct: 1, wrong: 0, seen: 1, last: 0 };
  p.stats.c = { box: 0, due: 0, correct: 0, wrong: 0, seen: 0, last: null };
  assert.deepEqual(L.unseenWords(words, p).map((w) => w.id), ['a', 'c', 'd']);
  assert.deepEqual(L.unseenByLevel(words, p), [1, 1, 0, 0, 0, 1]);
});
test('chooseNewWords: unseen only, right count, prefers words with sentences and the target level', () => {
  const words = builtInWords();
  const p = E.newProgress(); p.skill = 5;
  for (const w of words.slice(0, 40)) p.stats[w.id] = { box: 2, due: 0, correct: 2, wrong: 0, seen: 2, last: 0 };
  const hasS = (w) => sentencesFor(w).length > 0;
  for (let s = 1; s <= 10; s++) {
    const pick = L.chooseNewWords(words, p, { count: 10, rng: seeded(s) });
    assert.equal(pick.length, 10);
    assert.equal(new Set(pick.map((w) => w.id)).size, 10);
    assert.ok(pick.every((w) => L.isUnseen(p, w)));
    assert.ok(pick.every((w) => Math.abs(w.level - 5.5) <= 1.5), 'near level ' + pick.map((w) => w.level));
    assert.ok(pick.filter(hasS).length >= 8, 'sentences preferred');
  }
  // a fixed level is filled from that level first
  const l3 = L.chooseNewWords(words, p, { count: 20, focus: 3, rng: seeded(3) });
  assert.ok(l3.every((w) => w.level === 3));
  // too few at the level: the rest comes from the nearest levels
  const few = words.filter((w) => w.level === 6).slice(3);
  const pf = E.newProgress();
  for (const w of few) pf.stats[w.id] = { box: 1, due: 0, correct: 1, wrong: 0, seen: 1, last: 0 };
  const mix = L.chooseNewWords(words, pf, { count: 10, focus: 6, rng: seeded(4) });
  assert.equal(mix.length, 10);
  assert.equal(mix.filter((w) => w.level === 6).length, 3);
  assert.ok(mix.filter((w) => w.level !== 6).every((w) => w.level === 5));
  assert.deepEqual(L.chooseNewWords(words, p, { count: 5, focus: 'auto', rng: seeded(1) }).length, 5);
  assert.equal(L.chooseNewWords([], p).length, 0);
});
test('nearestLevelWithWords / waitingAtLevel / targetLevel', () => {
  assert.equal(L.nearestLevelWithWords([0, 0, 0, 5, 0, 2], 3), 4);
  assert.equal(L.nearestLevelWithWords([0, 0, 0, 0, 0, 0], 3), null);
  assert.equal(L.nearestLevelWithWords([4, 0, 0, 0, 0, 0], 1), null); // itself is excluded
  assert.equal(L.targetLevel(5.8), 6);
  assert.equal(L.targetLevel(3), 3.5);
  const words = [lw('a', 2), lw('b', 3), lw('c', 4), lw('d', 5)];
  const p = E.newProgress(); p.skill = 3;
  assert.equal(L.waitingAtLevel(words, p), 2); // target 3.5: levels 3 and 4
});
test('applyKnown: box 3, due in 7 days, counts for the streak but not as an answer', () => {
  const p = E.newProgress();
  const now = Date.UTC(2026, 5, 10, 12);
  L.applyKnown(p, { id: 'x' }, now);
  const s = p.stats.x, today = E.dayIndex(new Date(now));
  assert.equal(s.box, 3); assert.equal(s.due, today + 7);
  assert.equal(p.totals.answered, 0); assert.equal(p.streak.count, 1);
  assert.equal(E.summarize([{ id: 'x' }], p.stats, today).learned, 1);
  p.stats.y = { box: 5, due: 0, correct: 4, wrong: 0, seen: 4, last: 0 };
  assert.equal(L.knownStat(p.stats.y).box, 5); // never lowers a box
});
test('skillWeight scales the skill change; learning outcomes hold the box at 1 due tomorrow', () => {
  const word = { id: 'w', level: 6 };
  const a = E.newProgress(), b = E.newProgress(), c = E.newProgress();
  E.applyAnswer(a, word, { correct: true });
  E.applyAnswer(b, word, { correct: true, skillWeight: L.LEARN_SKILL_WEIGHT });
  E.applyAnswer(c, word, { correct: false });
  const full = a.skill - 3, light = b.skill - 3;
  assert.ok(full > 0 && Math.abs(light - full * 0.3) < 1e-9);
  const d = E.newProgress(), now = Date.UTC(2026, 5, 10, 12), today = E.dayIndex(new Date(now));
  E.applyAnswer(d, word, { correct: false, holdBox: true, skillWeight: 0.3 }, now);
  E.applyAnswer(d, word, { correct: true, holdBox: true, skillWeight: 0.3 }, now);
  E.applyAnswer(d, word, { correct: true, holdBox: true, skillWeight: 0.3 }, now);
  assert.equal(d.stats.w.box, 1); assert.equal(d.stats.w.due, today + 1);
  assert.equal(d.stats.w.wrong, 1); assert.equal(d.totals.answered, 3);
});
test('pickMeaningDistractors: 3 words, none sharing a translation with the answer or each other', () => {
  const words = builtInWords();
  for (let s = 1; s <= 40; s++) {
    const w = words[(s * 37) % words.length];
    const ds = L.pickMeaningDistractors(w, words, { rng: seeded(s) });
    assert.equal(ds.length, 3);
    const seen = new Set(w.he.map(normalize));
    for (const d of ds) {
      assert.notEqual(d.id, w.id);
      for (const x of d.he.map(normalize)) { assert.ok(!seen.has(x), `${w.en} / ${d.en} share ${x}`); }
      d.he.forEach((x) => seen.add(normalize(x)));
    }
    assert.ok(ds.every((d) => Math.abs(d.level - w.level) <= 1), 'same level preferred');
  }
  const small = [lw('a', 3, ['x']), lw('b', 3, ['x']), lw('c', 3, ['y']), lw('d', 3, ['y', 'z'])];
  const sm = L.pickMeaningDistractors(small[0], small).map((d) => d.id);
  assert.ok(sm.length === 1 && ['c', 'd'].includes(sm[0])); // b shares x; c and d share y, so only one of them
});
test('englishAnswers: synonyms with the same Hebrew word are accepted', () => {
  const a = lw('begin', 2, ['להתחיל']), b = lw('start', 1, ['להתחיל', 'התחלה']), c = lw('stop', 1, ['לעצור']);
  assert.deepEqual(L.englishAnswers(a, [a, b, c]), ['begin', 'start']);
});
test('createPractice: round A then round B, every word right once in each', () => {
  const ws = ['a', 'b', 'c', 'd', 'e'].map((x) => lw(x, 3));
  const pr = L.createPractice(ws, { rng: seeded(5) });
  const rounds = [];
  while (!pr.done) { const c = pr.current(); rounds.push(c.round); pr.answer(true); }
  assert.deepEqual(rounds, ['A', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'B']);
  assert.equal(pr.current(), null);
  for (const r of ['A', 'B']) assert.deepEqual(pr.history.filter((x) => x.round === r).map((x) => x.id).sort(), ['a', 'b', 'c', 'd', 'e']);
  assert.equal(pr.doneItems, 10); assert.equal(pr.totalItems, 10);
});
test('createPractice: a wrong answer is re-queued (max 2 extra times), then let go', () => {
  const ws = ['a', 'b', 'c', 'd', 'e'].map((x) => lw(x, 3));
  const pr = L.createPractice(ws, { rng: seeded(2) });
  const first = pr.current().word.id;
  let r = pr.answer(false);
  assert.equal(r.requeued, true);
  // it comes back a few places later, flagged as a retry, within the same round
  const order = [];
  for (let i = 0; i < 4; i++) { const c = pr.current(); order.push(c.word.id + (c.retry ? '!' : '')); pr.answer(true); }
  assert.ok(order.includes(first + '!'), order.join());
  assert.equal(pr.round, 1);
  // wrong 3 times in a row on the same word: 2 requeues, then let go and counted failed
  const pr2 = L.createPractice([lw('z', 3)], { rng: seeded(1) });
  assert.deepEqual(pr2.answer(false), { requeued: true, failed: false });
  assert.equal(pr2.current().retry, true);
  assert.deepEqual(pr2.answer(false), { requeued: true, failed: false });
  assert.deepEqual(pr2.answer(false), { requeued: false, failed: true });
  assert.ok(pr2.failedIds.has('z'));
  assert.equal(pr2.current().round, 'B'); // moved on to round B
  let guard = 0;
  while (!pr2.done && guard++ < 20) pr2.answer(false);
  assert.ok(pr2.done && guard <= 3, 'always terminates');
  assert.equal(pr2.history.length, 6);
});
test('createPractice: empty list is done; learnSummary', () => {
  const pr = L.createPractice([]);
  assert.ok(pr.done); assert.equal(pr.current(), null);
  assert.deepEqual(L.learnSummary({ history: [{ correct: true }, { correct: false }, { correct: true }, { correct: true }], studied: [1, 2], knownCount: 1 }),
    { learned: 2, known: 1, answers: 4, right: 3, accuracy: 75 });
  assert.equal(L.learnSummary({}).accuracy, 0);
});
test('learnOutcome: practised words end in box 1 due tomorrow, even after wrong answers; retries do not pile up', () => {
  const now = Date.UTC(2026, 5, 10, 12), today = E.dayIndex(new Date(now));
  const word = { id: 'w', level: 5 };
  // wrong, wrong (retry), right (retry) in round A; wrong then right (retry) in round B
  const p = E.newProgress();
  E.applyAnswer(p, word, L.learnOutcome({ correct: false }), now);
  const s1 = p.skill;
  E.applyAnswer(p, word, L.learnOutcome({ correct: false }, { retry: true }), now);
  assert.equal(p.skill, s1, 'a retry does not move the level');
  E.applyAnswer(p, word, L.learnOutcome({ correct: true }, { retry: true }), now);
  E.applyAnswer(p, word, L.learnOutcome({ correct: false }), now);
  E.applyAnswer(p, word, L.learnOutcome({ correct: true }, { retry: true }), now);
  assert.equal(p.stats.w.box, 1); assert.equal(p.stats.w.due, today + 1);
  assert.equal(p.stats.w.wrong, 2, 'at most one mistake per round'); assert.equal(p.stats.w.seen, 5);
  assert.equal(p.totals.answered, 5); assert.equal(p.totals.correct, 2);
  assert.ok(Number.isFinite(p.skill) && p.skill >= 1 && p.skill <= 6);
  // a word let go after failing: still box 1, due tomorrow (not today)
  const q = E.newProgress();
  for (let i = 0; i < 3; i++) E.applyAnswer(q, word, L.learnOutcome({ correct: false }, { retry: i > 0 }), now);
  assert.equal(q.stats.w.box, 1); assert.equal(q.stats.w.due, today + 1); assert.equal(q.stats.w.wrong, 1);
  assert.equal(E.summarize([word], q.stats, today).due, 0);
  // normal games are unchanged: a wrong answer is due today and always counted
  const g = E.newProgress();
  E.applyAnswer(g, word, { correct: false }, now); E.applyAnswer(g, word, { correct: false }, now);
  assert.equal(g.stats.w.due, today); assert.equal(g.stats.w.wrong, 2);
  // the skill estimate is never pushed out of range by many learning answers
  const r = E.newProgress(); r.skill = 1;
  for (let i = 0; i < 50; i++) E.applyAnswer(r, { id: 'x' + i, level: 6 }, L.learnOutcome({ correct: false }), now);
  assert.equal(r.skill, 1);
  r.skill = 6;
  for (let i = 0; i < 50; i++) E.applyAnswer(r, { id: 'y' + i, level: 1 }, L.learnOutcome({ correct: true }), now);
  assert.equal(r.skill, 6);
});
test('learning moves the level only lightly: no change from recognition, capped per session', () => {
  const now = Date.UTC(2026, 5, 10, 12);
  const p = E.newProgress(); p.skill = 3.3;
  E.applyAnswer(p, { id: 'r', level: 6 }, L.learnOutcome({ correct: true, credit: 0.8 }, { recognition: true }), now);
  assert.equal(p.skill, 3.3);
  const start = p.skill;
  for (let i = 0; i < 10; i++) { E.applyAnswer(p, { id: 'w' + i, level: 6 }, L.learnOutcome({ correct: true }), now); p.skill = L.capSkill(p.skill, start); }
  assert.ok(Math.abs(p.skill - (start + L.LEARN_SKILL_CAP)) < 1e-9, String(p.skill));
  assert.equal(L.capSkill(0.5, 1.1), 1); assert.equal(L.capSkill(6.4, 5.9), 6); assert.equal(L.capSkill(3.05, 3), 3.05);
});
test('unmarkKnown: undo "I already know this" restores the previous state (unseen again)', () => {
  const p = E.newProgress();
  const w = { id: 'k', level: 3 };
  L.applyKnown(p, w);
  assert.equal(L.isUnseen(p, w), false);
  L.unmarkKnown(p, w.id, undefined);
  assert.equal(L.isUnseen(p, w), true); assert.equal(p.stats.k, undefined);
  const prev = { box: 0, due: 5, correct: 0, wrong: 0, seen: 0, last: null };
  p.stats.k = { ...prev };
  L.applyKnown(p, w);
  L.unmarkKnown(p, w.id, prev);
  assert.deepEqual(p.stats.k, prev);
});
test('pickMeaningDistractors: near-identical translations ("לטפל" / "לטפל ב", "x (note)") are never both offered', () => {
  const handle = lw('handle', 4, ['לטפל', 'ידית']), dealWith = lw('deal with', 4, ['לטפל ב', 'להתמודד עם']);
  const invoke = lw('invoke', 6, ['להפעיל']), exert = lw('exert', 6, ['להפעיל (מאמץ)']);
  const other = ['a', 'b', 'c', 'd'].map((x) => lw(x, 4, [x + 'ש']));
  for (let s = 1; s <= 20; s++) {
    const all = [handle, dealWith, invoke, exert, ...other];
    assert.ok(!L.pickMeaningDistractors(handle, all, { rng: seeded(s) }).some((d) => d.id === 'deal with'));
    assert.ok(!L.pickMeaningDistractors(dealWith, all, { rng: seeded(s) }).some((d) => d.id === 'handle'));
    assert.ok(!L.pickMeaningDistractors(invoke, all, { rng: seeded(s) }).some((d) => d.id === 'exert'));
  }
  const words = builtInWords();
  const byEn = (e) => words.find((w) => w.en === e);
  for (const [a, b] of [['handle', 'deal with'], ['get along', 'manage'], ['invoke', 'exert']]) {
    if (!byEn(a) || !byEn(b)) continue;
    for (let s = 1; s <= 30; s++) assert.ok(!L.pickMeaningDistractors(byEn(a), words, { rng: seeded(s) }).some((d) => d.en === b), a + ' / ' + b);
  }
});
test('round B accepts "to " before a verb and typos via check.js; createPractice handles 1 word and all-known', () => {
  const w = lw('abandon', 4, ['לנטוש']);
  const ans = L.englishAnswers(w, [w]);
  assert.equal(checkAnswer('to abandon', ans, 'en').result, 'correct');
  assert.equal(checkAnswer('  Abandon ', ans, 'en').result, 'correct');
  assert.equal(checkAnswer('abandn', ans, 'en').result, 'almost');
  assert.equal(normalize('לָנְטוֹשׁ'), normalize('לנטוש'));
  const one = L.createPractice([w], { rng: seeded(3) });
  const seen = [];
  while (!one.done) { seen.push(one.current().round); one.answer(true); }
  assert.deepEqual(seen, ['A', 'B']);
  assert.equal(L.createPractice([]).current(), null);
  // worst case: every answer wrong -> at most 3 tries per word per round, then the session ends
  const ws = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'].map((x) => lw(x, 3));
  const pr = L.createPractice(ws, { rng: seeded(9) });
  let n = 0;
  while (!pr.done && n < 1000) { pr.answer(false); n++; }
  assert.equal(n, 10 * 3 * 2); assert.equal(pr.failedIds.size, 10);
});
test('state: learnCount / learnLevel settings are validated', () => {
  assert.equal(normalizeState({}).settings.learnCount, 10);
  assert.equal(normalizeState({}).settings.learnLevel, 'auto');
  const s = normalizeState({ settings: { learnCount: 15, learnLevel: 4 } }).settings;
  assert.equal(s.learnCount, 15); assert.equal(s.learnLevel, 4);
  const bad = normalizeState({ settings: { learnCount: 7, learnLevel: 9 } }).settings;
  assert.equal(bad.learnCount, 10); assert.equal(bad.learnLevel, 'auto');
});

console.log('project');
const root = join(fileURLToPath(import.meta.url), '..', '..');
function walk(d) { return readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; }); }
test('service worker precache lists every app file', () => {
  const sw = readFileSync(join(root, 'sw.js'), 'utf8');
  const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'icons'].flatMap((d) => walk(join(root, d)).map((p) => relative(root, p).replaceAll('\\', '/')))];
  for (const f of files) assert.ok(sw.includes(`'./${f}'`), 'missing in sw.js: ' + f);
});
test('i18n: en and he have the same keys; every t(...) key exists', () => {
  const src = readFileSync(join(root, 'js/i18n.js'), 'utf8');
  const a = src.indexOf('const en = {'), b = src.indexOf('const he = {'), c = src.indexOf('const DICT');
  const keys = (s) => new Set([...s.matchAll(/(?:^|[,{ ])([a-zA-Z0-9]+): ['"]/gm)].map((m) => m[1]));
  const ke = keys(src.slice(a, b)), kh = keys(src.slice(b, c));
  assert.deepEqual([...ke].filter((k) => !kh.has(k)), []); assert.deepEqual([...kh].filter((k) => !ke.has(k)), []);
  const used = new Set();
  for (const f of walk(join(root, 'js')).filter((p) => p.endsWith('.js') && !p.includes('data') && !p.endsWith('i18n.js')))
    for (const m of readFileSync(f, 'utf8').matchAll(/\bt\(\s*(?:[^'"()]*\?\s*)?'([A-Za-z0-9]+)'(?:\s*:\s*'([A-Za-z0-9]+)')?/g)) { used.add(m[1]); if (m[2]) used.add(m[2]); }
  assert.deepEqual([...used].filter((k) => !ke.has(k)), []);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
