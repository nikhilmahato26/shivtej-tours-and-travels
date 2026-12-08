import shivtejLogo from '@/assets/images/shivtej-logo.webp';
import hillsSunrise from '@/assets/images/hills-sunrise.webp';
import heroHighway from '@/assets/images/hero-highway.webp';
import aboutRoadtrip from '@/assets/images/about-roadtrip.webp';

import destAkkalkot from '@/assets/images/dest-akkalkot.webp';
import destTuljapur from '@/assets/images/dest-tuljapur.webp';
import destPandharpur from '@/assets/images/dest-pandharpur.webp';
import destGanagapur from '@/assets/images/dest-ganagapur.webp';
import destKolhapur from '@/assets/images/dest-kolhapur.webp';
import destPune from '@/assets/images/dest-pune.webp';
import destHyderabad from '@/assets/images/dest-hyderabad.webp';
import destAllIndia from '@/assets/images/dest-all-india.webp';

import fleetDzire from '@/assets/images/fleet-sedan-dzire.webp';
import fleetErtiga from '@/assets/images/fleet-suv-ertiga.webp';
import fleetCrysta from '@/assets/images/fleet-muv-crysta.webp';
import fleetCruiser from '@/assets/images/fleet-cruiser.webp';
import fleetTempoTraveller from '@/assets/images/fleet-tempo-traveller.webp';
import fleetUrbania from '@/assets/images/fleet-urbania.webp';
import fleetBus from '@/assets/images/fleet-bus.webp';

export const SITE_MEDIA = {
  shivtejLogo,
  hillsSunrise,
  heroHighway,
  aboutRoadtrip,
  destinations: {
    akkalkot: destAkkalkot,
    tuljapur: destTuljapur,
    pandharpur: destPandharpur,
    ganagapur: destGanagapur,
    kolhapur: destKolhapur,
    pune: destPune,
    hyderabad: destHyderabad,
    allIndia: destAllIndia,
  },
  fleet: {
    dzire: fleetDzire,
    ertiga: fleetErtiga,
    crysta: fleetCrysta,
    cruiser: fleetCruiser,
    tempoTraveller: fleetTempoTraveller,
    urbania: fleetUrbania,
    bus: fleetBus,
  },
} as const;
