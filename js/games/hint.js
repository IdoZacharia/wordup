// Two-tier hint widget shared by the games.
//   tier 1: related English words (never the answer itself)
//   tier 2: first letter + letter count
import { h, en, he, clear } from '../ui.js';
import { t } from '../i18n.js';
import { normalize, stripTo } from '../check.js';

const norm = (x) => stripTo(normalize(x));
/**
 * True if related word `r` would give away answer `a`: same word, one contains the other (4+ letters,
 * "disagree" / "agree", "building" / "build"), or same stem ("invitation" / "invite").
 */
export function givesAway(r, a) {
  const x = norm(r), y = norm(a);
  if (!x || !y) return false;
  if (x === y) return true;
  const [short, long] = x.length <= y.length ? [x, y] : [y, x];
  if (short.length >= 4 && long.includes(short)) return true;
  let p = 0;
  while (p < short.length && short[p] === long[p]) p++;
  return short.length >= 5 && p >= short.length - 1;
}

/** Related words minus anything equal to / containing the question word or any accepted answer. */
export function safeRelated(word, answers = []) {
  return (word.related || []).filter((r) => !givesAway(r, word.en) && !answers.some((a) => givesAway(r, a)));
}

/** "s _ _ _ _" style mask: first letter shown, other letters hidden, spaces/punctuation kept. */
export function maskText(text) {
  return Array.from(text)
    .map((c, i) => (i === 0 || !/[\p{L}\p{N}]/u.test(c) ? c : '_'))
    .join(' ');
}

export const letterCount = (text) => Array.from(text).filter((c) => /[\p{L}\p{N}]/u.test(c)).length;

/**
 * @param view     session view ({word, skill})
 * @param answers  accepted answers (answers[0] is used for tier 2)
 * @param lang     language of the answer ('en' | 'he')
 * @returns {{el:HTMLElement, getTier():number, lock():void}}
 */
export function createHint(view, { answers, lang }) {
  let tier = 0;
  const suggested = view.word.level > view.skill; // above the user's estimate: nudge towards the hint
  const box = h('div', { class: 'hint-box', 'aria-live': 'polite' });
  const btn = h('button', { class: 'btn ghost hint-btn' + (suggested ? ' suggested' : ''), type: 'button', onclick: step }, '\uD83D\uDCA1 ' + t('hint'));
  const note = suggested ? h('span', { class: 'muted small' }, t('hintAboveLevel')) : null;
  const el = h('div', { class: 'hint' }, h('div', { class: 'row wrap center' }, btn, note), box);

  function step() {
    if (tier >= 2) return;
    tier += 1;
    clear(box);
    const rel = safeRelated(view.word, answers);
    box.append(h('div', { class: 'chips', dir: 'ltr' }, rel.length ? rel.map((r) => h('span', { class: 'chip en', lang: 'en' }, r)) : h('span', { class: 'muted' }, t('noRelated'))));
    if (tier >= 2) {
      let a = (answers[0] || '').trim();
      if (lang === 'en') a = a.replace(/^to\s+(?=\S)/i, ''); // "to run": show r _ _, not t _
      const mask = lang === 'he' ? he(maskText(a), 'mask') : en(maskText(a), 'mask');
      box.append(h('div', { class: 'mask-line' }, mask, h('span', { class: 'muted small' }, ' ' + t('hintLetters', { n: letterCount(a) }))));
    }
    btn.textContent = tier === 1 ? '\uD83D\uDCA1 ' + t('hintMore') : '\uD83D\uDCA1 ' + t('hint');
    btn.classList.remove('suggested');
    if (tier >= 2) btn.disabled = true;
  }

  return {
    el,
    getTier: () => tier,
    lock() { btn.disabled = true; },
  };
}
