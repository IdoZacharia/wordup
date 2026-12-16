// Game: Listen & Type - hear the English word (speechSynthesis) and type its spelling.
import { h, en, he, clear, screenHeader } from '../ui.js';
import { t } from '../i18n.js';
import { checkAnswer, vocabularySet } from '../check.js';
import { runGame } from './session.js';
import { createHint } from './hint.js';
import { feedbackBox, answerInput } from './common.js';

function start(container, ctx) {
  const { tts } = ctx;

  // Graceful fallback: no speechSynthesis, or TTS switched off in settings.
  if (!tts.isSupported() || !ctx.state.settings.tts) {
    const msg = tts.isSupported() ? t('ttsOff') : t('ttsUnsupported');
    clear(container);
    container.append(h('div', { class: 'screen' },
      screenHeader(t('gameListen'), () => ctx.go('/')),
      h('div', { class: 'card pad center' }, h('p', null, msg),
        h('div', { class: 'row wrap center' },
          tts.isSupported() ? h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.go('/settings') }, t('settings')) : null,
          h('button', { class: 'btn ghost', type: 'button', onclick: () => ctx.go('/') }, t('home'))))));
    return undefined;
  }

  const vocab = vocabularySet(ctx.words, 'en');

  const play = (view) => {
    const w = view.word;
    const answers = [w.en];
    const hint = createHint(view, { answers, lang: 'en' });
    const input = answerInput('en', t('typeSpelling'));
    const say = (rate) => tts.speak(w.en, { rate });
    const playBtn = h('button', { class: 'btn primary big', type: 'button', onclick: () => { say(1); input.focus(); } }, '\uD83D\uDD0A ' + t('listen'));
    const slowBtn = h('button', { class: 'btn ghost big', type: 'button', onclick: () => { say(0.5); input.focus(); } }, '\uD83D\uDC22 ' + t('listenSlow'));
    const skipBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => submit('', true) }, t('dontKnow'));
    const form = h('form', { class: 'answer-form', onsubmit: (e) => { e.preventDefault(); submit(input.value, false); } },
      input, h('div', { class: 'row wrap' }, h('button', { class: 'btn primary big', type: 'submit' }, t('check')), skipBtn));
    const out = h('div', { class: 'out' });

    const voiceNote = h('div', { class: 'small warn-text hidden', role: 'status' }, t('noVoices'));
    view.body.append(
      h('div', { class: 'card question center' }, h('div', { class: 'muted' }, t('listenPrompt')), h('div', { class: 'row wrap center' }, playBtn, slowBtn), voiceNote),
      hint.el, form, out);
    input.focus();
    const timer = setTimeout(() => say(1), 350);
    // Voices load asynchronously; if there are still none after a moment, nothing can be heard - say so.
    const voiceTimer = setTimeout(() => { if (!tts.hasVoices()) voiceNote.classList.remove('hidden'); }, 1500);

    let done = false;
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
      view.answer({ correct, almost, hintTier: hint.getTier(), typedLang: 'en', credit: 0.9 }); // listening alone is a bit easier than recall
      input.disabled = true;
      hint.lock();
      form.remove();
      const meaning = h('div', { class: 'answer-line' }, t('meaning') + ' ', he(w.he.join(' / ')));
      let fb;
      if (res.result === 'correct') fb = feedbackBox('ok', '\u2713 ' + t('correct'), h('div', { class: 'answer-line' }, en(w.en, 'prompt-sm')), meaning);
      else if (almost) fb = feedbackBox('almost', '\u2248 ' + t('almost'), h('div', null, t('yourAnswer') + ' ', en(value.trim())), h('div', null, t('correctSpelling') + ' ', en(w.en)), meaning);
      else fb = feedbackBox('bad', '\u2717 ' + t('notQuite'), h('div', { class: 'answer-line' }, t('correctSpelling') + ' ', en(w.en, 'prompt-sm')), meaning);
      out.append(fb, h('div', { class: 'row wrap center' }, playBtn, slowBtn), view.nextButton());
    }
    return () => { clearTimeout(timer); clearTimeout(voiceTimer); tts.stopSpeaking(); };
  };

  return runGame(container, ctx, { id: 'listen', title: () => t('gameListen'), play });
}

export default {
  id: 'listen',
  icon: '\uD83C\uDFA7',
  title: { en: 'Listen & Type', he: 'הקשבה וכתיבה' },
  desc: { en: 'Hear it, spell it', he: 'שמעו וכתבו את האיות' },
  start,
};
