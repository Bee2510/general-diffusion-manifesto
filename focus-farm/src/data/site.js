// All site copy and settings live here, so the template is easy to edit
// (and to move into Framer). Content comes from Focus Farm's own posts,
// product labels and press features.

export const brand = {
  name: 'Focus Farm',
  tagline: 'Farming, in focus.',
  location: 'Poka-Epe, Lagos',
  address: 'Agric YES Estate, Araga, Poka-Epe, Lagos State',
  phones: [
    { display: '0803 822 0111', tel: '+2348038220111' },
    { display: '0808 268 1761', tel: '+2348082681761' },
  ],
  whatsapp: '2348038220111', // confirm which number takes WhatsApp orders
  email: 'focusfarm@gmail.com',
  instagram: { handle: '@focusfarm2', url: 'https://www.instagram.com/focus_farm2/' },
  hours: [
    ['Mon – Sat', 'Orders and farm visits by appointment'],
    ['Sunday', 'WhatsApp orders only'],
  ],
  founder: {
    name: 'Olaitan Olagunju',
    role: 'Founder',
  },
};

export const waLink = (text) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Our story' },
  { to: '/farm', label: 'The farm' },
  { to: '/order', label: 'Order' },
];

// From the farm's own description.
export const statement =
  'Focus Farm is a diversified agricultural enterprise specialising in poultry, fish and crop farming. We are committed to sustainable practices and quality production, so every customer gets fresh, healthy food, raised with care for the animals and the land.';

// Farm units: used by the hero exploded view, the units accordion and the Farm page.
export const units = [
  {
    id: 'broilers',
    tag: '01',
    name: 'Broilers',
    photo: 'broilers.jpg',
    hud: 'Broiler house',
    line: 'Healthy, well-fed birds raised on clean litter, sold live or dressed.',
    body:
      'Our broilers grow in airy, well-kept houses with fresh water and quality feed at every stage. We also raise turkey for the table and the festive season. Buy your birds live at the farm, or let our processing unit dress them for you.',
    specs: [['Raised on', 'Deep litter'], ['Also raise', 'Turkey'], ['Sold as', 'Live or dressed'], ['Best for', 'Homes, events, kitchens']],
  },
  {
    id: 'layers',
    tag: '02',
    name: 'Layers & eggs',
    photo: 'layers.jpg',
    hud: 'Layer house',
    line: 'Rows of healthy layers and crates of fresh eggs, collected every day.',
    body:
      'Our layer house keeps hens comfortable, fed and laying well. Eggs are collected daily, packed into crates and sent out fresh, from a single crate for the home to a full boot-load for shops and bakeries.',
    specs: [['Collected', 'Daily'], ['Packed in', 'Crates of 30'], ['Supply', 'Homes to bulk'], ['Delivery', 'Across Lagos']],
  },
  {
    id: 'fish',
    tag: '03',
    name: 'Fish & seafood',
    photo: 'smoked-fish.jpg',
    hud: 'Fish unit',
    line: 'Fish from our ponds, sold fresh or smoked, plus cleaned seafood packs.',
    body:
      'Our fish are raised in clean, well-kept ponds and harvested at the right size. Take them fresh, or choose our smoked fish, packed and labelled to store well. We also pack cleaned seafood for the kitchen.',
    specs: [['Sold as', 'Fresh or smoked'], ['Packed', 'Sealed & labelled'], ['Also', 'Seafood packs'], ['Bulk', 'For kitchens & events']],
  },
  {
    id: 'crops',
    tag: '04',
    name: 'Crops',
    photo: 'cucumber.jpg',
    hud: 'Crop field',
    line: 'Cucumbers, peppers, maize and vegetables, grown in our own fields.',
    body:
      'Alongside the animals, we grow crops in open fields: cucumbers on stakes, peppers, maize and leafy vegetables. They are picked when ready and sold fresh, straight from the field.',
    specs: [['Growing', 'Cucumber, pepper'], ['Also', 'Maize, vegetables'], ['Picked', 'When ready'], ['Sold', 'Fresh']],
  },
  {
    id: 'processing',
    tag: '05',
    name: 'Processing',
    photo: 'chicken-pack.jpg',
    hud: 'Processing unit',
    line: 'Dressed chicken, smoked fish and cold-pressed coconut oil, packed to last.',
    body:
      'Value addition is at the heart of what we do. Our processing unit turns fresh produce into ready-to-use products: premium farm-fresh chicken, smoked fish and cold-pressed coconut oil. It means less waste after harvest, and more convenience for you.',
    specs: [['Chicken', 'Dressed & packed'], ['Fish', 'Smoked & packed'], ['Oil', 'Cold-pressed coconut'], ['Delivery', 'To your door']],
  },
];

export const processing = {
  title: 'From our farm to your kitchen',
  body:
    'Not everyone has the time to kill, clean and cut a bird, or smoke a fish. Our processing unit does it for you: hygienically processed, sealed, labelled and delivered.',
  steps: [
    { k: '01', t: 'Choose', d: 'Tell us what you need and how many.' },
    { k: '02', t: 'Process', d: 'Cleaned, dressed or smoked by our team.' },
    { k: '03', t: 'Pack', d: 'Sealed and labelled with Focus Farm packaging.' },
    { k: '04', t: 'Deliver', d: 'Brought to your door, or ready for pickup.' },
  ],
  options: ['Whole dressed chicken', 'Chicken cut to parts', 'Smoked fish', 'Seafood packs', 'Cold-pressed coconut oil'],
};

// Products: the horizontal product reel on the home page.
export const products = [
  { name: 'Fresh eggs', photo: 'eggs-delivery.jpg', note: 'By the crate, or by the carload.' },
  { name: 'Farm-fresh chicken', photo: 'chicken-pack.jpg', note: 'Premium dressed chicken, sealed and labelled.' },
  { name: 'Smoked fish', photo: 'smoked-fish.jpg', note: 'Smoked and packed to keep.' },
  { name: 'Seafood packs', photo: 'seafood.jpg', note: 'Cleaned and packed for the pot.' },
  { name: 'Live broilers', photo: 'broilers.jpg', note: 'Choose your birds at the farm.' },
  { name: 'Cucumbers', photo: 'cucumber.jpg', note: 'Picked fresh from our fields.' },
  { name: 'Peppers', photo: 'pepper.jpg', note: 'Bright, fresh and full of heat.' },
  { name: 'Cold-pressed coconut oil', photo: 'coconut-oil.jpg', note: 'Pure, cold-pressed and bottled.' },
];

// The "Live or ready-to-cook" switch on the home page.
export const ways = {
  live: {
    label: 'Live',
    photo: 'broilers.jpg',
    title: 'Pick it live, straight from the house.',
    body: 'For those who like to choose their own birds or fish and prepare them their way. Book a visit, pick your birds and take them home.',
    points: ['Choose your birds at the farm', 'Great for parties and ceremonies', 'Book your visit on WhatsApp'],
    cta: 'Book a farm pickup',
  },
  processed: {
    label: 'Ready to cook',
    photo: 'chicken-pack.jpg',
    title: 'Dressed, packed and delivered.',
    body: 'Skip the plucking, the mess and the smell. We process, seal and label your chicken or fish, then bring it straight to your kitchen.',
    points: ['Hygienically processed', 'Sealed in Focus Farm packaging', 'Delivered to your door'],
    cta: 'Order ready-to-cook',
  },
};

export const eggSizes = [
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'jumbo', label: 'Jumbo' },
];

// Spiral gallery on the home page: real farm photos.
export const moments = [
  { t: 'The broiler house', photo: 'broilers.jpg' },
  { t: 'Day-old chicks in the brooder', photo: 'brooder.jpg' },
  { t: 'The layer house', photo: 'layers.jpg' },
  { t: 'Eggs on their way out', photo: 'eggs-delivery.jpg' },
  { t: 'Cucumbers on the vine', photo: 'cucumber.jpg' },
  { t: 'Tending the crops', photo: 'field-work.jpg' },
  { t: 'Maize at dusk', photo: 'maize.jpg' },
  { t: 'The vegetable field', photo: 'crop-team.jpg' },
  { t: 'Fresh peppers', photo: 'pepper.jpg' },
  { t: 'Smoked fish, packed', photo: 'smoked-fish.jpg' },
  { t: 'Seafood, cleaned and packed', photo: 'seafood.jpg' },
  { t: 'Premium farm-fresh chicken', photo: 'chicken-pack.jpg' },
];

export const audiences = [
  { t: 'Homes', d: 'Eggs for the week, chicken for Sunday, fish for the pot.', photo: 'eggs-delivery.jpg' },
  { t: 'Restaurants & hotels', d: 'Steady supply of chicken, fish and eggs you can plan a menu around.', photo: 'chicken-pack.jpg' },
  { t: 'Caterers & events', d: 'Bulk birds and fish for weddings, parties and owambes.', photo: 'broilers.jpg' },
  { t: 'Shops & retailers', d: 'Crates of eggs and packed products your customers will come back for.', photo: 'smoked-fish.jpg' },
];

// From the farm's description and the founder's Women in Agrinnovation feature.
export const values = [
  { t: 'Sustainable practice', d: 'Farming in a way the land, the animals and the community can keep up for years.' },
  { t: 'Quality production', d: 'Fresh, healthy products, from the feed we give to the packs we seal.' },
  { t: 'Animal welfare', d: 'Clean houses, fresh water and good feed for every bird and fish we raise.' },
  { t: 'Value addition', d: 'Processing that reduces post-harvest losses and makes good food easier to buy.' },
];

export const vision =
  'To build a sustainable and innovative agribusiness that produces and processes high-quality agricultural products, while contributing to food security, value addition, and the growth of resilient agricultural value chains.';

export const recognition = [
  { t: 'Merit Award', d: 'Honoured with a Merit Award for her work in agriculture.', photo: 'award.jpg' },
  { t: 'Women in Agrinnovation', d: 'Celebrated on Women’s Day as one of the women driving innovation in Nigerian agriculture.' },
];

export const faqs = [
  { q: 'Where is the farm?', a: 'Agric YES Estate, Araga, Poka-Epe, Lagos State. Visits are by appointment, so message us first.' },
  { q: 'Do you deliver?', a: 'Yes. We deliver processed and packed orders to your door. Tell us your area on WhatsApp and we will confirm the delivery day and cost.' },
  { q: 'Can I buy live birds?', a: 'Yes. Book a farm pickup on WhatsApp, come during the agreed time and choose your birds.' },
  { q: 'Do you supply restaurants, shops and events?', a: 'Yes. Tell us what you need, how much and when, and we will send you a quote.' },
  { q: 'How do I order for Christmas and other festive seasons?', a: 'Message us early with your order and date. Festive chicken and turkey go fast.' },
];
