import type { TravelEnquiryInput } from '@/types/travel';

export interface BusinessConfig {
  name: string;
  wordmarkUpper: string;
  tagline: string;
  brandHighlight: string;
  businessType: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  email: string;
  emailHref: string;
  addressLines: readonly string[];
  fullAddress: string;
  cityStateCountry: string;
  canonicalUrlPlaceholder: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  /**
   * Temporary brand identity setup:
   * When the official business logo file is ready, place it in `public/` or import it
   * and set `logoSrc` to its URL/path. BrandLogo will automatically swap from the
   * temporary travel-inspired icon + text identity to the official logo asset.
   */
  branding: {
    logoSrc: string | null;
    logoAlt: string;
    isTemporaryIdentity: boolean;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

const fullAddressText =
  'At Soregaon, Near VVP College, Vijapur Road, Solapur, Maharashtra – 413004, India.';

const mapsQuery = encodeURIComponent(
  'At Soregaon, Near VVP College, Vijapur Road, Solapur, Maharashtra 413004, India',
);

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'ShivTej Tours and Travels',
  wordmarkUpper: 'SHIVTEJ TOURS AND TRAVELS',
  tagline: 'Your Journey, Our Priority.',
  brandHighlight: 'Your Trusted Travel Partner in Solapur',
  businessType: 'Tours, Travels and Car Rental Services.',
  description:
    'ShivTej Tours and Travels specializes in travel services from Solapur to Akkalkot, Tuljapur, Pandharpur, Ganagapur, Kolhapur, Pune, Hyderabad, and other major destinations across India. We offer comfortable and reliable car rentals, family tours, pilgrimage tours, holiday packages, and customized travel services to meet every travel requirement.',
  phoneDisplay: '+91 84128 05326',
  phoneHref: 'tel:+918412805326',
  whatsappDigits: '918412805326',
  email: 'shivtejtravelssolapur@gmail.com',
  emailHref: 'mailto:shivtejtravelssolapur@gmail.com',
  addressLines: [
    'At Soregaon, Near VVP College,',
    'Vijapur Road,',
    'Solapur, Maharashtra – 413004, India.',
  ],
  fullAddress: fullAddressText,
  cityStateCountry: 'Solapur, Maharashtra, India',
  canonicalUrlPlaceholder: 'https://shivtejtoursandtravels.example.com/',
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  googleMapsEmbedUrl: `https://maps.google.com/maps?q=${mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
  branding: {
    logoSrc: null,
    logoAlt: 'ShivTej Tours and Travels',
    isTemporaryIdentity: true,
  },
  seo: {
    title:
      'ShivTej Tours and Travels | Car Rental, Pilgrimage Tours & Outstation Travel in Solapur',
    description:
      'Book comfortable car rental and travel services from Solapur to Akkalkot, Tuljapur, Pandharpur, Ganagapur, Kolhapur, Pune, Hyderabad and destinations across India with ShivTej Tours and Travels.',
    keywords: [
      'ShivTej Tours and Travels',
      'Solapur car rental',
      'Solapur to Akkalkot travels',
      'Solapur to Tuljapur car rental',
      'Solapur to Pandharpur tour',
      'Solapur to Ganagapur cab',
      'Solapur to Pune outstation car',
      'Solapur to Hyderabad travel service',
      'Solapur to Kolhapur travels',
      'Tempo Traveller Solapur',
      'Innova Crysta rental Solapur',
      'Pilgrimage tours from Solapur',
    ],
  },
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello ShivTej Tours and Travels, I would like to enquire about your travel services.';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildRouteWhatsAppMessage(destination: string): string {
  if (destination.toLowerCase().includes('all india')) {
    return 'Hello ShivTej Tours and Travels, I would like to enquire about All India Outstation Travel from Solapur. Please share the available travel options.';
  }
  return `Hello ShivTej Tours and Travels, I would like to enquire about a trip from Solapur to ${destination}. Please share the available travel options.`;
}

export function buildVehicleWhatsAppMessage(
  vehicleLabel: string,
  categoryName?: string,
): string {
  if (categoryName && categoryName !== vehicleLabel) {
    return `Hello ShivTej Tours and Travels, I would like to enquire about ${vehicleLabel} (${categoryName}) for an upcoming trip. Please share the available travel options.`;
  }
  return `Hello ShivTej Tours and Travels, I would like to enquire about ${vehicleLabel} for an upcoming trip. Please share the available travel options.`;
}

export function buildEnquiryFormWhatsAppMessage(data: TravelEnquiryInput): string {
  const lines = [
    '*New Travel Enquiry – ShivTej Tours and Travels*',
    '',
    `• *Full Name:* ${data.fullName.trim()}`,
    `• *Phone Number:* ${data.phoneNumber.trim()}`,
    `• *Pickup Location:* ${data.pickupLocation.trim()}`,
    `• *Destination:* ${data.destination.trim()}`,
    `• *Journey Date:* ${data.journeyDate}`,
    data.returnDate ? `• *Return Date:* ${data.returnDate}` : null,
    `• *Vehicle Preference:* ${data.vehiclePreference}`,
    `• *Number of Passengers:* ${data.passengerCount}`,
    `• *Trip Type:* ${data.tripType}`,
    data.additionalRequirements?.trim()
      ? `• *Additional Requirements:* ${data.additionalRequirements.trim()}`
      : null,
    '',
    'Please share the suitable travel arrangements and options for this enquiry.',
  ].filter(Boolean);

  return lines.join('\n');
}
