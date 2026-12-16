// Game: Word in context - fill in the blank of an example sentence (type the word or pick from 4).
// The Hebrew meaning is NOT shown before answering (no giveaway); it appears in the feedback.
import { h, en, he } from '../ui.js';
import { t } from '../i18n.js';
import { checkAnswer, normalize, vocabularySet } from '../check.js';
import { sentencesFor, blankSentence, splitSentence, containsWord, wordRegex } from '../sentences.js';
import { runGame } from './session.js';
import { createHint, givesAway } from './hint.js';
import { speakerButton, feedbackBox, answerInput } from './common.js';

const hasSentence = (w) => sentencesFor(w).length > 0;

function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * Rough word shape, so the wrong options look like they could fit the blank: multi-word (phrasal verb),
 * verb (the main Hebrew translation is an infinitive: starts with ל), adverb (-ly). Only used for ranking.
 * Only the main translation counts: "attempt|ניסיון/לנסות" is mostly used as a noun.
 */
const NOT_VERBS = new Set(['לילה', 'לקוח', 'לחישה', 'לעולם', 'לפעמים', 'לעיתים', 'לכאורה', 'למרות', 'לגיטימי', 'לוחמני',
  'לקוני', 'לבבי', 'לוהט', 'לעגני', 'לשון', 'למופת', 'לאומנות', 'לימון', 'לגמרי', 'לבסוף', 'לאחרונה', 'לפני', 'לאחר']);

export function wordShape(w) {
  const multi = /\s/.test(w.en.trim());
  const first = String(w.he[0] || '').trim().split(/\s+/)[0];
  const verb = /^ל[א-ת]{3,}$/.test(first) && !NOT_VERBS.has(first);
  const adv = !verb && /ly$/i.test(w.en.trim());
  return { multi, verb, adv };
}

function shapeDistance(a, b) {
  return (a.multi !== b.multi ? 3 : 0) + (a.verb !== b.verb ? 1.5 : 0) + (a.adv !== b.adv ? 1 : 0);
}

/**
 * Wrong options for the multiple-choice mode: words of the same (or the nearest) level and a similar shape
 * (verb / phrasal verb / adverb) that are not the answer, not a synonym (shared Hebrew translation), not a
 * near-copy of it, and not already in the sentence.
 */
export function pickDistractors(word, words, sentence = '', rng = Math.random, n = 3) {
  const myHe = new Set(word.he.map(normalize));
  const seen = new Set([word.en.trim().toLowerCase()]);
  const pool = [];
  for (const x of words) {
    const key = x.en.trim().toLowerCase();
    if (x.id === word.id || seen.has(key)) continue;
    if (x.he.some((s) => myHe.has(normalize(s)))) continue;
    if (givesAway(x.en, word.en) || (sentence && containsWord(sentence, x.en))) continue;
    seen.add(key);
    pool.push(x);
  }
  const shape = wordShape(word);
  // "a ____" / "an ____" before the blank gives away the first sound: prefer options that fit the article too.
  const vowel = (s) => /^[aeiou]/i.test(s.trim());
  const art = sentence ? wordRegex(word.en, 'iu').exec(sentence) : null;
  const before = art ? sentence.slice(0, art.index).match(/\b(an?)\s+$/i) : null;
  const articleMiss = (x) => (before && vowel(x.en) !== vowel(word.en) ? 2 : 0);
  const score = (x) => Math.abs(x.level - word.level) + shapeDistance(shape, wordShape(x)) + articleMiss(x);
  return shuffle(pool, rng).map((x) => [x, score(x)]).sort((a, b) => a[1] - b[1]).slice(0, n).map((p) => p[0]);
}

function start(container, ctx) {
  const vocab = vocabularySet(ctx.words, 'en');

  const play = (view) => {
    const w = view.word;
    const list = sentencesFor(w);
    const sentence = list[Math.floor(Math.random() * list.length)];
    const blanked = blankSentence(sentence, w.en);
    let mode = ctx.state.settings.contextMode || 'mixed';
    if (mode === 'mixed') mode = Math.random() < 0.5 ? 'choice' : 'type';

    const hint = createHint(view, { answers: [w.en], lang: 'en' });
    const out = h('div', { class: 'out' });
    const card = h('div', { class: 'card question' },
      h('div', { class: 'muted center' }, t(mode === 'choice' ? 'contextPick' : 'contextType')),
      h('div', { class: 'sentence', dir: 'ltr', lang: 'en' }, blanked));
    let done = false;

    function feedback(kind, res, typed) {
      const full = h('div', { class: 'answer-line sentence-full', dir: 'ltr', lang: 'en' },
        splitSentence(sentence, w.en).map((p) => (p.hit ? h('strong', { class: 'hit' }, p.text) : p.text)));
      const meaning = h('div', { class: 'answer-line' }, t('meaning') + ' ', he(w.he.join(' / ')));
      let fb;
      if (kind === 'ok') fb = feedbackBox('ok', '✓ ' + t('correct'), full, meaning);
      else if (kind === 'almost') {
        fb = feedbackBox('almost', '≈ ' + t('almost'),
          h('div', null, t('yourAnswer') + ' ', en(typed)), h('div', null, t('correctSpelling') + ' ', en(res.matched)), full, meaning);
      } else fb = feedbackBox('bad', '✗ ' + t('notQuite'), h('div', null, t('correctAnswer') + ' ', en(w.en, 'prompt-sm')), full, meaning);
      fb.append(h('div', { class: 'row center' }, speakerButton(ctx, sentence)));
      out.append(fb, view.nextButton());
    }

    if (mode === 'choice') {
      const options = shuffle([w, ...pickDistractors(w, ctx.words, sentence)]);
      const buttons = options.map((o, i) => h('button', {
        class: 'btn choice', type: 'button', dir: 'ltr', lang: 'en', onclick: () => pick(o, i),
      }, h('span', { class: 'choice-num muted', 'aria-hidden': 'true' }, String(i + 1)), o.en));
      const grid = h('div', { class: 'choices' }, buttons);
      view.body.append(card, hint.el, grid, out);
      const pick = (o, i) => {
        if (done) return;
        done = true;
        const correct = o.id === w.id;
        view.answer({ correct, hintTier: hint.getTier(), typedLang: 'en', credit: 0.8 });
        hint.lock();
        buttons.forEach((b, k) => {
          b.disabled = true;
          if (options[k].id === w.id) b.classList.add('right');
          else if (k === i) b.classList.add('wrong');
        });
        feedback(correct ? 'ok' : 'bad');
      };
      view.onKey((e) => {
        const n = Number(e.key);
        if (n >= 1 && n <= options.length) { e.preventDefault(); pick(options[n - 1], n - 1); }
      });
      return;
    }

    const input = answerInput('en', t('typeEnglish'));
    const form = h('form', { class: 'answer-form', onsubmit: (e) => { e.preventDefault(); submit(input.value, false); } },
      input,
      h('div', { class: 'row wrap' },
        h('button', { class: 'btn primary big', type: 'submit' }, t('check')),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => submit('', true) }, t('dontKnow'))));
    view.body.append(card, hint.el, form, out);
    input.focus();

    function submit(value, giveUp) {
      if (done) return;
      let res = { result: 'wrong', matched: null };
      if (!giveUp) {
        res = checkAnswer(value, [w.en], 'en', { reject: vocab });
        if (res.result === 'empty') { input.focus(); return; }
      }
      done = true;
      const correct = res.result === 'correct' || res.result === 'almost';
      view.answer({ correct, almost: res.result === 'almost', hintTier: hint.getTier(), typedLang: 'en' });
      input.disabled = true;
      hint.lock();
      form.remove();
      feedback(res.result === 'correct' ? 'ok' : res.result === 'almost' ? 'almost' : 'bad', res, value.trim());
    }
  };

  return runGame(container, ctx, { id: 'context', title: () => t('gameContext'), filter: hasSentence, play });
}

export default {
  id: 'context',
  icon: '📖',
  title: { en: 'Word in context', he: 'מילה בהקשר' },
  desc: { en: 'Fill in the missing word', he: 'השלימו את המילה החסרה' },
  start,
};
