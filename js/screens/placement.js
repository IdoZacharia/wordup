// Placement test: ~12 adaptive questions (EN -> HE typing) that set the starting level estimate.
import { h, clear, en, he, screenHeader } from '../ui.js';
import { t } from '../i18n.js';
import { checkAnswer } from '../check.js';
import { createPlacement, levelLabel, round1 } from '../engine.js';
import { saveState } from '../state.js';
import { feedbackBox, answerInput, speakerButton } from '../games/common.js';

export function placementScreen(container, ctx) {
  const pl = createPlacement();
  const pool = ctx.words.filter((w) => !w.custom); // calibrated words only
  let cur = null;       // {answered, answeredAt, next}
  let disposed = false;

  const onKey = (e) => {
    if (cur && cur.answered && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); cur.next(); }
  };
  document.addEventListener('keydown', onKey);

  const frame = (...children) => {
    clear(container).append(h('div', { class: 'screen' }, screenHeader(t('placementTitle'), () => ctx.go('/')), ...children));
  };

  function intro() {
    cur = null;
    frame(h('div', { class: 'card pad center' },
      h('p', null, t('placementIntro')),
      h('button', { class: 'btn primary big', type: 'button', onclick: question }, t('placementStart'))));
  }

  function question() {
    if (disposed) return;
    if (pl.done) return result();
    const w = pl.pick(pool);
    if (!w) return result();
    const input = answerInput('he', t('typeHebrew'));
    const out = h('div', { class: 'out' });
    const form = h('form', { class: 'answer-form', onsubmit: (e) => { e.preventDefault(); submit(input.value, false); } },
      input,
      h('div', { class: 'row wrap' },
        h('button', { class: 'btn primary big', type: 'submit' }, t('check')),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => submit('', true) }, t('dontKnow'))));
    frame(
      h('div', { class: 'progressbar' }, h('div', { class: 'bar', style: `width:${(pl.count / pl.total) * 100}%` })),
      h('div', { class: 'counter muted' }, `${pl.count + 1} / ${pl.total}`),
      h('div', { class: 'card question' },
        h('div', { class: 'muted center' }, t('translateToHe')),
        h('div', { class: 'prompt-row' }, en(w.en, 'prompt'), speakerButton(ctx, w.en))),
      form, out);
    input.focus();

    const state = { answered: false, answeredAt: 0, next: () => { if (performance.now() - state.answeredAt >= 250) question(); } };
    cur = state;

    function submit(value, giveUp) {
      if (state.answered) return;
      let res = { result: 'wrong' };
      if (!giveUp) {
        res = checkAnswer(value, w.he, 'he');
        if (res.result === 'empty') { input.focus(); return; }
      }
      state.answered = true;
      state.answeredAt = performance.now();
      const correct = res.result !== 'wrong';
      pl.answer(w, correct);
      ctx.record(w, { correct, almost: res.result === 'almost', typedLang: 'he', skillUpdate: false });
      input.disabled = true;
      form.remove();
      const fb = correct
        ? feedbackBox('ok', '\u2713 ' + t('correct'), h('div', { class: 'answer-line' }, he(w.he.join(' / '))))
        : feedbackBox('bad', '\u2717 ' + t('notQuite'), h('div', { class: 'answer-line' }, t('correctAnswer') + ' ', he(w.he.join(' / '))));
      const btn = h('button', { class: 'btn primary big next-btn', type: 'button', onclick: () => state.next() }, pl.done ? t('finish') : t('next'));
      out.append(fb, btn);
      setTimeout(() => { if (btn.isConnected) btn.focus(); }, 300);
    }
  }

  function result() {
    cur = null;
    const skill = pl.result();
    ctx.state.progress.skill = skill;
    ctx.state.progress.placed = true;
    saveState();
    frame(h('div', { class: 'card pad center' },
      h('p', { class: 'muted' }, t('placementResult')),
      h('div', { class: 'cefr big', dir: 'ltr' }, levelLabel(skill)),
      h('div', { class: 'level-num', dir: 'ltr' }, `${round1(skill).toFixed(1)} / 6`),
      h('button', { class: 'btn primary big', type: 'button', onclick: () => ctx.go('/') }, t('home'))));
  }

  intro();
  return () => { disposed = true; document.removeEventListener('keydown', onKey); };
}
