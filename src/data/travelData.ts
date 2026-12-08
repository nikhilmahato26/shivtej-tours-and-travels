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
    badgeText: '4+1 Seater · A/c & Non A/c',
    description:
      'Comfortable 4+1 sedan options (Swift Dzire / Similar) available in A/c & Non A/c for everyday travel and outstation journeys.',
    formPreferenceValue: 'Sedan 4+1 (Swift Dzire / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'sedan-4-plus-1',
        name: 'Sedan 4+1',
        modelSubtitle: 'Swift Dzire / Similar',
        capacityLabel: '4+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'dzire',
        imageAlt: 'ShivTej Tours and Travels white Swift Dzire Sedan 4+1 vehicle',
      },
    ],
  },
  {
    id: 'suv',
    categoryName: 'SUV',
    badgeText: '6+1 Seater · A/c & Non A/c',
    description:
      'Spacious 6+1 SUV options (Maruti Ertiga / Similar) in A/c & Non A/c suitable for family trips and group travel.',
    formPreferenceValue: 'SUV 6+1 (Maruti Ertiga / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'suv-6-plus-1',
        name: 'SUV 6+1',
        modelSubtitle: 'Maruti Ertiga / Similar',
        capacityLabel: '6+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'ertiga',
        imageAlt: 'ShivTej Tours and Travels white Maruti Ertiga SUV 6+1 vehicle',
      },
    ],
  },
  {
    id: 'muv',
    categoryName: 'MUV',
    badgeText: '6+1 Seater · A/c & Non A/c',
    description:
      'Spacious 6+1 MUV options (Innova Crysta / Similar) available in A/c & Non A/c for comfortable family and longer-distance journeys.',
    formPreferenceValue: 'MUV 6+1 (Innova Crysta / Similar) – A/c & Non A/c',
    vehicles: [
      {
        id: 'muv-6-plus-1',
        name: 'MUV 6+1',
        modelSubtitle: 'Innova Crysta / Similar',
        capacityLabel: '6+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'crysta',
        imageAlt: 'ShivTej Tours and Travels white Toyota Innova Crysta MUV 6+1 vehicle',
      },
    ],
  },
  {
    id: 'force-cruiser',
    categoryName: 'Force Cruiser',
    badgeText: '12+1 Seater · A/c & Non A/c',
    description:
      'Practical 12+1 Seater Force Cruiser available in A/c & Non A/c for larger family trips and regional group travel.',
    formPreferenceValue: 'Force Cruiser 12+1 – A/c & Non A/c',
    vehicles: [
      {
        id: 'force-cruiser-12-plus-1',
        name: 'Force Cruiser 12+1',
        modelSubtitle: '12+1 Seater Utility Group Vehicle',
        capacityLabel: '12+1 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'cruiser',
        imageAlt: 'ShivTej Tours and Travels white Force Cruiser 12+1 vehicle',
      },
    ],
  },
  {
    id: 'tempo-traveller',
    categoryName: 'Tempo Traveller',
    badgeText: '13-26 Seater · A/c & Non A/c',
    description:
      'Group travel Tempo Traveller options from 13 to 26 Seater available in A/c & Non A/c for family outings, pilgrimage tours and larger journeys.',
    formPreferenceValue: 'Tempo Traveller 13-26 Seater – A/c & Non A/c',
    vehicles: [
      {
        id: 'tempo-traveller-13-26',
        name: 'Tempo Traveller',
        modelSubtitle: '13-26 Seater Group Coach',
        capacityLabel: '13-26 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'tempoTraveller',
        imageAlt: 'ShivTej Tours and Travels white Tempo Traveller 13 to 26 seater vehicle',
      },
    ],
  },
  {
    id: 'force-urbania',
    categoryName: 'Force Urbania',
    badgeText: '16+1 Seater · A/c',
    description:
      'Modern Force Urbania 16+1 Seater A/c vehicle offering comfortable group travel for family tours, pilgrimage visits and outstation journeys.',
    formPreferenceValue: 'Force Urbania 16+1 Seater – A/c',
    vehicles: [
      {
        id: 'force-urbania-16-plus-1',
        name: 'Force Urbania',
        modelSubtitle: '16+1 Seater Luxury Van',
        capacityLabel: '16+1 Seater',
        acLabel: 'A/c',
        imageKey: 'urbania',
        imageAlt: 'ShivTej Tours and Travels Force Urbania 16+1 Seater A/c vehicle',
      },
    ],
  },
  {
    id: 'bus-coach',
    categoryName: 'Bus / Coach',
    badgeText: '30-50 Seater · A/c & Non A/c',
    description:
      'Spacious 30 to 50 Seater Bus and Coach options in A/c & Non A/c for larger groups, pilgrimage tours and customized travel requirements.',
    formPreferenceValue: 'Bus / Coach 30-50 Seater – A/c & Non A/c',
    vehicles: [
      {
        id: 'bus-coach-30-50',
        name: 'Bus / Coach',
        modelSubtitle: '30-50 Seater Tourist Bus',
        capacityLabel: '30-50 Seater',
        acLabel: 'A/c & Non A/c',
        imageKey: 'bus',
        imageAlt: 'ShivTej Tours and Travels 30 to 50 Seater tourist Bus and Coach',
      },
    ],
  },
];

export const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    id: 'multiple-categories',
    title: 'Multiple Vehicle Categories',
    description:
      'Choose from Sedan (4+1), SUV (6+1), MUV (6+1), Force Cruiser (12+1), Tempo Traveller (13-26 Seater), Force Urbania (16+1) and Bus / Coach (30-50 Seater).',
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
      'Spacious A/c & Non A/c vehicle choices tailored for family outings and holiday plans.',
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
