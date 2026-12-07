import type {
  BookingStep,
  PilgrimageDestination,
  ServiceItem,
  TravelRouteItem,
  TripTypeOption,
  VehicleCategory,
  VehiclePreferenceOption,
  WhyChooseItem,
} from '@/types/travel';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'fleet', label: 'Our Fleet', path: '/fleet' },
  { id: 'destinations', label: 'Destinations', path: '/destinations' },
  { id: 'contact', label: 'Contact', path: '/contact' },
] as const;

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: 'car-rental',
    title: 'Car Rental Services',
    description:
      'Choose from a range of vehicle categories for local travel, outstation journeys and customized travel requirements.',
    icon: 'car',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Car Rental Services. Please share the available travel options.',
  },
  {
    id: 'pilgrimage-tours',
    title: 'Pilgrimage Tours',
    description:
      'Plan comfortable journeys from Solapur to important pilgrimage destinations including Akkalkot, Tuljapur, Pandharpur and Ganagapur.',
    icon: 'landmark',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Pilgrimage Tours from Solapur. Please share the available travel options.',
  },
  {
    id: 'family-tours',
    title: 'Family Tours',
    description:
      'Travel together with your family using suitable vehicle options for comfortable trips and memorable journeys.',
    icon: 'users',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Family Tours. Please share the available travel options.',
  },
  {
    id: 'holiday-packages',
    title: 'Holiday Packages',
    description:
      'Explore holiday travel options and plan your next trip with customized travel enquiries.',
    icon: 'compass',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Holiday Packages. Please share the available travel options.',
  },
  {
    id: 'outstation-travel',
    title: 'Outstation Travel',
    description:
      'Travel from Solapur to destinations such as Kolhapur, Pune, Hyderabad and other major destinations across India.',
    icon: 'map-pin',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Outstation Travel from Solapur. Please share the available travel options.',
  },
  {
    id: 'customized-travel',
    title: 'Customized Travel Services',
    description:
      'Discuss your travel plans and requirements with ShivTej Tours and Travels to enquire about a suitable travel arrangement.',
    icon: 'sliders',
    whatsappMessage:
      'Hello ShivTej Tours and Travels, I would like to enquire about Customized Travel Services. Please share the available travel options.',
  },
];

export const MAIN_ROUTES: readonly TravelRouteItem[] = [
  {
    id: 'solapur-akkalkot',
    origin: 'Solapur',
    destination: 'Akkalkot',
    label: 'Solapur to Akkalkot',
    category: 'Pilgrimage',
    subtitle: 'Peaceful travel option for devotees visiting Akkalkot.',
    imageKey: 'akkalkot',
    imageAlt: 'Traditional sandstone temple courtyard in Akkalkot in warm morning light',
  },
  {
    id: 'solapur-tuljapur',
    origin: 'Solapur',
    destination: 'Tuljapur',
    label: 'Solapur to Tuljapur',
    category: 'Pilgrimage',
    subtitle: 'Comfortable road journeys from Solapur to Tuljapur.',
    imageKey: 'tuljapur',
    imageAlt: 'Historic hilltop stone fort gateway and temple entrance in Tuljapur, Maharashtra',
  },
  {
    id: 'solapur-pandharpur',
    origin: 'Solapur',
    destination: 'Pandharpur',
    label: 'Solapur to Pandharpur',
    category: 'Pilgrimage',
    subtitle: 'Convenient travel arrangements for families visiting Pandharpur.',
    imageKey: 'pandharpur',
    imageAlt: 'Calm riverfront stone ghats and heritage temple architecture in Pandharpur',
  },
  {
    id: 'solapur-ganagapur',
    origin: 'Solapur',
    destination: 'Ganagapur',
    label: 'Solapur to Ganagapur',
    category: 'Pilgrimage',
    subtitle: 'Reliable car and group travel enquiries for Ganagapur.',
    imageKey: 'ganagapur',
    imageAlt: 'Tranquil riverside temple steps and shaded heritage courtyard in Ganagapur',
  },
  {
    id: 'solapur-kolhapur',
    origin: 'Solapur',
    destination: 'Kolhapur',
    label: 'Solapur to Kolhapur',
    category: 'Outstation',
    subtitle: 'Direct outstation travel from Solapur to Kolhapur.',
    imageKey: 'kolhapur',
    imageAlt: 'Heritage Indo-Saracenic stone palace facade and landscaped garden in Kolhapur',
  },
  {
    id: 'solapur-pune',
    origin: 'Solapur',
    destination: 'Pune',
    label: 'Solapur to Pune',
    category: 'Outstation',
    subtitle: 'Comfortable intercity car rental from Solapur to Pune.',
    imageKey: 'pune',
    imageAlt: 'Scenic expressway curving through lush green hills near Pune, Maharashtra',
  },
  {
    id: 'solapur-hyderabad',
    origin: 'Solapur',
    destination: 'Hyderabad',
    label: 'Solapur to Hyderabad',
    category: 'Outstation',
    subtitle: 'Convenient outstation trips from Solapur to Hyderabad.',
    imageKey: 'hyderabad',
    imageAlt: 'Historic Charminar monument arches and busy street scene in Hyderabad',
  },
  {
    id: 'all-india-outstation',
    origin: 'Solapur',
    destination: 'All India Outstation Travel',
    label: 'All India Outstation Travel',
    category: 'Pan-India',
    subtitle: 'Customized outstation journeys to destinations across India.',
    imageKey: 'allIndia',
    imageAlt: 'Open scenic Indian national highway stretching across sunlit plains',
  },
];

export const PILGRIMAGE_DESTINATIONS: readonly PilgrimageDestination[] = [
  {
    id: 'akkalkot',
    name: 'Akkalkot',
    regionLabel: 'Solapur District, Maharashtra',
    description:
      'A serene pilgrimage destination near Solapur, ideal for individual travellers and family visits.',
    imageKey: 'akkalkot',
    imageAlt: 'Peaceful sandstone temple courtyard and shade trees in Akkalkot',
  },
  {
    id: 'tuljapur',
    name: 'Tuljapur',
    regionLabel: 'Maharashtra',
    description:
      'A revered hillside pilgrimage town visited by families and devotees travelling from Solapur.',
    imageKey: 'tuljapur',
    imageAlt: 'Historic hilltop stone fort ramparts and heritage gateway in Tuljapur',
  },
  {
    id: 'pandharpur',
    name: 'Pandharpur',
    regionLabel: 'Solapur District, Maharashtra',
    description:
      'A cherished sacred destination along the riverfront, well suited for family and group journeys.',
    imageKey: 'pandharpur',
    imageAlt: 'Serene morning light over stone ghats and heritage spires in Pandharpur',
  },
  {
    id: 'ganagapur',
    name: 'Ganagapur',
    regionLabel: 'Kalaburagi District, Karnataka',
    description:
      'A tranquil spiritual destination accessible by road from Solapur for peaceful family visits.',
    imageKey: 'ganagapur',
    imageAlt: 'Calm morning stone steps and riverfront temple architecture in Ganagapur',
  },
];

export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = [
  {
    id: 'sedan',
    categoryName: 'Sedan',
    description:
      'Comfortable sedan options for everyday travel and convenient outstation journeys.',
    formPreferenceValue: 'Sedan',
    vehicles: [
      {
        id: 'swift-dzire',
        name: 'Maruti Suzuki Swift Dzire',
        imageKey: 'dzire',
        imageAlt: 'Representative pearl-white sedan in the Maruti Suzuki Swift Dzire style',
      },
      {
        id: 'hyundai-aura',
        name: 'Hyundai Aura',
        imageKey: 'aura',
        imageAlt: 'Representative metallic-silver sedan in the Hyundai Aura style',
      },
    ],
  },
  {
    id: 'suv',
    categoryName: 'SUV',
    description:
      'Spacious vehicle options suitable for family journeys and comfortable group travel.',
    formPreferenceValue: 'SUV',
    vehicles: [
      {
        id: 'maruti-ertiga',
        name: 'Maruti Suzuki Ertiga',
        imageKey: 'ertiga',
        imageAlt: 'Representative pearl-white family MPV in the Maruti Suzuki Ertiga style',
      },
      {
        id: 'kia-carens',
        name: 'Kia Carens',
        imageKey: 'carens',
        imageAlt: 'Representative slate-blue modern family vehicle in the Kia Carens style',
      },
    ],
  },
  {
    id: 'suv-muv',
    categoryName: 'SUV / MUV',
    description: 'A practical vehicle category for group and travel requirements.',
    formPreferenceValue: 'SUV / MUV',
    vehicles: [
      {
        id: 'force-cruiser',
        name: 'Force Cruiser',
        imageKey: 'cruiser',
        imageAlt: 'Representative white utility passenger vehicle in the Force Cruiser style',
      },
    ],
  },
  {
    id: 'muv',
    categoryName: 'MUV',
    description:
      'Spacious MUV options for comfortable family and longer-distance journeys.',
    formPreferenceValue: 'MUV',
    vehicles: [
      {
        id: 'innova-crysta',
        name: 'Toyota Innova Crysta',
        imageKey: 'crysta',
        imageAlt: 'Representative pearl-white executive MUV in the Toyota Innova Crysta style',
      },
      {
        id: 'innova-hycross',
        name: 'Toyota Innova Hycross',
        imageKey: 'hycross',
        imageAlt: 'Representative silver-grey modern MUV in the Toyota Innova Hycross style',
      },
    ],
  },
  {
    id: 'premium-suv',
    categoryName: 'Premium SUV',
    description:
      'A premium SUV option for those seeking a distinctive travel experience.',
    formPreferenceValue: 'Premium SUV',
    vehicles: [
      {
        id: 'toyota-fortuner',
        name: 'Toyota Fortuner',
        imageKey: 'fortuner',
        imageAlt: 'Representative white full-size SUV in the Toyota Fortuner style',
      },
    ],
  },
  {
    id: 'tempo-traveller',
    categoryName: 'Tempo Traveller',
    badgeText: '10–26 Seater',
    description:
      'Group travel options for family outings, pilgrimage tours and larger journeys.',
    formPreferenceValue: 'Tempo Traveller (10–26 Seater)',
    vehicles: [
      {
        id: 'tempo-traveller-range',
        name: 'Tempo Traveller',
        capacityLabel: '10 to 26 Seater',
        imageKey: 'tempoTraveller',
        imageAlt: 'Representative white tourist Tempo Traveller minibus for 10 to 26 passengers',
      },
    ],
  },
  {
    id: 'buses',
    categoryName: 'Buses',
    description:
      'Bus travel options for larger groups and customized transportation requirements.',
    formPreferenceValue: 'Bus',
    vehicles: [
      {
        id: 'all-types-of-buses',
        name: 'All Types of Buses',
        imageKey: 'bus',
        imageAlt: 'Representative modern tourist coach bus for group travel enquiries',
      },
    ],
  },
];

export const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    id: 'multiple-categories',
    title: 'Multiple Vehicle Categories',
    description:
      'Select from sedans, SUVs, MUVs, Premium SUVs, Tempo Travellers (10–26 Seater) and buses.',
    icon: 'car',
  },
  {
    id: 'pilgrimage-options',
    title: 'Pilgrimage Travel Options',
    description:
      'Dedicated road travel services from Solapur to Akkalkot, Tuljapur, Pandharpur and Ganagapur.',
    icon: 'landmark',
  },
  {
    id: 'family-tour-services',
    title: 'Family Tour Services',
    description:
      'Spacious and comfortable vehicle choices tailored for family outings and holiday plans.',
    icon: 'users',
  },
  {
    id: 'customized-requirements',
    title: 'Customized Travel Requirements',
    description:
      'Flexible travel planning built around your pickup point, destination and group size.',
    icon: 'sliders',
  },
  {
    id: 'solapur-based',
    title: 'Solapur-Based Travel Services',
    description:
      'Conveniently located at Soregaon, Vijapur Road in Solapur for direct local coordination.',
    icon: 'building',
  },
  {
    id: 'outstation-india',
    title: 'Outstation Travel Across India',
    description:
      'Travel smoothly from Solapur to Kolhapur, Pune, Hyderabad and major destinations across India.',
    icon: 'route',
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
  'Sedan',
  'SUV',
  'SUV / MUV',
  'MUV',
  'Premium SUV',
  'Tempo Traveller (10–26 Seater)',
  'Bus',
  'Any Suitable Vehicle',
];

export const TRIP_TYPE_OPTIONS: readonly TripTypeOption[] = [
  'Pilgrimage Tour',
  'Family Tour',
  'Holiday Package',
  'Outstation Travel',
  'Other',
];
