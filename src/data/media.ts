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
import fleetAura from '@/assets/images/fleet-sedan-aura.webp';
import fleetErtiga from '@/assets/images/fleet-suv-ertiga.webp';
import fleetCarens from '@/assets/images/fleet-suv-carens.webp';
import fleetCruiser from '@/assets/images/fleet-cruiser.webp';
import fleetCrysta from '@/assets/images/fleet-muv-crysta.webp';
import fleetHycross from '@/assets/images/fleet-muv-hycross.webp';
import fleetFortuner from '@/assets/images/fleet-fortuner.webp';
import fleetTempoTraveller from '@/assets/images/fleet-tempo-traveller.webp';
import fleetBus from '@/assets/images/fleet-bus.webp';

export const SITE_MEDIA = {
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
    aura: fleetAura,
    ertiga: fleetErtiga,
    carens: fleetCarens,
    cruiser: fleetCruiser,
    crysta: fleetCrysta,
    hycross: fleetHycross,
    fortuner: fleetFortuner,
    tempoTraveller: fleetTempoTraveller,
    bus: fleetBus,
  },
} as const;
