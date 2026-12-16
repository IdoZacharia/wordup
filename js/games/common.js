// Small UI pieces shared by the games.
import { h } from '../ui.js';
import { t } from '../i18n.js';

/** Speaker button (null when TTS is off or unsupported). rate < 1 = slow replay (turtle icon). */
export function speakerButton(ctx, text, { rate = 1 } = {}) {
  if (!ctx.tts.isSupported() || !ctx.state.settings.tts) return null;
  return h('button', {
    class: 'icon-btn speak', type: 'button',
    'aria-label': rate < 1 ? t('listenSlow') : t('listen'),
    onclick: () => ctx.tts.speak(text, { rate }),
  }, rate < 1 ? '\uD83D\uDC22' : '\uD83D\uDD0A');
}

/** Result box shown after answering. kind: ok | almost | bad */
export function feedbackBox(kind, headline, ...details) {
  return h('div', { class: 'feedback ' + kind, role: 'status' }, h('div', { class: 'headline' }, headline), ...details);
}

/** Accepts a typed-answer <input> configured for the answer language. */
export function answerInput(lang, placeholder) {
  return h('input', {
    class: 'answer-input', type: 'text', dir: lang === 'he' ? 'rtl' : 'ltr', lang,
    autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false',
    enterkeyhint: 'done', placeholder, 'aria-label': placeholder,
  });
}
