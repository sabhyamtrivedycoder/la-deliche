export const RESTAURANT_INFO = {
  name: 'Lá Deliché',
  altName: 'La Deliche',
  tagline: 'Cafe, Multi-Cuisine Kitchen & Lounge',
  neighborhood: 'Rajendar Nagar, Sahibabad',
  city: 'Ghaziabad, Uttar Pradesh',
  address:
    'F-3/4, Plot No. 4, Archna Apartment, Naveen Park, Rajendar Nagar, Sahibabad, Ghaziabad, UP 201005',
  landmark: 'Near Major Mohit Sharma Rajendra Nagar Metro Station',
  hours: '11:00 AM - 11:00 PM',
  days: 'Open All Days',
  avgCost: 'INR 1,200 - 1,300 for two',
  rating: '4.4 / 5',
  capacity: '20 - 70 Guests (Private Gatherings & Soirees)',
  instagramHandle: '@la_deliche',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.3545%2C28.6748%2C77.3745%2C28.6888&layer=mapnik&marker=28.6818%2C77.3645',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=La+Deliche+Naveen+Park+Rajendar+Nagar+Sahibabad+Ghaziabad+201005',
};

export const CHAPTERS = [
  { id: 'arrival', code: '01', label: 'Home' },
  { id: 'signatures', code: '02', label: 'Signatures' },
  { id: 'menu', code: '03', label: 'Menu' },
  { id: 'lounge', code: '04', label: 'Lounge' },
  { id: 'visit', code: '05', label: 'Location' },
];

export const SIGNATURE_TRIAD = [
  {
    id: 'fire-pot-burger',
    tag: 'Signature Icon',
    title: 'Fire Pot Burger',
    subtitle: 'Char-kissed brioche, molten aged cheddar, smoky house glaze',
    price: 'INR 345',
    category: 'Signatures',
    image: './images/fire-pot-burger.jpg',
    notes: [
      'Served tableside with warm flame presentation',
      'Toasted artisanal brioche and caramelized crunch',
      'Signature house fire-herb emulsion',
    ],
  },
  {
    id: 'artisan-cheese-fondue',
    tag: 'Table Ritual',
    title: 'Artisanal Cheese Fondue',
    subtitle: 'Silky aged cheese cauldron, herb sourdough, roasted garlic',
    price: 'INR 595',
    category: 'Signatures',
    image: './images/cheese-fondue.jpg',
    notes: [
      'Kept bubbling at table temperature over warm burner',
      'Paired with toasted herb sourdough cubes and crisp crudites',
      'Cracked black pepper and nutmeg infusion',
    ],
  },
  {
    id: 'chocolate-fountain-burger',
    tag: 'Sweet Finale',
    title: 'Chocolate Fountain Burger',
    subtitle: 'Warm buttered brioche bathed in molten Belgian chocolate',
    price: 'INR 395',
    category: 'Beverages & Desserts',
    image: './images/chocolate-fountain-burger.jpg',
    notes: [
      'Rich dark-and-milk Belgian ganache pour at your table',
      'Toasted hazelnut praline and crisp wafer texture',
      'Crafted for sharing and evening dessert cravings',
    ],
  },
];

export const MENU_CATEGORIES = [
  'All',
  'Signatures',
  'Continental & Cafe',
  'Oriental & North Indian',
  'Beverages & Desserts',
];

export const MENU_ITEMS = [
  {
    id: 'm1',
    name: 'Fire Pot Burger',
    category: 'Signatures',
    price: 'INR 345',
    badge: 'Bestseller',
    description:
      'Gourmet toasted brioche layered with crisp spiced patty, molten cheese, caramelized onions, and warm tableside flame aroma.',
  },
  {
    id: 'm2',
    name: 'Artisanal Cheese Fondue',
    category: 'Signatures',
    price: 'INR 595',
    badge: 'House Ritual',
    description:
      'Velvety melted cheese blend served in a heated pot with herb-butter sourdough cubes, cherry tomatoes, and roasted baby potatoes.',
  },
  {
    id: 'm3',
    name: 'Chocolate Fountain Burger',
    category: 'Beverages & Desserts',
    price: 'INR 395',
    badge: 'Sweet Icon',
    description:
      'Warm caramelized brioche drenched in a cascading Belgian chocolate fountain pour with roasted hazelnut crumble.',
  },
  {
    id: 'm4',
    name: 'Truffle Cream Alfredo Penne',
    category: 'Continental & Cafe',
    price: 'INR 425',
    badge: 'Chef Pick',
    description:
      'Al dente penne tossed in roasted-garlic parmesan cream, sauteed wild mushrooms, olive drizzle, and toasted garlic bread.',
  },
  {
    id: 'm5',
    name: 'La Deliche Wood-Fired Farmhouse Pizza',
    category: 'Continental & Cafe',
    price: 'INR 465',
    badge: 'Thin Crust',
    description:
      'Hand-stretched crisp crust topped with San Marzano tomato coulis, charred bell peppers, olives, sweet corn, and fresh mozzarella.',
  },
  {
    id: 'm6',
    name: 'Classic Herb Caesar Salad',
    category: 'Continental & Cafe',
    price: 'INR 315',
    badge: 'Fresh',
    description:
      'Crisp romaine hearts, house garlic croutons, aged parmesan shavings, and creamy tangy dressing.',
  },
  {
    id: 'm7',
    name: 'Smoked Garlic Pull-Apart Bread',
    category: 'Continental & Cafe',
    price: 'INR 255',
    badge: 'Starter',
    description:
      'Oven-baked artisan loaf brushed with confit garlic butter, oregano, and three-cheese melt.',
  },
  {
    id: 'm8',
    name: 'Sizzling Oriental Chilli Bowl',
    category: 'Oriental & North Indian',
    price: 'INR 385',
    badge: 'Wok Tossed',
    description:
      'Aromatic fried rice or hakka noodles paired with wok-tossed crispy cottage cheese in spicy burnt-garlic Manchurian glaze.',
  },
  {
    id: 'm9',
    name: 'Velvet Makhani Paneer & Butter Naan',
    category: 'Oriental & North Indian',
    price: 'INR 445',
    badge: 'North Indian',
    description:
      'Slow-simmered smoked tomato-cashew makhani gravy with char-grilled paneer cubes and flaky tandoori butter naan.',
  },
  {
    id: 'm10',
    name: 'Crispy Lotus Stem & Honey Chilli',
    category: 'Oriental & North Indian',
    price: 'INR 325',
    badge: 'Crisp',
    description:
      'Paper-thin flash-fried lotus stem glazed with toasted sesame, spring scallions, and mild wildflower honey chilli.',
  },
  {
    id: 'm11',
    name: 'Roasted Hazelnut Cold Coffee',
    category: 'Beverages & Desserts',
    price: 'INR 225',
    badge: 'Cafe Craft',
    description:
      'Double-shot espresso whipped with chilled cream, roasted Piedmont hazelnut syrup, and cocoa dust.',
  },
  {
    id: 'm12',
    name: 'Belgian Dark Choco Thick Shake',
    category: 'Beverages & Desserts',
    price: 'INR 265',
    badge: 'Indulgent',
    description:
      'Slow-churned cocoa gelato blended with dark chocolate ribbons and whipped vanilla chantilly.',
  },
];

export const LOUNGE_HIGHLIGHTS = [
  {
    metric: '20 - 70',
    label: 'Intimate Guest Capacity',
    detail: 'Tailored seating layouts for birthdays, kitty parties, and curated family evenings.',
  },
  {
    metric: '11 AM - 11 PM',
    label: 'All-Day Cafe to Dinner',
    detail: 'Morning espresso & shakes transitioning into candlelit dinner & fondue nights.',
  },
  {
    metric: '4.4 / 5',
    label: 'Guest Sentiment',
    detail: 'Celebrated across Ghaziabad listings for bright cozy decor and warm hospitality.',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'g1',
    title: 'Fire Pot Burger',
    category: 'Dishes',
    src: './images/fire-pot-burger.jpg',
    caption: 'Toasted brioche burger served tableside in a warm cast-iron fire pot.',
  },
  {
    id: 'g2',
    title: 'Artisanal Cheese Fondue',
    category: 'Dishes',
    src: './images/cheese-fondue.jpg',
    caption: 'Bubbling melted Swiss cheese cauldron paired with herb sourdough and rosemary.',
  },
  {
    id: 'g3',
    title: 'Chocolate Fountain Burger',
    category: 'Dishes',
    src: './images/chocolate-fountain-burger.jpg',
    caption: 'Warm brioche drenched in glossy Belgian ganache and roasted hazelnuts.',
  },
  {
    id: 'g4',
    title: 'Lá Deliché Bistro Interior',
    category: 'Ambiance',
    src: './images/lounge-interior.jpg',
    caption: 'Sunlit curved booths, marble cafe tables, greenery, and brass pendants.',
  },
];

export const PUBLIC_MEDIA_LINKS = [
  {
    platform: 'Magicpin Photo Gallery',
    count: '44+ Photos',
    note: '31 restaurant/customer photos and 13 menu images from Rajendar Nagar.',
    url: 'https://magicpin.in/Ghaziabad/Rajendar-Nagar/Restaurant/La-Deliche/store/158278b/photos',
  },
  {
    platform: 'Zomato Menu & Gallery',
    count: 'Menu & Reviews',
    note: 'Food, beverage menu images, and customer review gallery.',
    url: 'https://www.zomato.com/ncr/la-deliche-3-rajendar-nagar-ghaziabad/menu',
  },
  {
    platform: 'Restaurant Guru Photos',
    count: '23+ Photos',
    note: 'Curated food plating and interior snapshots.',
    url: 'https://restaurant-guru.in/La-Deliche-Ghaziabad',
  },
  {
    platform: 'VenueLook Event Spaces',
    count: 'Venue Showcase',
    note: 'Birthday, kitty party, and private dining setups in Sahibabad.',
    url: 'https://www.venuelook.com/ghaziabad/venue/la-deliche-in-sahibabad-28935',
  },
];

export const VIDEO_REELS = [
  {
    id: 'v1',
    title: 'Official Instagram Profile (@la_deliche)',
    creator: '@la_deliche',
    platform: 'Instagram',
    description:
      'Daily cafe reels, Fire Pot Burger pours, cheese pulls, and evening lounge moments.',
    url: 'https://www.instagram.com/la_deliche/',
  },
  {
    id: 'v2',
    title: 'Rajendar Nagar Dining Visit Reel',
    creator: '@satyam_foodaholic',
    platform: 'Pictame / Reel Index',
    description:
      'Creator visit reel highlighting Lá Deliché dishes and atmosphere in Rajendra Nagar, Ghaziabad.',
    url: 'https://pictame.com/en/discover/hashtag/restaurants-neare',
  },
  {
    id: 'v3',
    title: 'Tagged Reels & Guest Stories',
    creator: 'Community Highlights',
    platform: 'Instagram Search',
    description:
      'Explore tagged videos, birthday setups, and customer reels from Lá Deliché Ghaziabad.',
    url: 'https://www.instagram.com/explore/search/keyword/?q=La%20Deliche%20Ghaziabad',
  },
];
