// "My words": add / edit / delete custom words, bulk import (pipe format), backup.
import { h, clear, en, he, screenHeader, toast, confirmDialog } from '../ui.js';
import { t } from '../i18n.js';
import { saveState } from '../state.js';
import { parseLines, autoLevel, newCustomId } from '../words.js';
import { validSentence, MAX_SENTENCE } from '../sentences.js';
import { backupControls } from './backup.js';

const splitList = (s, re) => String(s || '').split(re).map((x) => x.trim()).filter(Boolean);

export function mywordsScreen(container, ctx, editingId = null) {
  const state = ctx.state;
  const rerender = (id = null) => mywordsScreen(container, ctx, id);
  const editing = editingId ? state.custom.find((w) => w.id === editingId) : null;
  const sameEn = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

  // ---- add / edit form
  const fEn = h('input', { type: 'text', dir: 'ltr', lang: 'en', autocapitalize: 'none', autocomplete: 'off', spellcheck: 'false', value: editing ? editing.en : '', 'aria-label': t('english') });
  const fHe = h('input', { type: 'text', dir: 'rtl', lang: 'he', autocomplete: 'off', value: editing ? editing.he.join(' / ') : '', 'aria-label': t('hebrew') });
  const fLevel = h('select', { 'aria-label': t('level') },
    h('option', { value: 'auto' }, t('auto')),
    [1, 2, 3, 4, 5, 6].map((n) => h('option', { value: String(n), selected: editing && editing.level === n }, `${n} (${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][n - 1]})`)));
  const fRel = h('input', { type: 'text', dir: 'ltr', lang: 'en', autocapitalize: 'none', autocomplete: 'off', spellcheck: 'false', value: editing ? editing.related.join(', ') : '', 'aria-label': t('related') });
  const fSent = h('input', { type: 'text', dir: 'ltr', lang: 'en', autocomplete: 'off', spellcheck: 'false', maxlength: String(MAX_SENTENCE), value: editing?.sentence || '', 'aria-label': t('exampleSentence') });

  const save = (e) => {
    e.preventDefault();
    const enText = fEn.value.trim();
    const heList = splitList(fHe.value, /[\/,;]/);
    if (!enText || !heList.length) { toast(t('needEnHe')); return; }
    if (state.custom.some((w) => w.id !== editingId && sameEn(w.en, enText))) { toast(t('duplicateWord')); return; }
    const level = fLevel.value === 'auto' ? autoLevel(enText, state.progress.skill) : Number(fLevel.value);
    const related = splitList(fRel.value, /[,;]/);
    const typed = fSent.value.trim();
    const sentence = typed ? validSentence(typed, enText) : null;
    if (typed && !sentence) { toast(t('sentenceMustContain', { word: enText })); fSent.focus(); return; }
    if (editing) { Object.assign(editing, { en: enText, he: heList, level, related }); if (sentence) editing.sentence = sentence; else delete editing.sentence; }
    else state.custom.push({ id: newCustomId(), en: enText, he: heList, level, related, custom: true, ...(sentence ? { sentence } : {}) });
    saveState();
    toast(t('saved'));
    ctx.refreshWords();
    rerender();
  };

  const labeled = (label, control) => h('label', { class: 'field' }, h('span', { class: 'field-label' }, label), control);
  const form = h('form', { class: 'card pad form', onsubmit: save },
    h('h3', null, editing ? t('editWord') : t('addWord')),
    labeled(t('english'), fEn),
    labeled(t('hebrewHint'), fHe),
    labeled(t('level'), fLevel),
    labeled(t('relatedOptional'), fRel),
    labeled(t('exampleSentence'), fSent),
    h('div', { class: 'row wrap' },
      h('button', { class: 'btn primary', type: 'submit' }, editing ? t('save') : t('add')),
      editing ? h('button', { class: 'btn ghost', type: 'button', onclick: () => rerender() }, t('cancel')) : null));

  // ---- list
  const del = async (w) => {
    if (!(await confirmDialog(t('deleteConfirm', { word: w.en }), { okLabel: t('delete'), danger: true }))) return;
    state.custom = state.custom.filter((x) => x.id !== w.id);
    delete state.progress.stats[w.id];
    saveState();
    ctx.refreshWords();
    rerender();
  };
  const list = state.custom.length
    ? h('ul', { class: 'word-list' }, [...state.custom].reverse().map((w) =>
        h('li', { class: 'card word-item' },
          h('div', { class: 'word-main' },
            h('div', null, en(w.en, 'strong'), ' ', h('span', { class: 'badge' }, `L${w.level}`)),
            h('div', { class: 'muted' }, he(w.he.join(' / ')))),
          h('div', { class: 'row' },
            h('button', { class: 'btn small ghost', type: 'button', onclick: () => { rerender(w.id); window.scrollTo(0, 0); } }, t('edit')),
            h('button', { class: 'btn small danger', type: 'button', onclick: () => del(w) }, t('delete'))))))
    : h('p', { class: 'muted center' }, t('noCustom'));

  // ---- bulk import
  const bulk = h('textarea', { rows: '5', dir: 'ltr', spellcheck: 'false', placeholder: 'ephemeral|חולף/זמני|5|temporary,brief', 'aria-label': t('bulkImport') });
  const doBulk = () => {
    const { words, bad } = parseLines(bulk.value);
    let added = 0, skipped = 0, noSentence = 0;
    for (const w of words) {
      if (state.custom.some((c) => sameEn(c.en, w.en))) { skipped += 1; continue; }
      const sentence = w.sentence ? validSentence(w.sentence, w.en) : null;
      if (w.sentence && !sentence) noSentence += 1;
      state.custom.push({ id: newCustomId(), en: w.en, he: w.he, level: w.level ?? autoLevel(w.en, state.progress.skill), related: w.related, custom: true, ...(sentence ? { sentence } : {}) });
      added += 1;
    }
    if (added) { saveState(); ctx.refreshWords(); }
    toast(t('bulkResult', { added, skipped: skipped + bad.length }) + (noSentence ? ' ' + t('bulkSentenceIgnored', { n: noSentence }) : ''));
    if (added) rerender();
  };

  clear(container).append(
    h('div', { class: 'screen' },
      screenHeader(t('myWords'), () => ctx.go('/')),
      form,
      h('h2', { class: 'section-title' }, t('yourWords', { n: state.custom.length })),
      list,
      h('section', { class: 'card pad' },
        h('h3', null, t('bulkImport')),
        h('p', { class: 'muted small' }, t('bulkHelp'), ' ', t('bulkHelp2')),
        bulk,
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: doBulk }, t('import')))),
      h('section', { class: 'card pad' }, h('h3', null, t('backup')), h('p', { class: 'muted small' }, t('backupDesc')), backupControls(ctx))));
}
