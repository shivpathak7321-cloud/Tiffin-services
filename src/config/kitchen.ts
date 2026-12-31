/**
 * =========================================================================
 * THREE HEARTS KITCHEN — EDITABLE CONFIGURATION CONSTANTS
 * Update your WhatsApp number, pricing, cutoff times, and Bhopal areas here.
 * =========================================================================
 */

export const BRAND_CONFIG = {
  name: 'Three Hearts Kitchen',
  tagline: 'Cooked with Three Hearts: Hygiene, Taste & Care — Delivered Hot Across Bhopal.',
  shortMotto: 'Good Food, Great Mood',
  city: 'Bhopal, Madhya Pradesh',
  address: 'Plot No. 04, Khasra No. 196/23, Village Damkheda, Ayodhya Bypass, Bhopal City East',
  // Replace with your active WhatsApp number (country code + 10 digits, no '+' or spaces)
  // Using the real number displayed on the Three Hearts Kitchen tiffin poster:
  whatsappNumber: '918962418594',
  primaryPhoneDisplay: '+91 89624 18594',
  secondaryPhoneDisplay: '+91 88230 84433',
  lunchCutoffHour: 10, // 10:00 AM cutoff
  dinnerCutoffHour: 16, // 4:30 PM cutoff
  dinnerCutoffMinute: 30,
  lunchCutoffLabel: '10:00 AM',
  dinnerCutoffLabel: '4:30 PM',
  kitchenTimings: {
    breakfast: '7:30 AM – 10:30 AM',
    lunch: '12:00 PM – 2:30 PM',
    dinner: '7:00 PM – 9:30 PM',
  },
  // Placeholder backup note: To test with a different number, swap whatsappNumber above (e.g. '919876543210').
} as const;

export const MEDIA_ASSETS = {
  heroThali: '/src/assets/images/hero_bhopal_thali.webp',
  sundaySpecial: '/src/assets/images/sunday_special_meal.webp',
  morningBreakfast: '/src/assets/images/morning_tiffin_breakfast.webp',
  steelDabba: '/src/assets/images/fresh_steel_dabba.webp',
  jainComfortThali: '/src/assets/images/jain_comfort_thali.webp',
  quickBitesSpread: '/src/assets/images/quick_bites_spread.webp',
  // Authentic real photos uploaded from Three Hearts Kitchen:
  posterTiffinService: '/assets/aistudio/IMG_027319f2-7a2f-45a4-8b4b-f391ef15e704_67055c56.webp',
  posterCafeMenu: '/assets/aistudio/IMG_8e237b41-4c36-4ae4-a1f6-8ddbe8cfc567_50f8077d.webp',
} as const;

export const DELIVERY_AREAS = [
  'Ayodhya Bypass',
  'MP Nagar',
  'Arera Colony',
  'Indrapuri',
  'Kolar Road',
  'BHEL',
  'Shahpura',
  'New Market',
  'Ayodhya Nagar',
  'Awadhpuri',
  'Piplani',
  'Govindpura',
] as const;

export interface DeliveryAreaMeta {
  zone: string;
  lunchWindow: string;
  dinnerWindow: string;
  note: string;
}

export const DELIVERY_AREA_INFO: Record<(typeof DELIVERY_AREAS)[number], DeliveryAreaMeta> = {
  'Ayodhya Bypass': { zone: 'Kitchen Hub', lunchWindow: '12:00 – 12:30 PM', dinnerWindow: '7:00 – 7:30 PM', note: 'Dispatched piping hot straight from our Damkheda kitchen.' },
  'Ayodhya Nagar': { zone: 'East Zone', lunchWindow: '12:15 – 12:45 PM', dinnerWindow: '7:10 – 7:45 PM', note: 'Fastest wave alongside Ayodhya Bypass homes & hostels.' },
  'Indrapuri': { zone: 'Student Corridor', lunchWindow: '12:25 – 1:00 PM', dinnerWindow: '7:20 – 8:00 PM', note: 'Popular daily route for LNCT, Oriental & hostel students.' },
  'Piplani': { zone: 'East Zone', lunchWindow: '12:25 – 1:05 PM', dinnerWindow: '7:20 – 8:00 PM', note: 'Daily morning, lunch & dinner stops near Piplani Chowk.' },
  'BHEL': { zone: 'Township Zone', lunchWindow: '12:30 – 1:10 PM', dinnerWindow: '7:25 – 8:05 PM', note: 'Reliable doorstep delivery across BHEL sectors.' },
  'Awadhpuri': { zone: 'East Zone', lunchWindow: '12:30 – 1:10 PM', dinnerWindow: '7:30 – 8:10 PM', note: 'Frequent student & family tiffin deliveries every day.' },
  'Govindpura': { zone: 'Industrial Hub', lunchWindow: '12:35 – 1:15 PM', dinnerWindow: '7:30 – 8:15 PM', note: 'Timed right for office & factory lunch breaks.' },
  'MP Nagar': { zone: 'Office Hub', lunchWindow: '12:40 – 1:25 PM', dinnerWindow: '7:40 – 8:20 PM', note: 'Zone I & II desk deliveries before your 1 PM lunch break.' },
  'Arera Colony': { zone: 'Central Zone', lunchWindow: '12:45 – 1:30 PM', dinnerWindow: '7:45 – 8:25 PM', note: 'Trusted by families & elderly households across E-sectors.' },
  'Shahpura': { zone: 'South-Central', lunchWindow: '12:55 – 1:40 PM', dinnerWindow: '7:55 – 8:35 PM', note: 'Smooth evening & lunch delivery near Shahpura Lake.' },
  'New Market': { zone: 'Central Zone', lunchWindow: '1:00 – 1:45 PM', dinnerWindow: '8:00 – 8:40 PM', note: 'Direct route covering TT Nagar & nearby offices.' },
  'Kolar Road': { zone: 'South Corridor', lunchWindow: '1:05 – 1:55 PM', dinnerWindow: '8:05 – 8:50 PM', note: 'Hot insulated dispatch to Kolar Road residences.' },
};

export const DELIVERY_TIME_SLOTS = {
  lunch: ['12:00 PM – 12:45 PM', '12:45 PM – 1:30 PM', '1:30 PM – 2:15 PM'],
  dinner: ['7:00 PM – 7:45 PM', '7:45 PM – 8:30 PM', '8:30 PM – 9:15 PM'],
  both: [
    'Lunch 12:30 PM · Dinner 7:30 PM',
    'Lunch 1:00 PM · Dinner 8:00 PM',
    'Lunch 1:30 PM · Dinner 8:30 PM',
  ],
} as const;

export type MealSlot = 'lunch' | 'dinner' | 'both';
export type PlanId = 'trial' | 'weekly' | 'monthly';
export type DietFilter = 'classic' | 'jain' | 'light';
export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface PlanPricing {
  lunch: number;
  dinner: number;
  both: number;
}

export interface PlanDefinition {
  id: PlanId;
  name: string;
  subtitle: string;
  mealsCount: Record<MealSlot, string>;
  durationLabel: string;
  prices: PlanPricing;
  regularPrices?: PlanPricing;
  highlight?: string;
  features: string[];
  perMealNote: string;
}

/**
 * Editable subscription prices in INR (₹).
 * Monthly Saver reflects ~15% savings over the single-tiffin trial rate.
 */
export const SUBSCRIPTION_PLANS: PlanDefinition[] = [
  {
    id: 'trial',
    name: '3-Day Trial Pack',
    subtitle: 'Low commitment — taste our ghar jaisa food first.',
    durationLabel: '3 Days',
    mealsCount: {
      lunch: '3 Lunch Tiffins',
      dinner: '3 Dinner Tiffins',
      both: '6 Meals (3 Lunch + 3 Dinner)',
    },
    prices: {
      lunch: 270,
      dinner: 270,
      both: 510,
    },
    features: [
      '4 soft tawa roti (or 2 roti + extra rice) & dal',
      'Fresh seasonal sabzi, salad, papad & achar',
      'Packed hot in food-grade leak-proof containers',
      'Zero auto-renewal or hidden delivery fee',
    ],
    perMealNote: '₹90 / meal',
  },
  {
    id: 'weekly',
    name: 'Weekly Flexible Plan',
    subtitle: 'Built for busy Bhopal work weeks. Pause or skip anytime.',
    durationLabel: '7 Days',
    mealsCount: {
      lunch: '7 Lunch Tiffins',
      dinner: '7 Dinner Tiffins',
      both: '14 Meals (7 Lunch + 7 Dinner)',
    },
    prices: {
      lunch: 595,
      dinner: 595,
      both: 1140,
    },
    regularPrices: {
      lunch: 630,
      dinner: 630,
      both: 1260,
    },
    features: [
      'Includes Sunday Special Meal at no extra cost',
      'Pause or reschedule before 10:00 AM on WhatsApp',
      'Swap between Regular, Jain & Less-Oil days',
      'Free hot doorstep delivery across Bhopal zones',
    ],
    perMealNote: '₹85 / meal',
  },
  {
    id: 'monthly',
    name: 'Monthly Saver Plan',
    subtitle: 'Our best-value everyday subscription for students, offices & families.',
    durationLabel: '30 Days',
    highlight: 'Most Popular · Save 15%',
    mealsCount: {
      lunch: '30 Lunch Tiffins',
      dinner: '30 Dinner Tiffins',
      both: '60 Meals (30 Lunch + 30 Dinner)',
    },
    prices: {
      lunch: 2295,
      dinner: 2295,
      both: 4420,
    },
    regularPrices: {
      lunch: 2700,
      dinner: 2700,
      both: 5200,
    },
    features: [
      'All 4 Sunday Special Meals (Kheer, Paneer & Chole Bhature)',
      'Complimentary stainless-steel dabba rotation option',
      'Priority lunch & dinner delivery slots',
      'Carry forward up to 5 paused days into next month',
    ],
    perMealNote: 'From ₹74 / meal',
  },
];

export const PERSONA_PRESETS: {
  id: 'student' | 'office' | 'family';
  label: string;
  slot: MealSlot;
  recommendedPlan: PlanId;
  summary: string;
}[] = [
  {
    id: 'student',
    label: 'Hostel / Student',
    slot: 'both',
    recommendedPlan: 'monthly',
    summary: 'Lunch + Dinner at ₹74/meal with Sunday Chole Bhature & Kheer included.',
  },
  {
    id: 'office',
    label: 'Office Professional',
    slot: 'lunch',
    recommendedPlan: 'weekly',
    summary: 'Desk-ready hot lunch by 1 PM with effortless WhatsApp travel pauses.',
  },
  {
    id: 'family',
    label: 'Family / Parents',
    slot: 'dinner',
    recommendedPlan: 'monthly',
    summary: 'Mild-spice, less-oil or Jain dinners in sanitized steel dabba rotation.',
  },
];

export const PLAN_COMPARISON_ROWS: {
  feature: string;
  trial: string;
  weekly: string;
  monthly: string;
}[] = [
  { feature: 'Roti, Dal, Sabzi, Rice, Salad, Papad & Achar', trial: 'Included', weekly: 'Included', monthly: 'Included' },
  { feature: 'Sunday Special Meal (Kheer & Chole Bhature)', trial: 'If on Sun', weekly: 'Included', monthly: 'All 4 Included' },
  { feature: 'Free Doorstep Delivery Across Bhopal', trial: 'Included', weekly: 'Included', monthly: 'Priority Slots' },
  { feature: 'Jain / Low-Oil Customization Anytime', trial: 'Included', weekly: 'Included', monthly: 'Included' },
  { feature: 'WhatsApp Pause & Carry-Forward Days', trial: '—', weekly: 'Up to 2 days', monthly: 'Up to 5 days' },
  { feature: 'Sanitized 3-Tier Steel Dabba Rotation', trial: 'Leak-proof box', weekly: 'Leak-proof box', monthly: 'Optional Free' },
];

export interface MealDetail {
  slotLabel: string;
  timeWindow: string;
  title: string;
  items: string[];
  spice: 'Mild' | 'Medium' | 'Homestyle';
  calories: string;
  isSundaySpecial?: boolean;
}

export interface DayMenu {
  day: DayKey;
  fullDay: string;
  theme: string;
  breakfast: MealDetail;
  lunch: MealDetail;
  dinner: MealDetail;
}

export const WEEKLY_MENU_BY_DIET: Record<DietFilter, Record<DayKey, DayMenu>> = {
  classic: {
    Mon: {
      day: 'Mon',
      fullDay: 'Monday',
      theme: 'Warm Comfort Start',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Bhopali Poha & Chai',
        items: ['Indori Poha with sev & peanuts', 'Pomegranate & fresh lime', 'Hot Masala Chai'],
        spice: 'Mild',
        calories: '310–350 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Classic Home Dal & Aloo Gobhi',
        items: ['Yellow Dal Fry (Tadka)', 'Aloo Gobhi Matar Sabzi', 'Soft Tawa Roti (4 pcs / 2+Extra Rice)', 'Steamed Basmati Rice', 'Seasonal Salad, Papad & Achar'],
        spice: 'Homestyle',
        calories: '540–610 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Light Arhar Dal & Bhindi Masala',
        items: ['Homestyle Arhar Dal', 'Crispy Bhindi Do Pyaza', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice (Small portion)', 'Cucumber Salad & Papad'],
        spice: 'Mild',
        calories: '470–530 kcal',
      },
    },
    Tue: {
      day: 'Tue',
      fullDay: 'Tuesday',
      theme: 'Classic Homestyle',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Soft Idli Sambhar',
        items: ['Steamed Rice Idli (3 pcs)', 'Fresh Drumstick Sambhar', 'Roasted Coconut Chutney'],
        spice: 'Mild',
        calories: '290–330 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Rajma Masala & Mix Veg',
        items: ['Slow-Simmered Rajma Masala', 'Dry Seasonal Mix Veg', 'Soft Tawa Roti (4 pcs)', 'Steamed Jeera Rice', 'Onion-Tomato Salad, Papad & Achar'],
        spice: 'Medium',
        calories: '580–650 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Moong Dal Tadka & Lauki Chana',
        items: ['Yellow Moong Dal Tadka', 'Lauki Chana Home Curry', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Seasonal Salad & Papad'],
        spice: 'Mild',
        calories: '450–510 kcal',
      },
    },
    Wed: {
      day: 'Wed',
      fullDay: 'Wednesday',
      theme: 'Mid-Week Protein Boost',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Fresh Khaman Dhokla',
        items: ['Soft Gujarati Dhokla', 'Sweet-Spicy Green Chutney', 'Chai or Coffee'],
        spice: 'Mild',
        calories: '270–310 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Kadhi Pakora & Aloo Jeera',
        items: ['Creamy Besan Kadhi Pakora', 'Cumin Aloo Jeera Dry', 'Soft Tawa Roti (4 pcs)', 'Steamed Basmati Rice', 'Seasonal Salad, Papad & Achar'],
        spice: 'Homestyle',
        calories: '550–620 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Matar Paneer & Dal Fry',
        items: ['Homestyle Matar Paneer', 'Yellow Dal Fry', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Green Salad & Roasted Papad'],
        spice: 'Medium',
        calories: '560–630 kcal',
      },
    },
    Thu: {
      day: 'Thu',
      fullDay: 'Thursday',
      theme: 'Desi Comfort Day',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Plain / Masala Dosa',
        items: ['Crisp Golden Dosa', 'Hot Vegetable Sambhar', 'Fresh Chutney'],
        spice: 'Homestyle',
        calories: '330–390 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Chana Dal & Baingan Masala',
        items: ['Chana Dal with Ghee Tadka', 'Bhuna Baingan Masala', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Kachumber Salad, Papad & Achar'],
        spice: 'Medium',
        calories: '530–600 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Dal Khichdi & Aloo Matar',
        items: ['Comforting Yellow Dal', 'Homestyle Aloo Matar', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice / Khichdi', 'Papad & Homemade Achar'],
        spice: 'Mild',
        calories: '480–540 kcal',
      },
    },
    Fri: {
      day: 'Fri',
      fullDay: 'Friday',
      theme: 'Wholesome Favourite',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Veg Sandwich & Chai',
        items: ['Grilled Veg Chutney Sandwich', 'Crisp Cucumber & Tomato', 'Hot Adrak Chai'],
        spice: 'Mild',
        calories: '310–360 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Dal Makhani (Light) & Shimla Aloo',
        items: ['Creamy Home Dal Makhani', 'Aloo Shimla Mirch Sabzi', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Salad, Papad & Mango Achar'],
        spice: 'Homestyle',
        calories: '570–640 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Arhar Dal & Palak Paneer',
        items: ['Yellow Arhar Dal', 'Fresh Palak Paneer', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Seasonal Salad & Papad'],
        spice: 'Mild',
        calories: '510–570 kcal',
      },
    },
    Sat: {
      day: 'Sat',
      fullDay: 'Saturday',
      theme: 'Weekend Ease',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Medu Vada Sambhar',
        items: ['Crispy Vada (2 pcs)', 'Warm Sambhar Bowl', 'Coconut Chutney'],
        spice: 'Homestyle',
        calories: '340–390 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Punjabi Chole & Gobhi Matar',
        items: ['Amritsari Homestyle Chole', 'Gobhi Matar Dry', 'Soft Tawa Roti (4 pcs)', 'Steamed Jeera Rice', 'Onion Salad, Papad & Achar'],
        spice: 'Medium',
        calories: '590–660 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Masoor Dal & Seasonal Veg',
        items: ['Simple Masoor Dal Fry', 'Cabbage Peas (Patta Gobhi)', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Salad & Roasted Papad'],
        spice: 'Mild',
        calories: '460–520 kcal',
      },
    },
    Sun: {
      day: 'Sun',
      fullDay: 'Sunday',
      theme: 'Three Hearts Sunday Special Meal',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '8:00 – 10:30 AM',
        title: 'Samosa, Poha & Chai',
        items: ['Fresh Indori Poha', 'Crisp Hot Samosa / Aloo Vada', 'Hot Elaichi Chai'],
        spice: 'Homestyle',
        calories: '380–440 kcal',
      },
      lunch: {
        slotLabel: 'Sunday Special Lunch',
        timeWindow: '12:30 – 2:45 PM',
        title: 'Official Sunday Special Thali',
        isSundaySpecial: true,
        items: [
          'Kheer (Creamy saffron & dry-fruit rice kheer)',
          'Pudi (Hot golden puffed whole-wheat puris)',
          'Dal Fry / Paneer Special Curry',
          'Jeera Rice / Veg Pulao',
          'Chole Bhature with onion salad & achar',
        ],
        spice: 'Homestyle',
        calories: '720–810 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Light Sunday Recovery Tiffin',
        items: ['Yellow Moong Dal (Light)', 'Seasonal Soft Sabzi', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Cucumber Salad & Papad'],
        spice: 'Mild',
        calories: '450–510 kcal',
      },
    },
  },
  jain: {
    Mon: {
      day: 'Mon',
      fullDay: 'Monday',
      theme: 'Pure Sattvik Start',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Jain Poha (No Onion)',
        items: ['Poha with peanuts & curry leaves', 'Sev & fresh coriander', 'Hot Masala Chai'],
        spice: 'Mild',
        calories: '300–340 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Jain Dal Tadka & Lauki Sabzi',
        items: ['No Onion-Garlic Yellow Dal', 'Fresh Lauki Matar Sabzi', 'Soft Tawa Roti (4 pcs)', 'Steamed Basmati Rice', 'Cucumber Tomato Salad & Papad'],
        spice: 'Mild',
        calories: '510–570 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Moong Dal & Bhindi Dry',
        items: ['Sattvik Moong Dal Fry', 'Jeera Bhindi (No Onion-Garlic)', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Cucumber Salad'],
        spice: 'Mild',
        calories: '440–490 kcal',
      },
    },
    Tue: {
      day: 'Tue',
      fullDay: 'Tuesday',
      theme: 'No Onion · No Garlic',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Steamed Idli & Chutney',
        items: ['Soft Idli (3 pcs)', 'Jain Sambhar (no onion-garlic)', 'Fresh Coconut Chutney'],
        spice: 'Mild',
        calories: '280–320 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Jain Rajma & Raw Banana Dry',
        items: ['Tomato-Spiced Rajma (No Onion)', 'Kaccha Kela Jeera Sabzi', 'Soft Tawa Roti (4 pcs)', 'Jeera Rice', 'Cucumber Salad & Papad'],
        spice: 'Mild',
        calories: '540–600 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Arhar Dal & Tinda Masala',
        items: ['Pure Hing-Jeera Arhar Dal', 'Seasonal Tinda Sabzi', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Fresh Salad'],
        spice: 'Mild',
        calories: '430–480 kcal',
      },
    },
    Wed: {
      day: 'Wed',
      fullDay: 'Wednesday',
      theme: 'Sattvik Mid-Week',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Soft Khaman Dhokla',
        items: ['Steamed Besan Dhokla', 'Fresh Coriander Chutney', 'Warm Chai'],
        spice: 'Mild',
        calories: '260–300 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Jain Kadhi & Cabbage Peas',
        items: ['Hing-Jeera Besan Kadhi', 'Patta Gobhi Matar Dry', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Fresh Salad & Papad'],
        spice: 'Mild',
        calories: '510–570 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Jain Shahi Matar Paneer',
        items: ['Cashew-Tomato Matar Paneer', 'Yellow Dal Fry (No Onion)', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Roasted Papad'],
        spice: 'Mild',
        calories: '540–600 kcal',
      },
    },
    Thu: {
      day: 'Thu',
      fullDay: 'Thursday',
      theme: 'Gentle Home Flavours',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Plain Dosa & Sambhar',
        items: ['Golden Crisp Plain Dosa', 'Jain Sambhar', 'Coconut Chutney'],
        spice: 'Mild',
        calories: '300–350 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Chana Dal & Turai Sabzi',
        items: ['Ghee-Hing Chana Dal', 'Light Turai Masala', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Cucumber Salad & Papad'],
        spice: 'Mild',
        calories: '490–550 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Light Dal & Shimla Paneer',
        items: ['Yellow Moong Dal', 'Capsicum Paneer Dry', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Papad'],
        spice: 'Mild',
        calories: '470–530 kcal',
      },
    },
    Fri: {
      day: 'Fri',
      fullDay: 'Friday',
      theme: 'Pure & Wholesome',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Jain Cheese Veg Sandwich',
        items: ['Cucumber-Tomato-Capsicum Sandwich', 'Green Chutney (No Garlic)', 'Hot Chai'],
        spice: 'Mild',
        calories: '300–340 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Jain Dal Fry & Mix Veg',
        items: ['Yellow Arhar Dal', 'Capsicum Beans Tomato Veg', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Salad & Papad'],
        spice: 'Mild',
        calories: '510–570 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Dal & Creamy Palak Paneer',
        items: ['Light Dal Tadka', 'Jain Palak Paneer', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Salad'],
        spice: 'Mild',
        calories: '490–550 kcal',
      },
    },
    Sat: {
      day: 'Sat',
      fullDay: 'Saturday',
      theme: 'Pure Weekend Comfort',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Jain Idli & Coconut Chutney',
        items: ['Steamed Idli (3 pcs)', 'Tomato-Tamarind Sambhar', 'Coconut Chutney'],
        spice: 'Mild',
        calories: '280–320 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Jain Chole & Raw Banana',
        items: ['Tomato-Spiced Chole (No Onion)', 'Kaccha Kela Dry', 'Soft Tawa Roti (4 pcs)', 'Jeera Rice', 'Fresh Salad & Papad'],
        spice: 'Mild',
        calories: '540–610 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Yellow Dal & Gobhi Dry',
        items: ['Hing-Jeera Dal Fry', 'Cabbage Peas Dry', 'Soft Tawa Roti (4 pcs)', 'Steamed Rice', 'Roasted Papad'],
        spice: 'Mild',
        calories: '440–500 kcal',
      },
    },
    Sun: {
      day: 'Sun',
      fullDay: 'Sunday',
      theme: 'Jain Sunday Special Feast',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '8:00 – 10:30 AM',
        title: 'Dhokla, Jain Poha & Chai',
        items: ['Soft Khaman Dhokla', 'No-Onion Poha', 'Hot Elaichi Chai'],
        spice: 'Mild',
        calories: '320–360 kcal',
      },
      lunch: {
        slotLabel: 'Sunday Special Lunch',
        timeWindow: '12:30 – 2:45 PM',
        title: 'Sattvik Sunday Special Thali',
        isSundaySpecial: true,
        items: [
          'Kheer (Saffron & pistachio rice kheer)',
          'Pudi (Hot golden puffed wheat puris)',
          'Jain Paneer Masala & Yellow Dal Fry',
          'Jeera Rice / Veg Pulao',
          'Jain Chole (No Onion-Garlic) & Cucumber Salad',
        ],
        spice: 'Mild',
        calories: '680–760 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Light Sattvik Khichdi Meal',
        items: ['Ghee Moong Dal Khichdi', 'Light Lauki Sabzi', 'Soft Tawa Roti (2 pcs)', 'Roasted Papad'],
        spice: 'Mild',
        calories: '420–470 kcal',
      },
    },
  },
  light: {
    Mon: {
      day: 'Mon',
      fullDay: 'Monday',
      theme: 'Low-Oil Balanced Start',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Light Poha & Sprouts',
        items: ['Less-oil Poha with lime', 'Fresh coriander & pomegranate', 'Light Sugar Chai'],
        spice: 'Mild',
        calories: '250–290 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Steamed Dal & Low-Oil Gobhi',
        items: ['Low-oil Yellow Dal', 'Steamed-Sautéed Gobhi Matar', 'Dry Phulka Roti (4 pcs, no butter)', 'Steamed Rice (Small)', 'Fresh Salad'],
        spice: 'Mild',
        calories: '430–490 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Moong Dal & Light Bhindi',
        items: ['Protein-rich Moong Dal', 'Minimal-oil Bhindi', 'Dry Phulka Roti (3 pcs)', 'Fresh Cucumber Salad'],
        spice: 'Mild',
        calories: '360–410 kcal',
      },
    },
    Tue: {
      day: 'Tue',
      fullDay: 'Tuesday',
      theme: 'Lean & Digestive',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Steamed Idli & Light Sambhar',
        items: ['3 Steamed Rice Idlis', 'Low-oil Veg Sambhar', 'Light Coconut Chutney'],
        spice: 'Mild',
        calories: '240–280 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Light Rajma & Mix Veg',
        items: ['Home-boiled Light Rajma', 'Stir-steamed Mix Veg', 'Dry Phulka Roti (4 pcs)', 'Small Steamed Rice', 'Kachumber Salad'],
        spice: 'Mild',
        calories: '460–520 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Yellow Dal & Lauki',
        items: ['Zero-cream Yellow Dal', 'Soft Lauki Tomato Sabzi', 'Dry Phulka Roti (3 pcs)', 'Salad'],
        spice: 'Mild',
        calories: '340–390 kcal',
      },
    },
    Wed: {
      day: 'Wed',
      fullDay: 'Wednesday',
      theme: 'Clean Protein Balance',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Steamed Dhokla Plate',
        items: ['Low-oil Besan Dhokla', 'Fresh Mint Chutney', 'Light Chai'],
        spice: 'Mild',
        calories: '220–260 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Moong Dal & Jeera Aloo',
        items: ['Thin Moong Dal Tadka', 'Light Jeera Aloo (1 tsp oil)', 'Dry Phulka Roti (4 pcs)', 'Small Steamed Rice', 'Green Salad'],
        spice: 'Mild',
        calories: '420–480 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Lean Paneer Bhurji & Dal',
        items: ['Low-oil Paneer Matar', 'Yellow Dal Bowl', 'Dry Phulka Roti (3 pcs)', 'Fresh Salad'],
        spice: 'Mild',
        calories: '410–470 kcal',
      },
    },
    Thu: {
      day: 'Thu',
      fullDay: 'Thursday',
      theme: 'Gut-Friendly Meal',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Light Plain Dosa',
        items: ['Minimal-oil Plain Dosa', 'Hot Vegetable Sambhar'],
        spice: 'Mild',
        calories: '260–300 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Chana Dal & Light Baingan',
        items: ['Simple Chana Dal', 'Minimal-oil Baingan Sabzi', 'Dry Phulka Roti (4 pcs)', 'Small Rice', 'Salad'],
        spice: 'Mild',
        calories: '440–500 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Homestyle Dal Khichdi',
        items: ['Soft Moong Dal Khichdi', 'Roasted Papad', 'Steamed Veg Side', 'Fresh Salad'],
        spice: 'Mild',
        calories: '350–400 kcal',
      },
    },
    Fri: {
      day: 'Fri',
      fullDay: 'Friday',
      theme: 'Light Office Lunch',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Fresh Veg Sandwich',
        items: ['Light Veg Whole-Wheat Sandwich', 'Mint Chutney', 'Light Chai'],
        spice: 'Mild',
        calories: '250–290 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Arhar Dal & Capsicum Veg',
        items: ['Simple Arhar Dal', 'Light Shimla Mirch Sabzi', 'Dry Phulka Roti (4 pcs)', 'Small Rice', 'Salad'],
        spice: 'Mild',
        calories: '430–490 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Palak Dal & Phulka',
        items: ['Nutrient-rich Palak Dal', 'Low-oil Paneer Side', 'Dry Phulka Roti (3 pcs)', 'Fresh Salad'],
        spice: 'Mild',
        calories: '380–430 kcal',
      },
    },
    Sat: {
      day: 'Sat',
      fullDay: 'Saturday',
      theme: 'Wholesome & Light',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '7:30 – 10:30 AM',
        title: 'Idli Sambhar Light',
        items: ['Steamed Idli (3 pcs)', 'Light Drumstick Sambhar'],
        spice: 'Mild',
        calories: '230–270 kcal',
      },
      lunch: {
        slotLabel: 'Lunch',
        timeWindow: '12:00 – 2:30 PM',
        title: 'Light Chole & Cabbage Peas',
        items: ['Low-oil Homestyle Chole', 'Cabbage Peas Dry', 'Dry Phulka Roti (4 pcs)', 'Small Rice', 'Salad'],
        spice: 'Mild',
        calories: '470–530 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Masoor Dal & Seasonal Veg',
        items: ['Clear Masoor Dal', 'Light Seasonal Sabzi', 'Dry Phulka Roti (3 pcs)', 'Salad'],
        spice: 'Mild',
        calories: '340–390 kcal',
      },
    },
    Sun: {
      day: 'Sun',
      fullDay: 'Sunday',
      theme: 'Lighter Sunday Special',
      breakfast: {
        slotLabel: 'Breakfast',
        timeWindow: '8:00 – 10:30 AM',
        title: 'Indori Poha & Chai',
        items: ['Less-oil Poha with peanuts', 'Lemon & fresh coriander', 'Light Chai'],
        spice: 'Mild',
        calories: '270–310 kcal',
      },
      lunch: {
        slotLabel: 'Sunday Special Lunch',
        timeWindow: '12:30 – 2:45 PM',
        title: 'Lightened Sunday Special Meal',
        isSundaySpecial: true,
        items: [
          'Small Bowl Homestyle Kheer (less sugar)',
          'Phulka Roti / 2 Light Puris (your choice)',
          'Light Dal Fry & Homestyle Paneer',
          'Jeera Rice (Steamed)',
          'Low-oil Chole & Fresh Salad',
        ],
        spice: 'Mild',
        calories: '540–610 kcal',
      },
      dinner: {
        slotLabel: 'Dinner',
        timeWindow: '7:00 – 9:30 PM',
        title: 'Light Sunday Recovery Bowl',
        items: ['Yellow Moong Dal Soup', 'Light Seasonal Sabzi', 'Dry Phulka Roti (2 pcs)', 'Fresh Salad'],
        spice: 'Mild',
        calories: '320–370 kcal',
      },
    },
  },
};

export interface CafeMenuCategory {
  title: string;
  accent: 'terracotta' | 'sage' | 'turmeric';
  items: { name: string; price: number }[];
}

/**
 * Exact everyday items from the real Three Hearts Kitchen menu card poster.
 */
export const CAFE_QUICK_MENU: CafeMenuCategory[] = [
  {
    title: 'Breakfast',
    accent: 'terracotta',
    items: [
      { name: 'Samosa (per pc)', price: 12 },
      { name: 'Aloo Vada (per pc)', price: 12 },
      { name: 'Poha', price: 15 },
      { name: 'Dhokla', price: 30 },
    ],
  },
  {
    title: 'South Indian',
    accent: 'sage',
    items: [
      { name: 'Idli Sambhar', price: 25 },
      { name: 'Vada Sambhar', price: 30 },
      { name: 'Plain Dosa', price: 40 },
      { name: 'Masala Dosa', price: 50 },
      { name: 'Cheese Masala Dosa', price: 60 },
    ],
  },
  {
    title: 'Sandwiches & Fries',
    accent: 'turmeric',
    items: [
      { name: 'Veg Sandwich', price: 50 },
      { name: 'Veg Cheese Sandwich', price: 60 },
      { name: 'Paneer Cheese Sandwich', price: 70 },
      { name: 'Chilly Cheese Sandwich', price: 80 },
      { name: 'Salted French Fries', price: 40 },
      { name: 'Peri Peri French Fries', price: 50 },
    ],
  },
  {
    title: 'Daily Specials & Beverages',
    accent: 'terracotta',
    items: [
      { name: 'Plain Maggie', price: 40 },
      { name: 'Veg Maggie', price: 50 },
      { name: 'Cheese Corn Maggie', price: 60 },
      { name: 'Chai', price: 10 },
      { name: 'Coffee', price: 15 },
    ],
  },
];

export interface Testimonial {
  name: string;
  role: string;
  area: string;
  quote: string;
  planUsed: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Anurag Tiwari',
    role: 'B.Tech Student, LNCT Bhopal',
    area: 'Indrapuri',
    quote:
      'After trying four hostel messes around Indrapuri, Three Hearts Kitchen finally gave me rotis that stay soft till lunch. The Sunday chole bhature and kheer actually make the whole week feel like home.',
    planUsed: 'Monthly Lunch + Dinner',
    rating: 5,
  },
  {
    name: 'Neha Deshmukh',
    role: 'Operations Lead, MP Nagar Zone-II',
    area: 'MP Nagar',
    quote:
      'My desk tiffin arrives hot between 12:30 and 1:00 PM sharp every weekday. Less oil, zero heavy restaurant masala, and pausing on WhatsApp before 10 AM whenever I travel takes ten seconds.',
    planUsed: 'Weekly Flexible Lunch',
    rating: 5,
  },
  {
    name: 'Rajesh & Sunita Agarwal',
    role: 'Family Household',
    area: 'Arera Colony',
    quote:
      'We subscribed for my elderly parents in Arera Colony and requested Jain, mild-spice dinners. They look forward to the fresh seasonal sabzi and dal every evening — spotless hygiene and very courteous delivery.',
    planUsed: 'Monthly Dinner (Jain)',
    rating: 5,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are the daily order and cancellation cutoff times?',
    answer:
      'For same-day lunch delivery, please place or modify your order before 10:00 AM. For dinner tiffins, the cutoff is 4:30 PM. Next-day subscriptions can be confirmed anytime on WhatsApp.',
  },
  {
    question: 'How do I pause or skip a tiffin if I am travelling or eating out?',
    answer:
      'Simply send a quick WhatsApp message with "PAUSE" and the date before the cutoff (10:00 AM for lunch, 4:30 PM for dinner). Your skipped meal is carried forward to your active subscription with no deduction.',
  },
  {
    question: 'Do you deliver on Sundays and include the Sunday Special Meal?',
    answer:
      'Yes! Sunday is our signature Special Meal day featuring Kheer, Pudi, Dal Fry / Paneer, Jeera Rice / Pulao, and Chole Bhature. Weekly and Monthly subscribers receive it automatically at zero extra charge.',
  },
  {
    question: 'What packaging do you use — steel dabbas or disposable boxes?',
    answer:
      'Trial and single meals arrive hot in leak-proof, BPA-free food-grade containers sealed for hygiene. Monthly subscribers can also opt for our sanitized three-tier stainless steel dabba rotation.',
  },
  {
    question: 'Can I request Jain (no onion-garlic), less oil, or custom roti count?',
    answer:
      'Absolutely. Just pick your dietary preference inside the booking drawer (Regular Veg, Jain / No Onion-Garlic, or Less Spicy & Low-Oil). You can also add custom notes like extra rotis or no rice on WhatsApp.',
  },
  {
    question: 'Which areas of Bhopal do you currently deliver to?',
    answer:
      'Our kitchen is located at Ayodhya Bypass (Village Damkheda, Bhopal City East) and delivers daily across Ayodhya Bypass, Ayodhya Nagar, MP Nagar, Arera Colony, Indrapuri, Kolar Road, BHEL, Shahpura, New Market, Awadhpuri, Piplani, and Govindpura.',
  },
];
