export interface MenuItem {
  id: string;
  name: string;
  price?: string;
  priceSecondary?: string;
  priceLabel?: string;
  note?: string;
  image?: string;
  imageAspect?: string;
  bestSeller?: boolean;
}

export interface MenuGroup {
  id: string;
  title: string;
  subtitle: string;
  photo: string;
  photoAlt: string;
  photoAspect: string;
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
  photoAspect: string;
  isPlaceholder?: boolean;
}

export interface KitchenPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectRatio: string;
}

export const SHOP_INFO = {
  name: 'Real Fresh Paratha',
  shortName: 'Real Fresh Paratha',
  tagline: 'Authentic Indian Flavours, Fresh Off the Street!',
  dietaryBadge: '100% Pure Vegetarian',
  address: '44 Station Street, Wentworthville NSW 2145',
  shortAddress: '44 Station St, Wentworthville',
  phoneDisplay: '0420 643 258',
  phoneHref: 'tel:+61420643258',
  whatsappHref:
    'https://wa.me/61420643258?text=Hi%20Real%20Fresh%20Paratha%2C%20I%27d%20like%20to%20place%20an%20order%20from%2044%20Station%20St.',
  googleRating: '4.8',
  googleReviewCount: '1,269+',
  hours: [
    { days: 'Mon – Sun (Open Daily)', time: '6:30 am – 11:00 pm' },
  ],
  googleOrderUrl:
    'https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTF4ZnQzajIzNBgAOgMI8A0%3D&hl=en&gl=au',
  mapsUrl:
    'https://www.google.com/maps/place/Real+Fresh+Paratha+%7C+Indian+Restaurant/@-33.8086808,150.9720804,17z/data=!4m6!3m5!1s0x6b12a32b186febbf:0x155904645eebe3ff!8m2!3d-33.8086808!4d150.9720804!16s%2Fg%2F11xft3j234?hl=en',
  coordinates: { lat: -33.808681, lng: 150.97208 },
} as const;

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'parathas',
    title: 'Real Special Paratha',
    subtitle: 'Rolled fresh, cooked on the hot tawa. Two pieces per serve with raita or any curry.',
    photo: './assets/dishes/stuffed-paratha-tray.jpg',
    photoAlt: 'Fresh stuffed paratha served in tray with butter pat, pickle, green chilli, red onion and raita',
    photoAspect: '1096 / 1200',
    columnLabels: ['With Raita', 'With Any Curry'],
    items: [
      {
        id: 'aloo-pyaz-paratha',
        name: 'Aloo Pyaz Paratha (2 pcs)',
        price: '$15.40',
        priceSecondary: '$17.90',
        bestSeller: true,
        image: './assets/dishes/paratha-plate-butter.jpg',
        imageAspect: '1096 / 1200',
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
        imageAspect: '16 / 9',
      },
    ],
  },
  {
    id: 'favourites',
    title: 'All Time Favourite',
    subtitle: 'Hot from the fry station and snack counter — served with mint and tamarind chutneys.',
    photo: './assets/dishes/samosa-plate-poster.jpg',
    photoAlt: 'Golden fried crispy samosas served on a white plate with fresh coriander sprig',
    photoAspect: '559 / 506',
    items: [
      {
        id: 'samosa',
        name: 'Samosa',
        price: '$2.90',
        bestSeller: true,
        image: './assets/dishes/samosa-chutney-plate.jpg',
        imageAspect: '3 / 4',
        note: 'Crisp hand-folded pastry filled with spiced potato and peas.',
      },
      {
        id: 'vada-pav',
        name: 'Vada Pav',
        price: '$5.90',
        bestSeller: true,
        image: './assets/dishes/vada-pav-real.jpg',
        imageAspect: '3 / 4',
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
        imageAspect: '3 / 4',
      },
      {
        id: 'potato-bonda',
        name: 'Potato Bonda (2 pc)',
        price: '$4.90',
        image: './assets/dishes/potato-bonda.jpg',
        imageAspect: '16 / 9',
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
    photoAlt: 'Thali, parathas, dahi bhalla, curries and street chaat served at Real Fresh Paratha',
    photoAspect: '3 / 2',
    items: [
      {
        id: 'pani-puri-live',
        name: 'Pani Puri (8 pc) Live',
        price: '$5.90',
        bestSeller: true,
        image: './assets/dishes/pani-puri-bowl.jpg',
        imageAspect: '1 / 1',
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
        id: 'dahi-bhalla',
        name: 'Dahi Bhalla',
        price: '$9.90',
        image: './assets/dishes/dahi-bhalla-plate.jpg',
        imageAspect: '7 / 8',
        note: 'Soft lentil dumplings chilled in yoghurt with mint chutney and roasted spices.',
      },
      {
        id: 'takeaway-pani-puri',
        name: 'Takeaway Pani Puri (16 pc)',
        price: '$11.90',
        image: './assets/dishes/pani-puri-takeaway.jpg',
        imageAspect: '16 / 9',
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
    photo: './assets/dishes/thali-combo-plate.jpg',
    photoAlt: 'Thali combo tray with two curries, butter pat, four rotis, two gulab jamun, red onion and pickle',
    photoAspect: '1025 / 1200',
    items: [
      {
        id: 'thali-2-curry-4-roti',
        name: 'Any 2 Curry with 4 Roti',
        price: '$15.40',
        bestSeller: true,
        image: './assets/dishes/curry-rice-box.jpg',
        imageAspect: '3 / 4',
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
        imageAspect: '16 / 9',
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
    subtitle: 'Made at the front drink and dessert counter — check in shop or via WhatsApp for today’s specials.',
    photo: './assets/dishes/masala-chai-cup.jpg',
    photoAlt: 'Hot masala chai in a kraft cup served on the counter',
    photoAspect: '4 / 5',
    items: [
      {
        id: 'masala-tea',
        name: 'Masala Chai',
        priceLabel: 'Price at counter',
        bestSeller: true,
        image: './assets/dishes/masala-chai-cup.jpg',
        imageAspect: '4 / 5',
        note: 'Spiced milk tea brewed fresh through the day from 6:30 am.',
      },
      {
        id: 'butter-mango-lassi',
        name: 'Butter Lassi / Mango Lassi',
        priceLabel: 'Price at counter',
        image: './assets/dishes/raita-chaas-cup.jpg',
        imageAspect: '16 / 9',
        note: 'Served chilled in Real Fresh takeaway cups.',
      },
      {
        id: 'falooda-range',
        name: 'Falooda (Kesar Badam, Rajbhog, Mango, Real Special Rabdi)',
        priceLabel: 'Price at counter',
      },
      {
        id: 'ice-cream-tubs',
        name: 'Indian Ice Cream (Kesar Pista, Rajbhog, American Dry Fruit, Mango)',
        priceLabel: 'Price at counter',
      },
      {
        id: 'fresh-cakes',
        name: 'Eggless Celebration Cakes & Pastries',
        priceLabel: 'Price at counter',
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
    tag: 'Owner Note Spot',
    heading: 'How the Kitchen Started',
    body: 'Reserved for the Real Fresh Paratha founders to share their family story, how they picked 44 Station Street, and their earliest tawa recipes — with zero invented dates.',
    photo: './assets/shop/storefront-window.jpg',
    photoAlt: 'Front dining room looking out onto Station Street in Wentworthville',
    photoAspect: '4 / 3',
    isPlaceholder: true,
  },
  {
    id: 'early-tawa',
    tag: '6:30 am Daily',
    heading: 'First On the Tawa',
    body: 'Doors open at 6:30 every morning for early chai, crisp samosas, and fresh whole-wheat parathas pressed onto the hot plate with real butter, raita, pickle and red onion.',
    photo: './assets/dishes/stuffed-paratha-tray.jpg',
    photoAlt: 'Fresh stuffed paratha served in tray with butter, pickle, chilli, onion and raita',
    photoAspect: '1096 / 1200',
  },
  {
    id: 'live-panipuri',
    tag: 'Station Street Counter',
    heading: '“Bhaiya Thoda Aur Teekha Dena”',
    body: 'Inside 44 Station Street, the live panipuri counter sits right beside the hot snack trays so regulars call out how spicy they want every batch.',
    photo: './assets/shop/live-panipuri-counter.jpg',
    photoAlt: 'Live Panipuri counter inside Real Fresh Paratha showing Hindi signboard and menu screens',
    photoAspect: '1 / 1',
  },
  {
    id: 'late-night',
    tag: 'Until 11:00 pm Daily',
    heading: '100% Pure Vegetarian, All Day Long',
    body: 'From early morning paratha plates to late-night family thali combos right across the week until 11:00 pm, every dish stays 100% pure vegetarian.',
    photo: './assets/shop/counter-station-st.jpg',
    photoAlt: 'Stainless hot food display counter packed with samosas, pakodas and hot curries',
    photoAspect: '4 / 3',
  },
];

export const KITCHEN_GLIMPSES: KitchenPhoto[] = [
  {
    id: 'panipuri-bar',
    src: './assets/shop/live-panipuri-counter.jpg',
    alt: 'Real Fresh Paratha live panipuri counter and glowing digital menu wall inside 44 Station St',
    caption: 'Live panipuri counter & menu wall at 44 Station St',
    aspectRatio: '1 / 1',
  },
  {
    id: 'vada-pav-station',
    src: './assets/dishes/vada-pav-real.jpg',
    alt: 'Fresh vada pav served with mint and tamarind chutneys on a table inside Real Fresh Paratha',
    caption: 'Hot vada pav & chutneys at the Station St tables',
    aspectRatio: '3 / 4',
  },
  {
    id: 'bain-marie-station',
    src: './assets/shop/counter-station-st.jpg',
    alt: 'Hot snack trays and curry warmers looking out toward Station Street',
    caption: 'Looking out to Station St from the snack counter',
    aspectRatio: '4 / 3',
  },
  {
    id: 'weekend-specials',
    src: './assets/dishes/weekend-specials.jpg',
    alt: 'Real Fresh Paratha weekend specials menu poster for Pav Bhaji and Sev Tamatar combo',
    caption: 'Weekly chef specials · Pav Bhaji & Sev Tamatar combo',
    aspectRatio: '2 / 3',
  },
  {
    id: 'hot-bain-marie',
    src: './assets/shop/curry-bain-marie.jpg',
    alt: 'Hot vegetarian curries simmering in stainless steel bain-marie trays',
    caption: 'Chole, paneer & dal simmering for Thali boxes',
    aspectRatio: '4 / 3',
  },
  {
    id: 'snack-trays',
    src: './assets/shop/hot-snacks-tray.jpg',
    alt: 'Freshly fried samosas, bread pakodas, kachoris and mirchi pakodas in counter trays',
    caption: 'Fresh samosas, kachoris & pakodas off the fryer',
    aspectRatio: '4 / 3',
  },
  {
    id: 'drinks-counter',
    src: './assets/shop/counter-wide.jpg',
    alt: 'Wide view of snack display, cake counter and menu boards inside the shop',
    caption: 'Full snack bar, cake fridge & Station St entrance',
    aspectRatio: '4 / 3',
  },
  {
    id: 'marigold-wall',
    src: './assets/shop/dining-marigolds.jpg',
    alt: 'Marigold garlands and street food posters lining the Wentworthville dining room',
    caption: 'Marigold garlands along the Station Street wall',
    aspectRatio: '4 / 5',
  },
];
