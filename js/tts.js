// Text-to-speech wrapper around speechSynthesis (English voice preferred).

export const isSupported = () => typeof globalThis.speechSynthesis !== 'undefined' && typeof globalThis.SpeechSynthesisUtterance !== 'undefined';

let voice = null;
let voicesReady = false;

function pickVoice() {
  if (!isSupported()) return null;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  voicesReady = true;
  const lang = (v) => (v.lang || '').replace('_', '-').toLowerCase();
  voice =
    voices.find((v) => lang(v) === 'en-us' && v.localService) ||
    voices.find((v) => lang(v) === 'en-us') ||
    voices.find((v) => lang(v).startsWith('en')) ||
    null;
  return voice;
}

if (isSupported()) {
  pickVoice();
  // Voices load asynchronously in Chrome/Android.
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

/** Speak English text. rate: 1 normal, ~0.5 slow. Returns false if unsupported. */
export function speak(text, { rate = 1 } = {}) {
  if (!isSupported() || !text) return false;
  try {
    if (!voicesReady) pickVoice();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'en-US';
    if (voice) u.voice = voice;
    u.rate = rate;
    speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

/** False when the browser has speech synthesis but no voice installed (nothing would be heard). */
export function hasVoices() {
  if (!isSupported()) return false;
  try { return speechSynthesis.getVoices().length > 0; } catch { return false; }
}

export function stopSpeaking() {
  if (isSupported()) { try { speechSynthesis.cancel(); } catch { /* ignore */ } }
}
