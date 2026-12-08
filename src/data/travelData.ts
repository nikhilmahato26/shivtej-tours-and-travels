import type {
  BookingStep,
  ServiceItem,
  TravelRouteItem,
  TripTypeOption,
  TrustHighlightItem,
  VehicleCategory,
  VehiclePreferenceOption,
} from '@/types/travel';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'services', label: 'Our Services', path: '/services' },
  { id: 'fleet', label: 'Our Fleet', path: '/fleet' },
  { id: 'destinations', label: 'Destinations', path: '/destinations' },
  { id: 'contact', label: 'Contact Us', path: '/contact' },
] as const;

export const HERO_TRUST_HIGHLIGHTS: readonly TrustHighlightItem[] = [
  { label: 'Well-Maintained Vehicles', icon: 'car' },
  { label: 'Professional Chauffeurs', icon: 'users' },
  { label: 'Safe & Reliable Service', icon: 'shield-check' },
  { label: 'Ideal for Family & Groups', icon: 'heart' },
  { label: 'Affordable & Transparent Pricing', icon: 'award' },
];

export const ABOUT_PILLAR_ITEMS: readonly TrustHighlightItem[] = [
  { label: 'Experienced Team', icon: 'users' },
  { label: 'Reliable Service', icon: 'award' },
  { label: 'Well-Maintained Vehicles', icon: 'car' },
  { label: 'Safety First', icon: 'shield-check' },
  { label: 'Customer Satisfaction', icon: 'heart' },
];

export const SERVICES_TRUST_HIGHLIGHTS: readonly TrustHighlightItem[] = [
  { label: 'Clean & Well-Maintained Vehicles', icon: 'car' },
  { label: 'Professional Chauffeurs', icon: 'users' },
  { label: 'Safe & Reliable Travel', icon: 'shield-check' },
  { label: 'Affordable & Transparent Pricing', icon: 'award' },
];

export const FLEET_TRUST_HIGHLIGHTS: readonly TrustHighlightItem[] = [
  { label: 'Clean & Well-Maintained Fleet', icon: 'car' },
  { label: 'Experienced & Verified Chauffeurs', icon: 'users' },
  { label: 'Safe & Comfortable Travel', icon: 'shield-check' },
  { label: 'Wide Range of Seating Options', icon: 'sliders' },
  { label: 'Affordable & Transparent Pricing', icon: 'award' },
];

export const DESTINATIONS_TRUST_HIGHLIGHTS: readonly TrustHighlightItem[] = [
  { label: 'Clean & Well-Maintained Vehicles', icon: 'car' },
  { label: 'Experienced & Verified Chauffeurs', icon: 'users' },
  { label: 'Safe & Comfortable Travel', icon: 'shield-check' },
  { label: 'Family & Group Travel Solutions', icon: 'heart' },
  { label: 'Customized Tour Packages', icon: 'map-pin' },
];

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: 'local-car-rental',
    title: 'Local Car Rental',
    description:
      'Convenient transportation for local travel, personal visits, shopping and daily needs.',
    icon: 'car',
    photoKey: 'localRental',
    photoAlt: 'ShivTej Tours and Travels white Swift Dzire for local car rental',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Local Car Rental services in Solapur.',
  },
  {
    id: 'outstation-car-rental',
    title: 'Outstation Car Rental',
    description:
      'Comfortable and reliable vehicles for one-way and round-trip journeys.',
    icon: 'route',
    photoKey: 'outstationRental',
    photoAlt: 'Touring MUV travelling comfortably along an open highway',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Outstation Car Rental from Solapur.',
  },
  {
    id: 'family-holiday-tours',
    title: 'Family & Holiday Tours',
    description:
      'Enjoy memorable vacations with your family and friends through customized travel plans.',
    icon: 'camera',
    photoKey: 'familyTours',
    photoAlt: 'Indian family enjoying a scenic mountain viewpoint road trip',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Family and Holiday Tours.',
  },
  {
    id: 'pilgrimage-tours',
    title: 'Pilgrimage Tours',
    description:
      'Comfortable travel arrangements for religious destinations and temple visits.',
    icon: 'landmark',
    photoKey: 'pilgrimageTours',
    photoAlt: 'Golden-hour temple heritage gateway in Maharashtra',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Pilgrimage Tours from Solapur.',
  },
  {
    id: 'group-transportation',
    title: 'Group Transportation',
    description:
      'Spacious Tempo Travellers for family functions, group tours and special occasions.',
    icon: 'users',
    photoKey: 'groupTransport',
    photoAlt: 'ShivTej Tours and Travels spacious white Tempo Traveller',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Group Transportation options.',
  },
  {
    id: 'customized-tour-packages',
    title: 'Customized Tour Packages',
    description:
      'Travel plans designed according to your destination, schedule and budget.',
    icon: 'map-pin',
    photoKey: 'customPackages',
    photoAlt: 'Scenic winding mountain highway through lush green hills',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Customized Tour Packages.',
  },
];

export const MAIN_ROUTES: readonly TravelRouteItem[] = [
  {
    id: 'solapur-akkalkot',
    origin: 'Solapur',
    destination: 'Akkalkot',
    label: 'Akkalkot',
    category: 'Pilgrimage',
    subtitle: 'Seek blessings at the holy abode of Shri Swami Samarth Maharaj.',
    imageKey: 'akkalkot',
    imageAlt: 'Sacred temple courtyard and architecture in Akkalkot',
  },
  {
    id: 'solapur-tuljapur',
    origin: 'Solapur',
    destination: 'Tuljapur',
    label: 'Tuljapur',
    category: 'Pilgrimage',
    subtitle: 'Visit the sacred Tulja Bhavani Temple and experience divine peace.',
    imageKey: 'tuljapur',
    imageAlt: 'Historic hilltop gateway and Tulja Bhavani Temple view in Tuljapur',
  },
  {
    id: 'solapur-pandharpur',
    origin: 'Solapur',
    destination: 'Pandharpur',
    label: 'Pandharpur',
    category: 'Pilgrimage',
    subtitle: 'A revered pilgrimage place dedicated to Lord Vitthal and Rukmini Mata.',
    imageKey: 'pandharpur',
    imageAlt: 'Riverfront stone ghats and heritage temple spires in Pandharpur',
  },
  {
    id: 'solapur-ganagapur',
    origin: 'Solapur',
    destination: 'Ganagapur',
    label: 'Ganagapur',
    category: 'Pilgrimage',
    subtitle: 'A holy place associated with Lord Dattatreya.',
    imageKey: 'ganagapur',
    imageAlt: 'Tranquil riverside temple courtyard and steps in Ganagapur',
  },
  {
    id: 'solapur-kolhapur',
    origin: 'Solapur',
    destination: 'Kolhapur',
    label: 'Kolhapur',
    category: 'Outstation',
    subtitle: "Visit the famous Mahalakshmi Temple and explore the city's heritage.",
    imageKey: 'kolhapur',
    imageAlt: 'Carved stone architecture and spire of Mahalakshmi Temple in Kolhapur',
  },
  {
    id: 'solapur-pune',
    origin: 'Solapur',
    destination: 'Pune',
    label: 'Pune',
    category: 'Outstation',
    subtitle: 'Business hub with great culture, food, shopping & attractions.',
    imageKey: 'pune',
    imageAlt: 'Historic Shaniwar Wada fort entrance in Pune, Maharashtra',
  },
  {
    id: 'solapur-hyderabad',
    origin: 'Solapur',
    destination: 'Hyderabad',
    label: 'Hyderabad',
    category: 'Outstation',
    subtitle: 'A perfect destination for history, culture, food & shopping.',
    imageKey: 'hyderabad',
    imageAlt: 'Iconic Charminar monument in Hyderabad',
  },
  {
    id: 'all-india-outstation',
    origin: 'Solapur',
    destination: 'All India Outstation Travel',
    label: 'And Many More...',
    category: 'Pan-India',
    subtitle:
      'We also arrange customized trips to destinations across Maharashtra and India.',
    imageKey: 'allIndia',
    imageAlt: 'Open scenic green highway across Maharashtra and India',
  },
];

export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = [
  {
    id: 'sedan',
    categoryName: 'Sedan',
    badgeText: '4 + 1 Seater · A/c & Non A/c',
    description:
      'Ideal for Local Travel, Airport Transfers & Outstation Trips.',
    formPreferenceValue: 'Sedan 4+1 (Swift Dzire / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'sedan-4-plus-1',
        name: 'Sedan 4+1',
        badgeTitle: 'Swift Dzire',
        modelSubtitle: 'Swift Dzire / Similar',
        capacityLabel: '4+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'dzire',
        imageAlt: 'ShivTej Tours and Travels white Swift Dzire Sedan 4+1',
      },
    ],
  },
  {
    id: 'suv',
    categoryName: 'SUV',
    badgeText: '6 + 1 Seater · A/c & Non A/c',
    description:
      'Perfect for Families, Weekend Getaways & Long Distance Travel.',
    formPreferenceValue: 'SUV 6+1 (Maruti Ertiga / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'suv-6-plus-1',
        name: 'SUV 6+1',
        badgeTitle: 'Ertiga',
        modelSubtitle: 'Maruti Ertiga / Similar',
        capacityLabel: '6+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'ertiga',
        imageAlt: 'ShivTej Tours and Travels white Maruti Ertiga SUV 6+1',
      },
    ],
  },
  {
    id: 'muv',
    categoryName: 'MUV',
    badgeText: '6 + 1 Seater · A/c & Non A/c',
    description:
      'Premium & Spacious Travel for Family, Corporate & Outstation Trips.',
    formPreferenceValue: 'MUV 6+1 (Innova Crysta / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'muv-6-plus-1',
        name: 'MUV 6+1',
        badgeTitle: 'Innova Crysta',
        modelSubtitle: 'Innova Crysta / Similar',
        capacityLabel: '6+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'crysta',
        imageAlt: 'ShivTej Tours and Travels white Toyota Innova Crysta MUV 6+1',
      },
    ],
  },
  {
    id: 'force-cruiser',
    categoryName: 'Force Cruiser',
    badgeText: '12 + 1 Seater · A/c & Non A/c',
    description:
      'Comfortable Group Travel for Family Trips, Tours & Pilgrimages.',
    formPreferenceValue: 'Force Cruiser 12+1 – A/c & Non A/c',
    vehicles: [
      {
        id: 'force-cruiser-12-plus-1',
        name: 'Force Cruiser 12+1',
        badgeTitle: 'Force Cruiser',
        modelSubtitle: '12+1 Seater Group Utility Vehicle',
        capacityLabel: '12+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'cruiser',
        imageAlt: 'ShivTej Tours and Travels white Force Cruiser 12+1',
      },
    ],
  },
  {
    id: 'tempo-traveller',
    categoryName: 'Tempo Traveller',
    badgeText: '13-26 Seater · A/c & Non A/c',
    description:
      'Spacious Tempo Travellers for Family Functions, Pilgrimage Tours & Group Journeys.',
    formPreferenceValue: 'Tempo Traveller 13-26 Seater – A/c & Non A/c',
    vehicles: [
      {
        id: 'tempo-traveller-13-26',
        name: 'Tempo Traveller',
        badgeTitle: 'Tempo Traveller',
        modelSubtitle: '13-26 Seater Group Coach',
        capacityLabel: '13-26 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'tempoTraveller',
        imageAlt: 'ShivTej Tours and Travels white Tempo Traveller 13-26 Seater',
      },
    ],
  },
  {
    id: 'force-urbania',
    categoryName: 'Force Urbania',
    badgeText: '16 + 1 Seater · A/c',
    description:
      'Premium Group Travel with More Space & Comfort.',
    formPreferenceValue: 'Force Urbania 16+1 Seater – A/c',
    vehicles: [
      {
        id: 'force-urbania-16-plus-1',
        name: 'Force Urbania',
        badgeTitle: 'Force Urbania',
        modelSubtitle: '16+1 Seater Luxury Van',
        capacityLabel: '16+1 Seater',
        acLabel: 'A/c',
        imageKey: 'urbania',
        imageAlt: 'ShivTej Tours and Travels Force Urbania 16+1 Seater A/c',
      },
    ],
  },
  {
    id: 'bus-coach',
    categoryName: 'Bus / Coach',
    badgeText: '30-50 Seater · A/c & Non A/c',
    description:
      'Ideal for Large Groups, Corporate Tours, Events & Long Journeys.',
    formPreferenceValue: 'Bus / Coach 30-50 Seater – A/c & Non A/c',
    vehicles: [
      {
        id: 'bus-coach-30-50',
        name: 'Bus / Coach',
        badgeTitle: 'Bus (Tourist Coach)',
        modelSubtitle: '30-50 Seater Tourist Bus',
        capacityLabel: '30-50 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'bus',
        imageAlt: 'ShivTej Tours and Travels 30-50 Seater Tourist Bus / Coach',
      },
    ],
  },
];

export const HOW_TO_BOOK_STEPS: readonly BookingStep[] = [
  {
    stepNumber: '01',
    title: 'Share Your Travel Plan',
    description:
      'Tell us your pickup location, destination, journey date and preferred vehicle.',
  },
  {
    stepNumber: '02',
    title: 'Choose Your Vehicle',
    description:
      'Explore the suitable vehicle categories for your travel requirements.',
  },
  {
    stepNumber: '03',
    title: 'Connect and Confirm',
    description:
      'Contact our team to discuss your enquiry and confirm the travel arrangements.',
  },
];

export const VEHICLE_PREFERENCE_OPTIONS: readonly VehiclePreferenceOption[] = [
  'Sedan 4+1 (Swift Dzire / Similar) – A/c & Non A/c',
  'SUV 6+1 (Maruti Ertiga / Similar) – A/c & Non A/c',
  'MUV 6+1 (Innova Crysta / Similar) – A/c & Non A/c',
  'Force Cruiser 12+1 – A/c & Non A/c',
  'Tempo Traveller 13-26 Seater – A/c & Non A/c',
  'Force Urbania 16+1 Seater – A/c',
  'Bus / Coach 30-50 Seater – A/c & Non A/c',
  'Any Suitable Vehicle',
];

export const TRIP_TYPE_OPTIONS: readonly TripTypeOption[] = [
  'Pilgrimage Tour',
  'Family Tour',
  'Holiday Package',
  'Outstation Travel',
  'Other',
];
