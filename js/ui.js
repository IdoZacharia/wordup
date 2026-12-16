// Small DOM helpers (no framework).
import { t } from './i18n.js';

/** Create an element: h('div', {class:'x', onclick:fn}, child, [children], 'text') */
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children) {
    if (c == null || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
  return el;
}

/** Inline English text: always LTR and isolated so it does not scramble Hebrew sentences. */
export const en = (text, cls = '') => h('span', { class: ('en ' + cls).trim(), dir: 'ltr', lang: 'en' }, text);
/** Inline Hebrew text. */
export const he = (text, cls = '') => h('span', { class: ('he ' + cls).trim(), dir: 'rtl', lang: 'he' }, text);

/** Screen header with a back button and a title. */
export function screenHeader(title, onBack) {
  return h('header', { class: 'topbar' },
    h('button', { class: 'icon-btn back', type: 'button', 'aria-label': t('back'), onclick: onBack }, h('span', { class: 'chev', 'aria-hidden': 'true' }, '\u2039')),
    h('h1', null, title));
}

let toastTimer = null;
export function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = h('div', { id: 'toast', role: 'status' }); document.body.append(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/** Modal confirm dialog -> Promise<boolean>. */
export function confirmDialog(message, { okLabel = t('ok'), cancelLabel = t('cancel'), danger = false } = {}) {
  return new Promise((resolve) => {
    const done = (v) => { overlay.remove(); document.removeEventListener('keydown', onKey, true); resolve(v); };
    const onKey = (e) => { if (e.key === 'Escape') done(false); };
    const overlay = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true' },
      h('div', { class: 'dialog card' },
        h('p', null, message),
        h('div', { class: 'row end' },
          h('button', { class: 'btn ghost', type: 'button', onclick: () => done(false) }, cancelLabel),
          h('button', { class: 'btn ' + (danger ? 'danger' : 'primary'), type: 'button', onclick: () => done(true) }, okLabel))));
    document.addEventListener('keydown', onKey, true);
    document.body.append(overlay);
    overlay.querySelector('.btn.primary, .btn.danger').focus();
  });
}

/** Trigger a browser download of text content. */
export function downloadText(filename, text, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = h('a', { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Read a File as text. */
export function readFileText(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}
