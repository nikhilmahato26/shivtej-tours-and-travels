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
  | 'building';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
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

export interface VehicleOption {
  id: string;
  name: string;
  imageKey:
    | 'dzire'
    | 'aura'
    | 'ertiga'
    | 'carens'
    | 'cruiser'
    | 'crysta'
    | 'hycross'
    | 'fortuner'
    | 'tempoTraveller'
    | 'bus';
  imageAlt: string;
  capacityLabel?: string;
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
  | 'Sedan'
  | 'SUV'
  | 'SUV / MUV'
  | 'MUV'
  | 'Premium SUV'
  | 'Tempo Traveller (10–26 Seater)'
  | 'Bus'
  | 'Any Suitable Vehicle';

export type TripTypeOption =
  | 'Pilgrimage Tour'
  | 'Family Tour'
  | 'Holiday Package'
  | 'Outstation Travel'
  | 'Other';

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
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
