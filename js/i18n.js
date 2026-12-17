// UI strings (English / Hebrew). Use t('key', {var}) ; {var} placeholders are replaced.
// Hebrew switches the document to RTL.

const en = {
  appName: 'WordUp',
  back: 'Back', ok: 'OK', cancel: 'Cancel', save: 'Save', add: 'Add', edit: 'Edit', delete: 'Delete', home: 'Home',
  next: 'Next', finish: 'Finish', check: 'Check', dontKnow: "I don't know", language: 'Language',
  on: 'On', off: 'Off', mixed: 'Mixed', reset: 'Reset', import: 'Import', export: 'Export',
  // home
  yourLevel: 'Your level', streak: 'Day streak', learned: 'Words learned', dueToday: 'Due today', games: 'Games',
  myWords: 'My words', progress: 'Progress', settings: 'Settings',
  placementTitle: 'Placement test', placementStart: 'Start test', placementRetake: 'Retake placement test',
  placementDesc: 'About 12 quick words to find your starting level.',
  placementIntro: 'You will see 12 English words, one by one. Type the Hebrew meaning. The test adapts to your answers.',
  placementResult: 'Your starting level',
  // games
  gameTranslate: 'Translate', gameListen: 'Listen & Type', gameHangman: 'Hangman',
  noWords: 'No suitable words available.',
  roundComplete: 'Round complete', score: 'Score', accuracy: 'Accuracy', newLearned: 'New words learned',
  levelChange: 'Level estimate', toReview: 'Words to review', playAgain: 'Play again',
  // answering
  translateToHe: 'Translate to Hebrew', translateToEn: 'Translate to English',
  typeHebrew: 'Type the Hebrew translation', typeEnglish: 'Type the English word', typeSpelling: 'Type what you hear',
  correct: 'Correct!', almost: 'Almost! Watch the spelling.', notQuite: 'Not quite.',
  correctAnswer: 'Answer:', correctSpelling: 'Correct spelling:', yourAnswer: 'You typed:', meaning: 'Meaning:',
  alsoValid: 'Also valid:', mainWord: 'main word:', yourChoice: 'You chose:',
  fitsBtn: 'My word fits too', fitsAccepted: 'Accepted - your word fits too (partial credit).',
  // hints
  hint: 'Hint', hintMore: 'More hint', hintAboveLevel: 'Above your level - a hint is free to try',
  noRelated: 'No related words for this one.', hintLetters: '({n} letters)',
  // listen
  listen: 'Listen', listenSlow: 'Slow', listenPrompt: 'Listen and type the word you hear',
  ttsOff: 'Text-to-speech is turned off in Settings.',
  ttsUnsupported: 'Your browser does not support speech synthesis, so this game is unavailable.',
  noVoices: 'No voice found on this device. Install an English text-to-speech voice in your phone settings.',
  saveFailed: 'Could not save on this device (storage full or blocked). Export a backup.',
  // hangman
  hangmanClue: 'Guess the English word for:', hangmanHint: 'Hint (costs a life)', livesLeft: 'Lives left: {n}',
  hangmanWin: 'You got it!', hangmanLose: 'Out of lives.',
  // settings
  directionMode: 'Translate direction', tts: 'Text-to-speech', ttsHint: 'Used by Listen & Type and the speaker buttons.',
  backup: 'Backup', backupDesc: 'Export all progress and custom words to a JSON file, or restore from one.',
  exportDone: 'Backup downloaded', importDone: 'Backup restored', importFailed: 'Could not read that file',
  importConfirm: 'Importing replaces ALL current progress and custom words. Continue?',
  resetProgress: 'Reset progress', resetDesc: 'Deletes learning progress and level. Custom words and settings stay.',
  resetConfirm: 'Reset all learning progress? This cannot be undone.', resetDone: 'Progress reset',
  // my words
  addWord: 'Add a word', editWord: 'Edit word', english: 'English', hebrew: 'Hebrew', hebrewHint: 'Hebrew (separate several with /)',
  level: 'Level', auto: 'Auto', related: 'Related words', relatedOptional: 'Related English words (optional, comma separated)',
  needEnHe: 'Please enter the English word and at least one translation.', duplicateWord: 'You already have this word.',
  saved: 'Saved', deleteConfirm: 'Delete "{word}"?', noCustom: 'No custom words yet.', yourWords: 'Your words ({n})',
  bulkImport: 'Bulk import',
  bulkHelp: 'One word per line: english|hebrew1/hebrew2|level 1-6 (or empty for auto)|related1,related2',
  bulkResult: 'Added {added}, skipped {skipped}',
  // progress
  totalAnswers: 'Total answers', wordsByBox: 'Words by box', boxNew: 'New', boxN: 'Box {n}',
  difficultWords: 'Difficult words', noDifficult: 'No mistakes yet - great!', wrongCount: '{n} wrong',
  // match pairs
  gameMatch: 'Match pairs', matchHelp: 'Tap an English word, then its Hebrew meaning.',
  boardN: 'Board {n} of {m}', timeLabel: 'Time', pointsLabel: 'Points', nextBoard: 'Next board',
  boardCleared: 'Board cleared!', boardStats: 'Mistakes: {mistakes}, points: {points} (speed bonus {bonus})',
  totalPoints: 'Total points', totalTime: 'Total time', matchMistakes: 'Mistakes',
  englishWords: 'English words', hebrewWords: 'Hebrew words', tileSelected: 'selected',
  // word in context
  gameContext: 'Word in context', contextPick: 'Choose the word that fits the sentence', contextType: 'Type the word that fits the sentence',
  contextMode: 'Word in context mode', modeChoice: 'Choices', modeType: 'Typing',
  contextModeHint: 'Fill-in-the-blank: pick from 4 words, type the word, or a mix.',
  fullSentence: 'Full sentence:', noSentenceWords: 'No words with example sentences are available.',
  exampleSentence: 'Example sentence (optional, used in Word in context)',
  sentenceMustContain: 'The example sentence must contain the word "{word}" exactly.',
  bulkHelp2: 'Optionally add a 5th field with an example sentence that contains the word.',
  bulkSentenceIgnored: '(example sentences ignored: {n} - a sentence must contain the word exactly)',
  // learn new words
  learnTitle: 'Learn new words',
  learnCardNone: 'No unseen words near your level - choose another level',
  learnCardWaiting: '{n} new words waiting at your level',
  learnIntro: 'Meet new words first, then practise them right away.',
  learnHowMany: 'How many new words?', learnLevelFocus: 'Level focus',
  learnAuto: 'Auto', learnAutoDesc: 'Auto: around my level, slightly above',
  learnLevelDesc: 'Level {level} ({cefr}): {n} new words left',
  learnNoneAtLevel: 'No new words left at level {level}.', learnTryLevel: 'Try level {level} ({n} left).',
  learnNoneAtAll: 'You have already seen every word in the list.',
  learnFill: 'Only {n} new words at this level - the rest come from nearby levels.',
  learnStart: 'Start ({n} words)',
  learnWordN: 'Word {n} of {total}', learnKnown: 'I already know this', learnKnownDone: 'Marked as known', learnUndoKnown: 'Undo',
  learnStartPractice: 'Start practice', learnRelatedWords: 'Related words',
  learnRoundCount: '{round} · {n} of {total}', learnRoundA: 'Round 1: recognition', learnRoundB: 'Round 2: recall',
  learnPickMeaning: 'Pick the correct Hebrew meaning', learnRetry: 'Another try',
  learnDone: 'Learning complete', learnWordsLearned: 'New words practised', learnAlreadyKnown: 'Marked as known',
  learnYourWords: 'Your new words', learnReviewNote: 'These words come back for review tomorrow.',
  learnMore: 'Learn more words', learnPlayGames: 'Play games', learnNeedsWork: 'needs more practice',
};

const he = {
  appName: 'WordUp',
  back: 'חזרה', ok: 'אישור', cancel: 'ביטול', save: 'שמירה', add: 'הוספה', edit: 'עריכה', delete: 'מחיקה', home: 'בית',
  next: 'הבא', finish: 'סיום', check: 'בדיקה', dontKnow: 'לא יודע', language: 'שפה',
  on: 'פועל', off: 'כבוי', mixed: 'מעורב', reset: 'איפוס', import: 'ייבוא', export: 'ייצוא',
  yourLevel: 'הרמה שלך', streak: 'ימי רצף', learned: 'מילים שנלמדו', dueToday: 'לחזרה היום', games: 'משחקים',
  myWords: 'המילים שלי', progress: 'התקדמות', settings: 'הגדרות',
  placementTitle: 'מבחן רמה', placementStart: 'התחלת המבחן', placementRetake: 'ביצוע מבחן רמה מחדש',
  placementDesc: 'כ-12 מילים קצרות כדי למצוא את רמת ההתחלה שלך.',
  placementIntro: 'תוצגנה 12 מילים באנגלית, אחת אחת. כתבו את המשמעות בעברית. המבחן מתאים את עצמו לתשובות שלכם.',
  placementResult: 'רמת ההתחלה שלך',
  gameTranslate: 'תרגום', gameListen: 'הקשבה וכתיבה', gameHangman: 'תלה אותו',
  noWords: 'אין מילים מתאימות.',
  roundComplete: 'הסיבוב הסתיים', score: 'ניקוד', accuracy: 'דיוק', newLearned: 'מילים חדשות שנלמדו',
  levelChange: 'הערכת רמה', toReview: 'מילים לחזרה', playAgain: 'שחקו שוב',
  translateToHe: 'תרגמו לעברית', translateToEn: 'תרגמו לאנגלית',
  typeHebrew: 'כתבו את התרגום בעברית', typeEnglish: 'כתבו את המילה באנגלית', typeSpelling: 'כתבו את מה ששמעתם',
  correct: 'נכון!', almost: 'כמעט! שימו לב לאיות.', notQuite: 'לא בדיוק.',
  correctAnswer: 'התשובה:', correctSpelling: 'האיות הנכון:', yourAnswer: 'כתבתם:', meaning: 'משמעות:',
  alsoValid: 'גם נכון:', mainWord: 'המילה העיקרית:', yourChoice: 'בחרתם:',
  fitsBtn: 'גם המילה שלי מתאימה', fitsAccepted: 'התקבל - גם המילה שלכם מתאימה (חלק מהנקודות).',
  hint: 'רמז', hintMore: 'עוד רמז', hintAboveLevel: 'מעל הרמה שלך - מותר לנסות רמז',
  noRelated: 'אין מילים קשורות למילה הזו.', hintLetters: '({n} אותיות)',
  listen: 'השמעה', listenSlow: 'לאט', listenPrompt: 'הקשיבו וכתבו את המילה שאתם שומעים',
  ttsOff: 'הקראה קולית כבויה בהגדרות.',
  ttsUnsupported: 'הדפדפן שלכם אינו תומך בהקראה קולית, ולכן המשחק אינו זמין.',
  noVoices: 'לא נמצא קול הקראה במכשיר. התקינו קול הקראה באנגלית בהגדרות הטלפון.',
  saveFailed: 'לא ניתן לשמור במכשיר (האחסון מלא או חסום). כדאי לייצא גיבוי.',
  hangmanClue: 'נחשו את המילה באנגלית:', hangmanHint: 'רמז (עולה בחיים)', livesLeft: 'חיים שנותרו: {n}',
  hangmanWin: 'הצלחתם!', hangmanLose: 'נגמרו החיים.',
  directionMode: 'כיוון התרגום', tts: 'הקראה קולית', ttsHint: 'משמשת במשחק הקשבה וכתיבה ובכפתורי הרמקול.',
  backup: 'גיבוי', backupDesc: 'ייצוא כל ההתקדמות והמילים האישיות לקובץ JSON, או שחזור מקובץ.',
  exportDone: 'הגיבוי הורד', importDone: 'הגיבוי שוחזר', importFailed: 'לא ניתן לקרוא את הקובץ',
  importConfirm: 'הייבוא יחליף את כל ההתקדמות והמילים האישיות הנוכחיות. להמשיך?',
  resetProgress: 'איפוס התקדמות', resetDesc: 'מוחק את ההתקדמות והרמה. המילים האישיות וההגדרות נשארות.',
  resetConfirm: 'לאפס את כל ההתקדמות? אי אפשר לבטל.', resetDone: 'ההתקדמות אופסה',
  addWord: 'הוספת מילה', editWord: 'עריכת מילה', english: 'אנגלית', hebrew: 'עברית', hebrewHint: 'עברית (כמה תרגומים - מופרדים ב-/)',
  level: 'רמה', auto: 'אוטומטי', related: 'מילים קשורות', relatedOptional: 'מילים קשורות באנגלית (לא חובה, מופרדות בפסיק)',
  needEnHe: 'נא להזין את המילה באנגלית ותרגום אחד לפחות.', duplicateWord: 'המילה הזו כבר קיימת.',
  saved: 'נשמר', deleteConfirm: 'למחוק את "{word}"?', noCustom: 'עדיין אין מילים אישיות.', yourWords: 'המילים שלך ({n})',
  bulkImport: 'ייבוא קבוצתי',
  bulkHelp: 'מילה בכל שורה: english|hebrew1/hebrew2|רמה 1-6 (או ריק לאוטומטי)|related1,related2',
  bulkResult: 'נוספו {added}, דולגו {skipped}',
  totalAnswers: 'סך התשובות', wordsByBox: 'מילים לפי קופסה', boxNew: 'חדשות', boxN: 'קופסה {n}',
  difficultWords: 'מילים קשות', noDifficult: 'עדיין אין טעויות - מצוין!', wrongCount: 'טעויות: {n}',
  gameMatch: 'התאמת זוגות', matchHelp: 'הקישו על מילה באנגלית ואז על המשמעות שלה בעברית.',
  boardN: 'לוח {n} מתוך {m}', timeLabel: 'זמן', pointsLabel: 'נקודות', nextBoard: 'ללוח הבא',
  boardCleared: 'הלוח נפתר!', boardStats: 'טעויות: {mistakes}, נקודות: {points} (בונוס מהירות {bonus})',
  totalPoints: 'סך הנקודות', totalTime: 'זמן כולל', matchMistakes: 'טעויות',
  englishWords: 'מילים באנגלית', hebrewWords: 'מילים בעברית', tileSelected: 'נבחר',
  gameContext: 'מילה בהקשר', contextPick: 'בחרו את המילה שמתאימה למשפט', contextType: 'כתבו את המילה שמתאימה למשפט',
  contextMode: 'מצב מילה בהקשר', modeChoice: 'בחירה', modeType: 'הקלדה',
  contextModeHint: 'השלמת משפט: בחירה מתוך 4 מילים, הקלדה, או שילוב.',
  fullSentence: 'המשפט המלא:', noSentenceWords: 'אין מילים עם משפטי דוגמה.',
  exampleSentence: 'משפט לדוגמה (לא חובה, משמש במשחק מילה בהקשר)',
  sentenceMustContain: 'משפט הדוגמה חייב להכיל בדיוק את המילה "{word}".',
  bulkHelp2: 'אפשר להוסיף שדה חמישי עם משפט דוגמה שמכיל את המילה.',
  bulkSentenceIgnored: '(משפטי דוגמה שלא נשמרו: {n} - המשפט חייב להכיל בדיוק את המילה)',
  learnTitle: 'ללמוד מילים חדשות',
  learnCardNone: 'אין מילים חדשות קרוב לרמה שלך - בחרו רמה אחרת',
  learnCardWaiting: 'ממתינות לך {n} מילים חדשות ברמה שלך',
  learnIntro: 'קודם נכירו מילים חדשות, ואז נתרגל אותן מיד.',
  learnHowMany: 'כמה מילים חדשות?', learnLevelFocus: 'רמה',
  learnAuto: 'אוטומטי', learnAutoDesc: 'אוטומטי: סביב הרמה שלי, קצת מעליה',
  learnLevelDesc: 'רמה {level} ({cefr}): נשארו {n} מילים חדשות',
  learnNoneAtLevel: 'לא נשארו מילים חדשות ברמה {level}.', learnTryLevel: 'נסו רמה {level} (נשארו {n}).',
  learnNoneAtAll: 'כבר ראיתם את כל המילים ברשימה.',
  learnFill: 'ברמה הזו יש רק {n} מילים חדשות - השאר ייבחרו מרמות קרובות.',
  learnStart: 'התחלה ({n} מילים)',
  learnWordN: 'מילה {n} מתוך {total}', learnKnown: 'אני כבר מכיר/ה את המילה', learnKnownDone: 'סומנה כמילה מוכרת', learnUndoKnown: 'ביטול הסימון',
  learnStartPractice: 'להתחיל לתרגל', learnRelatedWords: 'מילים קשורות',
  learnRoundCount: '{round} · {n} מתוך {total}', learnRoundA: 'סבב 1: זיהוי', learnRoundB: 'סבב 2: שליפה מהזיכרון',
  learnPickMeaning: 'בחרו את המשמעות הנכונה בעברית', learnRetry: 'ניסיון נוסף',
  learnDone: 'הלמידה הסתיימה', learnWordsLearned: 'מילים חדשות שתרגלת', learnAlreadyKnown: 'סומנו כמוכרות',
  learnYourWords: 'המילים החדשות שלך', learnReviewNote: 'המילים האלה יחזרו לחזרה מחר.',
  learnMore: 'ללמוד עוד מילים', learnPlayGames: 'למשחקים', learnNeedsWork: 'דורשת עוד תרגול',
};

const DICT = { en, he };
let lang = 'en';

/** Switch UI language and update <html lang dir>. */
export function setLang(l) {
  lang = DICT[l] ? l : 'en';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }
}

export const getLang = () => lang;

export function t(key, vars) {
  let s = DICT[lang][key] ?? DICT.en[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return s;
}

/** Pick from a {en, he} object (used by game registrations). */
export const pick = (obj) => obj[lang] ?? obj.en;
