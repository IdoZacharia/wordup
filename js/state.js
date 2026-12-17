// Persistent app state (settings + progress + custom words) in localStorage.
import { browserStorage } from './storage.js';
import { newProgress, clamp, MAX_BOX } from './engine.js';
import { validSentence } from './sentences.js';

const KEY = 'wordup.state.v1';
const storage = browserStorage();

const defaults = () => ({
  v: 1,
  settings: { lang: 'he', direction: 'mixed', tts: true, contextMode: 'mixed', learnCount: 10, learnLevel: 'auto' },
  progress: newProgress(),
  custom: [],
});

let state = null;

const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const count = (v) => Math.max(0, Math.floor(num(v)));
const strList = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === 'string' || typeof x === 'number').map((x) => String(x).trim()).filter(Boolean) : []);

/** Per-word stats from storage / an imported file: keep only well-formed numbers (bad values would give NaN due dates). */
function cleanStats(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [id, s] of Object.entries(raw)) {
    if (!s || typeof s !== 'object') continue;
    out[id] = {
      box: clamp(Math.round(num(s.box)), 0, MAX_BOX), due: Math.floor(num(s.due)),
      correct: count(s.correct), wrong: count(s.wrong), seen: count(s.seen), last: typeof s.last === 'number' && Number.isFinite(s.last) ? s.last : null,
    };
  }
  return out;
}

/** Merge arbitrary (possibly old / imported) data onto defaults, validating shapes. */
export function normalizeState(raw) {
  const d = defaults();
  const s = raw && typeof raw === 'object' ? raw : {};
  const st = s.settings || {};
  d.settings.lang = st.lang === 'en' ? 'en' : 'he';
  d.settings.direction = ['en-he', 'he-en', 'mixed'].includes(st.direction) ? st.direction : 'mixed';
  d.settings.tts = st.tts !== false;
  d.settings.contextMode = ['choice', 'type', 'mixed'].includes(st.contextMode) ? st.contextMode : 'mixed';
  d.settings.learnCount = [5, 10, 15, 20].includes(st.learnCount) ? st.learnCount : 10;
  d.settings.learnLevel = Number.isInteger(st.learnLevel) && st.learnLevel >= 1 && st.learnLevel <= 6 ? st.learnLevel : 'auto';
  const p = s.progress &&typeof s.progress === 'object' ? s.progress : {};
  if (typeof p.skill === 'number' && p.skill >= 1 && p.skill <= 6) d.progress.skill = p.skill;
  d.progress.placed = !!p.placed;
  d.progress.stats = cleanStats(p.stats);
  if (p.streak && typeof p.streak === 'object') {
    const last = num(p.streak.last, NaN);
    d.progress.streak = { last: Number.isFinite(last) ? Math.floor(last) : null, count: count(p.streak.count) };
  }
  if (p.totals && typeof p.totals === 'object') {
    const answered = count(p.totals.answered);
    d.progress.totals = { answered, correct: Math.min(answered, count(p.totals.correct)) };
  }
  if (Array.isArray(s.custom)) {
    const ids = new Set();
    d.custom = s.custom
      .filter((w) => w && typeof w.en === 'string' && w.en.trim() && strList(w.he).length)
      .map((w, i) => {
        let id = typeof w.id === 'string' && w.id ? w.id : 'c:imp' + i + Date.now().toString(36);
        if (ids.has(id)) id += '-' + i; // duplicate ids would make edit/delete hit the wrong word
        ids.add(id);
        const word = {
          id, en: w.en.trim(), he: strList(w.he), level: Math.min(6, Math.max(1, w.level | 0 || 3)),
          related: strList(w.related), custom: true,
        };
        // optional example sentence (only kept if it contains the word as a whole word)
        const sentence = validSentence(w.sentence, word.en);
        if (sentence) word.sentence = sentence;
        return word;
      });
  }
  return d;
}

export function loadState() {
  state = normalizeState(storage.getJSON(KEY, null));
  return state;
}

export function getState() {
  return state || loadState();
}

let saveErrorHandler = null;
/** Called when saving fails (storage full / blocked); the data is then only kept until the app is closed. */
export function onSaveError(fn) { saveErrorHandler = fn; }

export function saveState() {
  const ok = storage.setJSON(KEY, getState());
  if (!ok) saveErrorHandler?.();
  return ok;
}

/** Replace everything with imported data. */
export function replaceState(raw) {
  state = normalizeState(raw);
  saveState();
  return state;
}

/** Reset learning progress (keeps settings and custom words). */
export function resetProgress() {
  getState().progress = newProgress();
  saveState();
}

/** Backup file content. */
export function exportData() {
  const s = getState();
  return { app: 'wordup', version: 1, exportedAt: new Date().toISOString(), settings: s.settings, progress: s.progress, custom: s.custom };
}

/** Validate an imported backup; returns the object or throws. */
export function parseBackup(text) {
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || (!data.progress && !data.custom)) throw new Error('not a WordUp backup');
  return data;
}
