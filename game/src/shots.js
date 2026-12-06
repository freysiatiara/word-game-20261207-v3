// Deterministic screenshot scenes behind ?shot=start|play|end (with &seed=N).
// Each scene drives the REAL game state to a fixed moment — no mock screens —
// so a screenshot is exactly what a player sees at that point of a real game.
import { SCREEN_END, SCREEN_PLAY, SCREEN_START, currentWord, pickFragment, startGame } from './state.js';

/** Set the game to the named scene and return the screen to paint. */
export function stageShot(name, game) {
  const now = performance.now();
  if (name === 'play') {
    startGame(game, now);
    // Forge round 1 correctly, then round 2 correctly, to reach mid-game.
    for (let round = 0; round < 2; round += 1) {
      const entry = currentWord(game);
      pickFragment(game, entry.a, now + 4000);
      pickFragment(game, entry.b, now + 4000);
      if (game.screen !== SCREEN_PLAY) break;
    }
    // Mid-round 3: a real wrong forge first (costs a spark and writes the
    // "makes nothing" feedback), then the first fragment picked again, so the
    // frame shows the forged word, the feedback and the lost spark agreeing.
    if (game.screen === SCREEN_PLAY) {
      const entry = currentWord(game);
      pickFragment(game, entry.a, now + 5000);
      pickFragment(game, entry.decoys[0], now + 5000);
      game.selected = [entry.a];
    }
    return SCREEN_PLAY;
  }
  if (name === 'end') {
    startGame(game, now);
    // Play every round to the end: correct forges where the pilot can, so the
    // end screen shows a real finished game with forged words and a score.
    while (game.screen === SCREEN_PLAY) {
      const entry = currentWord(game);
      pickFragment(game, entry.a, now + 3000);
      pickFragment(game, entry.b, now + 3000);
      if (game.screen !== SCREEN_PLAY) break;
      if (game.roundIndex >= 6) break;
    }
    return SCREEN_END;
  }
  game.screen = SCREEN_START;
  return SCREEN_START;
}
