// Boot and the one loop: read ?seed=N and ?shot=start|play|end, paint the game,
// and keep the round timer honest. A shot scene paints once and sets
// window.__shotReady for the screenshot; a real game runs the loop instead.
import { BEST_KEY, TIERS, WORDS } from './config.js';
import { createGame } from './state.js';
import { createInput } from './input.js';
import { render } from './render.js';
import { checkEndShotReady, stageShot } from './shots.js';
import { auditWordBank } from './words.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const game = createGame(seed);
checkRoundWords(game.words);
// Whole-bank audit on top of the round check above: the round check only
// sees the six drawn words, so audit the other fifty too before first paint.
const bankFaults = auditWordBank(WORDS, TIERS);
if (bankFaults.length > 0) throw new Error(`Compound Cauldron: word bank audit failed: ${bankFaults.join('; ')}`);

/** Fail fast on a broken word bank: every round word must be forgeable from
 *  its two parts, carry a clue and lore, and hide four true decoys. A bad
 *  bank would otherwise surface mid-game as an unforgeable round. */
function checkRoundWords(words) {
  if (words.length !== 6) throw new Error(`Compound Cauldron: expected 6 round words, got ${words.length}`);
  for (const entry of words) {
    for (const field of ['word', 'clue', 'a', 'b', 'lore']) {
      if (typeof entry[field] !== 'string' || entry[field].length === 0) throw new Error(`Compound Cauldron: round word ${entry.word} has no ${field}`);
    }
    if (entry.a + entry.b !== entry.word) throw new Error(`Compound Cauldron: ${entry.a} + ${entry.b} is not ${entry.word}`);
    if (!Array.isArray(entry.decoys) || entry.decoys.length !== 4) throw new Error(`Compound Cauldron: ${entry.word} needs four decoys`);
    if (entry.decoys.includes(entry.a) || entry.decoys.includes(entry.b)) throw new Error(`Compound Cauldron: ${entry.word} has a true part among its decoys`);
  }
}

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
  if (screen === 'end') checkEndShotReady(game);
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
