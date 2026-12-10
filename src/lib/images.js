// Food photography from Unsplash (free to use under the Unsplash License).
// If a photo ever fails to load, <MealImage> shows an illustrated fallback instead — no broken images.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

export const PHOTOS = {
  hero: u('1512621776951-a57141f2eefd'),
  heroAlt: u('1490645935967-10de6ba17061'),
  salad: u('1512621776951-a57141f2eefd'),
  bowl: u('1546069901-ba9599a7e63c'),
  oats: u('1517673132405-a56a62b18caf'),
  parfait: u('1488477181946-6428a0291777'),
  avocado: u('1525351484163-7529414344d8'),
  eggs: u('1482049016688-2d3e1b311543'),
  smoothie: u('1610970881699-44a5587cabec'),
  fruit: u('1490474418585-ba9bad8fd0ea'),
  curry: u('1585937421612-70a008356fbe'),
  indian: u('1565557623262-b51c2513a641'),
  chickensalad: u('1546793665-c74683f339c1'),
  salmon: u('1467003909585-2f8a72700288'),
  stirfry: u('1512058564366-18510be2db19'),
  soup: u('1547592166-23ac45744acd'),
  pasta: u('1621996346565-e3dbc646d9a9'),
  wrap: u('1626700051175-6818013e1d4f'),
  hummus: u('1577805947697-89e18249d767'),
};

// Map each meal's image key (or words in an AI meal name) to a photo.
const KEY_TO_PHOTO = {
  poha: 'indian', oats: 'oats', chilla: 'indian', eggs: 'eggs', avocado: 'bowl', parfait: 'parfait', idli: 'indian',
  smoothie: 'smoothie', chaat: 'bowl', fruit: 'fruit', makhana: 'fruit', hummus: 'hummus', boiledeggs: 'eggs', buttermilk: 'smoothie',
  rajma: 'curry', dal: 'indian', paneer: 'curry', chickencurry: 'curry', chickensalad: 'chickensalad', salmon: 'salmon',
  fishcurry: 'curry', pulao: 'stirfry', stirfry: 'stirfry', friedrice: 'stirfry', buddha: 'bowl', soup: 'soup', khichdi: 'indian',
  wrap: 'wrap', eggcurry: 'curry', pasta: 'pasta', soya: 'curry',
};

const WORD_RULES = [
  [/oat|porridge|muesli|granola/, 'oats'], [/parfait|yogurt|yoghurt/, 'parfait'], [/smoothie|shake|lassi|chaas|juice/, 'smoothie'],
  [/egg|omelet|bhurji/, 'eggs'], [/salmon|fish|tuna|prawn|shrimp/, 'salmon'],
  [/curry|masala|rajma|chole|paneer|korma|tikka/, 'curry'], [/dal|khichdi|idli|dosa|poha|upma|roti|paratha|chilla|sambar|thali/, 'indian'],
  [/noodle|stir|fried rice|pulao|biryani|rice/, 'stirfry'], [/soup|stew|broth/, 'soup'], [/pasta|spaghetti|penne/, 'pasta'],
  [/wrap|roll|burrito|taco/, 'wrap'], [/hummus|dip/, 'hummus'], [/chicken.*salad|salad.*chicken/, 'chickensalad'],
  [/salad|bowl|quinoa|buddha/, 'bowl'], [/fruit|apple|banana|berries|chana|nuts|makhana|seed/, 'fruit'],
];

export function photoFor(meal) {
  if (meal?.image && KEY_TO_PHOTO[meal.image]) return PHOTOS[KEY_TO_PHOTO[meal.image]];
  const name = (meal?.name || '').toLowerCase();
  const rule = WORD_RULES.find(([re]) => re.test(name));
  return PHOTOS[rule ? rule[1] : 'salad'];
}

export function emojiFor(meal) {
  const n = (meal?.name || '').toLowerCase();
  if (/egg/.test(n)) return '🍳';
  if (/oat|porridge/.test(n)) return '🥣';
  if (/smoothie|chaas|shake/.test(n)) return '🥤';
  if (/fish|salmon/.test(n)) return '🐟';
  if (/chicken/.test(n)) return '🍗';
  if (/soup/.test(n)) return '🍲';
  if (/pasta|noodle/.test(n)) return '🍝';
  if (/rice|pulao|khichdi/.test(n)) return '🍚';
  if (/fruit|apple|banana/.test(n)) return '🍎';
  if (/toast|wrap|sandwich/.test(n)) return '🥪';
  if (/salad|bowl/.test(n)) return '🥗';
  return '🥘';
}
