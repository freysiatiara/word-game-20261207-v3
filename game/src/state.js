// Game state: one plain object, and the only functions allowed to change it.
// Screens: 'start' (how-to), 'play', 'end'. A forge is correct only when the two
// picked fragments are the round word's two parts; a wrong forge costs a spark.
import { BASE_POINTS, ROUNDS, SPARKS, SPEED_BONUS_MAX, SPEED_WINDOW } from './config.js';
import { buildTray, createRandom, isCorrectForge, forgedWord, pickRoundWords } from './words.js';

export const SCREEN_START = 'start';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** Points for a correct forge: base 100, a speed bonus that fades with the round's
 *  window, then the streak multiplier (x1 up to x5). */
export function pointsFor(streak, elapsedSeconds, roundIndex) {
  const window = SPEED_WINDOW[roundIndex] || SPEED_WINDOW[SPEED_WINDOW.length - 1];
  const speed = Math.max(0, Math.round(SPEED_BONUS_MAX * (1 - elapsedSeconds / window)));
  const multiplier = Math.min(5, Math.max(1, streak));
  return (BASE_POINTS + speed) * multiplier;
}

/** The cauldron rank a final score earns, shown on the end screen. */
export function cauldronRank(score) {
  if (score >= 1800) return 'Grand Wordsmith';
  if (score >= 1200) return 'Master of the Cauldron';
  if (score >= 600) return 'Journeyman Brewer';
  return 'Curious Apprentice';
}

export function createGame(seed) {
  const random = createRandom(seed);
  const words = pickRoundWords(random);
  return {
    seed, random, words,
    screen: SCREEN_START, roundIndex: 0, score: 0, streak: 0,
    bestStreak: 0, sparks: SPARKS, forged: [], feedback: '',
    feedbackKind: '', selected: [], tray: [], roundStartedAt: 0,
    roundElapsed: 0, lastGain: 0, best: 0, lastBrew: null,
  };
}

export function currentWord(game) {
  return game.words[game.roundIndex];
}

/** Begin a round: fresh tray, no selection, timer running. A correct forge's
 *  feedback survives into the next round, so the player actually sees the
 *  points and streak they just earned; any other feedback is cleared. */
export function startRound(game, now) {
  const entry = currentWord(game);
  game.tray = buildTray(entry, game.random);
  game.selected = [];
  if (game.feedbackKind !== 'good') {
    game.feedback = '';
    game.feedbackKind = '';
  }
  game.roundStartedAt = now;
  game.roundElapsed = 0;
  game.lastGain = 0;
}

/** Start the whole game from the title screen. */
export function startGame(game, now) {
  game.screen = SCREEN_PLAY;
  game.roundIndex = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.sparks = SPARKS;
  game.forged = [];
  game.lastBrew = null;
  startRound(game, now);
}

/** Click a fragment: first pick highlights it; clicking it again unpicks it;
 *  a second, different pick forges immediately and resolves the round. */
export function pickFragment(game, fragment, now) {
  if (game.screen !== SCREEN_PLAY) return;
  const at = game.selected.indexOf(fragment);
  if (at !== -1) {
    game.selected.splice(at, 1);
    return;
  }
  if (game.selected.length === 0) {
    game.selected = [fragment];
    game.feedback = `Forging ${fragment} + ? — pick a second fragment.`;
    game.feedbackKind = 'hint';
    return;
  }
  const first = game.selected[0];
  const entry = currentWord(game);
  game.roundElapsed = (now - game.roundStartedAt) / 1000;
  if (isCorrectForge(entry, first, fragment)) {
    const gain = pointsFor(game.streak + 1, game.roundElapsed, game.roundIndex);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.score += gain;
    game.lastGain = gain;
    game.forged.push(entry.word);
    game.lastBrew = { word: entry.word, lore: entry.lore };
    // A 3-forge streak rekindles one lost spark: the comeback loop.
    let rekindled = '';
    if (game.streak === 3 && game.sparks < SPARKS) {
      game.sparks += 1;
      rekindled = ' A spark is rekindled! ✦';
    }
    game.feedback = `${first} + ${fragment} = ${entry.word}! +${gain} points (streak x${Math.min(5, game.streak)}).${rekindled}`;
    game.feedbackKind = 'good';
    game.selected = [];
    advance(game, now);
  } else {
    game.sparks -= 1;
    game.streak = 0;
    // A near-miss names the true half, so a wrong forge teaches instead of
    // only punishing: one of the two fragments IS in the word.
    const trueHalf = first === entry.a || first === entry.b ? first
      : fragment === entry.a || fragment === entry.b ? fragment : null;
    const otherHalf = trueHalf === null ? null : (trueHalf === first ? fragment : first);
    game.feedback = trueHalf === null
      ? `Not quite — ${forgedWord(first, fragment)} makes nothing. Try again.`
      : `Close! ${trueHalf} IS one half of the word — but ${otherHalf} is not the other half.`;
    game.feedbackKind = 'bad';
    game.selected = [];
    if (game.sparks <= 0) endGame(game);
  }
}

/** After a correct forge: next round, or the end screen when the rounds run out. */
export function advance(game, now) {
  game.roundIndex += 1;
  if (game.roundIndex >= ROUNDS) endGame(game);
  else startRound(game, now);
}

export function endGame(game) {
  game.screen = SCREEN_END;
  if (game.score > game.best) game.best = game.score;
}

/** A wrong forge that leaves sparks keeps the same round and re-deals the tray,
 *  so the player can try the clue again with a fresh look. */
export function redeal(game) {
  if (game.screen !== SCREEN_PLAY) return;
  game.tray = buildTray(currentWord(game), game.random);
  game.selected = [];
}
