import {
  IslamicDua,
  LetterPhotoConfig,
  MemoryPhoto,
  ParentMessage,
  ParentQuoteCard,
  QuoteCardItem,
} from '../types/keepsake';

export const WALNUT_BACKGROUND_URL =
  '/src/assets/images/walnut_table_bg_1797954078647.jpg';

export const FLORAL_ISLAMIC_MAROON_BG =
  '/src/assets/images/floral_islamic_maroon_bg_1797992403505.jpg';

export const FAMILY_ILLUSTRATION =
  '/src/assets/images/family_love_illustration_1797992401164.jpg';

export const MOTHER_CHILD_ILLUSTRATION =
  '/src/assets/images/mother_child_illustration_1797992401586.jpg';

export const FATHER_CHILD_ILLUSTRATION =
  '/src/assets/images/father_child_illustration_1797992403986.jpg';

const MAMA_FLORAL_TEA = '/src/assets/images/mama_floral_tea_1797954080063.jpg';
const DAD_WATCH = '/src/assets/images/dad_coffee_watch_1797954080754.jpg';

export const DEFAULT_MAMA_LETTERS: LetterPhotoConfig[] = [
  {
    id: 'mama-0',
    letter: 'M',
    src: MOTHER_CHILD_ILLUSTRATION,
    objectPosition: '50% 42%',
    label: 'M — Mother & Child',
  },
  {
    id: 'mama-1',
    letter: 'A',
    src: MAMA_FLORAL_TEA,
    objectPosition: '48% 36%',
    label: 'A — Cream Roses',
  },
  {
    id: 'mama-2',
    letter: 'M',
    src: MAMA_FLORAL_TEA,
    objectPosition: '32% 78%',
    label: 'M — Golden Silk',
  },
  {
    id: 'mama-3',
    letter: 'A',
    src: FAMILY_ILLUSTRATION,
    objectPosition: '45% 42%',
    label: 'A — Endless Love',
  },
];

export const DEFAULT_DAD_LETTERS: LetterPhotoConfig[] = [
  {
    id: 'dad-0',
    letter: 'D',
    src: DAD_WATCH,
    objectPosition: '32% 45%',
    label: 'D — Timeless Strength',
  },
  {
    id: 'dad-1',
    letter: 'A',
    src: FATHER_CHILD_ILLUSTRATION,
    objectPosition: '50% 48%',
    label: 'A — Guiding Arch',
  },
  {
    id: 'dad-2',
    letter: 'D',
    src: DAD_WATCH,
    objectPosition: '76% 42%',
    label: 'D — Evening Calm',
  },
];

export const DEFAULT_MEMORIES: MemoryPhoto[] = [
  {
    id: 'mem-family-art',
    src: FAMILY_ILLUSTRATION,
    title: 'Our Loving Family',
    caption: 'Original keepsake illustration honoring the warmth, faith, and love that bind us together.',
    dateLabel: 'Illustrated Keepsake',
    category: 'family',
    objectPosition: '50% 45%',
  },
  {
    id: 'mem-mama-art',
    src: MOTHER_CHILD_ILLUSTRATION,
    title: 'A Mother’s Warm Embrace',
    caption: 'Every blessing in my life began with your silent prayers and tender love, Ammi.',
    dateLabel: 'For Ammi',
    category: 'ammi',
    objectPosition: '50% 40%',
  },
  {
    id: 'mem-dad-art',
    src: FATHER_CHILD_ILLUSTRATION,
    title: 'Always Guiding My Steps',
    caption: 'Thank you, Abu, for holding my hand and lighting the path ahead.',
    dateLabel: 'For Abu',
    category: 'abu',
    objectPosition: '50% 46%',
  },
  {
    id: 'mem-home-tea',
    src: MAMA_FLORAL_TEA,
    title: 'Sunlight & Warmth at Home',
    caption: 'The quiet comfort of fresh roses, golden morning light, and warm chai together.',
    dateLabel: 'Home & Heart',
    category: 'family',
    objectPosition: '50% 45%',
  },
];

export const PARENT_QUOTE_CARDS: ParentQuoteCard[] = [
  {
    id: 'quote-mama-1',
    parent: 'mama',
    eyebrow: 'Paradise at Her Feet',
    quote: '“Your prayers are the quiet umbrella that keeps every storm far from my life.”',
    note: 'For Ammi · Always',
  },
  {
    id: 'quote-mama-2',
    parent: 'mama',
    eyebrow: 'My First Home',
    quote: '“One gentle smile from you can soften the hardest day in an instant.”',
    note: 'With Love · Fasiha',
  },
  {
    id: 'quote-dad-1',
    parent: 'dad',
    eyebrow: 'My Steady Pillar',
    quote: '“Your quiet strength taught me how to stand with grace, courage, and faith.”',
    note: 'For Abu · Always',
  },
  {
    id: 'quote-dad-2',
    parent: 'dad',
    eyebrow: 'Guiding Light',
    quote: '“Behind every confident step I take is a father who believed in me first.”',
    note: 'With Love · Fasiha',
  },
];

export const MEMORY_QUOTE_CARDS: QuoteCardItem[] = [
  {
    id: 'mem-q-1',
    title: 'The Warmth of Home',
    quote: '“Home is not a place on a map; it is sitting between Ammi and Abu listening to their laughter.”',
    attribution: 'Family · Forever',
    category: 'family',
    motif: 'heart',
  },
  {
    id: 'mem-q-2',
    title: 'A Mother’s Dua',
    quote: '“When Ammi raises her hands in prayer, even the heaviest worries turn into peace.”',
    attribution: 'For Ammi',
    category: 'ammi',
    motif: 'crown',
  },
  {
    id: 'mem-q-3',
    title: 'A Father’s Kindness',
    quote: '“Abu speaks with wisdom, sacrifices in silence, and loves with his whole heart.”',
    attribution: 'For Abu',
    category: 'abu',
    motif: 'star',
  },
  {
    id: 'mem-q-4',
    title: 'Endless Blessings',
    quote: '“Alhamdulillah for every morning chai, every evening talk, and every Eid spent together.”',
    attribution: 'Family · Gratitude',
    category: 'family',
    motif: 'star',
  },
  {
    id: 'mem-q-5',
    title: 'Purest Love',
    quote: '“A mother understands what her child does not even know how to put into words.”',
    attribution: 'For Ammi',
    category: 'ammi',
    motif: 'heart',
  },
  {
    id: 'mem-q-6',
    title: 'Safe Harbor',
    quote: '“No matter how old I grow, Abu’s blessings will always make me feel protected.”',
    attribution: 'For Abu',
    category: 'abu',
    motif: 'crown',
  },
];

export const PARENT_MESSAGES: ParentMessage[] = [
  {
    id: 'mama',
    salutation: 'Dearest Ammi,',
    subtitle: 'My First Home & Endless Prayer',
    qualities: ['Unconditional Love', 'Silent Prayers', 'Grace & Warmth'],
    paragraphs: [
      'There are no words gentle enough to describe what you mean to me. You are the warmth in our home, the quiet strength behind every smile, and the heart that loves without ever asking for anything in return.',
      'Every late night you stayed awake, every worry you carried softly so I would never feel it, and every prayer you whispered for my happiness lives inside everything I am today. Your kindness, patience, and grace are the greatest examples I could ever hope to follow.',
      'Whenever life feels heavy, just hearing your voice makes everything calm again. Thank you for always believing in me, forgiving so effortlessly, and filling my life with unconditional love.',
    ],
    closing: 'May Allah reward you with endless joy, peaceful days, and the highest place in Jannah.',
    signature: 'With all my love, Fasiha ❤️',
  },
  {
    id: 'dad',
    salutation: 'Dearest Abu,',
    subtitle: 'My Guiding Light & Quiet Hero',
    qualities: ['Quiet Strength', 'Endless Sacrifice', 'Guiding Wisdom'],
    paragraphs: [
      'You have always been my safe harbor — steady, wise, and endlessly generous. So much of your hard work and sacrifice happened quietly, without ever wanting praise, simply so our family could walk through life with comfort and dignity.',
      'Thank you for teaching me the beauty of honesty, courage, and gentleness. Watching the way you care for others and stand tall with humility has shaped my heart more than you will ever know.',
      'No matter how old I grow, I will always feel proudest calling myself your daughter. Thank you for being my protector, my teacher, and the calm light I can always count on.',
    ],
    closing: 'May Allah grant you good health, boundless barakah, and serene happiness every single day.',
    signature: 'Forever grateful, Fasiha ❤️',
  },
];

export const JOINT_PARENTS_LETTER = {
  heading: 'A Letter to My Whole World',
  salutation: 'My Beloved Ammi and Abu,',
  paragraphs: [
    'Sometimes I pause and realize how extraordinarily blessed I am simply to call the two of you mine. Long before I understood what sacrifice meant, you were giving up your comfort for my dreams, holding me gently through every storm, and celebrating even my smallest victories as if they were the greatest milestones in the world.',
    'Ammi, your prayers have been my invisible shield. Abu, your strength has been my steady ground. Together, you built more than a house — you built a sanctuary filled with warmth, laughter, faith, forgiveness, and the purest love a child could ever know.',
    'Everything good in my heart carries a piece of both of you. Every time I choose kindness, patience, or honesty, it is because I watched the two of you live that way every single day. No matter where life takes me, my favorite place in this world will always be right beside you both.',
    'I know I can never repay even a fraction of what you have given me — the sleepless nights, the unspoken worries, the endless encouragement. So I ask Allah, every day, to take care of your hearts the way you have always taken care of mine, to keep your smiles bright, your health strong, and your days overflowing with peace.',
  ],
  closing: 'Thank you for being my greatest blessing in this life and my forever home.',
  signature: 'Always your loving daughter, Fasiha ❤️',
};

export const ISLAMIC_DUAS: IslamicDua[] = [
  {
    id: 'dua-rahmah',
    title: 'Dua for Mercy & Compassion',
    reference: 'Surah Al-Isra · 17:24',
    arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-hamhuma kama rabbayani sagheera.',
    urdu: 'اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں مجھے شفقت اور محبت سے پالا۔',
    english: 'My Lord, have mercy upon them as they brought me up when I was small.',
  },
  {
    id: 'dua-maghfirah',
    title: 'Dua for Forgiveness & Protection',
    reference: 'Surah Ibrahim · 14:41',
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    transliteration: 'Rabbana-ghfir li wa li-walidayya wa lil-mu’mineena yawma yaqoomul-hisab.',
    urdu: 'اے ہمارے رب! مجھے، میرے والدین کو اور تمام مومنوں کو حساب کے دن بخش دے۔',
    english: 'Our Lord, forgive me and my parents and the believers on the Day when the account is established.',
  },
  {
    id: 'dua-jannah',
    title: 'Dua for Gratitude & Righteousness',
    reference: 'Surah Al-Ahqaf · 46:15',
    arabic:
      'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ',
    transliteration:
      'Rabbi awzi‘ni an ashkura ni‘matakal-lati an‘amta ‘alayya wa ‘ala walidayya wa an a‘mala salihan tardahu.',
    urdu: 'اے میرے رب! مجھے توفیق دے کہ میں تیری اس نعمت کا شکر ادا کروں جو تو نے مجھ پر اور میرے والدین پر نازل کی، اور ایسے نیک عمل کروں جن سے تو راضی ہو۔',
    english:
      'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents, and to do righteousness of which You approve.',
  },
  {
    id: 'dua-afiyah',
    title: 'Dua for Health, Peace & Long Life',
    reference: 'Heartfelt Prayer · Ameen',
    arabic:
      'اللَّهُمَّ بَارِكْ لِي فِي وَالِدَيَّ وَأَدِمْ عَلَيْهِمَا الصِّحَّةَ وَالْعَافِيَةَ وَالسَّعَادَةَ وَطُولَ الْعُمْرِ',
    transliteration:
      'Allahumma barik li fi walidayya wa adim ‘alayhimas-sihhata wal-‘afiyata was-sa‘adata wa toolal-‘umr.',
    urdu: 'یا اللہ! میرے والدین کی زندگی میں برکت عطا فرما، اور انہیں ہمیشہ اچھی صحت، عافیت، سکون، خوشیاں اور لمبی عمر نصیب فرما۔ آمین۔',
    english:
      'O Allah, bless my parents and grant them continuous good health, well-being, happiness, peace, and a long, blessed life. Ameen.',
  },
];
