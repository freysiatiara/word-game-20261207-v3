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

// ---- whole-bank audit: every entry in the bank, not just the round's six ----
// The boot check in main.js only sees the six drawn words, so a broken entry
// hiding in an undrawn tier would ship silently and surface only when some
// other seed draws it. This audit walks all 56 entries plus the tier map and
// reports every problem at once, so one local run catches the whole bank.

/** Upper bounds the bank promises: fragments stay short, clues stay one line, lore stays a nugget. */
export const BANK_LIMITS = { fragmentMin: 2, fragmentMax: 8, clueMax: 80, loreMax: 140, decoysPerWord: 4, tierMin: 10 };

/** Every inconsistency in `bank` under `tiers`, as readable lines; empty means the bank is sound. */
export function auditWordBank(bank, tiers) {
  const problems = [];
  const seenWords = new Set();
  for (const entry of bank) {
    const label = entry.word ?? '(no word)';
    if (typeof entry.word !== 'string' || entry.word.length === 0) { problems.push(`${label}: missing word`); continue; }
    if (seenWords.has(entry.word)) problems.push(`${label}: word appears twice in the bank`);
    seenWords.add(entry.word);
    const joined = `${entry.a ?? ''}${entry.b ?? ''}`;
    if (joined !== entry.word) problems.push(`${label}: parts ${entry.a} + ${entry.b} do not spell the word`);
    for (const part of [entry.a, entry.b]) {
      if (typeof part !== 'string' || part.length < BANK_LIMITS.fragmentMin || part.length > BANK_LIMITS.fragmentMax) {
        problems.push(`${label}: fragment ${part} is outside ${BANK_LIMITS.fragmentMin}..${BANK_LIMITS.fragmentMax} letters`);
      }
      if (!/^[A-Z]+$/.test(part)) problems.push(`${label}: fragment ${part} is not plain capital letters`);
    }
    if (typeof entry.clue !== 'string' || entry.clue.length === 0 || entry.clue.length > BANK_LIMITS.clueMax) {
      problems.push(`${label}: clue is missing or over ${BANK_LIMITS.clueMax} characters`);
    }
    if (typeof entry.lore !== 'string' || entry.lore.length === 0 || entry.lore.length > BANK_LIMITS.loreMax) {
      problems.push(`${label}: lore is missing or over ${BANK_LIMITS.loreMax} characters`);
    }
    if (!Array.isArray(entry.decoys) || entry.decoys.length !== BANK_LIMITS.decoysPerWord) {
      problems.push(`${label}: needs exactly ${BANK_LIMITS.decoysPerWord} decoys`);
    } else {
      const tray = new Set(entry.decoys);
      if (tray.size !== entry.decoys.length) problems.push(`${label}: a decoy repeats inside its own tray`);
      if (tray.has(entry.a) || tray.has(entry.b)) problems.push(`${label}: a true part hides among the decoys`);
      for (const decoy of entry.decoys) {
        if (seenWords.has(decoy)) problems.push(`${label}: decoy ${decoy} is itself a bank word`);
      }
    }
  }
  let covered = 0;
  for (const [from, to] of tiers) {
    if (to - from < BANK_LIMITS.tierMin) problems.push(`tier ${from}..${to} holds fewer than ${BANK_LIMITS.tierMin} words`);
    if (from !== covered) problems.push(`tier starting at ${from} leaves words ${covered}..${from} uncovered`);
    covered = Math.max(covered, to);
  }
  if (covered !== bank.length) problems.push(`tiers cover ${covered} words but the bank holds ${bank.length}`);
  return problems;
}
