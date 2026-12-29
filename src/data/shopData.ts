export interface MenuItem {
  id: string;
  name: string;
  price?: string;
  priceSecondary?: string;
  priceLabel?: string;
  note?: string;
  image?: string;
  bestSeller?: boolean;
}

export interface MenuGroup {
  id: string;
  title: string;
  subtitle: string;
  photo: string;
  photoAlt: string;
  columnLabels?: [string, string];
  items: MenuItem[];
}

export interface ExtraItem {
  name: string;
  price: string;
}

export interface StoryEntry {
  id: string;
  tag: string;
  heading: string;
  body: string;
  photo: string;
  photoAlt: string;
  isPlaceholder?: boolean;
}

export interface KitchenPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: 'tall' | 'wide' | 'standard';
}

export const SHOP_INFO = {
  name: 'Real Fresh Paan & Paratha',
  shortName: 'Real Fresh Paratha',
  tagline: 'Authentic Indian Flavours, Fresh Off the Street!',
  dietaryBadge: '100% Pure Vegetarian',
  address: '44 Station Street, Wentworthville NSW 2145',
  shortAddress: '44 Station St, Wentworthville',
  phoneDisplay: '0420 643 258',
  phoneHref: 'tel:+61420643258',
  hours: [
    { days: 'Mon – Thu & Sun', time: '6:30 am – 11:00 pm' },
    { days: 'Fri – Sat', time: '6:30 am – 11:30 pm' },
  ],
  uberEatsUrl:
    'https://www.ubereats.com/au/store/real-fresh-paratha/uQP6mWfcWNWFqn2W5ub0YA',
  doorDashUrl:
    'https://www.doordash.com/store/real-fresh-pan-&-parotha-wentworthville-34440529/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=44+Station+Street+Wentworthville+NSW+2145',
  coordinates: { lat: -33.808681, lng: 150.97208 },
} as const;

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'parathas',
    title: 'Real Special Paratha',
    subtitle: 'Rolled fresh, cooked on the hot tawa. Two pieces per serve with raita or any curry.',
    photo: './assets/dishes/stuffed-paratha-tray.jpg',
    photoAlt: 'Fresh stuffed paratha served in tray with butter pat, pickle, green chilli, red onion and raita',
    columnLabels: ['With Raita', 'With Any Curry'],
    items: [
      {
        id: 'aloo-pyaz-paratha',
        name: 'Aloo Pyaz Paratha (2 pcs)',
        price: '$15.40',
        priceSecondary: '$17.90',
        bestSeller: true,
        image: './assets/dishes/paratha-plate-butter.jpg',
        note: 'Spiced potato and red onion stuffed flat-bread served with raita or curry.',
      },
      {
        id: 'paneer-paratha',
        name: 'Paneer Paratha (2 pcs)',
        price: '$16.90',
        priceSecondary: '$19.40',
        bestSeller: true,
        note: 'Grated paneer with herbs and green chilli sealed in whole-wheat dough.',
      },
      {
        id: 'gobi-paratha',
        name: 'Gobi Paratha (2 pcs)',
        price: '$15.90',
        priceSecondary: '$18.40',
        note: 'Crisp spiced cauliflower filling roasted golden on the tawa.',
      },
      {
        id: 'muli-paratha',
        name: 'Muli Paratha (2 pcs)',
        price: '$15.90',
        priceSecondary: '$18.40',
        note: 'Traditional grated white radish seasoned with ajwain and coriander.',
      },
      {
        id: 'kids-paratha',
        name: 'Kids Paratha (Aloo / Paneer) (1 pc) with Raita',
        price: '$10.90',
      },
      {
        id: 'any-extra-paratha',
        name: 'Any Extra Paratha (1 pc)',
        price: '$7.90',
      },
      {
        id: 'plain-paratha',
        name: 'Plain Paratha (2 pc)',
        price: '$5.90',
        image: './assets/dishes/tawa-roti-stack.jpg',
      },
    ],
  },
  {
    id: 'favourites',
    title: 'All Time Favourite',
    subtitle: 'Hot from the fry station and snack counter — served with mint and tamarind chutneys.',
    photo: './assets/dishes/street-food-platter.jpg',
    photoAlt: 'Samosa, kachori, vada pav, bread pakoda and mirchi pakoda platter with chutneys',
    items: [
      {
        id: 'samosa',
        name: 'Samosa',
        price: '$2.90',
        bestSeller: true,
        image: './assets/dishes/samosa-chutney-plate.jpg',
        note: 'Crisp hand-folded pastry filled with spiced potato and peas.',
      },
      {
        id: 'vada-pav',
        name: 'Vada Pav',
        price: '$5.90',
        bestSeller: true,
        image: './assets/dishes/vada-pav-platter.jpg',
        note: 'Hot potato vada tucked into soft pav with green and tamarind chutneys.',
      },
      {
        id: 'stuff-bread-pakoda',
        name: 'Stuff Bread Pakoda',
        price: '$3.40',
      },
      {
        id: 'kachori',
        name: 'Kachori',
        price: '$5.90',
        image: './assets/dishes/kachori-bonda-tray.jpg',
      },
      {
        id: 'potato-bonda',
        name: 'Potato Bonda (2 pc)',
        price: '$4.90',
        image: './assets/dishes/potato-bonda.jpg',
      },
      {
        id: 'aloo-tikki',
        name: 'Aloo Tikki (2 pc)',
        price: '$5.40',
      },
      {
        id: 'mirchi-pakoda',
        name: 'Mirchi Pakoda',
        price: '$3.40',
      },
      {
        id: 'paneer-bread-pakoda',
        name: 'Paneer Bread Pakoda',
        price: '$5.90',
      },
    ],
  },
  {
    id: 'chataka',
    title: 'Real Fresh Chataka',
    subtitle: 'Live pani puri counter and fresh street chaat finished to your spice level.',
    photo: './assets/dishes/chaat-spread.jpg',
    photoAlt: 'Pani puri, dahi bhalla, papdi chaat and Bombay bhel served fresh',
    items: [
      {
        id: 'pani-puri-live',
        name: 'Pani Puri (8 pc) Live',
        price: '$5.90',
        bestSeller: true,
        image: './assets/dishes/pani-puri-bowl.jpg',
        note: 'Served fresh at the live panipuri counter — mild or extra spicy.',
      },
      {
        id: 'samosa-chaat',
        name: 'Samosa Chaat',
        price: '$9.90',
        bestSeller: true,
        note: 'Crushed hot samosa layered with spiced chickpeas, yoghurt, sev and chutneys.',
      },
      {
        id: 'takeaway-pani-puri',
        name: 'Takeaway Pani Puri (16 pc)',
        price: '$11.90',
        image: './assets/dishes/pani-puri-takeaway.jpg',
      },
      {
        id: 'dahi-puri',
        name: 'Dahi Puri (6 pc)',
        price: '$9.40',
      },
      {
        id: 'sev-puri',
        name: 'Sev Puri (6 pc)',
        price: '$9.40',
      },
      {
        id: 'kachori-chaat',
        name: 'Kachori Chaat',
        price: '$9.90',
      },
      {
        id: 'aloo-tikki-chaat',
        name: 'Aloo Tikki Chaat',
        price: '$9.90',
      },
      {
        id: 'papdi-chaat',
        name: 'Papdi Chaat',
        price: '$9.90',
      },
      {
        id: 'dahi-bhalla',
        name: 'Dahi Bhalla',
        price: '$9.90',
      },
      {
        id: 'bhalla-papdi-chaat',
        name: 'Bhalla Papdi Chaat',
        price: '$9.90',
      },
      {
        id: 'bombay-bhel',
        name: 'Bombay Bhel',
        price: '$9.90',
      },
    ],
  },
  {
    id: 'thali',
    title: 'Thali (Combo) & Curry Box',
    subtitle: 'Homestyle vegetarian curries paired with fresh tawa roti, plain paratha or steamed rice.',
    photo: './assets/dishes/thali-combo-plate.png',
    photoAlt: 'Steel thali combo with two curries, tawa roti, steamed rice, pickle, salad and gulab jamun',
    items: [
      {
        id: 'thali-2-curry-4-roti',
        name: 'Any 2 Curry with 4 Roti',
        price: '$15.40',
        bestSeller: true,
        image: './assets/dishes/curry-rice-box.jpg',
      },
      {
        id: 'thali-2-curry-2-roti-rice',
        name: 'Any 2 Curry with 2 Roti & Rice',
        price: '$15.40',
        bestSeller: true,
      },
      {
        id: 'thali-2-curry-3-paratha',
        name: 'Any 2 Curry with 3 Plain Paratha',
        price: '$16.90',
      },
      {
        id: 'thali-1-curry-4-roti',
        name: 'Any 1 Curry with 4 Roti',
        price: '$12.90',
      },
      {
        id: 'thali-2-curry-gulab-jamun',
        name: 'Any 2 Curry with 4 Roti (With 2 pc Gulab Jamun)',
        price: '$19.90',
      },
      {
        id: 'tawa-roti',
        name: 'Tawa Roti',
        price: '$1.75',
      },
      {
        id: 'plain-paratha-combo',
        name: 'Plain Paratha (2 pc)',
        price: '$5.90',
      },
      {
        id: 'curry-rice-m',
        name: 'Any Curry with Rice (M)',
        price: '$9.40',
        image: './assets/dishes/chole-bowl.jpg',
      },
      {
        id: 'curry-rice-l',
        name: 'Any Curry with Rice (L)',
        price: '$12.90',
      },
      {
        id: 'curry-box-sizes',
        name: 'Any Curry Box (Small / Medium / Large)',
        price: '$7.90 / $13.90 / $17.90',
      },
    ],
  },
  {
    id: 'drinks-sweets',
    title: 'Chai, Lassi, Falooda & Sweets',
    subtitle: 'Made at the front drink and dessert counter — check in shop or on Uber Eats for today’s price.',
    photo: './assets/dishes/masala-chai-cup.jpg',
    photoAlt: 'Hot masala chai in a kraft cup served on the counter',
    items: [
      {
        id: 'masala-tea',
        name: 'Masala Chai',
        priceLabel: 'Price confirmed at counter',
        bestSeller: true,
        image: './assets/dishes/masala-chai-cup.jpg',
        note: 'Spiced milk tea brewed fresh through the day from 6:30 am.',
      },
      {
        id: 'butter-mango-lassi',
        name: 'Butter Lassi / Mango Lassi',
        priceLabel: 'Price confirmed at counter',
        image: './assets/dishes/raita-chaas-cup.jpg',
        note: 'Served chilled in Real Fresh takeaway cups.',
      },
      {
        id: 'falooda-range',
        name: 'Falooda (Kesar Badam, Rajbhog, Mango, Real Special Rabdi)',
        priceLabel: 'Price confirmed at counter',
      },
      {
        id: 'ice-cream-tubs',
        name: 'Indian Ice Cream (Paan, Kesar Pista, Rajbhog, American Dry Fruit, Mango)',
        priceLabel: 'Price confirmed at counter',
      },
      {
        id: 'fresh-cakes',
        name: 'Eggless Celebration Cakes & Pastries',
        priceLabel: 'Price confirmed at counter',
      },
    ],
  },
];

export const MENU_EXTRAS: ExtraItem[] = [
  { name: 'Extra Raita', price: '$3.90' },
  { name: 'Extra Pickle', price: '$1.40' },
  { name: 'Butter', price: '$1.40' },
  { name: 'Onion', price: '$1.40' },
  { name: 'Green Chutney', price: '$1.40' },
];

export const STORY_TIMELINE: StoryEntry[] = [
  {
    id: 'origin-placeholder',
    tag: 'Owner Note Placeholder',
    heading: 'How the Kitchen Started',
    body: '[Placeholder — Founding date, family background, and why the owners opened on Station Street to be filled in directly with the Real Fresh Paan & Paratha team. No dates or backstory invented.]',
    photo: './assets/shop/storefront-window.jpg',
    photoAlt: 'Front dining room looking out onto Station Street in Wentworthville',
    isPlaceholder: true,
  },
  {
    id: 'early-tawa',
    tag: '6:30 am Daily',
    heading: 'First On the Tawa',
    body: 'Doors open at 6:30 every morning for early chai, crisp samosas, and fresh whole-wheat parathas pressed onto the hot plate with real butter, raita, pickle and red onion.',
    photo: './assets/dishes/stuffed-paratha-tray.jpg',
    photoAlt: 'Fresh stuffed paratha served in tray with butter, pickle, chilli, onion and raita',
  },
  {
    id: 'live-panipuri',
    tag: 'Station Street Counter',
    heading: '“Bhaiya Thoda Aur Teekha Dena”',
    body: 'Inside 44 Station Street, the live panipuri counter sits right beside the hot snack trays so regulars call out how spicy they want every batch.',
    photo: './assets/shop/live-panipuri-counter.jpg',
    photoAlt: 'Live Panipuri counter inside Real Fresh Paratha showing Hindi signboard and menu screens',
  },
  {
    id: 'late-night',
    tag: 'Until 11:00 pm – 11:30 pm',
    heading: '100% Pure Vegetarian, All Day Long',
    body: 'From quick afternoon vada pav plates to late-night family thali combos on Friday and Saturday evenings, every dish stays 100% vegetarian.',
    photo: './assets/shop/counter-station-st.jpg',
    photoAlt: 'Stainless hot food display counter packed with samosas, pakodas and hot curries',
  },
];

export const KITCHEN_GLIMPSES: KitchenPhoto[] = [
  {
    id: 'panipuri-bar',
    src: './assets/shop/live-panipuri-counter.jpg',
    alt: 'Real Fresh live panipuri counter and glowing digital menu wall inside 44 Station St',
    caption: 'Live panipuri counter & menu wall at 44 Station St',
    span: 'tall',
  },
  {
    id: 'hot-bain-marie',
    src: './assets/shop/curry-bain-marie.jpg',
    alt: 'Hot vegetarian curries simmering in stainless steel bain-marie trays',
    caption: 'Chole, paneer & dal simmering for Thali boxes',
    span: 'standard',
  },
  {
    id: 'snack-trays',
    src: './assets/shop/hot-snacks-tray.jpg',
    alt: 'Freshly fried samosas, bread pakodas, kachoris and mirchi pakodas in counter trays',
    caption: 'Fresh samosas, kachoris & pakodas off the fryer',
    span: 'standard',
  },
  {
    id: 'bain-marie-station',
    src: './assets/shop/counter-station-st.jpg',
    alt: 'Hot snack trays and curry warmers looking out toward Station Street',
    caption: 'Looking out to Station St from the snack counter',
    span: 'wide',
  },
  {
    id: 'marigold-wall',
    src: './assets/shop/dining-marigolds.jpg',
    alt: 'Marigold garlands and street food posters lining the Wentworthville dining room',
    caption: 'Marigold garlands along the Station Street wall',
    span: 'standard',
  },
  {
    id: 'counter-smile',
    src: './assets/shop/team-counter.jpg',
    alt: 'Team member welcoming guests behind the Real Fresh service counter',
    caption: 'Counter pickup & walk-in service',
    span: 'standard',
  },
  {
    id: 'drinks-counter',
    src: './assets/shop/counter-wide.jpg',
    alt: 'Wide view of snack display, cake counter and menu boards inside the shop',
    caption: 'Full snack bar, cake fridge & Station St entrance',
    span: 'wide',
  },
];
