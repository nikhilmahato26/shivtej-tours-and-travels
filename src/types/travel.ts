export type IconKey =
  | 'car'
  | 'landmark'
  | 'users'
  | 'compass'
  | 'map-pin'
  | 'sparkles'
  | 'shield-check'
  | 'route'
  | 'sliders'
  | 'building'
  | 'camera'
  | 'award'
  | 'heart';

export type ServicePhotoKey =
  | 'localRental'
  | 'outstationRental'
  | 'familyTours'
  | 'pilgrimageTours'
  | 'groupTransport'
  | 'customPackages';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
  photoKey: ServicePhotoKey;
  photoAlt: string;
  whatsappMessage: string;
}

export interface TravelRouteItem {
  id: string;
  origin: string;
  destination: string;
  label: string;
  category: 'Pilgrimage' | 'Outstation' | 'Pan-India';
  subtitle: string;
  imageKey:
    | 'akkalkot'
    | 'tuljapur'
    | 'pandharpur'
    | 'ganagapur'
    | 'kolhapur'
    | 'pune'
    | 'hyderabad'
    | 'allIndia';
  imageAlt: string;
}

export interface PilgrimageDestination {
  id: string;
  name: string;
  regionLabel: string;
  description: string;
  imageKey: 'akkalkot' | 'tuljapur' | 'pandharpur' | 'ganagapur';
  imageAlt: string;
}

export type FleetImageKey =
  | 'dzire'
  | 'ertiga'
  | 'crysta'
  | 'cruiser'
  | 'tempoTraveller'
  | 'urbania'
  | 'bus';

export interface VehicleOption {
  id: string;
  name: string;
  badgeTitle: string;
  modelSubtitle?: string;
  imageKey: FleetImageKey;
  imageAlt: string;
  capacityLabel: string;
  acLabel: string;
}

export interface VehicleCategory {
  id: string;
  categoryName: string;
  badgeText?: string;
  description: string;
  vehicles: VehicleOption[];
  formPreferenceValue: VehiclePreferenceOption;
}

export type VehiclePreferenceOption =
  | 'Sedan 4+1 (Swift Dzire / Similar) – A/c & Non A/c'
  | 'SUV 6+1 (Maruti Ertiga / Similar) – A/c & Non A/c'
  | 'MUV 6+1 (Innova Crysta / Similar) – A/c & Non A/c'
  | 'Force Cruiser 12+1 – A/c & Non A/c'
  | 'Tempo Traveller 13-26 Seater – A/c & Non A/c'
  | 'Force Urbania 16+1 Seater – A/c'
  | 'Bus / Coach 30-50 Seater – A/c & Non A/c'
  | 'Any Suitable Vehicle';

export type TripTypeOption =
  | 'Pilgrimage Tour'
  | 'Family Tour'
  | 'Holiday Package'
  | 'Outstation Travel'
  | 'Other';

export interface TrustHighlightItem {
  label: string;
  icon: IconKey;
}

export interface BookingStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface TravelEnquiryInput {
  fullName: string;
  phoneNumber: string;
  pickupLocation: string;
  destination: string;
  journeyDate: string;
  returnDate?: string;
  vehiclePreference: VehiclePreferenceOption;
  passengerCount: string;
  tripType: TripTypeOption;
  additionalRequirements?: string;
}
