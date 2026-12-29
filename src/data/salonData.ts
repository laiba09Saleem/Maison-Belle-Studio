export interface StudioConfig {
  brandName: string;
  tagline: string;
  shortDescription: string;
  /** Replace with the salon owner's real WhatsApp number (international format, digits only) */
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneDisplay: string;
  email: string;
  addressLines: string[];
  districtLabel: string;
  openingHours: { days: string; hours: string }[];
  socials: { label: string; handle: string }[];
}

export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'Maison Belle Studio',
  tagline: 'Where Beauty Meets Elegance.',
  shortDescription:
    'A calm, appointment-only beauty studio specializing in tailored hair artistry, luminous bridal makeup, restorative skincare, and quiet self-care rituals.',
  whatsappNumber: '15550192834',
  whatsappDisplay: '+1 (555) 019-2834',
  phoneDisplay: '+1 (555) 019-2834',
  email: 'hello@maisonbellestudio.example',
  addressLines: [
    '248 Atelier Promenade, Suite 4B',
    'Sample District · Replaceable Demo Address',
  ],
  districtLabel: 'Demo Studio Location',
  openingHours: [
    { days: 'Tuesday – Friday', hours: '09:30 – 19:30' },
    { days: 'Saturday', hours: '09:00 – 18:00' },
    { days: 'Sunday', hours: '11:00 – 16:30' },
    { days: 'Monday', hours: 'Closed for Private Training' },
  ],
  socials: [
    { label: 'Instagram', handle: '@maisonbellestudio.demo' },
    { label: 'Pinterest', handle: 'maisonbellestudio' },
    { label: 'WhatsApp', handle: 'Message Concierge' },
  ],
};

export const IMAGES = {
  heroInterior: '/src/assets/images/hero_salon_interior_1798514474650.jpg',
  aboutCraft: '/src/assets/images/about_studio_craft_1798514475848.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1798514475635.jpg',
  bridalMakeup: '/src/assets/images/service_bridal_makeup_1798514477786.jpg',
  facialSkincare: '/src/assets/images/service_facial_skincare_1798514477236.jpg',
  manicureNails: '/src/assets/images/service_manicure_nails_1798514476147.jpg',
  hairColoring: '/src/assets/images/service_hair_coloring_1798514973430.jpg',
  hairTreatment: '/src/assets/images/service_hair_treatment_1798514972844.jpg',
  partyMakeup: '/src/assets/images/service_party_makeup_1798514973378.jpg',
  hairSpa: '/src/assets/images/service_hair_spa_1798514973127.jpg',
} as const;

export type ServiceCategory = 'All' | 'Hair' | 'Makeup' | 'Skincare & Spa' | 'Nails';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Hair',
  'Makeup',
  'Skincare & Spa',
  'Nails',
];

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
  startingPrice: string;
  duration: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircut-styling',
    index: '01',
    name: 'Haircut & Styling',
    category: 'Hair',
    description:
      'Precision shaping tailored to face geometry and natural texture, finished with a luminous signature blowout.',
    startingPrice: '$85',
    duration: '60 min',
    image: IMAGES.hairStyling,
    imageAlt: 'Dimensional brunette hair styled in soft glossy waves at Maison Belle Studio',
  },
  {
    id: 'bridal-makeup',
    index: '02',
    name: 'Bridal Makeup',
    category: 'Makeup',
    description:
      'Soft-focus, camera-ready complexion artistry designed to last gracefully from morning vows to evening celebration.',
    startingPrice: '$260',
    duration: '120 min',
    image: IMAGES.bridalMakeup,
    imageAlt: 'Serene bride with luminous natural makeup and pearl earrings in warm ivory silk',
  },
  {
    id: 'facial-skincare',
    index: '03',
    name: 'Facial & Skincare',
    category: 'Skincare & Spa',
    description:
      'A calming botanical facial incorporating lymphatic sculpting, gentle resurfacing, and deep barrier hydration.',
    startingPrice: '$130',
    duration: '75 min',
    image: IMAGES.facialSkincare,
    imageAlt: 'Esthetician gently massaging botanical cream during a calming facial treatment',
  },
  {
    id: 'manicure-pedicure',
    index: '04',
    name: 'Manicure & Pedicure',
    category: 'Nails',
    description:
      'Refined cuticle care, aromatic soak, exfoliation, and high-gloss neutral polish finished with nourishing oil.',
    startingPrice: '$95',
    duration: '75 min',
    image: IMAGES.manicureNails,
    imageAlt: 'Graceful hands with sheer milky nude manicure resting on warm beige travertine',
  },
  {
    id: 'hair-coloring',
    index: '05',
    name: 'Hair Coloring',
    category: 'Hair',
    description:
      'Custom dimensional balayage, root melts, or luminous gloss toners blended with ammonia-gentle formulations.',
    startingPrice: '$165',
    duration: '150 min',
    image: IMAGES.hairColoring,
    imageAlt: 'Colorist delicately painting warm caramel balayage highlights onto silky brunette hair',
  },
  {
    id: 'hair-treatment',
    index: '06',
    name: 'Hair Treatment',
    category: 'Hair',
    description:
      'Targeted bond-repair and keratin silk infusion to restore elasticity, softness, and mirror-like shine.',
    startingPrice: '$110',
    duration: '50 min',
    image: IMAGES.hairTreatment,
    imageAlt: 'Stylist applying a rich ivory botanical conditioning treatment through glossy chestnut hair',
  },
  {
    id: 'party-makeup',
    index: '07',
    name: 'Party Makeup',
    category: 'Makeup',
    description:
      'Polished evening or event makeup ranging from effortless sunlit radiance to defined classic glamour.',
    startingPrice: '$125',
    duration: '60 min',
    image: IMAGES.partyMakeup,
    imageAlt: 'Elegant woman in champagne satin gown wearing warm luminous evening party makeup',
  },
  {
    id: 'hair-spa',
    index: '08',
    name: 'Hair Spa',
    category: 'Skincare & Spa',
    description:
      'Restorative scalp purification, warm herbal steam, acupressure massage, and intensive botanical conditioning.',
    startingPrice: '$105',
    duration: '60 min',
    image: IMAGES.hairSpa,
    imageAlt: 'Relaxing head and hair spa treatment with gentle warm water and aromatic steam mist',
  },
];

export const BRAND_VALUES = [
  {
    index: '01',
    title: 'Expertise',
    description:
      'Thoughtfully trained stylists, colorists, and estheticians dedicated to disciplined craft and natural proportion.',
  },
  {
    index: '02',
    title: 'Elegance',
    description:
      'An unhurried, quiet environment dressed in warm travertine, natural linen, and soft daylight.',
  },
  {
    index: '03',
    title: 'Personal Care',
    description:
      'Every appointment begins with a genuine consultation shaped around your routine, features, and comfort.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  alt: string;
  layoutClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'interior-suite',
    title: 'The Main Atelier',
    category: 'Salon Interiors',
    caption: 'Sunlit arched mirrors, cream boucle seating, and warm limewash plaster walls.',
    src: IMAGES.heroInterior,
    alt: 'Maison Belle Studio salon interior with arched brass mirrors and cream boucle chairs',
    layoutClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'hair-finish',
    title: 'Sculpted Warm Waves',
    category: 'Hair Styling & Color',
    caption: 'Glossy brunette dimension styled with soft movement and natural light reflection.',
    src: IMAGES.hairStyling,
    alt: 'Glossy brunette balayage waves photographed in soft warm light',
    layoutClass: 'md:col-span-7',
  },
  {
    id: 'bridal-look',
    title: 'Timeless Bridal Finish',
    category: 'Bridal Makeup',
    caption: 'Dewy luminous skin paired with soft champagne tones and classic low chignon.',
    src: IMAGES.bridalMakeup,
    alt: 'Natural editorial bridal makeup portrait in warm ivory silk robe',
    layoutClass: 'md:col-span-4',
  },
  {
    id: 'nail-art',
    title: 'Sheer Neutral Manicure',
    category: 'Nail Art',
    caption: 'Almond shaping finished in a translucent milky nude gloss on warm stone.',
    src: IMAGES.manicureNails,
    alt: 'Sheer milky nude almond manicure beside ceramic teacup and garden rose',
    layoutClass: 'md:col-span-3',
  },
  {
    id: 'facial-ritual',
    title: 'Botanical Facial Ritual',
    category: 'Skincare',
    caption: 'Unhurried sculptural massage in our quiet linen-draped treatment room.',
    src: IMAGES.facialSkincare,
    alt: 'Calm spa facial massage in sunlit neutral treatment room',
    layoutClass: 'md:col-span-7',
  },
  {
    id: 'studio-tools',
    title: 'Curated Studio Essentials',
    category: 'Craft & Rituals',
    caption: 'Tortoiseshell brass combs, botanical oils, and crisp organic linen prepared fresh.',
    src: IMAGES.aboutCraft,
    alt: 'Artisanal comb, amber botanical oil bottle, linen towel, and white rose on travertine',
    layoutClass: 'md:col-span-5',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'professionals',
    title: 'Experienced Professionals',
    description:
      'Senior stylists, makeup artists, and skin therapists with years of refined studio and bridal experience.',
    icon: 'award',
  },
  {
    id: 'personalized',
    title: 'Personalized Beauty Services',
    description:
      'Bespoke consultations that adapt every cut, shade, and skincare protocol to your individual features.',
    icon: 'compass',
  },
  {
    id: 'products',
    title: 'Premium Products',
    description:
      'Curated salon-grade hair, skin, and nail formulations chosen for gentle efficacy and lasting brilliance.',
    icon: 'droplets',
  },
  {
    id: 'environment',
    title: 'Relaxing Environment',
    description:
      'A calm, clutter-free sanctuary designed for unhurried appointments, soft light, and herbal refreshment.',
    icon: 'sun',
  },
] as const;

export interface OfferPackage {
  id: string;
  label: string;
  title: string;
  price: string;
  savingsNote: string;
  duration: string;
  description: string;
  includes: string[];
  linkedService: string;
}

export const SPECIAL_OFFERS: OfferPackage[] = [
  {
    id: 'signature-refresh',
    label: 'Package 01',
    title: 'The Signature Refresh',
    price: '$175',
    savingsNote: 'Value $200 · Save $25',
    duration: '120 min',
    description:
      'An effortless seasonal reset combining precision hair styling with deep restorative nourishment.',
    includes: [
      'Haircut & Signature Blowout',
      'Botanical Conditioning Hair Treatment',
      'Herbal Scalp Massage & Refreshment',
    ],
    linkedService: 'Haircut & Styling',
  },
  {
    id: 'quiet-escape',
    label: 'Package 02',
    title: 'The Quiet Escape',
    price: '$210',
    savingsNote: 'Value $235 · Save $25',
    duration: '150 min',
    description:
      'Two serene hours devoted entirely to luminous skin and impeccably groomed hands and feet.',
    includes: [
      'Botanical Facial & Sculpting Massage',
      'Classic Manicure & Pedicure',
      'Complimentary Artisanal Tea Service',
    ],
    linkedService: 'Facial & Skincare',
  },
  {
    id: 'bridal-atelier',
    label: 'Package 03',
    title: 'The Bridal Atelier',
    price: '$420',
    savingsNote: 'Value $485 · Save $65',
    duration: 'Split Visits',
    description:
      'Thoughtful preparation designed for brides seeking luminous skin, timeless makeup, and calm pacing.',
    includes: [
      'Pre-Wedding Consultation & Trial Session',
      'Wedding Day Bridal Makeup',
      'Pre-Event Radiance Facial & Nail Polish',
    ],
    linkedService: 'Bridal Makeup',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  service: string;
  label: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Walking into the studio feels like pressing pause on the city. My color blended effortlessly and the entire appointment was wonderfully calm from start to finish.',
    author: 'Claire M.',
    service: 'Hair Coloring & Styling',
    label: 'Sample Demo Review',
  },
  {
    id: 'sample-2',
    quote:
      'My bridal makeup looked luminous in daylight and felt completely weightless all evening. The consultation made me feel heard without ever rushing a single detail.',
    author: 'Hannah L.',
    service: 'Bridal Makeup',
    label: 'Sample Demo Review',
  },
  {
    id: 'sample-3',
    quote:
      'The facial suite is serene, warm, and spotlessly maintained. My skin stayed visibly hydrated and rested for days afterward — an easy favorite ritual.',
    author: 'Nadia R.',
    service: 'Facial & Skincare',
    label: 'Sample Demo Review',
  },
];

export const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];

export function buildWhatsAppUrl(message: string): string {
  const digits = STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
