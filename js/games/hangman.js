// Game: Hangman - Hebrew meaning as the clue, guess the English word letter by letter.
import { h, en, he } from '../ui.js';
import { t } from '../i18n.js';
import { runGame } from './session.js';
import { safeRelated } from './hint.js';
import { feedbackBox } from './common.js';

const MAX_WRONG = 6;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Only plain words (letters, spaces, hyphens, apostrophes), up to 14 letters. */
const playable = (w) => /^[a-z][a-z '-]*$/i.test(w.en) && w.en.replace(/[^a-z]/gi, '').length <= 14;

/** Gallows + 6 body parts (revealed one per wrong guess). */
function buildFigure() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 120 140');
  svg.setAttribute('class', 'hm-figure');
  svg.setAttribute('aria-hidden', 'true');
  const mk = (tag, attrs, cls) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (cls) el.setAttribute('class', cls);
    svg.append(el);
    return el;
  };
  mk('path', { d: 'M10 132 H70 M30 132 V10 H85 V26' }, 'gallows');
  return {
    svg,
    parts: [
      mk('circle', { cx: 85, cy: 38, r: 12 }, 'part'),
      mk('path', { d: 'M85 50 V90' }, 'part'),
      mk('path', { d: 'M85 60 L68 78' }, 'part'),
      mk('path', { d: 'M85 60 L102 78' }, 'part'),
      mk('path', { d: 'M85 90 L70 115' }, 'part'),
      mk('path', { d: 'M85 90 L100 115' }, 'part'),
    ],
  };
}

function start(container, ctx) {
  const play = (view) => {
    const w = view.word;
    const secret = w.en.toUpperCase();
    const needed = new Set(secret.replace(/[^A-Z]/g, ''));
    const guessed = new Set();
    const related = safeRelated(w, [w.en]);
    let wrong = 0;
    let hintUsed = false;
    let finished = false;

    const fig = buildFigure();
    // long words get smaller letters so they stay on one line on a phone
    const size = secret.length > 11 ? ' xlong' : secret.length > 8 ? ' long' : '';
    const wordEl = h('div', { class: 'hm-word' + size, dir: 'ltr', 'aria-live': 'polite' });
    const lives = h('div', { class: 'hm-lives muted' });
    const hintOut = h('div', { class: 'hint-box' });
    const hintBtn = related.length
      ? h('button', { class: 'btn ghost', type: 'button', onclick: useHint }, '\uD83D\uDCA1 ' + t('hangmanHint'))
      : null;
    const keys = new Map();
    const kb = h('div', { class: 'keyboard', dir: 'ltr' }, LETTERS.map((L) => {
      const b = h('button', { class: 'key', type: 'button', onclick: () => guess(L) }, L);
      keys.set(L, b);
      return b;
    }));
    const out = h('div', { class: 'out' });

    function renderWord(reveal) {
      wordEl.replaceChildren(...Array.from(secret).map((ch) => {
        const isLetter = /[A-Z]/.test(ch);
        const shown = !isLetter || guessed.has(ch) || reveal;
        const cls = 'hm-ch' + (isLetter ? '' : ' sep') + (reveal && isLetter && !guessed.has(ch) ? ' missed' : '');
        return h('span', { class: cls }, shown ? ch : '\u00A0');
      }));
    }
    function renderState() {
      fig.parts.forEach((p, i) => { p.style.visibility = i < wrong ? 'visible' : 'hidden'; });
      lives.textContent = t('livesLeft', { n: MAX_WRONG - wrong });
      if (hintBtn) hintBtn.disabled = hintUsed || finished || MAX_WRONG - wrong <= 1;
    }

    function useHint() {
      if (finished || hintUsed || MAX_WRONG - wrong <= 1) return;
      hintUsed = true;
      wrong += 1; // a hint costs one life
      hintOut.append(h('div', { class: 'chips', dir: 'ltr' }, related.map((r) => h('span', { class: 'chip en', lang: 'en' }, r))));
      renderState();
    }

    function guess(L) {
      if (finished || guessed.has(L)) return;
      guessed.add(L);
      const hit = needed.has(L);
      if (!hit) wrong += 1;
      const b = keys.get(L);
      b.disabled = true;
      b.classList.add(hit ? 'hit' : 'miss');
      renderWord(false);
      renderState();
      if ([...needed].every((c) => guessed.has(c))) finish(true);
      else if (wrong >= MAX_WRONG) finish(false);
    }

    function finish(win) {
      finished = true;
      kb.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      renderWord(true);
      renderState();
      view.answer({ correct: win, hintTier: hintUsed ? 1 : 0, typedLang: 'en', credit: 0.8 * (1 - 0.08 * wrong) });
      const meaning = h('div', { class: 'answer-line' }, t('meaning') + ' ', he(w.he.join(' / ')));
      out.append(
        win ? feedbackBox('ok', '\u2713 ' + t('hangmanWin'), h('div', { class: 'answer-line' }, en(w.en, 'prompt-sm')), meaning)
            : feedbackBox('bad', '\u2717 ' + t('hangmanLose'), h('div', { class: 'answer-line' }, en(w.en, 'prompt-sm')), meaning),
        view.nextButton());
    }

    // physical keyboard
    view.onKey((e) => {
      if (/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase());
    });

    view.body.append(
      h('div', { class: 'card question center' },
        h('div', { class: 'muted' }, t('hangmanClue')),
        he(w.he.join(' \u00B7 '), 'prompt'),
        h('div', { class: 'hm-stage' }, fig.svg)),
      wordEl, lives,
      h('div', { class: 'row center' }, hintBtn),
      hintOut, kb, out);
    renderWord(false);
    renderState();
  };

  return runGame(container, ctx, { id: 'hangman', title: () => t('gameHangman'), filter: playable, play });
}

export default {
  id: 'hangman',
  icon: '\uD83E\uDDE9',
  title: { en: 'Hangman', he: 'תלה אותו' },
  desc: { en: 'Guess the word letter by letter', he: 'נחשו את המילה אות אחר אות' },
  start,
};
