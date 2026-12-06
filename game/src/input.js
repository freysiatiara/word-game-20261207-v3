// Input only: mouse clicks and keys in, game actions out. One delegated click
// listener on the app root (tiles and big buttons) plus a keydown handler; the
// game rules themselves live in state.js, never here.
import { SCREEN_END, SCREEN_PLAY, SCREEN_START, pickFragment, redeal, startGame } from './state.js';

/** Wire input once. `onChange` runs after every action so the screen repaints. */
export function createInput(root, game, onChange) {
  function now() {
    return performance.now();
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'start' || action === 'restart') {
      startGame(game, now());
      onChange();
      return;
    }
    const fragment = button.dataset.fragment;
    if (fragment && game.screen === SCREEN_PLAY) {
      pickFragment(game, fragment, now());
      onChange();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (game.screen === SCREEN_START || game.screen === SCREEN_END)) {
      startGame(game, now());
      onChange();
      return;
    }
    if (game.screen !== SCREEN_PLAY) return;
    if (event.key === 'r' || event.key === 'R') {
      redeal(game);
      onChange();
      return;
    }
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= game.tray.length) {
      pickFragment(game, game.tray[digit - 1], now());
      onChange();
    }
  });
}
