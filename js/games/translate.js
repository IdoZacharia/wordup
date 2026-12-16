// Game: Translate - type the translation of an English / Hebrew word.
import { h, en, he, clear } from '../ui.js';
import { t } from '../i18n.js';
import { checkAnswer, normalize, vocabularySet } from '../check.js';
import { runGame } from './session.js';
import { createHint } from './hint.js';
import { speakerButton, feedbackBox, answerInput } from './common.js';

/** Map: normalized Hebrew translation -> Set of English words that have it (so synonyms are accepted HE->EN). */
function buildHeIndex(words) {
  const idx = new Map();
  for (const w of words) {
    for (const x of w.he) {
      const k = normalize(x);
      if (!idx.has(k)) idx.set(k, new Set());
      idx.get(k).add(w.en);
    }
  }
  return idx;
}

function start(container, ctx) {
  const heIndex = buildHeIndex(ctx.words);
  const vocab = { en: vocabularySet(ctx.words, 'en'), he: vocabularySet(ctx.words, 'he') };

  const play = (view) => {
    const w = view.word;
    let dir = ctx.state.settings.direction;
    if (dir === 'mixed') dir = Math.random() < 0.5 ? 'en-he' : 'he-en';
    const fromEn = dir === 'en-he';
    const lang = fromEn ? 'he' : 'en'; // language of the typed answer

    let answers;
    if (fromEn) {
      answers = w.he;
    } else {
      const alts = new Set();
      for (const x of w.he) for (const e of heIndex.get(normalize(x)) || []) if (e !== w.en) alts.add(e);
      answers = [w.en, ...alts];
    }

    const hint = createHint(view, { answers, lang });
    const input = answerInput(lang, t(fromEn ? 'typeHebrew' : 'typeEnglish'));
    const checkBtn = h('button', { class: 'btn primary big', type: 'submit' }, t('check'));
    const skipBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => submit('', true) }, t('dontKnow'));
    const form = h('form', { class: 'answer-form', onsubmit: (e) => { e.preventDefault(); submit(input.value, false); } },
      input, h('div', { class: 'row wrap' }, checkBtn, skipBtn));
    const out = h('div', { class: 'out' });

    const prompt = fromEn
      ? h('div', { class: 'prompt-row' }, en(w.en, 'prompt'), speakerButton(ctx, w.en))
      : h('div', { class: 'prompt-row' }, he(w.he.join(' \u00B7 '), 'prompt'));

    view.body.append(
      h('div', { class: 'card question' }, h('div', { class: 'muted center' }, t(fromEn ? 'translateToHe' : 'translateToEn')), prompt),
      hint.el, form, out);
    input.focus();

    let done = false;
    function submit(value, giveUp) {
      if (done) return;
      let res = { result: 'wrong', matched: null };
      if (!giveUp) {
        res = checkAnswer(value, answers, lang, { reject: vocab[lang] });
        if (res.result === 'empty') { input.focus(); return; }
      }
      done = true;
      const correct = res.result === 'correct' || res.result === 'almost';
      const almost = res.result === 'almost';
      view.answer({ correct, almost, hintTier: hint.getTier(), typedLang: lang });
      input.disabled = true;
      hint.lock();
      form.remove();

      const answerNodes = fromEn
        ? he(w.he.join(' / '))
        : en(w.en);
      const shown = h('div', { class: 'answer-line' }, t('correctAnswer') + ' ', answerNodes);
      let fb;
      if (res.result === 'correct') {
        fb = feedbackBox('ok', '\u2713 ' + t('correct'));
        if (!fromEn && res.matched && res.matched !== w.en) {
          fb.append(h('div', { class: 'muted' }, t('alsoValid') + ' ', en(res.matched), ' \u2014 ', t('mainWord') + ' ', en(w.en)));
        }
        else fb.append(shown);
      } else if (almost) {
        fb = feedbackBox('almost', '\u2248 ' + t('almost'),
          h('div', null, t('yourAnswer') + ' ', lang === 'he' ? he(value.trim()) : en(value.trim())),
          h('div', null, t('correctSpelling') + ' ', lang === 'he' ? he(res.matched) : en(res.matched)),
          fromEn ? h('div', { class: 'muted' }, he(w.he.join(' / '))) : null);
      } else {
        fb = feedbackBox('bad', '\u2717 ' + t('notQuite'), shown);
      }
      if (!fromEn && fb) fb.append(h('div', { class: 'row center' }, speakerButton(ctx, w.en)));
      out.append(fb, view.nextButton());
    }
  };

  return runGame(container, ctx, { id: 'translate', title: () => t('gameTranslate'), play });
}

export default {
  id: 'translate',
  icon: '\uD83D\uDD24',
  title: { en: 'Translate', he: 'תרגום' },
  desc: { en: 'Type the translation', he: 'כתבו את התרגום' },
  start,
};
