// Game: Match pairs - boards of 6 English + 6 Hebrew tiles; tap a word, then its translation.
// A round = 2 boards (12 words). Stats: a word matched without any mistake counts as correct for the
// engine, a word involved in a wrong pairing counts as wrong. Points: +10 per pair, -5 per mistake,
// plus a speed bonus (up to 30) for finishing the board quickly.
import { h, clear, en, he, screenHeader } from '../ui.js';
import { t } from '../i18n.js';
import { normalize } from '../check.js';
import { pickWord } from '../engine.js';
import { summaryNodes } from './session.js';
import { feedbackBox } from './common.js';

export const BOARD_SIZE = 6;
export const BOARDS_PER_ROUND = 2;
const PAIR_POINTS = 10, MISTAKE_COST = 5, BONUS_MAX = 30, BONUS_FREE_SECONDS = 15, BONUS_ZERO_SECONDS = 45;

const heKey = (w) => normalize(w.he[0] || '');

/**
 * Choose up to `size` words for a board: due words and words near the user's level (via pickWord), never two
 * words whose first Hebrew translation (the one shown on the tile) is the same, nor the same English text, nor
 * a word whose tile text is any translation of another chosen word (else a "wrong" pair could be a correct one).
 */
export function buildBoard(words, progress, { size = BOARD_SIZE, exclude = new Set(), rng = Math.random, today } = {}) {
  const chosen = [];
  const ids = new Set(exclude);
  const heKeys = new Set();   // tile texts on the board
  const allHe = new Set();    // every translation of the chosen words
  const enKeys = new Set();
  const ok = (w) => w.he.length > 0 && !!heKey(w) && !enKeys.has(w.en.trim().toLowerCase())
    && !allHe.has(heKey(w)) && !w.he.some((x) => heKeys.has(normalize(x)));
  while (chosen.length < size) {
    const w = pickWord(words, progress, { exclude: ids, filter: ok, rng, today });
    if (!w) break;
    chosen.push(w);
    ids.add(w.id);
    heKeys.add(heKey(w));
    w.he.forEach((x) => allHe.add(normalize(x)));
    enKeys.add(w.en.trim().toLowerCase());
  }
  return chosen;
}

export function shuffled(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Points for a finished board. */
export function boardPoints({ pairs, mistakes, seconds }) {
  const base = Math.max(0, pairs * PAIR_POINTS - mistakes * MISTAKE_COST);
  const span = BONUS_ZERO_SECONDS - BONUS_FREE_SECONDS;
  const bonus = Math.round(BONUS_MAX * Math.min(1, Math.max(0, (BONUS_ZERO_SECONDS - seconds) / span)));
  return { base, bonus, total: base + bonus };
}

export const formatTime = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function start(container, ctx) {
  const progress = ctx.state.progress;
  let startSkill = progress.skill;
  let boardNo = 0;
  let results = [];
  let usedIds = new Set();
  let lastRoundIds = new Set();
  let points = 0, mistakesTotal = 0, totalMs = 0;
  let timerId = null;
  let disposed = false;

  const stopTimer = () => { if (timerId) clearInterval(timerId); timerId = null; };

  function shell(counter, pct) {
    stopTimer();
    clear(container);
    const body = h('div', { class: 'qbody' });
    container.append(h('div', { class: 'screen game' },
      screenHeader(t('gameMatch'), () => ctx.go('/')),
      h('div', { class: 'progressbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(BOARDS_PER_ROUND), 'aria-valuenow': String(boardNo) },
        h('div', { class: 'bar', style: `width:${pct}%` })),
      h('div', { class: 'counter muted' }, counter),
      body));
    return body;
  }

  function nextBoard() {
    if (disposed) return;
    if (boardNo >= BOARDS_PER_ROUND) return summary();
    const exclude = new Set([...usedIds, ...(boardNo === 0 ? lastRoundIds : [])]);
    let board = buildBoard(ctx.words, progress, { exclude });
    if (board.length < 3) board = buildBoard(ctx.words, progress, { exclude: usedIds }); // tiny word list: allow repeats of last round
    if (board.length < 3) {
      if (boardNo === 0) shell('', 0).append(h('p', { class: 'card pad center' }, t('noWords')));
      else summary();
      return;
    }
    board.forEach((w) => usedIds.add(w.id));
    playBoard(board);
  }

  function playBoard(board) {
    const body = shell(t('boardN', { n: boardNo + 1, m: BOARDS_PER_ROUND }), (boardNo / BOARDS_PER_ROUND) * 100);
    const timerEl = h('span', { class: 'match-timer', dir: 'ltr', 'aria-label': t('timeLabel') }, '0:00');
    const t0 = performance.now();
    timerId = setInterval(() => { timerEl.textContent = formatTime(performance.now() - t0); }, 250);

    const tiles = []; // {word, side, el, gone}
    const mistaken = new Set();
    let sel = null, remaining = board.length, mistakes = 0, locked = false;

    const mkTile = (word, side) => {
      const el = h('button', {
        class: 'tile ' + side, type: 'button', 'aria-pressed': 'false',
        dir: side === 'he' ? 'rtl' : 'ltr', lang: side,
      }, side === 'he' ? word.he[0] : word.en);
      const tile = { word, side, el, gone: false };
      el.addEventListener('click', () => tap(tile));
      tiles.push(tile);
      return el;
    };
    const enCol = h('div', { class: 'match-col', role: 'group', 'aria-label': t('englishWords') }, shuffled(board).map((w) => mkTile(w, 'en')));
    const heCol = h('div', { class: 'match-col', role: 'group', 'aria-label': t('hebrewWords') }, shuffled(board).map((w) => mkTile(w, 'he')));
    const out = h('div', { class: 'out' });

    const setSel = (tile) => {
      if (sel) { sel.el.classList.remove('sel'); sel.el.setAttribute('aria-pressed', 'false'); }
      sel = tile;
      if (sel) { sel.el.classList.add('sel'); sel.el.setAttribute('aria-pressed', 'true'); }
    };

    function focusNext(side) {
      const next = tiles.find((x) => !x.gone && x.side === side) || tiles.find((x) => !x.gone);
      next?.el.focus({ preventScroll: true });
    }

    function tap(tile) {
      if (locked || tile.gone || disposed) return;
      if (sel === tile) return setSel(null);
      if (!sel || sel.side === tile.side) return setSel(tile);
      const a = sel;
      setSel(null);
      if (a.word.id === tile.word.id) return success(a, tile);
      fail(a, tile);
    }

    function success(a, b) {
      const word = a.word;
      const correct = !mistaken.has(word.id);
      // The last pair on a board is forced (only two tiles left): it counts, but does not raise the level estimate.
      const forced = correct && remaining === 1;
      const res = ctx.record(word, { correct, typedLang: 'en', credit: 0.5, skillUpdate: !forced });
      results.push({ word, correct, wasNew: res.wasNew });
      for (const x of [a, b]) { x.gone = true; x.el.classList.add('ok'); x.el.disabled = true; }
      remaining -= 1;
      setTimeout(() => { a.el.classList.add('gone'); b.el.classList.add('gone'); }, 450);
      if (remaining === 0) { stopTimer(); locked = true; setTimeout(() => finishBoard(performance.now() - t0), 650); }
      else focusNext(a.side); // the side the player starts a pair with
    }

    function fail(a, b) {
      mistakes += 1;
      mistaken.add(a.word.id).add(b.word.id);
      locked = true;
      for (const x of [a, b]) x.el.classList.add('bad');
      setTimeout(() => { for (const x of [a, b]) x.el.classList.remove('bad'); locked = false; }, 450);
    }

    function finishBoard(ms) {
      if (disposed) return;
      const seconds = ms / 1000;
      const p = boardPoints({ pairs: board.length, mistakes, seconds });
      points += p.total; mistakesTotal += mistakes; totalMs += ms;
      timerEl.textContent = formatTime(ms);
      boardNo += 1;
      const last = boardNo >= BOARDS_PER_ROUND;
      const btn = h('button', { class: 'btn primary big next-btn', type: 'button', onclick: nextBoard }, t(last ? 'finish' : 'nextBoard'));
      clear(out).append(
        feedbackBox('ok', '✓ ' + t('boardCleared'), h('div', null, t('boardStats', { mistakes, points: p.total, bonus: p.bonus }))),
        btn);
      setTimeout(() => { if (btn.isConnected) btn.focus(); }, 100);
    }

    body.append(
      h('div', { class: 'match-bar' },
        h('span', { class: 'muted' }, '⏱ ', timerEl),
        h('span', { class: 'muted' }, t('pointsLabel') + ': ', h('strong', { dir: 'ltr' }, String(points)))),
      h('div', { class: 'match-board', dir: 'ltr' }, enCol, heCol),
      h('p', { class: 'muted small center' }, t('matchHelp')),
      out);
    tiles.find((x) => x.side === 'en')?.el.focus({ preventScroll: true });
  }

  function summary() {
    const body = shell(t('roundComplete'), 100);
    body.append(...summaryNodes({
      results, startSkill, endSkill: progress.skill,
      extraRows: [[t('totalPoints'), String(points)], [t('totalTime'), h('span', { dir: 'ltr' }, formatTime(totalMs))], [t('matchMistakes'), String(mistakesTotal)]],
      onAgain: () => {
        lastRoundIds = usedIds; usedIds = new Set(); startSkill = progress.skill;
        boardNo = 0; results = []; points = 0; mistakesTotal = 0; totalMs = 0;
        nextBoard();
      },
      onHome: () => ctx.go('/'),
    }));
  }

  nextBoard();
  return () => { disposed = true; stopTimer(); };
}

export default {
  id: 'match',
  icon: '🔗',
  title: { en: 'Match pairs', he: 'התאמת זוגות' },
  desc: { en: 'Pair English words with Hebrew', he: 'התאימו מילים באנגלית לעברית' },
  start,
};
