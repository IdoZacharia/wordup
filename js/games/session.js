// Shared round runner for all games: 10 questions, progress bar, Enter-to-continue, summary screen.
//
// A game provides:  { id, title(): string, filter?(word): boolean, play(view): void|cleanup }
// `view` (per question):
//   view.word, view.skill, view.ctx, view.body (element to render into), view.index/total
//   view.onKey(fn)      register a keydown handler for the question phase (before answering)
//   view.answer(outcome) -> result of engine.applyAnswer; marks the question answered
//   view.revise(outcome) replace the recorded answer by another outcome (undo + re-record, counted once)
//   view.nextButton()   -> a "Next" button element (wired to view.next)
//   view.next()         go on (guarded against the same Enter key press that submitted the answer)
import { h, clear, en, he, screenHeader } from '../ui.js';
import { t } from '../i18n.js';
import { pickWord, levelLabel, round1, snapshotProgress, restoreProgress } from '../engine.js';

export const ROUND_SIZE = 10;

export function runGame(container, ctx, game) {
  const progress = ctx.state.progress;
  let startSkill = progress.skill;
  const asked = new Set();
  const results = [];
  let idx = 0;
  let cur = null;          // current view
  let questionCleanup = null;
  let disposed = false;
  let lastId = null;       // id of the previous question's word

  const onKeyDown = (e) => {
    if (!cur || e.ctrlKey || e.metaKey || e.altKey) return;
    if (cur.answered) {
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); cur.next(); }
      return;
    }
    cur.keyHandler?.(e);
  };
  document.addEventListener('keydown', onKeyDown);

  function dispose() {
    disposed = true;
    document.removeEventListener('keydown', onKeyDown);
    questionCleanup?.();
    questionCleanup = null;
  }

  function shell(counterText, pct) {
    clear(container);
    const body = h('div', { class: 'qbody' });
    container.append(
      h('div', { class: 'screen game' },
        screenHeader(game.title(), () => ctx.go('/')),
        h('div', { class: 'progressbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(ROUND_SIZE), 'aria-valuenow': String(idx) },
          h('div', { class: 'bar', style: `width:${pct}%` })),
        h('div', { class: 'counter muted' }, counterText),
        body));
    return body;
  }

  function nextQuestion() {
    if (disposed) return;
    questionCleanup?.();
    questionCleanup = null;
    if (idx >= ROUND_SIZE) return showSummary();
    // First question of a "Play again" round: avoid repeating the word that was just answered.
    const avoidLast = idx === 0 && lastId ? new Set([lastId]) : null;
    const word = (avoidLast && pickWord(ctx.words, progress, { exclude: avoidLast, filter: game.filter }))
      || pickWord(ctx.words, progress, { exclude: asked, filter: game.filter });
    if (!word) {
      if (idx === 0) {
        const body = shell('', 0);
        body.append(h('p', { class: 'card pad center' }, t('noWords')));
        return;
      }
      return showSummary();
    }
    asked.add(word.id);
    lastId = word.id;
    const body = shell(`${idx + 1} / ${ROUND_SIZE}`, (idx / ROUND_SIZE) * 100);
    let snap = null;
    let entry = null;
    const view = {
      ctx, word, body, index: idx, total: ROUND_SIZE, skill: progress.skill,
      answered: false, answeredAt: 0, keyHandler: null,
      onKey(fn) { view.keyHandler = fn; },
      answer(outcome) {
        view.answered = true;
        view.answeredAt = performance.now();
        snap = snapshotProgress(ctx.state.progress, word.id);
        const res = ctx.record(word, outcome);
        entry = { word, correct: outcome.correct, wasNew: res.wasNew };
        results.push(entry);
        return res;
      },
      revise(outcome) {
        if (!entry || !snap) return null;
        restoreProgress(ctx.state.progress, word.id, snap);
        const res = ctx.record(word, outcome);
        entry.correct = outcome.correct;
        entry.wasNew = res.wasNew;
        return res;
      },
      next() {
        // ignore the Enter key press that submitted the answer (or a key-repeat)
        if (!view.answered || performance.now() - view.answeredAt < 250) return;
        idx += 1;
        nextQuestion();
      },
      nextButton() {
        const label = idx + 1 >= ROUND_SIZE ? t('finish') : t('next');
        const b = h('button', { class: 'btn primary big next-btn', type: 'button', onclick: () => view.next() }, label);
        setTimeout(() => { if (b.isConnected) b.focus({ preventScroll: false }); }, 300);
        return b;
      },
    };
    cur = view;
    const c = game.play(view);
    if (typeof c === 'function') questionCleanup = c;
  }

  function showSummary() {
    cur = null;
    const body = shell(t('roundComplete'), 100);
    body.append(...summaryNodes({
      results, startSkill, endSkill: progress.skill,
      onAgain: () => { startSkill = progress.skill; idx = 0; asked.clear(); results.length = 0; nextQuestion(); },
      onHome: () => ctx.go('/'),
    }));
  }

  nextQuestion();
  return dispose;
}

/**
 * Round summary cards (score, accuracy, level change, words to review, buttons). Shared with Match pairs.
 * results: [{word, correct, wasNew}]; extraRows: [[label, value], ...] appended to the stats card.
 */
export function summaryNodes({ results, startSkill, endSkill, onAgain, onHome, extraRows = [] }) {
  const total = results.length;
  const right = results.filter((r) => r.correct).length;
  const acc = total ? Math.round((right / total) * 100) : 0;
  const learned = results.filter((r) => r.wasNew && r.correct).length;
  const diff = endSkill - startSkill;
  const sign = diff > 0.005 ? '+' : diff < -0.005 ? '−' : '';
  const missed = results.filter((r) => !r.correct);
  const row = (label, value) => h('div', { class: 'stat-row' }, h('span', null, label), h('strong', null, value));
  return [
    h('div', { class: 'card summary' },
      h('div', { class: 'score' }, `${right}/${total}`),
      h('div', { class: 'muted center' }, t('score')),
      row(t('accuracy'), `${acc}%`),
      row(t('newLearned'), String(learned)),
      row(t('levelChange'), h('span', { dir: 'ltr' }, `${levelLabel(startSkill)} ${round1(startSkill).toFixed(1)} → ${levelLabel(endSkill)} ${round1(endSkill).toFixed(1)} (${sign}${Math.abs(diff).toFixed(2)})`)),
      extraRows.map(([l, v]) => row(l, v))),
    missed.length
      ? h('div', { class: 'card pad' },
          h('h3', null, t('toReview')),
          h('ul', { class: 'plain-list' }, missed.map((r) => h('li', null, en(r.word.en), ' — ', he(r.word.he.join(' / '))))))
      : null,
    h('div', { class: 'row wrap' },
      h('button', { class: 'btn primary big', type: 'button', onclick: onAgain }, t('playAgain')),
      h('button', { class: 'btn ghost big', type: 'button', onclick: onHome }, t('home'))),
  ];
}
