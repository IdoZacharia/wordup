# WordUp - future ideas

## Mini-games not built yet
_Done: Match pairs and Word in context (see README). Possible follow-ups: a best-time record for Match pairs; example sentences for the level 1-2 words and Hebrew translations of the sentences._

Add each as a module in `js/games/` and register it in `js/games/index.js` (see README).

- **Speed round** - true/false ("is X the translation of Y?"), 60 seconds, as many as possible, streak multiplier.
- **Letter scramble** - unscramble the letters of the English word, Hebrew meaning as the clue.

## Other ideas
- **Cloud sync / accounts** for when the app is published: sync progress and custom words across devices (the JSON backup format in `state.js` is a good starting schema).
- **Bigger word lists / frequency lists**: import CEFR or frequency-ranked lists (e.g. from open datasets), map rank to level 1-6; lazy-load word packs so the service worker cache stays small.
- **More example sentences per word** (EN, optionally HE): about 390 built-in words (levels 3-6) have one now (`js/data/sentences.js`); add levels 1-2, more variety, and show them after answers in the other games.
- **Spaced-repetition tuning**: per-word ease factors (SM-2 / FSRS style), review-time-based scheduling instead of fixed Leitner days, lapse handling, an "overdue first" setting, tuning the Elo constants against real data.
- **Achievements** and badges (streak milestones, 100 words learned, perfect rounds).
- **Daily goals and notifications**: daily word target, reminders via Web Push / local notifications.
- **Speech recognition for pronunciation**: Web Speech API `SpeechRecognition` (or an on-device model) to check the user says the word correctly.
- **Synonym / antonym data** to improve the hints and as another game type; also accept synonyms as correct answers.
- **Store submission**: wrap the PWA with Capacitor, or a Trusted Web Activity (TWA / Bubblewrap) for Google Play; iOS via Capacitor.
- Smaller polish: level-over-time chart on the Progress screen, per-word detail view, edit built-in words (overrides), tag/topic filters, haptic feedback.
