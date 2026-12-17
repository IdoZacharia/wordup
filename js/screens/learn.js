// "Learn new words": setup -> study cards -> practice (recognition, then recall) -> summary.
// The logic (word choice, practice queue, requeue rule) lives in ../learn.js; this file is only the UI.
import { h, clear, en, he, screenHeader, toast } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { saveState } from '../state.js';
import { CEFR, levelLabel } from '../engine.js';
import { checkAnswer, vocabularySet } from '../check.js';
import { sentenceItemsFor, splitSentence } from '../sentences.js';
import { createHint } from '../games/hint.js';
import { feedbackBox, answerInput } from '../games/common.js';
import {
  LEARN_COUNTS, unseenByLevel, nearestLevelWithWords, chooseNewWords, applyKnown, unmarkKnown, learnOutcome, capSkill,
  shuffle, meaningLabel, pickMeaningDistractors, englishAnswers, createPractice, learnSummary,
} from '../learn.js';

export function learnScreen(container, ctx) {
  const progress = ctx.state.progress;
  const settings = ctx.state.settings;
  let disposed = false;
  let keyHandler = null;

  const onKeyDown = (e) => {
    if (disposed || !keyHandler || e.ctrlKey || e.metaKey || e.altKey) return;
    keyHandler(e);
  };
  document.addEventListener('keydown', onKeyDown);

  // ------------------------------------------------------------ small UI helpers

  /** Speaker button: hidden when TTS is off / unsupported; a toast when the device has no voice. */
  function speaker(text) {
    if (!ctx.tts.isSupported() || !settings.tts) return null;
    return h('button', {
      class: 'icon-btn speak', type: 'button', 'aria-label': t('listen'),
      onclick: () => { if (!ctx.tts.speak(text) || !ctx.tts.hasVoices()) toast(t('noVoices')); },
    }, '🔊');
  }

  /** Word details: Hebrew, related words, one example sentence (word highlighted, always LTR). compact = no big title. */
  function wordInfo(w, { compact = false } = {}) {
    const item = sentenceItemsFor(w)[0];
    const rel = (w.related || []).filter(Boolean);
    return h('div', { class: 'wcard' + (compact ? ' compact' : '') },
      compact ? h('div', { class: 'prompt-row' }, en(w.en, 'prompt-sm'), speaker(w.en)) : null,
      h('div', { class: 'wcard-he' }, he(w.he.join(' · '), 'wcard-he-text')),
      rel.length ? h('div', { class: 'wcard-rel' },
        h('div', { class: 'muted small' }, t('learnRelatedWords')),
        h('div', { class: 'chips', dir: 'ltr' }, rel.map((r) => h('span', { class: 'chip en', lang: 'en' }, r)))) : null,
      item ? h('div', { class: 'wcard-sentence' },
        h('div', { class: 'sentence', dir: 'ltr', lang: 'en' },
          splitSentence(item.s, w.en).map((p) => (p.hit ? h('strong', { class: 'hit' }, p.text) : p.text))),
        speaker(item.s)) : null);
  }

  /** Common frame (back button, progress bar, counter); returns the body element. */
  function shell({ title, onBack, pct = null, counter = '' }) {
    clear(container);
    const body = h('div', { class: 'qbody' });
    container.append(h('div', { class: 'screen game learn' },
      screenHeader(title, onBack),
      pct == null ? null : h('div', { class: 'progressbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct)) },
        h('div', { class: 'bar', style: `width:${pct}%` })),
      counter ? h('div', { class: 'counter muted learn-counter' }, counter) : null,
      body));
    window.scrollTo(0, 0);
    return body;
  }

  /** Key that moves forward in the current reading direction. */
  const fwdKey = () => (getLang() === 'he' ? 'ArrowLeft' : 'ArrowRight');
  const backKey = () => (getLang() === 'he' ? 'ArrowRight' : 'ArrowLeft');
  const typing = (e) => e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement;

  // ------------------------------------------------------------ 1) setup

  function setup() {
    keyHandler = null;
    const counts = unseenByLevel(ctx.words, progress);
    const total = counts.reduce((a, b) => a + b, 0);
    const rerender = () => setup();
    const focus = settings.learnLevel;
    const count = settings.learnCount;
    const auto = focus === 'auto';
    const atLevel = auto ? total : counts[focus - 1];
    const available = auto ? total : (atLevel > 0 ? total : 0);
    const n = Math.min(count, available);

    const countSeg = h('div', { class: 'segmented', role: 'radiogroup', 'aria-label': t('learnHowMany') },
      LEARN_COUNTS.map((c) => h('button', {
        class: 'seg' + (c === count ? ' active' : ''), type: 'button', role: 'radio', 'aria-checked': String(c === count),
        onclick: () => { settings.learnCount = c; saveState(); rerender(); },
      }, String(c))));

    const chip = (value, label, num) => h('button', {
      class: 'lvl-chip' + (value === focus ? ' active' : '') + (num === 0 ? ' empty' : ''), type: 'button', role: 'radio',
      'aria-checked': String(value === focus), 'aria-label': `${label} (${num})`,
      onclick: () => { settings.learnLevel = value; saveState(); rerender(); },
    }, h('strong', { dir: 'ltr' }, label), h('span', { class: 'small', dir: 'ltr' }, String(num)));
    const chips = h('div', { class: 'lvl-chips', role: 'radiogroup', 'aria-label': t('learnLevelFocus') },
      chip('auto', t('learnAuto'), total),
      counts.map((c, i) => chip(i + 1, `${i + 1} · ${CEFR[i]}`, c)));

    let info;
    if (total === 0) info = h('p', { class: 'warn-text' }, t('learnNoneAtAll'));
    else if (auto) info = h('p', { class: 'muted' }, t('learnAutoDesc'));
    else if (atLevel === 0) {
      const other = nearestLevelWithWords(counts, focus);
      info = h('p', { class: 'warn-text' }, t('learnNoneAtLevel', { level: focus }), ' ', other ? t('learnTryLevel', { level: other, n: counts[other - 1] }) : '');
    } else {
      info = h('div', null,
        h('p', { class: 'muted' }, t('learnLevelDesc', { level: focus, cefr: CEFR[focus - 1], n: atLevel })),
        atLevel < count ? h('p', { class: 'muted small' }, t('learnFill', { n: atLevel })) : null);
    }

    const start = h('button', { class: 'btn primary big', type: 'button', disabled: n === 0, onclick: begin }, t('learnStart', { n }));
    clear(container).append(h('div', { class: 'screen learn' },
      screenHeader(t('learnTitle'), () => ctx.go('/')),
      h('p', { class: 'muted' }, t('learnIntro')),
      h('section', { class: 'card pad' }, h('h3', null, t('learnHowMany')), countSeg),
      h('section', { class: 'card pad' }, h('h3', null, t('learnLevelFocus')), chips, info),
      start));
    window.scrollTo(0, 0);
    keyHandler = (e) => { if (e.key === 'Enter' && n > 0 && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); begin(); } };

    function begin() {
      if (n === 0) return;
      const words = chooseNewWords(ctx.words, progress, { count, focus });
      if (words.length) study(words);
    }
  }

  // ------------------------------------------------------------ 2) study

  function study(deck) {
    const known = new Set();
    const prevStats = new Map(); // id -> stat before "I already know this" (for undo)
    let i = 0;

    function show() {
      const w = deck[i];
      const last = i === deck.length - 1;
      const isKnown = known.has(w.id);
      const body = shell({
        title: t('learnTitle'), onBack: () => setup(), pct: ((i + 1) / deck.length) * 100,
        counter: t('learnWordN', { n: i + 1, total: deck.length }),
      });
      const card = h('div', { class: 'card learn-card' },
        h('div', { class: 'row center' }, h('span', { class: 'badge', dir: 'ltr' }, levelLabel(w.level))),
        h('div', { class: 'prompt-row' }, en(w.en, 'prompt learn-word'), speaker(w.en)),
        wordInfo(w));
      // Known: a note plus an undo button (an accidental tap is easy to fix: go back, tap undo).
      const knownBtn = isKnown
        ? h('div', { class: 'known-done' },
          h('span', { class: 'ok-text' }, '✓ ' + t('learnKnownDone')),
          h('button', { class: 'btn ghost', type: 'button', onclick: unmark }, t('learnUndoKnown')))
        : h('button', { class: 'btn ghost known-btn', type: 'button', onclick: markKnown }, t('learnKnown'));
      const backBtn = h('button', { class: 'btn big', type: 'button', disabled: i === 0, onclick: back }, t('back'));
      const nextBtn = h('button', { class: 'btn primary big', type: 'button', onclick: next }, last ? t('learnStartPractice') : t('next'));
      body.append(card, knownBtn, h('div', { class: 'row learn-nav' }, backBtn, nextBtn));
      nextBtn.focus({ preventScroll: true });
      keyHandler = (e) => {
        if (typing(e)) return;
        if (e.key === fwdKey()) { e.preventDefault(); next(); }
        else if (e.key === backKey()) { e.preventDefault(); back(); }
        else if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); next(); }
      };
    }

    function back() { if (i > 0) { i -= 1; show(); } }
    function next() { if (i < deck.length - 1) { i += 1; show(); } else practice(deck, known); }
    function markKnown() {
      const w = deck[i];
      if (known.has(w.id)) return;
      const prev = progress.stats[w.id];
      prevStats.set(w.id, prev ? { ...prev } : undefined);
      applyKnown(progress, w);
      saveState();
      known.add(w.id);
      // move on, except on the last card: stay so an accidental tap can be undone before practice starts
      if (i < deck.length - 1) next(); else show();
    }
    function unmark() {
      const w = deck[i];
      if (!known.has(w.id)) return;
      unmarkKnown(progress, w.id, prevStats.get(w.id));
      prevStats.delete(w.id);
      saveState();
      known.delete(w.id);
      show();
    }
    show();
  }

  // ------------------------------------------------------------ 3) practice

  function practice(deck, known) {
    const studied = deck.filter((w) => !known.has(w.id));
    const pr = createPractice(studied);
    const vocab = vocabularySet(ctx.words, 'en');
    const skillStart = progress.skill;
    /** Record an answer; the level estimate may move at most LEARN_SKILL_CAP in one session. */
    const record = (w, outcome) => {
      ctx.record(w, outcome);
      const capped = capSkill(progress.skill, skillStart);
      if (capped !== progress.skill) { progress.skill = capped; saveState(); }
    };

    function step() {
      if (disposed) return;
      const cur = pr.current();
      if (!cur) return summary(deck, known, pr, studied);
      const body = shell({
        title: t('learnTitle'), onBack: () => ctx.go('/'), pct: pr.totalItems ? (pr.doneItems / pr.totalItems) * 100 : 100,
        counter: t('learnRoundCount', { round: t(pr.round === 1 ? 'learnRoundA' : 'learnRoundB'), n: Math.min(pr.roundDone + 1, pr.roundSize), total: pr.roundSize }),
      });
      if (cur.round === 'A') roundA(cur, body); else roundB(cur, body);
    }

    /** Wire the Next button + Enter once a question is answered. */
    function afterAnswer(out) {
      const answeredAt = performance.now();
      const go = () => { if (performance.now() - answeredAt >= 250) step(); };
      const label = pr.done ? t('finish') : t('next');
      const nb = h('button', { class: 'btn primary big next-btn', type: 'button', onclick: go }, label);
      out.append(nb);
      setTimeout(() => { if (nb.isConnected) nb.focus(); }, 300);
      keyHandler = (e) => { if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); go(); } };
    }

    const tag = (cur) => (cur.retry ? h('div', { class: 'row center' }, h('span', { class: 'badge' }, t('learnRetry'))) : null);

    // Round A: English shown, pick the Hebrew meaning from 4 choices.
    function roundA(cur, body) {
      const w = cur.word;
      const options = shuffle([w, ...pickMeaningDistractors(w, ctx.words)]);
      const out = h('div', { class: 'out' });
      let done = false;
      const buttons = options.map((o, k) => h('button', {
        class: 'btn choice learn-choice', type: 'button', dir: 'rtl', lang: 'he', onclick: () => choose(o, k),
      }, h('span', { class: 'choice-num muted', 'aria-hidden': 'true' }, String(k + 1)), meaningLabel(o)));
      const card = h('div', { class: 'card question' },
        h('div', { class: 'muted center' }, t('learnPickMeaning')),
        tag(cur),
        h('div', { class: 'prompt-row' }, en(w.en, 'prompt'), speaker(w.en)));
      body.append(card, h('div', { class: 'choices learn-choices' }, buttons), out);
      function choose(o, k) {
        if (done) return;
        done = true;
        const correct = o.id === w.id;
        record(w, learnOutcome({ correct, typedLang: 'he', credit: 0.8 }, { retry: cur.retry, recognition: true }));
        pr.answer(correct);
        buttons.forEach((b, j) => {
          b.disabled = true;
          if (options[j].id === w.id) b.classList.add('right'); else if (j === k) b.classList.add('wrong');
        });
        out.append(correct ? feedbackBox('ok', '✓ ' + t('correct')) : feedbackBox('bad', '✗ ' + t('notQuite'), wordInfo(w, { compact: true })));
        afterAnswer(out);
      }
      keyHandler = (e) => {
        const n = Number(e.key);
        if (n >= 1 && n <= options.length && !typing(e)) { e.preventDefault(); choose(options[n - 1], n - 1); }
      };
    }

    // Round B: Hebrew shown, type the English word (related-words hint allowed, a typo counts as almost).
    function roundB(cur, body) {
      const w = cur.word;
      const answers = englishAnswers(w, ctx.words);
      const hint = createHint({ word: w, skill: progress.skill }, { answers, lang: 'en' });
      const input = answerInput('en', t('typeEnglish'));
      const out = h('div', { class: 'out' });
      let done = false;
      const form = h('form', { class: 'answer-form', onsubmit: (e) => { e.preventDefault(); submit(input.value, false); } },
        input,
        h('div', { class: 'row wrap' },
          h('button', { class: 'btn primary big', type: 'submit' }, t('check')),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => submit('', true) }, t('dontKnow'))));
      body.append(
        h('div', { class: 'card question' },
          h('div', { class: 'muted center' }, t('translateToEn')),
          tag(cur),
          h('div', { class: 'prompt-row' }, he(w.he.join(' · '), 'prompt'))),
        hint.el, form, out);
      input.focus();
      keyHandler = null;

      function submit(value, giveUp) {
        if (done) return;
        let res = { result: 'wrong', matched: null };
        if (!giveUp) {
          res = checkAnswer(value, answers, 'en', { reject: vocab });
          if (res.result === 'empty') { input.focus(); return; }
        }
        done = true;
        const almost = res.result === 'almost';
        const correct = res.result === 'correct' || almost;
        record(w, learnOutcome({ correct, almost, hintTier: hint.getTier(), typedLang: 'en' }, { retry: cur.retry }));
        pr.answer(correct);
        input.disabled = true;
        hint.lock();
        form.remove();
        let fb;
        if (res.result === 'correct') {
          fb = feedbackBox('ok', '✓ ' + t('correct'), h('div', { class: 'answer-line' }, t('correctAnswer') + ' ', en(w.en, 'prompt-sm'), speaker(w.en)));
        } else if (almost) {
          fb = feedbackBox('almost', '≈ ' + t('almost'),
            h('div', null, t('yourAnswer') + ' ', en(value.trim())),
            h('div', null, t('correctSpelling') + ' ', en(res.matched)),
            speaker(w.en));
        } else {
          fb = feedbackBox('bad', '✗ ' + t('notQuite'), h('div', { class: 'answer-line' }, t('correctAnswer') + ' ', en(w.en, 'prompt-sm')), wordInfo(w, { compact: true }));
        }
        out.append(fb);
        afterAnswer(out);
      }
    }

    if (!studied.length) summary(deck, known, pr, studied); else step();
  }

  // ------------------------------------------------------------ 4) summary

  function summary(deck, known, pr, studied) {
    keyHandler = null;
    const sum = learnSummary({ history: pr.history, studied, knownCount: known.size });
    const body = shell({ title: t('learnDone'), onBack: () => ctx.go('/'), pct: 100 });
    const row = (label, value) => h('div', { class: 'stat-row' }, h('span', null, label), h('strong', null, value));
    const onlyKnown = !sum.learned && sum.known; // every word was marked known: show that number instead of a big 0
    body.append(
      h('div', { class: 'card summary' },
        h('div', { class: 'score' }, String(onlyKnown ? sum.known : sum.learned)),
        h('div', { class: 'muted center' }, t(onlyKnown ? 'learnAlreadyKnown' : 'learnWordsLearned')),
        sum.answers ? row(t('accuracy'), `${sum.accuracy}%`) : null,
        sum.known && !onlyKnown ? row(t('learnAlreadyKnown'), String(sum.known)) : null),
      h('div', { class: 'card pad' },
        h('h3', null, t('learnYourWords')),
        h('ul', { class: 'plain-list' }, deck.map((w) =>
          h('li', { class: 'diff-item' },
            h('span', null, en(w.en), ' — ', he(w.he.join(' / '))),
            known.has(w.id) ? h('span', { class: 'badge' }, '✓')
              : pr.failedIds.has(w.id) ? h('span', { class: 'badge warn-badge' }, t('learnNeedsWork')) : null))),
        sum.learned ? h('p', { class: 'muted small' }, t('learnReviewNote')) : null),
      h('div', { class: 'row wrap summary-actions' },
        h('button', { class: 'btn primary big', type: 'button', onclick: () => setup() }, t('learnMore')),
        h('button', { class: 'btn big', type: 'button', onclick: () => ctx.go('/games') }, t('learnPlayGames')),
        h('button', { class: 'btn ghost big', type: 'button', onclick: () => ctx.go('/') }, t('home'))));
  }

  setup();
  return () => { disposed = true; document.removeEventListener('keydown', onKeyDown); };
}
