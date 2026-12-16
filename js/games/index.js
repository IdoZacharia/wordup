// Game registry. To add a game: create js/games/<name>.js exporting a default object
//   { id, icon, title:{en,he}, desc:{en,he}, start(container, ctx) -> optional cleanup fn }
// (use runGame() from ./session.js for the 10-question round + summary), then add it to GAMES below.
import translate from './translate.js';
import listen from './listen.js';
import hangman from './hangman.js';

export const GAMES = [translate, listen, hangman];

export const getGame = (id) => GAMES.find((g) => g.id === id) || null;
