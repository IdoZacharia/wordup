// Settings: UI language, Translate direction, TTS, placement retake, backup, reset.
import { h, clear, screenHeader, confirmDialog, toast } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { saveState, resetProgress } from '../state.js';
import { backupControls } from './backup.js';

/** Segmented control: options = [[value, label], ...] */
function segmented(options, current, onChange) {
  const wrap = h('div', { class: 'segmented', role: 'radiogroup' });
  for (const [value, label] of options) {
    wrap.append(h('button', {
      class: 'seg' + (value === current ? ' active' : ''), type: 'button', role: 'radio', 'aria-checked': String(value === current),
      onclick: () => onChange(value),
    }, label));
  }
  return wrap;
}

export function settingsScreen(container, ctx) {
  const s = ctx.state.settings;
  const rerender = () => settingsScreen(container, ctx);

  const field = (label, control, hint) =>
    h('div', { class: 'field' }, h('div', { class: 'field-label' }, label), control, hint ? h('div', { class: 'muted small' }, hint) : null);

  clear(container).append(
    h('div', { class: 'screen' },
      screenHeader(t('settings'), () => ctx.go('/')),
      h('section', { class: 'card pad' },
        field(t('language'), segmented([['he', 'עברית'], ['en', 'English']], getLang(), (v) => ctx.setLang(v))),
        field(t('directionMode'), segmented([['en-he', 'EN \u2192 HE'], ['he-en', 'HE \u2192 EN'], ['mixed', t('mixed')]], s.direction, (v) => {
          s.direction = v; saveState(); rerender();
        })),
        field(t('contextMode'), segmented([['choice', t('modeChoice')], ['type', t('modeType')], ['mixed', t('mixed')]], s.contextMode, (v) => {
          s.contextMode = v; saveState(); rerender();
        }), t('contextModeHint')),
        field(t('tts'), segmented([[true, t('on')], [false, t('off')]], s.tts, (v) => {
          s.tts = v; saveState(); rerender();
        }), t('ttsHint'))),
      h('section', { class: 'card pad' },
        h('h3', null, t('placementTitle')),
        h('p', { class: 'muted' }, t('placementDesc')),
        h('button', { class: 'btn', type: 'button', onclick: () => ctx.go('/placement') }, t('placementRetake'))),
      h('section', { class: 'card pad' },
        h('h3', null, t('backup')),
        h('p', { class: 'muted' }, t('backupDesc')),
        backupControls(ctx)),
      h('section', { class: 'card pad' },
        h('h3', null, t('resetProgress')),
        h('p', { class: 'muted' }, t('resetDesc')),
        h('button', {
          class: 'btn danger', type: 'button',
          onclick: async () => {
            if (await confirmDialog(t('resetConfirm'), { okLabel: t('reset'), danger: true })) {
              resetProgress();
              toast(t('resetDone'));
              ctx.go('/');
            }
          },
        }, t('resetProgress'))),
      h('p', { class: 'muted center small' }, 'WordUp v1')));
}
