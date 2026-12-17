// App bootstrap: state, routing (hash based), shared context passed to screens and games.
import { setLang, t } from './i18n.js';
import { loadState, getState, saveState, onSaveError } from './state.js';
import { toast } from './ui.js';
import { allWords } from './words.js';
import { applyAnswer } from './engine.js';
import * as tts from './tts.js';
import { getGame } from './games/index.js';
import { homeScreen } from './screens/home.js';
import { mywordsScreen } from './screens/mywords.js';
import { progressScreen } from './screens/progress.js';
import { settingsScreen } from './screens/settings.js';
import { placementScreen } from './screens/placement.js';
import { learnScreen } from './screens/learn.js';

const app = document.getElementById('app');
let cleanup = null;
let wordsCache = null;

/** Shared context. `state` and `words` are getters so replacing state / editing words is always seen. */
const ctx = {
  get state() { return getState(); },
  get words() { return wordsCache || (wordsCache = allWords(getState().custom)); },
  refreshWords() { wordsCache = null; },
  tts,
  go(path) {
    const target = '#' + path;
    if (location.hash === target) render(); else location.hash = target;
  },
  /** Apply an answer to progress and persist. */
  record(word, outcome) {
    const res = applyAnswer(getState().progress, word, outcome);
    saveState();
    return res;
  },
  setLang(lang) {
    getState().settings.lang = lang;
    saveState();
    setLang(lang);
    render();
  },
  afterImport() {
    wordsCache = null;
    setLang(getState().settings.lang);
    ctx.go('/');
  },
};

function render() {
  try { cleanup?.(); } catch (e) { console.error(e); }
  cleanup = null;
  tts.stopSpeaking();
  const [name = '', arg = ''] = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  try {
    switch (name) {
      case 'words': mywordsScreen(app, ctx); break;
      case 'progress': progressScreen(app, ctx); break;
      case 'settings': settingsScreen(app, ctx); break;
      case 'placement': cleanup = placementScreen(app, ctx); break;
      case 'learn': cleanup = learnScreen(app, ctx); break;
      case 'games': homeScreen(app, ctx, { scrollTo: 'games' }); break; // home, scrolled to the games list
      case 'game': {
        const g = getGame(arg);
        if (g) { cleanup = g.start(app, ctx) || null; break; }
        homeScreen(app, ctx);
        break;
      }
      default: homeScreen(app, ctx);
    }
  } catch (err) {
    console.error(err);
    app.textContent = 'Error: ' + (err && err.message);
  }
}

function boot() {
  const state = loadState();
  setLang(state.settings.lang);
  let warned = false;
  onSaveError(() => { if (!warned) { warned = true; toast(t('saveFailed')); } });
  window.addEventListener('hashchange', render);
  render();
  // Offline support: only on http(s) (not file://)
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('SW registration failed', e));
  }
}

boot();
