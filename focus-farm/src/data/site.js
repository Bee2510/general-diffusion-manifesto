// All site copy and settings live here, so the template is easy to edit
// (and to move into Framer). Replace placeholder values marked SAMPLE.

export const brand = {
  name: 'Focus Farm',
  tagline: 'Farming, in focus.',
  location: 'Ekpe, Lagos', // confirm spelling (Ekpe / Epe)
  address: 'Focus Farm, Ekpe, Lagos State, Nigeria', // SAMPLE: full address
  phoneDisplay: '+234 800 000 0000', // SAMPLE
  whatsapp: '2348000000000', // SAMPLE: number in international format, no +
  email: 'hello@focusfarm.ng', // SAMPLE
  hours: [
    ['Mon – Fri', '7:00am – 6:00pm'],
    ['Saturday', '8:00am – 4:00pm'],
    ['Sunday', 'Orders only, by WhatsApp'],
  ],
  founder: {
    name: 'Olaitan Olagunju',
    role: 'Founder & Farm Lead',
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

// The farm units. `tone` maps to a colour token in index.css.
export const units = [
  {
    id: 'broilers',
    tag: 'Unit 01',
    name: 'Broiler House',
    short: 'Broilers',
    tone: 'yolk',
    art: 'broiler',
    hud: 'Broiler house · Pen 2',
    line: 'Meaty, well-fed birds, raised for flavour and ready in 6 to 8 weeks.',
    body:
      'Our broilers grow in clean, ventilated pens with fresh water around the clock and quality feed at every stage. We weigh every bird before it leaves, so the weight you pay for is the weight you get.',
    specs: [
      ['Ready at', '6 – 8 weeks'],
      ['Live weight', '2 – 3.5 kg'],
      ['Sold as', 'Live or dressed'],
      ['Best for', 'Homes, events, restaurants'],
    ],
  },
  {
    id: 'layers',
    tag: 'Unit 02',
    name: 'Layers & Eggs',
    short: 'Eggs',
    tone: 'cream',
    art: 'eggs',
    hud: 'Layer house · Morning pick',
    line: 'Eggs picked every morning, graded by size and packed in crates of 30.',
    body:
      'Our layers are fed for strong shells and rich, deep-orange yolks. Eggs are collected daily, checked by hand, graded and crated, so what reaches your kitchen is days fresh, not weeks.',
    specs: [
      ['Picked', 'Every morning'],
      ['Graded', 'Small to jumbo'],
      ['Packed', 'Crates of 30'],
      ['Also sold', 'Spent layers (old hens)'],
    ],
  },
  {
    id: 'turkey',
    tag: 'Unit 03',
    name: 'Turkey Yard',
    short: 'Turkey',
    tone: 'clay',
    art: 'turkey',
    hud: 'Turkey yard · Free range',
    line: 'Big, proud birds for the table, raised all year and booked early for festive seasons.',
    body:
      'Our turkeys roam a fenced yard and grow slowly, which means firmer meat and better flavour. Order one for Sunday lunch, or reserve yours early for Christmas, Sallah and the big family party.',
    specs: [
      ['Raised', 'All year round'],
      ['Live weight', '5 – 15 kg'],
      ['Sold as', 'Live or dressed'],
      ['Pre-order', 'Festive seasons'],
    ],
  },
  {
    id: 'fish',
    tag: 'Unit 04',
    name: 'Fish Ponds',
    short: 'Catfish',
    tone: 'pond',
    art: 'fish',
    hud: 'Fish ponds · Pond 4',
    line: 'Catfish raised in clean, well-kept ponds and sold live, fresh or smoked.',
    body:
      'Our catfish grow in ponds we test and refresh regularly, so they taste clean, never muddy. Buy them live for pepper soup, cleaned and cut for the pot, or smoked and ready to store.',
    specs: [
      ['Species', 'African catfish'],
      ['Table size', '0.8 – 2 kg'],
      ['Sold as', 'Live, fresh or smoked'],
      ['Bulk', 'For restaurants & events'],
    ],
  },
];

export const processing = {
  title: 'From the farm to your freezer',
  body:
    'Not everyone has the time (or the space) to kill and clean a bird. Our processing unit does the hard part. We slaughter, clean, cut and pack your birds and fish hygienically, chill them properly, and deliver them to your doorstep.',
  steps: [
    { k: '01', t: 'Pick', d: 'Choose your birds or fish and how many.' },
    { k: '02', t: 'Process', d: 'Slaughtered, cleaned and dressed the same day.' },
    { k: '03', t: 'Cut', d: 'Whole, halved or cut into parts, the way you cook it.' },
    { k: '04', t: 'Pack', d: 'Sealed, labelled and chilled to keep it fresh.' },
    { k: '05', t: 'Deliver', d: 'Brought to your door in a cool box, across Lagos.' },
  ],
  options: ['Whole dressed', 'Cut to parts', 'Gizzard & liver packs', 'Cleaned & cut fish', 'Smoked catfish', 'Vacuum-sealed'],
};

// The "Live or ready-to-cook" toggle on the home page.
export const ways = {
  live: {
    label: 'Live',
    title: 'Pick it live, straight from the pen.',
    body: 'For those who like to see their bird first, or prepare it their own way. Come to the farm, choose your birds or fish, and take them home.',
    points: ['Choose your own bird at the farm', 'Weighed in front of you', 'Best for parties and ceremonies'],
    cta: 'Book a farm pickup',
  },
  processed: {
    label: 'Ready to cook',
    title: 'Cleaned, cut and delivered to your door.',
    body: 'Skip the plucking, the mess and the smell. We process, pack and chill your order, then bring it straight to your kitchen.',
    points: ['Slaughtered and cleaned hygienically', 'Cut whole or into parts', 'Chilled and delivered across Lagos'],
    cta: 'Order ready-to-cook',
  },
};

// SAMPLE prices for the egg crate builder: update before going live.
export const eggSizes = [
  { id: 'small', label: 'Small', price: 5800 },
  { id: 'medium', label: 'Medium', price: 6500 },
  { id: 'large', label: 'Large', price: 7200 },
  { id: 'jumbo', label: 'Jumbo', price: 8000 },
];

// SAMPLE figures for the "farm pulse" strip.
export const pulse = [
  { value: 1240, label: 'eggs picked this morning' },
  { value: 6, label: 'fish ponds running' },
  { value: 14, label: 'days to the next broiler batch' },
  { value: 38, label: 'Lagos areas we deliver to' },
];

export const journey = [
  { k: 'Hatch', t: 'Day-old chicks arrive', d: 'From trusted hatcheries, vaccinated and checked on arrival.' },
  { k: 'Raise', t: 'Fed, watered, watched', d: 'Clean pens, quality feed, fresh water and regular vet visits.' },
  { k: 'Harvest', t: 'Weighed at the right time', d: 'Birds and fish leave only when they are at their best.' },
  { k: 'Process', t: 'Cleaned the same day', d: 'Hygienic processing, cut and packed the way you want.' },
  { k: 'Deliver', t: 'At your door, still fresh', d: 'Chilled delivery across Lagos, on the day you choose.' },
];

export const audiences = [
  { t: 'Homes', d: 'Weekly eggs, Sunday chicken, fish for the pot. Order small, order often.' },
  { t: 'Restaurants & hotels', d: 'Steady supply, consistent sizes and a weekly delivery you can plan your menu around.' },
  { t: 'Caterers & events', d: 'Weddings, owambes and end-of-year parties, with bulk birds dressed and delivered on the day.' },
  { t: 'Shops & retailers', d: 'Crates of eggs and packed frozen chicken, with stock you can sell with confidence.' },
];

export const chats = [
  { from: 'them', name: 'Mrs. Adebayo · Lekki', text: 'The eggs I got on Monday still had that deep orange yolk. My kids noticed!' },
  { from: 'us', text: 'We love to hear that! Same time next week?' },
  { from: 'them', name: 'Chef Tunde · Ikeja', text: 'Three months of weekly broilers and every batch has been the same weight. That consistency is gold for my kitchen.' },
  { from: 'them', name: 'Bisi · Ikorodu', text: 'Ordered 20 dressed birds for my mum’s 60th. Delivered chilled, cut exactly as I asked. No stress at all.' },
  { from: 'us', text: 'Happy birthday to Mummy! Thank you for trusting us with the day.' },
];

export const areas = ['Ekpe', 'Epe', 'Ikorodu', 'Lekki', 'Ajah', 'Ikoyi', 'Victoria Island', 'Ikeja', 'Yaba', 'Surulere', 'Gbagada', 'Magodo', 'Ogba', 'Festac', 'Sangotedo', 'Ibeju-Lekki'];

export const values = [
  { t: 'Clean water, always', d: 'Fresh water in every pen and pond, every day. It is the simplest rule on the farm and the one we never break.' },
  { t: 'Feed we would stand behind', d: 'Quality feed, given at the right stage. Healthy birds grow well without shortcuts.' },
  { t: 'Vet checks, not guesses', d: 'Regular visits and a vaccination schedule we keep to, so problems are caught early.' },
  { t: 'Honest weight', d: 'Every bird is weighed before it leaves. You pay for what you get, nothing more.' },
];

// SAMPLE milestones: replace with the real story.
export const milestones = [
  { y: '2016', t: 'Fifty birds and a backyard', d: 'Olaitan starts with 50 broilers and a promise to raise them properly.' },
  { y: '2018', t: 'The first layer house', d: 'Neighbours keep asking for eggs, so the farm builds its first layer house.' },
  { y: '2020', t: 'Ponds go in', d: 'Catfish ponds are dug, and the farm starts supplying restaurants nearby.' },
  { y: '2022', t: 'Turkey yard opens', d: 'Festive orders grow so fast that turkeys get a yard of their own.' },
  { y: '2024', t: 'Processing unit', d: 'A hygienic processing room means customers can order ready-to-cook.' },
  { y: 'Today', t: 'Delivering across Lagos', d: 'From Ekpe to the Island, Focus Farm delivers to homes and businesses.' },
];

export const faqs = [
  { q: 'Do you deliver outside Lagos?', a: 'We deliver across Lagos State. For large orders to Ogun and nearby states, message us on WhatsApp and we will work something out.' },
  { q: 'How fresh is the processed chicken?', a: 'Birds are processed on the day of your order or the day before delivery, chilled immediately, and delivered in cool boxes.' },
  { q: 'Can I visit the farm and pick my own bird?', a: 'Yes. Book a pickup on WhatsApp and come during opening hours. We will weigh your birds in front of you.' },
  { q: 'What is the minimum order?', a: 'There is no minimum for farm pickup. For home delivery we ask for a minimum of one crate of eggs, two birds or 3 kg of fish.' },
  { q: 'Do you supply restaurants and events?', a: 'Yes, we do weekly supply for kitchens and bulk orders for events. Tell us your volumes and dates and we will send a quote.' },
  { q: 'How do I reserve a festive turkey?', a: 'Send us your preferred size and date. A small deposit secures your bird, and we remind you before delivery.' },
];

// Spiral gallery on the home page. Each card is a photo slot.
export const moments = [
  { t: 'First light feeding', time: '5:30am', art: 'broiler', tone: 'yolk' },
  { t: 'The morning egg pick', time: '7:00am', art: 'eggs', tone: 'cream' },
  { t: 'Pond water check', time: '8:15am', art: 'fish', tone: 'pond' },
  { t: 'Turkeys out in the yard', time: '9:00am', art: 'turkey', tone: 'clay' },
  { t: 'Grading and crating', time: '10:30am', art: 'eggs', tone: 'yolk' },
  { t: 'Weighing day', time: '11:45am', art: 'broiler', tone: 'cream' },
  { t: 'The processing room', time: '1:00pm', art: 'box', tone: 'forest' },
  { t: 'Catfish harvest', time: '2:30pm', art: 'fish', tone: 'pond' },
  { t: 'Packing the cool boxes', time: '3:30pm', art: 'box', tone: 'yolk' },
  { t: 'Out for delivery', time: '4:30pm', art: 'box', tone: 'clay' },
];

// Image accordion on the About page. Each panel is a team photo slot.
export const team = [
  { role: 'Founder & farm lead', who: 'Olaitan Olagunju', d: 'Started the farm with fifty birds and still walks every pen herself. If a bird leaves Focus Farm, she stands behind it.', art: 'eggs', tone: 'yolk' },
  { role: 'Poultry team', who: 'Broilers & layers', d: 'Feeds, waters and checks every bird every day, from day-old chicks to market weight and the morning egg pick.', art: 'broiler', tone: 'cream' },
  { role: 'Turkey yard', who: 'Turkey keepers', d: 'Looks after the flock in the yard all year, and gets the festive birds ready for the big season.', art: 'turkey', tone: 'clay' },
  { role: 'Pond team', who: 'Fish farm', d: 'Tests and refreshes the ponds, feeds the catfish and harvests them at the right size.', art: 'fish', tone: 'pond' },
  { role: 'Processing & delivery', who: 'From pen to door', d: 'Cleans, cuts, packs and chills every order, then brings it across Lagos in cool boxes.', art: 'box', tone: 'forest' },
];
