export const BUSINESS_INFO = {
  name: 'Candies',
  fullName: 'Candies at Bandra Reclamation',
  neighborhood: 'Bandra Reclamation',
  city: 'Bandra West, Mumbai',
  addressLine1: 'ONGC COMPLEX, BANDRA RECLAMATION',
  addressLine2: 'NEAR LILAVATI HOSPITAL, BANDRA WEST',
  fullAddress:
    'Near Lilavati Hospital, ONGC Complex, Bandra Reclamation, Bandra West, Mumbai 400050',
  mapsUrl: 'https://share.google/mwSzBrnqNGylHDZc6',
  instagramUrl: 'https://www.instagram.com/candiescafe/?hl=en',
  instagramHandle: '@candiescafe',
  zomatoUrl: 'https://www.zomato.com/mumbai/candies-reclamation-bandra-west',
  swiggyDineoutUrl: 'https://www.swiggy.com/restaurants/mumbai/bandra-west/candies-21502/dineout',
  phoneDisplay: '+91 22 2642 3512',
  phoneHref: 'tel:+912226423512',
  email: 'marketing@candiescafe.in',
  rating: 4.2,
  reviewCount: '3,587',
  priceRange: '₹200–800',
  hoursSummary: 'Opens 8:30 AM · Closes 10:00 PM',
  hoursSchedule: [
    { days: 'TUE – THU · SUN', hours: '8:30 AM – 10:00 PM', closed: false },
    { days: 'MONDAY', hours: 'CLOSED', closed: true },
    { days: 'FRI – SAT', hours: '8:30 AM – 10:30 PM', closed: false },
  ],
};

export const FIND_US_PLATFORMS = [
  {
    id: 'zomato',
    name: 'Zomato',
    purpose: 'For Order',
    ctaLabel: 'Order on Zomato',
    description:
      'Order fresh sandwiches, mushroom quiche, macaroni salad, and decorated cupcakes straight to your door.',
    href: 'https://www.zomato.com/mumbai/candies-reclamation-bandra-west',
    accentColor: '#E23744',
  },
  {
    id: 'swiggy',
    name: 'Swiggy',
    purpose: 'For Reservation',
    ctaLabel: 'Reserve on Swiggy Dineout',
    description:
      'Book your table at Candies Bandra Reclamation ahead of time through Swiggy Dineout.',
    href: 'https://www.swiggy.com/restaurants/mumbai/bandra-west/candies-21502/dineout',
    accentColor: '#FC8019',
  },
];

export const MONTHLY_SPECIAL = {
  eyebrow: 'Bake of the month',
  title: 'SPINACH & MUSHROOM QUICHE',
  lead: 'A Bandra Reclamation counter legend —',
  body: 'FLAKY GOLDEN BUTTER PASTRY FILLED WITH GARLIC-SAUTÉED MUSHROOMS, TENDER SPINACH, AND A VELVETY HERB CUSTARD. BAKED FRESH EVERY MORNING AND BEST PAIRED WITH A CHILLED MACARONI SALAD.',
  price: 200,
  priceLabel: '₹ 200',
};

export const MENU_CATEGORIES = [
  { id: 'sandwiches', title: 'Sandwiches & Croissants', shortLabel: 'Sandwiches', column: 'left', iconType: 'sandwich' },
  { id: 'warm-bites', title: 'Warm Bites & Mini Meals', shortLabel: 'Warm Bites', column: 'left', iconType: 'plate' },
  { id: 'cupcakes-pastries', title: 'Cupcakes & Pastries', shortLabel: 'Cupcakes & Pastries', column: 'right', iconType: 'cupcake' },
  { id: 'quiches-salads', title: 'Quiches, Puffs & Salads', shortLabel: 'Quiches & Salads', column: 'right', iconType: 'quiche' },
  { id: 'drinks', title: 'Coffee & Coolers', shortLabel: 'Drinks', column: 'right', iconType: 'drink' },
];

export const MENU_ITEMS = [
  // Sandwiches & Croissants
  { id: 'sw-1', name: 'CHICKEN JUNGLI SANDWICH (2 PC)', price: 100, priceLabel: '₹ 100', category: 'sandwiches', popular: true },
  { id: 'sw-2', name: 'AMERICAN CLUB SANDWICH', price: 100, priceLabel: '₹ 100', category: 'sandwiches', popular: true },
  { id: 'sw-3', name: 'ROAST CHICKEN SANDWICH (2 PC)', price: 100, priceLabel: '₹ 100', category: 'sandwiches' },
  { id: 'sw-4', name: 'RUSSIAN SALAD SANDWICH', price: 50, priceLabel: '₹ 50', category: 'sandwiches', veg: true },
  { id: 'sw-5', name: 'CHEESE & TOMATO SANDWICH', price: 50, priceLabel: '₹ 50', category: 'sandwiches', veg: true },
  { id: 'sw-6', name: 'CHICKEN SALAD MULTIGRAIN', price: 100, priceLabel: '₹ 100', category: 'sandwiches' },
  { id: 'sw-7', name: 'EGG SALAD SANDWICH (2 PC)', price: 100, priceLabel: '₹ 100', category: 'sandwiches' },
  { id: 'sw-8', name: 'CHICKEN CLUB CROISSANT', price: 200, priceLabel: '₹ 200', category: 'sandwiches', popular: true },
  { id: 'sw-9', name: 'PANEER TIKKA CROISSANT', price: 200, priceLabel: '₹ 200', category: 'sandwiches', veg: true },
  { id: 'sw-10', name: 'CREAM CHEESE CROISSANT', price: 200, priceLabel: '₹ 200', category: 'sandwiches', veg: true },

  // Warm Bites & Mini Meals
  { id: 'wb-1', name: 'CHICKEN LASAGNA WITH BREAD', price: 350, priceLabel: '₹ 350', category: 'warm-bites', popular: true },
  { id: 'wb-2', name: 'MACARONI & VEG BAKE', price: 350, priceLabel: '₹ 350', category: 'warm-bites', veg: true },
  { id: 'wb-3', name: 'MAC & CHEESE', price: 200, priceLabel: '₹ 200', category: 'warm-bites', veg: true },
  { id: 'wb-4', name: 'CHICKEN STEAK IN MUSHROOM SAUCE', price: 300, priceLabel: '₹ 300', category: 'warm-bites' },
  { id: 'wb-5', name: 'BURMESE KHOW SUEY', price: 300, priceLabel: '₹ 300', category: 'warm-bites' },
  { id: 'wb-6', name: 'BUTTER CHICKEN ROTI', price: 200, priceLabel: '₹ 200', category: 'warm-bites', popular: true },
  { id: 'wb-7', name: 'PANEER TIKKA ROLL', price: 200, priceLabel: '₹ 200', category: 'warm-bites', veg: true },
  { id: 'wb-8', name: 'CRISPY CHICKEN BURGER', price: 200, priceLabel: '₹ 200', category: 'warm-bites' },
  { id: 'wb-9', name: 'HUMMUS & HOUSE LAVASH', price: 200, priceLabel: '₹ 200', category: 'warm-bites', veg: true },

  // Cupcakes & Pastries
  { id: 'cp-1', name: 'DECORATED CHARACTER CUPCAKE', price: 80, priceLabel: '₹ 80', category: 'cupcakes-pastries', veg: true, popular: true },
  { id: 'cp-2', name: 'RED VELVET CUPCAKE', price: 70, priceLabel: '₹ 70', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-3', name: 'CHOCOLATE FUDGE CUPCAKE', price: 70, priceLabel: '₹ 70', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-4', name: 'STRAWBERRY PETIT FOUR (3 PC)', price: 60, priceLabel: '₹ 60', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-5', name: 'PASTEIS DE NATA', price: 100, priceLabel: '₹ 100', category: 'cupcakes-pastries', popular: true },
  { id: 'cp-6', name: 'STRAWBERRY CREAM CHEESE ROLL', price: 180, priceLabel: '₹ 180', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-7', name: 'BASQUE BURNT CHEESECAKE', price: 250, priceLabel: '₹ 250', category: 'cupcakes-pastries', popular: true },
  { id: 'cp-8', name: 'RUSSIAN HONEY CAKE WEDGE', price: 250, priceLabel: '₹ 250', category: 'cupcakes-pastries' },
  { id: 'cp-9', name: 'TIRAMISU', price: 300, priceLabel: '₹ 300', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-10', name: 'FRENCH CHANTILLY CHOCOLATE ECLAIR', price: 200, priceLabel: '₹ 200', category: 'cupcakes-pastries' },
  { id: 'cp-11', name: 'STICKY CHOCOLATE BROWNIE', price: 100, priceLabel: '₹ 100', category: 'cupcakes-pastries', veg: true },
  { id: 'cp-12', name: 'SERRA DURA', price: 300, priceLabel: '₹ 300', category: 'cupcakes-pastries', veg: true },

  // Quiches, Puffs & Salads
  { id: 'qs-1', name: 'CHICKEN & MUSHROOM QUICHE WEDGE', price: 200, priceLabel: '₹ 200', category: 'quiches-salads', popular: true },
  { id: 'qs-2', name: 'SPINACH & MUSHROOM QUICHE (LARGE)', price: 80, priceLabel: '₹ 80', category: 'quiches-salads', veg: true, popular: true },
  { id: 'qs-3', name: 'MACARONI SALAD (BIG BOWL)', price: 100, priceLabel: '₹ 100', category: 'quiches-salads', veg: true, popular: true },
  { id: 'qs-4', name: 'CHICKEN PUFF', price: 80, priceLabel: '₹ 80', category: 'quiches-salads' },
  { id: 'qs-5', name: 'MUTTON PUFF', price: 80, priceLabel: '₹ 80', category: 'quiches-salads' },
  { id: 'qs-6', name: 'PANEER MAKHANI PUFF', price: 80, priceLabel: '₹ 80', category: 'quiches-salads', veg: true },
  { id: 'qs-7', name: 'POTATO CHOP (CHICKEN / VEG)', price: 60, priceLabel: '₹ 60', category: 'quiches-salads' },
  { id: 'qs-8', name: 'MIDDLE EASTERN FATTOUSH SALAD', price: 150, priceLabel: '₹ 150', category: 'quiches-salads', veg: true },
  { id: 'qs-9', name: 'THAI PAPAYA SALAD', price: 100, priceLabel: '₹ 100', category: 'quiches-salads', veg: true },

  // Coffee & Coolers
  { id: 'dr-1', name: 'CLASSIC COLD COFFEE', price: 250, priceLabel: '₹ 250', category: 'drinks', veg: true, popular: true },
  { id: 'dr-2', name: 'CARAMEL POPCORN MILKSHAKE', price: 250, priceLabel: '₹ 250', category: 'drinks', veg: true },
  { id: 'dr-3', name: 'LEMONGRASS COOLER', price: 200, priceLabel: '₹ 200', category: 'drinks', veg: true },
  { id: 'dr-4', name: 'ICED TEA (PEACH / LEMON)', price: 200, priceLabel: '₹ 200', category: 'drinks', veg: true },
  { id: 'dr-5', name: 'BOMBAY BLUE', price: 200, priceLabel: '₹ 200', category: 'drinks', veg: true },
  { id: 'dr-6', name: 'HOT CHOCOLATE', price: 150, priceLabel: '₹ 150', category: 'drinks', veg: true },
  { id: 'dr-7', name: 'MASALA CHAI', price: 100, priceLabel: '₹ 100', category: 'drinks', veg: true },
  { id: 'dr-8', name: 'FRESH LIME SODA', price: 150, priceLabel: '₹ 150', category: 'drinks', veg: true },
];

export const ABOUT_PHOTOS = [
  {
    id: 'about-bakery-counter',
    src: 'assets/images/cafe/bakery-counter.jpg',
    alt: 'Candies at Bandra Reclamation glass bakery counter with the red Candies script sign',
    title: 'The Red-Sign Bakery Counter',
    subtitle: 'Self-Service Line · Since Morning 8:30 AM',
    description:
      'Tiered glass showcases stocked fresh each morning beneath the iconic red Candies script awning at Bandra Reclamation.',
  },
  {
    id: 'about-character-cupcakes',
    src: 'assets/images/cafe/decorated-cupcakes.jpg',
    alt: 'Colorful hand-decorated character cupcakes at Candies Bandra Reclamation',
    title: 'Character Cupcakes',
    subtitle: 'Signature Bakery Bakes · Bandra West',
    description:
      'Playful hand-frosted sharks, owls, penguins, and colourful buttercream toppers that Bandra regulars line up for every day.',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'g-1',
    src: 'assets/images/cafe/decorated-cupcakes.jpg',
    alt: 'Colorful hand-decorated character cupcakes on display at Candies Bandra Reclamation',
    caption: 'Playful Frosted Cupcakes',
    tilt: -3.5,
  },
  {
    id: 'g-2',
    src: 'assets/images/cafe/garden-walkway.jpg',
    alt: 'Sun-dappled leafy courtyard walkway with hanging planters at Candies Bandra',
    caption: 'Breezy Bandra Courtyards',
    tilt: 3,
  },
  {
    id: 'g-3',
    src: 'assets/images/cafe/petit-fours.jpg',
    alt: 'Strawberry petit fours and Swiss cream rolls at the bakery counter',
    caption: 'Morning Bakery Cases',
    tilt: -2.5,
  },
  {
    id: 'g-4',
    src: 'assets/images/cafe/moroccan-lamps.jpg',
    alt: 'Eclectic cafe dining room lit by colorful stained-glass Moroccan lanterns',
    caption: 'Warm Lantern Corners',
    tilt: 3.5,
  },
  {
    id: 'g-5',
    src: 'assets/images/cafe/reclamation-exterior.jpg',
    alt: 'Candies at Bandra Reclamation entrance framed by lush green plants and planters',
    caption: 'Leafy Reclamation Entrance',
    tilt: -3,
  },
  {
    id: 'g-6',
    src: 'assets/images/cafe/jazz-counter.jpg',
    alt: 'Jazz mural wall and glass dessert display with iconic red Candies script sign',
    caption: 'Self-Service Counter Buzz',
    tilt: 2.5,
  },
];

export const GUEST_REVIEWS = [
  {
    id: 'rev-1',
    author: 'RHEA FERNANDES',
    rating: 5,
    text: 'THE MUSHROOM QUICHE AND MACARONI SALAD TASTE JUST LIKE MY COLLEGE DAYS IN BANDRA. YOU CAN WALK IN AT 9 AM FOR A CHICKEN JUNGLI SANDWICH AND STILL LEAVE WITH A BOX OF CHARACTER CUPCAKES.',
    context: 'Google Review · Bandra Reclamation',
  },
  {
    id: 'rev-2',
    author: 'KABIR MALHOTRA',
    rating: 5,
    text: 'WHERE ELSE IN MUMBAI CAN THREE FRIENDS EAT SANDWICHES, PUFFS, COLD COFFEE, AND TWO CHEESECAKES UNDER ₹1,200? THE SHADED PLANTERS AND OPEN TERRACE SEATING MAKE IT IMPOSSIBLE TO LEAVE IN UNDER AN HOUR.',
    context: 'Google Review · Local Guide',
  },
  {
    id: 'rev-3',
    author: 'ANANYA DESHMUKH',
    rating: 5,
    text: 'THE COLORFUL SHARK AND BIRD CUPCAKES AT THE COUNTER ALWAYS STEAL THE SHOW! SUPER FRIENDLY SELF-SERVICE VIBE RIGHT NEAR LILAVATI HOSPITAL — MY GO-TO SPOT FOR RAINY MUMBAI AFTERNOONS.',
    context: 'Google Review · Bandra West',
  },
  {
    id: 'rev-4',
    author: 'FARHAN MERCHANT',
    rating: 4,
    text: 'NOSTALGIC BOHEMIAN CHARM THAT NEVER FEELS STAGED. GRAB A BUTTER CHICKEN ROTI, A SLICE OF RUSSIAN HONEY CAKE, AND SIT UNDER THE LANTERNS. PRO TIP: COME BEFORE 8 PM FOR THE FULL PASTRY SPREAD.',
    context: 'Google Review · Local Guide',
  },
  {
    id: 'rev-5',
    author: 'MEERA NAIR',
    rating: 5,
    text: 'THE GLASS COUNTER IS PURE JOY — STRAWBERRY PETIT FOURS, WARM CHICKEN PUFFS, PASTEIS DE NATA, AND CREAMY COLD COFFEE. EASILY BANDRA RECLAMATION’S MOST LOVED NEIGHBOURHOOD HANGOUT.',
    context: 'Google Review · Mumbai',
  },
];

export const MASONRY_GALLERY_ITEMS = [
  {
    id: 'mg-1',
    src: 'assets/images/cafe/decorated-cupcakes.jpg',
    alt: 'Colorful hand-decorated character cupcakes at Candies Bandra Reclamation',
    title: 'Character Cupcakes',
    subtitle: 'Signature Food · Bakery Case',
    category: 'food',
    aspectClass: 'aspect-3-4',
  },
  {
    id: 'mg-2',
    src: 'assets/images/cafe/reclamation-exterior.jpg',
    alt: 'Candies Bandra Reclamation storefront framed by lush green planters at ONGC Complex',
    title: 'Planter-Lined Entrance',
    subtitle: 'Terrace Views · ONGC Complex',
    category: 'terrace',
    aspectClass: 'aspect-4-3',
  },
  {
    id: 'mg-3',
    src: 'assets/images/cafe/moroccan-lamps.jpg',
    alt: 'Bohemian cafe interior illuminated by colorful stained-glass Moroccan lamps',
    title: 'Stained-Glass Lantern Room',
    subtitle: 'Cafe Interior · Eclectic Seating',
    category: 'interior',
    aspectClass: 'aspect-4-3',
  },
  {
    id: 'mg-4',
    src: 'assets/images/cafe/petit-fours.jpg',
    alt: 'Strawberry petit fours and cream-filled Swiss rolls at the pastry counter',
    title: 'Petit Fours & Cream Rolls',
    subtitle: 'Signature Food · Fresh Morning Tray',
    category: 'food',
    aspectClass: 'aspect-3-4',
  },
  {
    id: 'mg-5',
    src: 'assets/images/cafe/terrace-seating.jpg',
    alt: 'Chicken steak in mushroom sauce with fries, buttered buns, and Thai papaya salad on a green Candies tray',
    title: 'Steak, Buns & Papaya Salad',
    subtitle: 'Signature Food · Classic Green Tray',
    category: 'food',
    aspectClass: 'aspect-4-3',
  },
  {
    id: 'mg-6',
    src: 'assets/images/cafe/bakery-counter.jpg',
    alt: 'Self-service glass bakery counter beneath the red Candies script sign',
    title: 'The Red-Sign Bakery Counter',
    subtitle: 'Cafe Interior · Self-Service Line',
    category: 'interior',
    aspectClass: 'aspect-4-3',
  },
  {
    id: 'mg-7',
    src: 'assets/images/cafe/garden-walkway.jpg',
    alt: 'Sun-dappled leafy courtyard walkway with hanging planters and vintage benches',
    title: 'Leafy Courtyard Walkway',
    subtitle: 'Terrace Views · Hanging Ferns',
    category: 'terrace',
    aspectClass: 'aspect-4-5',
  },
  {
    id: 'mg-8',
    src: 'assets/images/cafe/pastry-display.jpg',
    alt: 'Tiered glass pastry showcase stocked with tarts, puffs, quiches, and brownies',
    title: 'Tarts, Puffs & Savouries',
    subtitle: 'Signature Food · Baked Daily',
    category: 'food',
    aspectClass: 'aspect-4-3',
  },
  {
    id: 'mg-9',
    src: 'assets/images/cafe/jazz-counter.jpg',
    alt: 'Jazz mural wall above the busy dessert display counter at Candies',
    title: 'Jazz Wall & Dessert Bar',
    subtitle: 'Cafe Interior · Bandra Soul',
    category: 'interior',
    aspectClass: 'aspect-4-5',
  },
  {
    id: 'mg-10',
    src: 'assets/images/cafe/plated-meal.jpg',
    alt: 'Eclectic cafe dining room with stained-glass lanterns, fairy lights, and vintage bistro tables',
    title: 'Vintage Dining Nooks',
    subtitle: 'Cafe Interior · Fairy Lights & Lanterns',
    category: 'interior',
    aspectClass: 'aspect-3-4',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'assets/images/cafe/decorated-cupcakes.jpg',
    alt: 'Fresh batch of colorful character cupcakes lined up at Candies Bandra',
    caption:
      'Morning frosting squad just landed at the Bandra Reclamation glass counter! Sharks, owls, and penguins ready from 8:30 AM. #CandiesBandra #BandraReclamation',
    likes: '2,418',
    comments: '86',
    timestamp: '2 DAYS AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'BAKERY',
  },
  {
    id: 'ig-2',
    image: 'assets/images/cafe/terrace-seating.jpg',
    alt: 'Chicken steak in mushroom sauce with soft buns and Thai papaya salad on a green Candies tray',
    caption:
      'Green tray classics: warm chicken steak in mushroom sauce, soft buttered buns, and chilled Thai papaya salad on our mosaic tables. #MumbaiCafes #CandiesCafe',
    likes: '1,894',
    comments: '52',
    timestamp: '5 DAYS AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'WARM BITES',
  },
  {
    id: 'ig-3',
    image: 'assets/images/cafe/petit-fours.jpg',
    alt: 'Strawberry glazed petit fours and cream rolls at the Candies bakery',
    caption:
      'Tiny bites of joy — strawberry petit fours and rolled cream sponges straight out of the kitchen before the evening rush hits. #BandraBakery',
    likes: '1,630',
    comments: '41',
    timestamp: '1 WEEK AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'SWEETS',
  },
  {
    id: 'ig-4',
    image: 'assets/images/cafe/moroccan-lamps.jpg',
    alt: 'Glowing Moroccan lanterns inside Candies Bandra seating room',
    caption:
      'When the sun dips over Bandra West and the stained-glass lanterns come alive. Grab a mushroom quiche and settle into your favourite corner. #BohemianMumbai',
    likes: '3,105',
    comments: '104',
    timestamp: '2 WEEKS AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'INTERIOR',
  },
  {
    id: 'ig-5',
    image: 'assets/images/cafe/bakery-counter.jpg',
    alt: 'Tiered glass display counter under the red Candies script sign',
    caption:
      'POV: You walked in for one Chicken Jungli sandwich and left with macaroni salad, two puffs, and a Basque burnt cheesecake. Every single time.',
    likes: '2,780',
    comments: '93',
    timestamp: '3 WEEKS AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'COUNTER',
  },
  {
    id: 'ig-6',
    image: 'assets/images/cafe/garden-walkway.jpg',
    alt: 'Lush green hanging plants lining the courtyard walkway at Candies',
    caption:
      'Green planters, dappled sunlight, and the quiet hum of Bandra mornings. Doors open Tue–Sun from 8:30 AM. See you at Candies!',
    likes: '2,190',
    comments: '67',
    timestamp: '1 MONTH AGO',
    permalink: 'https://www.instagram.com/candiescafe/?hl=en',
    tag: 'VIBES',
  },
];

export const LOADER_FOOD_IMAGES = [
  {
    id: 'lf-cupcake',
    src: 'assets/images/cafe/decorated-cupcakes.jpg',
    label: 'Decorated Cupcakes',
    ringColor: '#FC3845',
  },
  {
    id: 'lf-petit',
    src: 'assets/images/cafe/petit-fours.jpg',
    label: 'Strawberry Petit Fours',
    ringColor: '#E8D538',
  },
  {
    id: 'lf-plate',
    src: 'assets/images/cafe/terrace-seating.jpg',
    label: 'Warm Global Bites',
    ringColor: '#FF717B',
  },
  {
    id: 'lf-pastry',
    src: 'assets/images/cafe/pastry-display.jpg',
    label: 'Flaky Quiches & Puffs',
    ringColor: '#F2F2F2',
  },
  {
    id: 'lf-counter',
    src: 'assets/images/cafe/bakery-counter.jpg',
    label: 'Fresh Counter Bakes',
    ringColor: '#E8D538',
  },
];

export const GIFT_BOX_OPTIONS = [
  {
    id: 'cupcake-6',
    label: '6 Decorated Character Cupcakes',
    price: '₹ 450',
    desc: 'Assorted sharks, owls & chocolate fudge cupcakes boxed at Bandra Reclamation.',
  },
  {
    id: 'bakery-classic',
    label: 'Bandra Counter Gift Box',
    price: '₹ 750',
    desc: '2 Mushroom Quiches, 2 Chicken/Veg Puffs, 4 Petit Fours & 2 Sticky Brownies.',
  },
  {
    id: 'voucher-1000',
    label: 'Candies Terrace Treat Voucher',
    price: '₹ 1,000',
    desc: 'Redeemable at the Bandra Reclamation counter for coffee, sandwiches & desserts.',
  },
];
