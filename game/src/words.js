// Tray and forge logic: picking the round's words, shuffling a tray of fragments,
// and deciding whether two chosen fragments forge the clue's word.
// No DOM here: pure functions over the word bank, so the rules can be tested alone.
import { ROUNDS, TIERS, WORDS } from './config.js';

/** Small seeded generator (mulberry32): the same seed always deals the same game. */
export function createRandom(seed) {
  let value = seed >>> 0;
  return function next() {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle driven by the seeded generator; returns a new array. */
export function shuffle(list, random) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/** The six round words for a game: two drawn from each tier, in tier order. */
export function pickRoundWords(random) {
  const picked = [];
  for (let round = 0; round < ROUNDS; round += 1) {
    const tier = TIERS[Math.floor(round / 2)];
    const pool = WORDS.slice(tier[0], tier[1]);
    const unused = pool.filter((entry) => !picked.includes(entry));
    picked.push(unused[Math.floor(random() * unused.length)]);
  }
  return picked;
}

/** The tray for one round: both true parts plus the four decoys, shuffled. */
export function buildTray(entry, random) {
  return shuffle([entry.a, entry.b, ...entry.decoys], random);
}

/** True when the two fragments, in either order, are the entry's two parts. */
export function isCorrectForge(entry, first, second) {
  if (first === second) return false;
  const pair = [first, second].sort().join('+');
  return pair === [entry.a, entry.b].sort().join('+');
}

/** The word two fragments would make, for feedback text ("SPACE + ROCKET makes nothing"). */
export function forgedWord(first, second) {
  return first + ' + ' + second;
}
