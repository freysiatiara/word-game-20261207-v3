// Boot and the one loop: read ?seed=N and ?shot=start|play|end, paint the game,
// and keep the round timer honest. A shot scene paints once and sets
// window.__shotReady for the screenshot; a real game runs the loop instead.
import { BEST_KEY } from './config.js';
import { createGame } from './state.js';
import { createInput } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const game = createGame(seed);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score lasts this visit only.
  }
}

game.best = readBest();

function announce(message) {
  status.textContent = message;
}

function paint() {
  render(game, root);
}

function runShot(name) {
  const screen = stageShot(name, game);
  if (screen === 'end' && game.score > game.best) game.best = game.score;
  paint();
  announce(screen === 'end' ? `Finished. Score ${game.score}.` : 'Compound Cauldron.');
  window.__shotReady = true;
}

function runGame() {
  let lastBest = game.best;
  createInput(root, game, () => {
    if (game.score > game.best) {
      game.best = game.score;
      saveBest(game.best);
    }
    paint();
    announce(game.screen === 'play' ? game.feedback || 'Playing.' : game.screen === 'end' ? `Finished. Score ${game.score}.` : 'Compound Cauldron. Press Enter or click to start.');
  });
  paint();
  announce('Compound Cauldron. Press Enter or click to start.');
  // Keep the best score saved even if the player never clicks again.
  setInterval(() => {
    if (game.best !== lastBest) {
      lastBest = game.best;
      saveBest(game.best);
    }
  }, 1000);
}

if (shot) runShot(shot);
else runGame();
