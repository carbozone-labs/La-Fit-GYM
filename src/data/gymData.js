export const BUSINESS_INFO = {
  name: 'La Fit GYM',
  tagline: 'Premium Fitness Center • Kothrud, Pune',
  address:
    '4th floor, Petrol pump, Karve Rd, opposite Karve Putla, next to HP, Mayur Colony, Kothrud, Pune, Maharashtra 411038',
  shortLocation: 'Karve Putla, Kothrud',
  phoneDisplay: '084088 04848',
  phoneHref: 'tel:+918408804848',
  whatsappNumber: '918408804848',
  hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
  hoursSunday: 'Sun: Closed',
  hoursShort: '6 AM – 11 PM',
  rating: '4.9',
  reviewCount: '54+',
  mapsQuery: 'La+Fit+GYM+Karve+Rd+Kothrud+Pune+411038',
};

export const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength Training',
    badge: 'Biomechanics Lab',
    description:
      'Calibrated free weights, competition racks, and plate-loaded machines engineered for progressive overload and raw power.',
    highlights: ['Olympic Lifting Platforms', 'Heavy Dumbbell Rack (up to 50 kg)', 'Isolated Muscle Stations'],
    span: 'md:col-span-2',
    accent: 'emerald',
    icon: 'Dumbbell',
  },
  {
    id: 'hiit',
    title: 'Functional & HIIT',
    badge: 'Metabolic Conditioning',
    description:
      'High-energy turf zone with kettlebells, battle ropes, plyo boxes, and sleds designed to torch calories and build athletic agility.',
    highlights: ['Sprint Turf Track', 'Kettlebell & TRX Rig', 'Small-Group Conditioning'],
    span: 'md:col-span-1',
    accent: 'cyan',
    icon: 'Flame',
  },
  {
    id: 'cardio',
    title: 'Cardio Zone',
    badge: 'Endurance Deck',
    description:
      'Commercial-grade treadmills, curved air-runners, rowers, and stair climbers overlooking Karve Road.',
    highlights: ['Smart Heart-Rate Consoles', 'Air Bikes & Rowers', 'Panoramic 4th Floor View'],
    span: 'md:col-span-1',
    accent: 'cyan',
    icon: 'Activity',
  },
  {
    id: 'personal',
    title: 'Personal Training',
    badge: '1-on-1 Coaching',
    description:
      'Dedicated certified coaches crafting custom periodized splits, form correction, and weekly progress check-ins.',
    highlights: ['Form & Mobility Screening', 'Custom Split Programming', 'Accountability Tracking'],
    span: 'md:col-span-1',
    accent: 'emerald',
    icon: 'UserCheck',
  },
  {
    id: 'transformation',
    title: 'Transformation Coaching',
    badge: '90-Day Blueprint',
    description:
      'Holistic body recomposition combining sustainable Indian nutrition guidance, strength blocks, and body-composition tracking.',
    highlights: ['Sustainable Meal Frameworks', 'Bi-Weekly InBody Checks', 'Lifestyle & Sleep Habits'],
    span: 'md:col-span-1',
    accent: 'emerald',
    icon: 'Sparkles',
  },
];

export const BILLING_CYCLES = [
  { id: 'monthly', label: 'Monthly', discount: null },
  { id: 'quarterly', label: 'Quarterly', discount: 'Save 20%' },
  { id: 'annual', label: 'Annual', discount: 'Best Value' },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'essential',
    name: 'Essential',
    subtitle: 'Full floor access for self-driven lifters',
    popular: false,
    pricing: {
      monthly: { price: '₹2,000', period: '/mo' },
      quarterly: { price: '₹4,800', period: '/qtr' },
      annual: { price: '₹14,000', period: '/yr' },
    },
    features: [
      'Full Strength & Cardio Zone access',
      'Mon–Sat access (6:00 AM – 11:00 PM)',
      'Locker & shower facility',
      'Initial fitness & movement assessment',
    ],
    cta: 'Book Essential Trial',
  },
  {
    id: 'pro',
    name: 'Pro',
    subtitle: 'Complete training + functional & nutrition edge',
    popular: true,
    pricing: {
      monthly: { price: '₹2,800', period: '/mo' },
      quarterly: { price: '₹7,200', period: '/qtr' },
      annual: { price: '₹21,000', period: '/yr' },
    },
    features: [
      'Everything in Essential',
      'Unlimited Functional & HIIT Turf sessions',
      'Monthly body composition & progress review',
      'Custom starter workout & nutrition guide',
      'Priority peak-hour floor support',
    ],
    cta: 'Claim Pro Free Pass',
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    subtitle: '1-on-1 dedicated coach for accelerated results',
    popular: false,
    pricing: {
      monthly: { price: '₹7,500', period: '/mo' },
      quarterly: { price: '₹19,500', period: '/qtr' },
      annual: { price: '₹68,000', period: '/yr' },
    },
    features: [
      'Everything in Pro membership',
      '12–16 dedicated 1-on-1 PT sessions/month',
      'Personalized hypertrophy or fat-loss blueprint',
      'Weekly WhatsApp check-ins & diet adjustments',
    ],
    cta: 'Consult a Coach',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rohan Deshmukh',
    tag: 'Morning Batch • Strength',
    rating: 5,
    quote:
      'Hands down the cleanest gym around Karve Putla. The equipment is super well-maintained, zero clutter on the floor, and the 6 AM vibe keeps you locked in.',
  },
  {
    id: 2,
    name: 'Sneha Kulkarni',
    tag: 'Evening Member • Transformation',
    rating: 5,
    quote:
      'The trainers at La Fit GYM actually pay attention to your form instead of just standing around. Dropped 6 kg in 3 months with their guidance and diet tips.',
  },
  {
    id: 3,
    name: 'Aditya Joshi',
    tag: 'Mayur Colony • Functional & HIIT',
    rating: 5,
    quote:
      'Great location right on Karve Road, awesome ventilation, and supportive crowd. Whether you are a beginner or lifting heavy, the atmosphere feels premium.',
  },
];
