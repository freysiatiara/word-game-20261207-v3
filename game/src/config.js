// Compound Cauldron: every tuning number and the whole word bank in one place.
// A round shows a clue and a tray of word fragments; the player forges the compound
// word the clue describes from exactly two fragments. 56 entries, in three tiers:
// easy (short, everyday compounds), medium, hard (longer, trickier distractors).
// Every entry also carries a one-line lore nugget, revealed when the word is
// forged — so a correct forge teaches something as well as scoring.
export const ROUNDS = 6;
export const SPARKS = 3;
export const BASE_POINTS = 100;
export const SPEED_BONUS_MAX = 50;
// Seconds of full speed bonus left per round: it shrinks as the game gets harder.
export const SPEED_WINDOW = [30, 25, 20, 18, 15, 12];
export const BEST_KEY = 'compound-cauldron.best';
export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const PALETTE = {
  backdrop: '#17102a', panel: '#241a3d', panelEdge: '#4b3a7d',
  cauldron: '#2e1f4d', text: '#f5efe0', muted: '#c3b8dd',
  gold: '#f2c94c', green: '#5fd68a', red: '#e5534b',
  fragment: '#3a2d63', fragmentHot: '#6b4fd8', spark: '#ff9f43',
};
// Each entry: the compound word, its clue, its two true parts, four decoy
// fragments that look plausible with one of the true parts but forge nothing,
// and a lore nugget shown when the word is forged.
export const WORDS = [
  { word: 'BEEHIVE', clue: 'a place where bees live', a: 'BEE', b: 'HIVE', decoys: ['SUN', 'FLOWER', 'BERRY', 'WAX'], lore: 'One hive can hold 60,000 bees, all ruled by a single queen.' },
  { word: 'SUNFLOWER', clue: 'a tall yellow flower that turns to the sun', a: 'SUN', b: 'FLOWER', decoys: ['BEE', 'RAIN', 'SEED', 'LIGHT'], lore: 'Young sunflowers turn to follow the sun across the sky.' },
  { word: 'RAINBOW', clue: 'colours arcing across the sky after rain', a: 'RAIN', b: 'BOW', decoys: ['SUN', 'CLOUD', 'STORM', 'GOLD'], lore: 'You can never reach the end of a rainbow — it moves with you.' },
  { word: 'BUTTERFLY', clue: 'an insect with painted wings', a: 'BUTTER', b: 'FLY', decoys: ['BEE', 'MOTH', 'WING', 'LEAF'], lore: 'Butterflies taste with their feet.' },
  { word: 'FIREFLY', clue: 'a beetle that glows in the dark', a: 'FIRE', b: 'FLY', decoys: ['MOON', 'LAMP', 'SPARK', 'BUG'], lore: 'A firefly’s glow is cold light — almost no heat at all.' },
  { word: 'MOONLIGHT', clue: 'the pale glow of the night sky', a: 'MOON', b: 'LIGHT', decoys: ['STAR', 'SUN', 'NIGHT', 'BEAM'], lore: 'Moonlight is sunlight, bounced off the Moon to Earth.' },
  { word: 'STARFISH', clue: 'a five-armed creature of the sea', a: 'STAR', b: 'FISH', decoys: ['SHELL', 'SAND', 'WAVE', 'CORAL'], lore: 'A starfish can regrow a lost arm.' },
  { word: 'SEASHELL', clue: 'a hard home a sea snail leaves behind', a: 'SEA', b: 'SHELL', decoys: ['SAND', 'PEARL', 'WAVE', 'STONE'], lore: 'Shells grow with their owners, ring by ring, like trees.' },
  { word: 'SNOWMAN', clue: 'a frozen friend built in winter', a: 'SNOW', b: 'MAN', decoys: ['ICE', 'FROST', 'COAL', 'HAT'], lore: 'The tallest snowman ever built stood 37 metres high.' },
  { word: 'SNOWFLAKE', clue: 'a tiny crystal that falls in winter', a: 'SNOW', b: 'FLAKE', decoys: ['ICE', 'FROST', 'RAIN', 'STAR'], lore: 'No two snowflakes have ever been found alike.' },
  { word: 'CUPCAKE', clue: 'a tiny cake baked in a paper cup', a: 'CUP', b: 'CAKE', decoys: ['TEA', 'SUGAR', 'OVEN', 'CREAM'], lore: 'Cupcakes were first baked in cups in the 1800s — hence the name.' },
  { word: 'TEAPOT', clue: 'it pours hot tea at the table', a: 'TEA', b: 'POT', decoys: ['CUP', 'LEAF', 'STEAM', 'MILK'], lore: 'Tea has been poured in China for over 4,000 years.' },
  { word: 'BOOKWORM', clue: 'someone with their nose always in a book', a: 'BOOK', b: 'WORM', decoys: ['PAGE', 'READ', 'INK', 'SHELF'], lore: 'Real bookworms are beetle larvae that nibble old bindings.' },
  { word: 'NOTEBOOK', clue: 'pages bound together for writing notes', a: 'NOTE', b: 'BOOK', decoys: ['PEN', 'PAPER', 'PAGE', 'INK'], lore: 'The first notebooks were wax tablets in ancient Rome.' },
  { word: 'PLAYGROUND', clue: 'where children swing and slide', a: 'PLAY', b: 'GROUND', decoys: ['PARK', 'SWING', 'BALL', 'SAND'], lore: 'The first playgrounds opened in the 1800s for city children.' },
  { word: 'SUNSET', clue: 'the sky’s evening show, painted red and gold', a: 'SUN', b: 'SET', decoys: ['DAWN', 'DUSK', 'BEACH', 'GOLD'], lore: 'Sunsets look red because the low sun’s light crosses more air.' },
  { word: 'RAINCOAT', clue: 'it keeps you dry in a downpour', a: 'RAIN', b: 'COAT', decoys: ['STORM', 'JACKET', 'UMBRELLA', 'WET'], lore: 'The first raincoats were oiled linen, worn by sailors.' },
  { word: 'MAILBOX', clue: 'letters wait here for the postman', a: 'MAIL', b: 'BOX', decoys: ['LETTER', 'STAMP', 'POST', 'PACKAGE'], lore: 'The first mailboxes appeared in Paris in the 1600s.' },
  { word: 'FISHBOWL', clue: 'a round glass home for a goldfish', a: 'FISH', b: 'BOWL', decoys: ['WATER', 'GLASS', 'TANK', 'FOOD'], lore: 'Goldfish can remember things for months — not three seconds.' },
  { word: 'TOOTHBRUSH', clue: 'it scrubs your teeth every morning', a: 'TOOTH', b: 'BRUSH', decoys: ['MINT', 'DENTIST', 'COMB', 'HAIR'], lore: 'The first toothbrushes were twigs chewed to a frayed end.' },
  { word: 'BASKETBALL', clue: 'bounce it, shoot it through the hoop', a: 'BASKET', b: 'BALL', decoys: ['HOOP', 'COURT', 'NET', 'SCORE'], lore: 'The first basketball hoops were peach baskets.' },
  { word: 'FOOTBALL', clue: 'kick it into the goal', a: 'FOOT', b: 'BALL', decoys: ['GOAL', 'KICK', 'FIELD', 'SCORE'], lore: 'The oldest surviving football dates to the 1540s.' },
  { word: 'WATERFALL', clue: 'a river that tumbles off a cliff', a: 'WATER', b: 'FALL', decoys: ['RIVER', 'STREAM', 'ROCK', 'RAIN'], lore: 'The tallest waterfall, Angel Falls, drops 979 metres.' },
  { word: 'WATERMELON', clue: 'a giant green fruit, red inside', a: 'WATER', b: 'MELON', decoys: ['BERRY', 'JUICE', 'SEED', 'SWEET'], lore: 'Watermelons are 92% water.' },
  { word: 'STRAWBERRY', clue: 'a small red berry with its seeds outside', a: 'STRAW', b: 'BERRY', decoys: ['CREAM', 'CHERRY', 'SWEET', 'JAM'], lore: 'A strawberry is the only fruit with seeds on the outside.' },
  { word: 'BLACKBERRY', clue: 'a dark berry that grows on brambles', a: 'BLACK', b: 'BERRY', decoys: ['BLUE', 'CHERRY', 'JAM', 'SWEET'], lore: 'Blackberries were once thought to ward off evil spirits.' },
  { word: 'BLUEBIRD', clue: 'a small bird the colour of the sky', a: 'BLUE', b: 'BIRD', decoys: ['SKY', 'WING', 'NEST', 'SONG'], lore: 'Bluebirds were once called the bluebird of happiness.' },
  { word: 'LADYBUG', clue: 'a tiny red beetle with black spots', a: 'LADY', b: 'BUG', decoys: ['ANT', 'BEE', 'WING', 'LEAF'], lore: 'A ladybug can eat 5,000 aphids in its lifetime.' },
  { word: 'HONEYMOON', clue: 'a trip that newlyweds take together', a: 'HONEY', b: 'MOON', decoys: ['LOVE', 'RING', 'CAKE', 'STAR'], lore: 'The word comes from honey wine drunk for a moon after weddings.' },
  { word: 'POPCORN', clue: 'it pops in the pan at the movies', a: 'POP', b: 'CORN', decoys: ['SALT', 'BUTTER', 'KERNEL', 'SNACK'], lore: 'Kernels pop because steam builds up inside until they burst.' },
  { word: 'KEYBOARD', clue: 'you type on it to write', a: 'KEY', b: 'BOARD', decoys: ['MOUSE', 'SCREEN', 'CLICK', 'TYPE'], lore: 'QWERTY was laid out to stop typewriter keys jamming.' },
  { word: 'SUNGLASSES', clue: 'they shade your eyes from bright sun', a: 'SUN', b: 'GLASSES', decoys: ['SHADE', 'LENS', 'BRIGHT', 'HAT'], lore: 'The first sunglasses were smoked quartz, worn in 12th-century China.' },
  { word: 'THUNDERSTORM', clue: 'loud sky, flashing light, heavy rain', a: 'THUNDER', b: 'STORM', decoys: ['RAIN', 'CLOUD', 'FLASH', 'WIND'], lore: 'Lightning heats the air to 30,000°C — hotter than the Sun’s surface.' },
  { word: 'FINGERPRINT', clue: 'the swirls that make your touch unique', a: 'FINGER', b: 'PRINT', decoys: ['HAND', 'INK', 'MARK', 'PALM'], lore: 'No two people share the same fingerprints — not even twins.' },
  { word: 'SPACESHIP', clue: 'it carries astronauts beyond the sky', a: 'SPACE', b: 'SHIP', decoys: ['ROCKET', 'STAR', 'MOON', 'ORBIT'], lore: 'The fastest spaceship, Parker Solar Probe, flies at 700,000 km/h.' },
  { word: 'FIREWORKS', clue: 'they burst in the sky on celebration night', a: 'FIRE', b: 'WORKS', decoys: ['SPARK', 'ROCKET', 'NIGHT', 'BOOM'], lore: 'Fireworks were invented in China over 1,000 years ago.' },
  { word: 'LIFEGUARD', clue: 'they watch the swimmers and dive in to save', a: 'LIFE', b: 'GUARD', decoys: ['SAVE', 'SWIM', 'BEACH', 'WATCH'], lore: 'The first lifeguards watched beaches from tall wooden chairs.' },
  { word: 'NIGHTMARE', clue: 'a bad dream that wakes you in the dark', a: 'NIGHT', b: 'MARE', decoys: ['DREAM', 'DARK', 'SLEEP', 'SCARE'], lore: 'The “mare” in nightmare was once a demon said to sit on sleepers.' },
  { word: 'EARRING', clue: 'a jewel that hangs from the ear', a: 'EAR', b: 'RING', decoys: ['GOLD', 'LOBE', 'BELL', 'SOUND'], lore: 'Earrings are among the oldest jewellery — 5,000 years old.' },
  { word: 'EYEBROW', clue: 'the arch of hair above your eye', a: 'EYE', b: 'BROW', decoys: ['WINK', 'BLINK', 'SIGHT', 'FACE'], lore: 'Eyebrows stop sweat dripping into your eyes.' },
  { word: 'SWEETHEART', clue: 'what you call the one you love', a: 'SWEET', b: 'HEART', decoys: ['LOVE', 'DARLING', 'SUGAR', 'KISS'], lore: 'Sweetheart first meant a sweet cake, then a loved one.' },
  { word: 'MOONSTONE', clue: 'a pale gem named for the moon', a: 'MOON', b: 'STONE', decoys: ['STAR', 'PEARL', 'GEM', 'ROCK'], lore: 'Moonstone was sacred to Roman travellers, who thought it held moonlight.' },
  { word: 'SEAHORSE', clue: 'a tiny fish with a curled tail', a: 'SEA', b: 'HORSE', decoys: ['WAVE', 'PEARL', 'REEF', 'FIN'], lore: 'Male seahorses carry the babies.' },
  { word: 'JELLYFISH', clue: 'a drifting sting in the sea', a: 'JELLY', b: 'FISH', decoys: ['STING', 'WAVE', 'TENTACLE', 'SALT'], lore: 'Jellyfish have survived 650 million years — no brain, no heart.' },
  { word: 'DRAGONFLY', clue: 'a darting insect with glassy wings', a: 'DRAGON', b: 'FLY', decoys: ['BEE', 'WING', 'POND', 'MOTH'], lore: 'Dragonflies can fly backwards and sideways.' },
  { word: 'HEDGEHOG', clue: 'a small spiky garden visitor', a: 'HEDGE', b: 'HOG', decoys: ['SPIKE', 'LEAF', 'GARDEN', 'NEST'], lore: 'A hedgehog’s spikes are just hollow hairs.' },
  { word: 'CATERPILLAR', clue: 'a hungry crawler that becomes a butterfly', a: 'CATER', b: 'PILLAR', decoys: ['LEAF', 'WORM', 'SILK', 'COCOON'], lore: 'A caterpillar eats 200 times its birth weight before pupating.' },
  { word: 'CROSSWORD', clue: 'squares and clues in the newspaper', a: 'CROSS', b: 'WORD', decoys: ['CLUE', 'PEN', 'GRID', 'INK'], lore: 'The first crossword appeared in a newspaper in 1913.' },
  { word: 'SKYSCRAPER', clue: 'a tower that scratches the sky', a: 'SKY', b: 'SCRAPER', decoys: ['TOWER', 'CLOUD', 'GLASS', 'STEEL'], lore: 'The first skyscraper, built in 1885, had just 10 storeys.' },
  { word: 'FOOTPRINT', clue: 'the mark your shoe leaves behind', a: 'FOOT', b: 'PRINT', decoys: ['SHOE', 'SAND', 'TRACK', 'STEP'], lore: 'The oldest human footprints are 3.6 million years old.' },
  { word: 'WISHBONE', clue: 'two people pull it apart and make a wish', a: 'WISH', b: 'BONE', decoys: ['LUCK', 'TURKEY', 'BREAK', 'CHARM'], lore: 'Breaking the wishbone is a Roman custom over 2,000 years old.' },
  { word: 'GRASSHOPPER', clue: 'a green jumper that sings in summer fields', a: 'GRASS', b: 'HOPPER', decoys: ['ANT', 'LEAF', 'FIELD', 'JUMP'], lore: 'A grasshopper’s ears sit on its belly.' },
  { word: 'PINEAPPLE', clue: 'a spiky fruit with a crown of leaves', a: 'PINE', b: 'APPLE', decoys: ['TREE', 'JUICE', 'SWEET', 'TROPIC'], lore: 'Pineapples take two years to grow a single fruit.' },
  { word: 'CROSSROADS', clue: 'where two roads meet and you must choose', a: 'CROSS', b: 'ROADS', decoys: ['PATH', 'TURN', 'SIGN', 'STREET'], lore: 'Crossroads were once feared as places where ghosts gathered.' },
  { word: 'WORKHORSE', clue: 'the tireless one who carries the load', a: 'WORK', b: 'HORSE', decoys: ['LABOR', 'FIELD', 'SADDLE', 'PLOW'], lore: 'A workhorse can pull three times its own weight.' },
  { word: 'BUTTERCUP', clue: 'a tiny yellow flower that shines on your chin', a: 'BUTTER', b: 'CUP', decoys: ['FLOWER', 'MILK', 'GOLD', 'CHURN'], lore: 'Buttercups glow under your chin — a childhood test for liking butter.' },
];
// Tier boundaries: rounds 1-2 draw from easy, 3-4 from medium, 5-6 from hard.
export const TIERS = [[0, 20], [20, 41], [41, 56]];
