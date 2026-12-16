// Export / import of all progress + custom words as a JSON file.
import { h, toast, confirmDialog, downloadText, readFileText } from '../ui.js';
import { t } from '../i18n.js';
import { exportData, parseBackup, replaceState } from '../state.js';

export function backupControls(ctx) {
  const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'hidden', 'aria-hidden': 'true', tabindex: '-1' });
  file.addEventListener('change', async () => {
    const f = file.files && file.files[0];
    file.value = '';
    if (!f) return;
    try {
      const data = parseBackup(await readFileText(f));
      const ok = await confirmDialog(t('importConfirm'), { okLabel: t('import'), danger: true });
      if (!ok) return;
      replaceState(data);
      toast(t('importDone'));
      ctx.afterImport();
    } catch {
      toast(t('importFailed'));
    }
  });
  return h('div', { class: 'row wrap' },
    h('button', {
      class: 'btn', type: 'button',
      onclick: () => {
        const d = new Date().toISOString().slice(0, 10);
        downloadText(`wordup-backup-${d}.json`, JSON.stringify(exportData(), null, 2));
        toast(t('exportDone'));
      },
    }, '\u2B07 ' + t('export')),
    h('button', { class: 'btn', type: 'button', onclick: () => file.click() }, '\u2B06 ' + t('import')),
    file);
}
