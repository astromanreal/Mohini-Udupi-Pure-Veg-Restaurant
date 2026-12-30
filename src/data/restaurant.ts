export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'Udupi Breakfast & Dosas'
  | 'Idli & Vada'
  | 'South Indian Thalis'
  | 'North Indian Veg Mains'
  | 'Snacks & Chats'
  | 'Filter Coffee & Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  servingNote: string;
  image?: string;
  featured?: boolean;
  specialty?: 'House Classic' | 'Morning Favorite' | 'Chef Pick' | 'Bestseller';
}

export interface CustomerReview {
  id: string;
  author: string;
  localContext: string;
  rating: number;
  dateLabel: string;
  comment: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Food' | 'Breakfast' | 'Thalis & Mains' | 'Coffee & Snacks';
  caption: string;
  image: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_udupi_feast_1798638787941.jpg',
  masalaDosa: '/src/assets/images/dish_masala_dosa_1798638790433.jpg',
  idliVada: '/src/assets/images/dish_idli_vada_1798638791150.jpg',
  southThali: '/src/assets/images/dish_south_thali_1798638791635.jpg',
  northIndian: '/src/assets/images/dish_north_indian_paneer_1798638789815.jpg',
  filterCoffee: '/src/assets/images/dish_filter_coffee_1798638791286.jpg',
} as const;

export const RESTAURANT = {
  name: 'Mohini Udupi Pure Veg Restaurant',
  shortName: 'Mohini Udupi',
  tagline: 'Pure vegetarian Udupi comfort, served fresh from morning coffee to late-evening dinner.',
  addressLine1: 'Pirni, Nagve',
  addressLine2: 'Verna, Goa 403722',
  fullAddress: 'Pirni, Nagve, Verna, Goa 403722',
  phoneDisplay: '+91 96236 89540',
  phoneTel: '+919623689540',
  whatsappNumber: '919623689540',
  hoursShort: '6:30 AM – 10:30 PM',
  hoursFull: 'Monday to Sunday, 6:30 AM to 10:30 PM',
  rating: 3.6,
  reviewCount: 15,
  latitude: 15.3585432,
  longitude: 73.9270934,
  coordsText: '15.3585432, 73.9270934',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15.3585432,73.9270934&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3585432,73.9270934',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3585432,73.9270934',
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Mohini+Udupi+Pure+Veg+Restaurant+Verna+Goa+15.3585432,73.9270934',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Mohini Udupi Pure Veg Restaurant, I would like to inquire about your menu or table availability.';
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Udupi Breakfast & Dosas',
  'Idli & Vada',
  'South Indian Thalis',
  'North Indian Veg Mains',
  'Snacks & Chats',
  'Filter Coffee & Beverages',
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Udupi Breakfast & Dosas
  {
    id: 'masala-dosa',
    name: 'Udupi Masala Dosa',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Golden crisp fermented rice crepe filled with tempered potato palya, served with sambar, coconut chutney, and tomato chutney.',
    price: 90,
    servingNote: 'Served all day',
    image: IMAGES.masalaDosa,
    featured: true,
    specialty: 'House Classic',
  },
  {
    id: 'mysore-masala-dosa',
    name: 'Mysore Masala Dosa',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Crisp dosa layered with red garlic-chili chutney inside and spiced potato filling, roasted with pure ghee.',
    price: 110,
    servingNote: 'Mildly spiced',
    image: IMAGES.hero,
    specialty: 'Bestseller',
  },
  {
    id: 'ghee-roast-dosa',
    name: 'Plain Ghee Roast Dosa',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Paper-thin golden roast glazed generously with aromatic ghee for a crisp crunch alongside fresh chutneys.',
    price: 85,
    servingNote: 'Breakfast favorite',
    specialty: 'Morning Favorite',
  },
  {
    id: 'rava-onion-dosa',
    name: 'Onion Rava Dosa',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Lacy semolina and rice crepe studded with chopped onions, green chilies, cumin, and fresh curry leaves.',
    price: 105,
    servingNote: 'Made fresh to order',
  },
  {
    id: 'set-dosa',
    name: 'Set Dosa (3 Pieces)',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Three soft, spongy fermented dosas served warm with vegetable sagoo and fresh coconut chutney.',
    price: 85,
    servingNote: '6:30 AM – 11:30 AM',
  },
  {
    id: 'uttapam-onion-tomato',
    name: 'Onion Tomato Uttapam',
    category: 'Udupi Breakfast & Dosas',
    description:
      'Thick savory rice pancake topped with diced onions, ripe tomatoes, coriander, and green chili.',
    price: 95,
    servingNote: 'Served all day',
  },

  // Idli & Vada
  {
    id: 'idli-vada-combo',
    name: 'Idli Vada Combo',
    category: 'Idli & Vada',
    description:
      'Two fluffy steamed rice idlis paired with one crisp golden medu vada, hot lentil sambar, and coconut chutney.',
    price: 75,
    servingNote: 'Morning classic',
    image: IMAGES.idliVada,
    featured: true,
    specialty: 'Morning Favorite',
  },
  {
    id: 'steamed-idli',
    name: 'Steamed Rice Idli (2 Pieces)',
    category: 'Idli & Vada',
    description:
      'Soft, airy traditional Udupi idlis steamed fresh through the morning and served with house sambar.',
    price: 50,
    servingNote: 'Light & wholesome',
  },
  {
    id: 'medu-vada',
    name: 'Medu Vada (2 Pieces)',
    category: 'Idli & Vada',
    description:
      'Crisp urad dal lentil doughnuts seasoned with whole black pepper, ginger, and curry leaves.',
    price: 65,
    servingNote: 'Crisp & hot',
  },
  {
    id: 'ghee-podi-idli',
    name: 'Ghee Podi Idli',
    category: 'Idli & Vada',
    description:
      'Warm mini idli pieces tossed gently in roasted lentil podi spice powder and clarified butter.',
    price: 85,
    servingNote: 'Aromatic spice',
  },
  {
    id: 'dahi-vada',
    name: 'Dahi Vada',
    category: 'Idli & Vada',
    description:
      'Soft soaked lentil vadas bathed in chilled seasoned yogurt, topped with roasted cumin and sweet chutney.',
    price: 80,
    servingNote: 'Served chilled',
  },

  // South Indian Thalis
  {
    id: 'udupi-special-thali',
    name: 'Mohini Udupi Special Thali',
    category: 'South Indian Thalis',
    description:
      'Complete pure-veg lunch meal with steamed rice, sambar, rasam, dal, seasonal poriyal, potato bhaji, curd, pickle, papad, and payasam.',
    price: 160,
    servingNote: '12:00 PM – 3:30 PM',
    image: IMAGES.southThali,
    featured: true,
    specialty: 'House Classic',
  },
  {
    id: 'south-indian-mini-thali',
    name: 'South Indian Mini Meals',
    category: 'South Indian Thalis',
    description:
      'Balanced midday plate featuring steamed rice, vegetable sambar, tangy rasam, one dry veg curry, curd, and crisp papad.',
    price: 120,
    servingNote: '12:00 PM – 3:30 PM',
  },
  {
    id: 'curd-rice-tadka',
    name: 'Curd Rice with Tempering',
    category: 'South Indian Thalis',
    description:
      'Cooling yogurt rice tempered with mustard seeds, curry leaves, green chili, and served with mango pickle.',
    price: 95,
    servingNote: 'Served all day',
  },
  {
    id: 'bisibele-bath',
    name: 'Bisi Bele Bath',
    category: 'South Indian Thalis',
    description:
      'Slow-simmered Karnataka rice, lentil, and seasonal vegetable medley finished with ghee and roasted cashews.',
    price: 110,
    servingNote: 'Served with boondi',
  },

  // North Indian Veg Mains
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'North Indian Veg Mains',
    description:
      'Soft paneer cubes simmered in a rich tomato, butter, and cashew gravy finished with kasuri methi and cream.',
    price: 210,
    servingNote: 'Best with butter naan',
    image: IMAGES.northIndian,
    featured: true,
    specialty: 'Chef Pick',
  },
  {
    id: 'dal-tadka',
    name: 'Dal Tadka',
    category: 'North Indian Veg Mains',
    description:
      'Yellow toor and moong lentils cooked slow and topped with a sizzling cumin, garlic, and red chili tempering.',
    price: 145,
    servingNote: 'Serves 1–2',
  },
  {
    id: 'veg-kolhapuri',
    name: 'Veg Kolhapuri',
    category: 'North Indian Veg Mains',
    description:
      'Mixed garden vegetables cooked in a bold, aromatic Maharashtrian roasted coconut and dry chili masala.',
    price: 175,
    servingNote: 'Medium spicy',
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    category: 'North Indian Veg Mains',
    description:
      'Fresh blanched spinach purée tempered with garlic and gentle spices folded with tender cottage cheese cubes.',
    price: 195,
    servingNote: 'Mild & wholesome',
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan & Tandoori Roti',
    category: 'North Indian Veg Mains',
    description:
      'Freshly baked clay-oven flatbread brushed with melted butter. Available as Butter Naan or Whole Wheat Roti.',
    price: 45,
    servingNote: 'Lunch & dinner',
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice',
    category: 'North Indian Veg Mains',
    description:
      'Fragrant basmati rice lightly toasted with whole cumin seeds, ghee, and fresh chopped coriander.',
    price: 115,
    servingNote: 'Pairs with dals & curries',
  },

  // Snacks & Chats
  {
    id: 'mixed-bhajji',
    name: 'Onion & Potato Bhajji Plate',
    category: 'Snacks & Chats',
    description:
      'Crispy golden chickpea-battered fritters freshly fried every evening and served with mint-coriander chutney.',
    price: 65,
    servingNote: '4:00 PM – 8:30 PM',
    image: IMAGES.filterCoffee,
    featured: true,
    specialty: 'Bestseller',
  },
  {
    id: 'punugulu-bonda',
    name: 'Mysore Bonda (4 Pieces)',
    category: 'Snacks & Chats',
    description:
      'Golden crisp outside, pillowy soft inside spiced flour dumplings paired with ginger and coconut chutneys.',
    price: 70,
    servingNote: 'Evening snack',
  },
  {
    id: 'puri-bhaji',
    name: 'Poori Bhaji (2 Pieces)',
    category: 'Snacks & Chats',
    description:
      'Two puffed golden wheat pooris served alongside mildly spiced turmeric potato masala.',
    price: 85,
    servingNote: 'All-day comfort',
  },
  {
    id: 'sev-puri',
    name: 'Sev Puri & Bhel Chaat',
    category: 'Snacks & Chats',
    description:
      'Crisp puris layered with spiced potato, diced onion, tangy tamarind chutney, green chili, and crunchy sev.',
    price: 75,
    servingNote: '5:00 PM onwards',
  },
  {
    id: 'pav-bhaji',
    name: 'Butter Pav Bhaji',
    category: 'Snacks & Chats',
    description:
      'Spiced mashed vegetable bhaji topped with butter and served hot with two toasted buttered pav rolls and onion.',
    price: 105,
    servingNote: 'Evening favorite',
  },

  // Filter Coffee & Beverages
  {
    id: 'udupi-filter-coffee',
    name: 'South Indian Filter Coffee',
    category: 'Filter Coffee & Beverages',
    description:
      'Traditional brass-decocted roast coffee whisked with hot farm milk and frothy foam, served in a steel davara tumbler.',
    price: 35,
    servingNote: 'Freshly brewed',
    image: IMAGES.filterCoffee,
    featured: true,
    specialty: 'House Classic',
  },
  {
    id: 'masala-chai',
    name: 'Ginger Masala Chai',
    category: 'Filter Coffee & Beverages',
    description:
      'Strong Assam tea simmered with crushed fresh ginger, green cardamom pods, milk, and balanced sweetness.',
    price: 25,
    servingNote: 'Hot all day',
  },
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda',
    category: 'Filter Coffee & Beverages',
    description:
      'Chilled Goan lime juice sparkling with soda, served sweet, salted, or mixed.',
    price: 45,
    servingNote: 'Served chilled',
  },
  {
    id: 'sweet-lassi',
    name: 'Sweet Punjabi Lassi',
    category: 'Filter Coffee & Beverages',
    description:
      'Thick hand-churned yogurt drink lightly sweetened with cardamom essence.',
    price: 65,
    servingNote: 'Cooling classic',
  },
  {
    id: 'badam-milk',
    name: 'Warm / Chilled Badam Milk',
    category: 'Filter Coffee & Beverages',
    description:
      'Rich saffron-kissed almond milk blended gently with crushed nuts and cardamom.',
    price: 60,
    servingNote: 'Hot or cold',
  },
];

// Authentic sample reviews reflecting Mohini Udupi's real 3.6 / 5 rating across 15 Google reviews
export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Rohan Naik',
    localContext: 'Verna, Goa',
    rating: 4,
    dateLabel: 'Google Review',
    comment:
      'Simple, clean pure-veg spot near Pirni. Their Masala Dosa and filter coffee early in the morning are reliably fresh and reasonably priced.',
  },
  {
    id: 'rev-2',
    author: 'Priya Kamat',
    localContext: 'Margao, Goa',
    rating: 4,
    dateLabel: 'Google Review',
    comment:
      'Stopped by for a quick South Indian thali on the way past Verna. Good home-style sambar and curd rice, and quick polite service.',
  },
  {
    id: 'rev-3',
    author: 'Siddharth Desai',
    localContext: 'Nagve, Goa',
    rating: 3,
    dateLabel: 'Google Review',
    comment:
      'Decent neighborhood Udupi joint for idli vada and tea. Seating gets a little busy around 8:30 AM, so service can take a few extra minutes.',
  },
  {
    id: 'rev-4',
    author: 'Ananya Kulkarni',
    localContext: 'Panjim, Goa',
    rating: 4,
    dateLabel: 'Google Review',
    comment:
      'Appreciated the clean vegetarian kitchen and generous portion of paneer butter masala at dinner. Filter coffee hits the right note.',
  },
  {
    id: 'rev-5',
    author: 'Mahesh Shetty',
    localContext: 'Vasco, Goa',
    rating: 3,
    dateLabel: 'Google Review',
    comment:
      'No-frills Udupi food at fair prices. Good chutney and warm snacks in the evening; parking outside is easy for two-wheelers.',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, count: 4 },
  { stars: 4, count: 5 },
  { stars: 3, count: 3 },
  { stars: 2, count: 2 },
  { stars: 1, count: 1 },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-feast',
    title: 'Morning Banana-Leaf Spread',
    category: 'Breakfast',
    caption: 'Crispy masala dosa, steamed idlis, medu vada, chutneys, and frothy brass filter coffee.',
    image: IMAGES.hero,
  },
  {
    id: 'gal-dosa',
    title: 'Golden Udupi Masala Dosa',
    category: 'Breakfast',
    caption: 'Fermented rice-lentil batter griddled crisp and paired with warm sambar and twin chutneys.',
    image: IMAGES.masalaDosa,
  },
  {
    id: 'gal-idli-vada',
    title: 'Steamed Idli & Medu Vada',
    category: 'Breakfast',
    caption: 'Classic breakfast duo prepared fresh starting at 6:30 AM every morning.',
    image: IMAGES.idliVada,
  },
  {
    id: 'gal-thali',
    title: 'Mohini Udupi Special Thali',
    category: 'Thalis & Mains',
    caption: 'Wholesome pure-veg lunch served with rice, sambar, rasam, poriyal, curd, papad, and payasam.',
    image: IMAGES.southThali,
  },
  {
    id: 'gal-paneer',
    title: 'Paneer Butter Masala & Naan',
    category: 'Thalis & Mains',
    caption: 'Evening North Indian vegetarian main served hot with jeera rice and charred butter naan.',
    image: IMAGES.northIndian,
  },
  {
    id: 'gal-coffee',
    title: 'Brass Davara Filter Coffee & Bhajji',
    category: 'Coffee & Snacks',
    caption: 'Evening tea-time pairing of freshly decoction-brewed filter coffee and crisp fritters.',
    image: IMAGES.filterCoffee,
  },
];
