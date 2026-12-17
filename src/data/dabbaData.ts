import type { DishItem, SubscriptionPlanConfig, TestimonialItem } from '../types/dabba';

export const KITCHEN_HERO_IMAGE = '/src/assets/images/kitchen_homemade_craft_1797479343880.jpg';

export const FOOD_CATEGORIES = [
  'All',
  'North Indian Meals',
  'South Indian Meals',
  'Gujarati Thalis',
  'Maharashtrian Meals',
  'Healthy Meals',
  'Special Combos',
] as const;

export const INITIAL_DISHES: DishItem[] = [
  {
    id: 'dal-tadka-jeera-rice',
    name: 'Dal Tadka & Jeera Rice',
    category: 'North Indian Meals',
    description:
      'Comforting yellow lentils tempered with aromatic spices, served with fragrant jeera rice.',
    price: 149,
    isVeg: true,
    isDailySpecial: true,
    isJainAvailable: true,
    portionInfo: '250ml Dal · 300g Jeera Rice · 2 Phulkas · Pickle',
    calories: '540 kcal',
    ingredients: [
      'Toor & Moong Dal',
      'Aged Basmati Rice',
      'Desi Cow Ghee',
      'Roasted Cumin',
      'Whole Red Chilli',
      'Fresh Coriander',
    ],
    image: '/src/assets/images/dish_dal_tadka_rice_1797479339701.jpg',
    featuredOnHome: true,
  },
  {
    id: 'punjabi-chole-thali',
    name: 'Punjabi Chole Thali',
    category: 'North Indian Meals',
    description:
      'Spiced Punjabi chole served with soft chapatis, rice and fresh salad.',
    price: 179,
    isVeg: true,
    isDailySpecial: true,
    isHighProtein: true,
    portionInfo: '250ml Chole · 3 Ghee Chapatis · Rice · Boondi Raita · Salad',
    calories: '680 kcal',
    ingredients: [
      'Kabuli Chana',
      'Roasted Anardana',
      'Whole Wheat Atta',
      'Ginger Juliennes',
      'Homemade Curd',
      'Red Onion & Lemon',
    ],
    image: '/src/assets/images/dish_punjabi_chole_thali_1797479340828.jpg',
    featuredOnHome: true,
  },
  {
    id: 'maharashtrian-pithla-bhakri',
    name: 'Maharashtrian Pithla Bhakri',
    category: 'Maharashtrian Meals',
    description:
      'Traditional Maharashtrian-style pithla paired with rustic bhakri and thecha.',
    price: 159,
    isVeg: true,
    isHighProtein: true,
    portionInfo: '250ml Pithla · 2 Hand-patted Jowar Bhakris · Green Thecha · Onion',
    calories: '510 kcal',
    ingredients: [
      'Stone-ground Besan',
      'Jowar Flour',
      'Mustard Seeds & Curry Leaves',
      'Green Chilli & Garlic Thecha',
      'Turmeric & Asafoetida',
    ],
    image: '/src/assets/images/dish_pithla_bhakri_1797479342585.jpg',
    featuredOnHome: true,
  },
  {
    id: 'south-indian-comfort-meal',
    name: 'South Indian Comfort Meal',
    category: 'South Indian Meals',
    description:
      'Fresh sambar, steamed rice, vegetable poriyal and homemade chutney.',
    price: 169,
    isVeg: true,
    isDailySpecial: true,
    portionInfo: '250ml Sambar · 300g Steamed Rice · Beans Poriyal · Chutney · Papad',
    calories: '560 kcal',
    ingredients: [
      'Drumstick & Shallot Sambar',
      'Sona Masoori Rice',
      'French Beans & Fresh Coconut',
      'Curry Leaves & Mustard',
      'Roasted Urad Papad',
    ],
    image: '/src/assets/images/dish_south_indian_meal_1797479341559.jpg',
    featuredOnHome: true,
  },
  {
    id: 'rajma-chawal',
    name: 'Rajma Chawal',
    category: 'North Indian Meals',
    description:
      'Slow-cooked kidney beans in a rich Indian gravy, paired with steamed basmati rice.',
    price: 159,
    isVeg: true,
    isHighProtein: true,
    portionInfo: '260ml Jammu Rajma · 320g Basmati Rice · Kachumber · Mango Pickle',
    calories: '590 kcal',
    ingredients: [
      'Kashmiri Red Rajma',
      'Slow-simmered Tomato Onion Masala',
      'Aged Basmati Rice',
      'Garam Masala',
      'Homemade Aam Achar',
    ],
    illustrationVariant: 'rajma',
    featuredOnHome: true,
  },
  {
    id: 'gujarati-kathiyawadi-thali',
    name: 'Gujarati Kathiyawadi Thali',
    category: 'Gujarati Thalis',
    description:
      'A traditional combination of seasonal sabzi, dal, roti, rice and accompaniments.',
    price: 189,
    isVeg: true,
    isJainAvailable: true,
    portionInfo: 'Ringna Batata Sabzi · Peanut Dal · 4 Phulkas · Rice · Masala Papad',
    calories: '620 kcal',
    ingredients: [
      'Baby Eggplant & Potato',
      'Toor Dal with Peanuts & Kokum',
      'Whole Wheat Phulka',
      'Fresh Coriander Chutney',
      'Roasted Garlic Masala Papad',
    ],
    image: '/src/assets/images/dish_gujarati_thali_1797479342462.jpg',
    featuredOnHome: true,
  },
  {
    id: 'millet-moong-balanced-bowl',
    name: 'Ragi & Moong Sprout Dabba',
    category: 'Healthy Meals',
    description:
      'Light, oil-minimal everyday meal with steamed moong sprout sabzi, ragi rotis and Lauki dal.',
    price: 165,
    isVeg: true,
    isHighProtein: true,
    isJainAvailable: true,
    portionInfo: '220ml Lauki Dal · 180g Moong Sabzi · 2 Ragi Rotis · Mint Chaas',
    calories: '430 kcal',
    ingredients: [
      'Sprouted Green Moong',
      'Finger Millet (Ragi) Flour',
      'Bottle Gourd & Yellow Moong',
      'Cold-Pressed Groundnut Oil',
      'Roasted Jeera Buttermilk',
    ],
    illustrationVariant: 'millet',
  },
  {
    id: 'homestyle-paneer-combo',
    name: 'Gharwala Paneer & Dal Combo',
    category: 'Special Combos',
    description:
      'Soft malai paneer bhurji cooked home-style with mild spices, paired with yellow dal and 3 phulkas.',
    price: 209,
    isVeg: true,
    isHighProtein: true,
    isDailySpecial: true,
    portionInfo: '200g Paneer Bhurji · 200ml Dal · 3 Ghee Phulkas · Jeera Rice · Sweet',
    calories: '710 kcal',
    ingredients: [
      'Fresh House-Churned Paneer',
      'Bell Peppers & Tomatoes',
      'Yellow Dal Tadka',
      'Whole Wheat Phulkas',
      'Cardamom Suji Halwa',
    ],
    illustrationVariant: 'paneer',
  },
  {
    id: 'sunday-ghar-feast-combo',
    name: 'Weekend Ghar-Ka-Khana Feast',
    category: 'Special Combos',
    description:
      'Two seasonal curries, smoky dal fry, jeera pulao, 4 ghee rotis, boondi raita and warm gulab jamun.',
    price: 239,
    isVeg: true,
    portionInfo: '2 Sabzis · Dal Fry · Jeera Pulao · 4 Rotis · Raita · Gulab Jamun',
    calories: '820 kcal',
    ingredients: [
      'Aloo Gobhi Adraki',
      'Matar Paneer Homestyle',
      'Double-Tadka Dal',
      'Saffron Jeera Pulao',
      'Khoya Gulab Jamun',
    ],
    illustrationVariant: 'combo',
  },
];

export const INITIAL_SUBSCRIPTION_PLANS: SubscriptionPlanConfig[] = [
  {
    id: 'daily',
    title: 'Daily Tiffin',
    tagline: 'Try our kitchen for a day, zero commitment.',
    badgeNote: 'Single Meal Trial',
    basePricePerMeal: 159,
    dayOptions: [1],
    defaultDays: 1,
    features: [
      'One freshly prepared hot meal in a steel dabba',
      'Choice of any available daily regional dish',
      'Includes phulkas, dal, sabzi, rice & homemade pickle',
      'Perfect for first-time tasters & busy workdays',
    ],
  },
  {
    id: 'weekly',
    title: 'Weekly Tiffin',
    tagline: 'A new homestyle regional menu every weekday.',
    badgeNote: '5 or 7 Day Options',
    basePricePerMeal: 145,
    dayOptions: [5, 7],
    defaultDays: 5,
    features: [
      'Flexible 5-day weekday or 7-day full-week plans',
      'Rotating North, South, Gujarati & Maharashtrian menus',
      'Free meal-skip or swap up to 3 hours before dispatch',
      'Dedicated thermal insulated dabba bag delivery',
    ],
  },
  {
    id: 'monthly',
    title: 'Monthly Tiffin',
    tagline: 'Consistent ghar ka khana, built for everyday living.',
    badgeNote: 'Most Loved · 22 or 26 Days',
    basePricePerMeal: 129,
    dayOptions: [22, 26],
    defaultDays: 26,
    features: [
      '22-day workday or 26-day full-month meal schedules',
      'Lowest per-meal price with priority morning/evening slots',
      'Customisable spice levels, Jain & low-oil preferences',
      'Ideal for college students, bachelors & working professionals',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aarav Kulkarni',
    role: 'Software Engineer',
    location: 'Hinjawadi, Pune',
    quote:
      'Finally found something that tastes like home. The dal chawal is my favourite—even the phulkas stay soft until my 1 PM lunch break.',
    favoriteDish: 'Dal Tadka & Jeera Rice',
    initials: 'AK',
    accentColor: '#E09F1F',
  },
  {
    id: 't2',
    name: 'Meera Nair',
    role: 'Architecture Student',
    location: 'Navrangpura, Ahmedabad',
    quote:
      'Perfect for my studio lunch. Fresh, tasty and delivered on time without oily restaurant gravies weighing me down all afternoon.',
    favoriteDish: 'South Indian Comfort Meal',
    initials: 'MN',
    accentColor: '#2D5A36',
  },
  {
    id: 't3',
    name: 'Rohan Deshmukh',
    role: 'Product Analyst',
    location: 'Indiranagar, Bengaluru',
    quote:
      'Being away from home feels a little easier when lunch tastes this good. Opening the steel dabba every afternoon honestly makes my day.',
    favoriteDish: 'Maharashtrian Pithla Bhakri',
    initials: 'RD',
    accentColor: '#C85A17',
  },
  {
    id: 't4',
    name: 'Sneha Patel',
    role: 'Medical Resident',
    location: 'Andheri West, Mumbai',
    quote:
      'On 14-hour hospital shifts, having a hygienic, balanced Kathiyawadi thali waiting at my doorstep has been nothing short of a lifesaver.',
    favoriteDish: 'Gujarati Kathiyawadi Thali',
    initials: 'SP',
    accentColor: '#A62B21',
  },
];

export const FAQS = [
  {
    q: 'How do the stainless-steel tiffins work? Do I need to wash them?',
    a: 'Every DABBA meal arrives in food-grade stainless steel tiers packed inside an insulated cotton-lined tote. Simply rinse the empty dabba lightly with water—our rider collects yesterday’s tiffin when delivering your next meal.',
  },
  {
    q: 'Can I pause or skip a day in my Weekly or Monthly plan?',
    a: 'Yes! You can pause or reschedule lunch or dinner ahead of kitchen dispatch. Skipped meals automatically roll forward and extend your subscription validity.',
  },
  {
    q: 'Are your meals freshly cooked or reheated from frozen stock?',
    a: 'Zero frozen gravies and zero preservatives. Our kitchens start prepping fresh seasonal vegetables each morning and cook in small batches right before lunch and dinner dispatch.',
  },
  {
    q: 'Do you support Jain (no onion, no garlic) or low-oil preferences?',
    a: 'Absolutely. You can select Standard Home-Style, Light Oil & Mild Spice, Jain (No Onion/Garlic), or High-Protein during subscription customisation or in checkout notes.',
  },
  {
    q: 'Which neighbourhoods do you currently deliver to?',
    a: 'We operate local kitchens across Pune (Kothrud, Baner, Hinjawadi, Viman Nagar), Mumbai (Andheri, Bandra, Powai, Dadar), Bengaluru (Indiranagar, Koramangala, HSR, Whitefield), and Ahmedabad (Navrangpura, Satellite, SG Highway).',
  },
];

export const DELIVERY_ZONES = [
  { city: 'Mumbai', areas: 'Andheri, Bandra, Powai, Lower Parel, Dadar', pincodes: ['400053', '400050', '400076', '400013', '400014'] },
  { city: 'Pune', areas: 'Kothrud, Baner, Hinjawadi, Shivajinagar, Viman Nagar', pincodes: ['411038', '411045', '411057', '411005', '411014'] },
  { city: 'Bengaluru', areas: 'Indiranagar, Koramangala, HSR Layout, Whitefield', pincodes: ['560038', '560034', '560102', '560066'] },
  { city: 'Ahmedabad', areas: 'Navrangpura, Satellite, Prahlad Nagar, Bodakdev', pincodes: ['380009', '380015', '380051', '380054'] },
];
