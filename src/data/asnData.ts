export type AppPageId = 'home' | 'cabs' | 'fleet' | 'tours' | 'faq';
export type TourId = 'golden-triangle' | 'himalayan-escape' | 'royal-rajasthan' | 'kerala-backwaters';
export type FleetId = 'suv' | 'sedan' | 'tempo' | 'luxury';
export type ServiceId =
  | 'airport-transfers'
  | 'custom-tours'
  | 'hourly-hire'
  | 'intercity-travel'
  | 'events-weddings'
  | 'corporate-fleet';
export type PillarId = 'chauffeurs' | 'concierge' | 'amenities';

export type TripTypeId = 'one-way' | 'round-trip' | 'airport' | 'hourly';
export type FuelType = 'CNG' | 'Diesel' | 'Petrol';
export type CabCategoryFilter = 'all' | 'sedan' | 'suv' | 'tempo';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface CityLocation {
  id: string;
  name: string;
  state: string;
  code: string;
  lat: number;
  lng: number;
  isAirport?: boolean;
}

export interface HourlyPackage {
  key: string;
  label: string;
  hours: number;
  includedKm: number;
  multiplier: number;
}

export interface CabListingSpec {
  id: string;
  fleetId: FleetId;
  category: Exclude<CabCategoryFilter, 'all'>;
  modelName: string;
  equivalentText: string;
  optionValue: string;
  seats: number;
  bags: number;
  fuelOptions: FuelType[];
  rating: string;
  tripsCount: string;
  ratePerKm: number;
  baseFare: number;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  badge?: string;
}

export interface TourItem {
  id: TourId;
  title: string;
  bookingLabel: string;
  duration: string;
  description: string;
  priceDisplay: string;
  fare: number;
  distanceLabel: string;
  timeLabel: string;
}

export interface FleetItem {
  id: FleetId;
  name: string;
  optionValue: string;
  passengers: string;
  description: string;
  rate: number;
  baseFare: number;
  isPopular?: boolean;
}

export interface AboutPillar {
  id: PillarId;
  title: string;
  subtitle: string;
  detail: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  tag: string;
  description: string;
  suggestedVehicle?: FleetId;
}

export interface PickupZone {
  id: string;
  shortLabel: string;
  fullLabel: string;
  xPct: number;
  yPct: number;
  lat: number;
  lng: number;
}

export interface QuickRoutePreset {
  id: string;
  label: string;
  tripType: TripTypeId;
  fromCity: string;
  toCity: string;
  stopCity?: string;
}

export interface SimpleFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingRecord {
  ref: string;
  pickup: string;
  dropoff: string;
  stopOver?: string;
  tripModeLabel?: string;
  passengersCount?: number;
  bagsCount?: number;
  fuelType?: FuelType;
  vehicle: string;
  date: string;
  time: string;
  returnDate?: string;
  distance: string;
  duration: string;
  fareText: string;
  chauffeurName: string;
  chauffeurRating: string;
  vehiclePlate: string;
  chauffeurInitials: string;
  etaMinutes: number;
  createdAt: string;
}

export const INDIAN_CAB_CITIES: CityLocation[] = [
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', code: 'BOM', lat: 19.07598, lng: 72.87766 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', code: 'PNQ', lat: 18.52043, lng: 73.85674 },
  { id: 'lonavala', name: 'Lonavala', state: 'Maharashtra', code: 'LNL', lat: 18.7557, lng: 73.4091 },
  { id: 'new-delhi', name: 'New Delhi', state: 'Delhi NCR', code: 'DEL', lat: 28.6315, lng: 77.2167 },
  {
    id: 'igi-t3',
    name: 'IGI Airport (T3), Delhi',
    state: 'Delhi NCR',
    code: 'DEL-T3',
    lat: 28.5562,
    lng: 77.1,
    isAirport: true,
  },
  { id: 'gurgaon', name: 'Gurugram CyberHub', state: 'Haryana', code: 'GGN', lat: 28.495, lng: 77.0895 },
  { id: 'noida', name: 'Noida Sector 18', state: 'Uttar Pradesh', code: 'NOI', lat: 28.5706, lng: 77.3272 },
  { id: 'agra', name: 'Agra (Taj Mahal)', state: 'Uttar Pradesh', code: 'AGR', lat: 27.1751, lng: 78.0421 },
  { id: 'jaipur', name: 'Jaipur (Pink City)', state: 'Rajasthan', code: 'JAI', lat: 26.9124, lng: 75.7873 },
  { id: 'chandigarh', name: 'Chandigarh', state: 'Punjab', code: 'IXC', lat: 30.7333, lng: 76.7794 },
  { id: 'shimla', name: 'Shimla (Mall Road)', state: 'Himachal Pradesh', code: 'SLV', lat: 31.1048, lng: 77.1734 },
  { id: 'manali', name: 'Manali', state: 'Himachal Pradesh', code: 'KUU', lat: 32.2432, lng: 77.1892 },
  { id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', code: 'UDR', lat: 24.5854, lng: 73.7125 },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', code: 'BLR', lat: 12.9716, lng: 77.5946 },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', code: 'COK', lat: 9.9312, lng: 76.2673 },
];

export const HOURLY_PACKAGES: HourlyPackage[] = [
  { key: '4hr_40km', label: '4 Hrs · 40 km', hours: 4, includedKm: 40, multiplier: 1 },
  { key: '8hr_80km', label: '8 Hrs · 80 km', hours: 8, includedKm: 80, multiplier: 1.75 },
  { key: '12hr_120km', label: '12 Hrs · 120 km', hours: 12, includedKm: 120, multiplier: 2.4 },
];

export const CAB_LISTING_MODELS: CabListingSpec[] = [
  {
    id: 'dzire-sedan',
    fleetId: 'sedan',
    category: 'sedan',
    modelName: 'Maruti Swift Dzire',
    equivalentText: 'or similar 4-seat AC car',
    optionValue: 'Sedan (Camry)',
    seats: 4,
    bags: 2,
    fuelOptions: ['CNG', 'Petrol'],
    rating: '4.8',
    tripsCount: '18,400+ trips',
    ratePerKm: 14,
    baseFare: 350,
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37_P_d8ab37f5.jpeg',
    imageAlt: 'Swift Dzire AC car ready for pickup',
    imagePosition: 'center 64%',
    highlights: ['Driver fees included', 'Clean AC & fresh seat covers', 'Free cancel up to 2 hrs before'],
    badge: 'Best Price',
  },
  {
    id: 'ertiga-suv',
    fleetId: 'suv',
    category: 'suv',
    modelName: 'Maruti Suzuki Ertiga',
    equivalentText: 'or similar 6-seat family car',
    optionValue: 'SUV (Fortuner)',
    seats: 6,
    bags: 4,
    fuelOptions: ['CNG', 'Diesel'],
    rating: '4.9',
    tripsCount: '22,100+ trips',
    ratePerKm: 20,
    baseFare: 450,
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37__1f257859.jpeg',
    imageAlt: 'Maruti Ertiga family car parked in the hills',
    imagePosition: 'center 82%',
    highlights: ['Backseat AC vents', 'Room for 4 suitcases', 'Free cancel up to 2 hrs before'],
    badge: 'Most Popular',
  },
  {
    id: 'innova-touring',
    fleetId: 'luxury',
    category: 'suv',
    modelName: 'Toyota Innova Crysta',
    equivalentText: 'Extra-comfort family car',
    optionValue: 'Luxury (Mercedes S-Class)',
    seats: 7,
    bags: 5,
    fuelOptions: ['Diesel'],
    rating: '4.9',
    tripsCount: '14,600+ trips',
    ratePerKm: 26,
    baseFare: 650,
    imageSrc: '/src/assets/images/interior_innova_crysta_1798097113381.jpg',
    imageAlt: 'Toyota Innova Crysta interior with comfortable seats',
    imagePosition: 'center 60%',
    highlights: ['Soft individual armchairs', 'Extra legroom & bottled water', 'Great for long highway trips'],
    badge: 'Extra Comfort',
  },
  {
    id: 'tempo-traveller',
    fleetId: 'tempo',
    category: 'tempo',
    modelName: 'Force Tempo Traveller',
    equivalentText: '12-seat AC family van',
    optionValue: 'Tempo Traveller',
    seats: 12,
    bags: 10,
    fuelOptions: ['Diesel'],
    rating: '4.8',
    tripsCount: '6,300+ trips',
    ratePerKm: 34,
    baseFare: 950,
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37_PM_57373fbf.jpeg',
    imageAlt: 'Large 12-seat AC van for family group travel',
    imagePosition: 'center 62%',
    highlights: ['Luggage rack inside', 'Reclining seats with curtains', 'All-India travel permit'],
    badge: 'Big Groups',
  },
];

export const TRIP_TYPES: { id: TripTypeId; label: string; shortCode: string }[] = [
  { id: 'one-way', label: 'One-Way Trip', shortCode: 'OW' },
  { id: 'round-trip', label: 'Round Trip', shortCode: 'RT' },
  { id: 'airport', label: 'Airport Pickup / Drop', shortCode: 'AP' },
  { id: 'hourly', label: 'Rent by Hour', shortCode: 'HR' },
];

export const POPULAR_QUICK_ROUTES: QuickRoutePreset[] = [
  {
    id: 'bom-pnq',
    label: 'Mumbai → Pune',
    tripType: 'one-way',
    fromCity: 'Mumbai',
    toCity: 'Pune',
  },
  {
    id: 'del-agr',
    label: 'Delhi → Agra',
    tripType: 'round-trip',
    fromCity: 'New Delhi',
    toCity: 'Agra (Taj Mahal)',
  },
  {
    id: 'del-jai',
    label: 'Delhi → Jaipur',
    tripType: 'one-way',
    fromCity: 'New Delhi',
    toCity: 'Jaipur (Pink City)',
  },
  {
    id: 'del-t3',
    label: 'Delhi → Airport',
    tripType: 'airport',
    fromCity: 'New Delhi',
    toCity: 'IGI Airport (T3), Delhi',
  },
];

export const SIGNATURE_TOURS: TourItem[] = [
  {
    id: 'golden-triangle',
    title: 'Golden Triangle',
    bookingLabel: 'Golden Triangle Tour',
    duration: '3 Days / 2 Nights',
    description: 'Visit Delhi, Agra, and Jaipur comfortably in your own private car with driver.',
    priceDisplay: '₹24,999',
    fare: 24999,
    distanceLabel: '720 km',
    timeLabel: '3D / 2N',
  },
  {
    id: 'himalayan-escape',
    title: 'Himalayan Escape',
    bookingLabel: 'Himalayan Escape Tour',
    duration: '5 Days / 4 Nights',
    description: 'Enjoy a smooth mountain road trip in our spacious hill-ready family cars.',
    priceDisplay: '₹42,500',
    fare: 42500,
    distanceLabel: '980 km',
    timeLabel: '5D / 4N',
  },
  {
    id: 'royal-rajasthan',
    title: 'Royal Rajasthan',
    bookingLabel: 'Royal Rajasthan Tour',
    duration: '4 Days / 3 Nights',
    description: 'Travel between forts, palaces, and heritage hotels at your own pace.',
    priceDisplay: '₹35,000',
    fare: 35000,
    distanceLabel: '850 km',
    timeLabel: '4D / 3N',
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala Backwaters',
    bookingLabel: 'Kerala Backwaters Tour',
    duration: '4 Days / 3 Nights',
    description: 'Relax on coastal drives through palm trees and scenic backwater towns.',
    priceDisplay: '₹29,999',
    fare: 29999,
    distanceLabel: '420 km',
    timeLabel: '4D / 3N',
  },
];

export const FLEET_CLASSES: FleetItem[] = [
  {
    id: 'suv',
    name: 'Family Car (SUV)',
    optionValue: 'SUV (Fortuner)',
    passengers: '6 People',
    description: 'Maruti Ertiga or similar. Great for families, luggage, and long trips.',
    rate: 20,
    baseFare: 450,
    isPopular: true,
  },
  {
    id: 'sedan',
    name: 'Small Car (Sedan)',
    optionValue: 'Sedan (Camry)',
    passengers: '4 People',
    description: 'Swift Dzire or similar. Best price for daily rides and airport trips.',
    rate: 14,
    baseFare: 350,
  },
  {
    id: 'tempo',
    name: 'Large Van (12+ Seats)',
    optionValue: 'Tempo Traveller',
    passengers: '12+ People',
    description: 'Tempo Traveller with reclining seats, curtains, and big luggage racks.',
    rate: 34,
    baseFare: 950,
  },
  {
    id: 'luxury',
    name: 'Innova Touring',
    optionValue: 'Luxury (Mercedes S-Class)',
    passengers: '7 People',
    description: 'Toyota Innova Crysta with extra legroom, armrests, and smooth ride.',
    rate: 26,
    baseFare: 650,
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'chauffeurs',
    title: 'Trusted Drivers',
    subtitle: 'Polite, uniformed & police-verified',
    detail: 'Every ASN Cabs driver is background-checked and experienced on highways and hills.',
  },
  {
    id: 'concierge',
    title: '24/7 Phone Help',
    subtitle: 'Real people ready to help anytime',
    detail: 'We keep track of flight delays and routes so your car is waiting right on time.',
  },
  {
    id: 'amenities',
    title: 'Clean, Cool Cars',
    subtitle: 'Strong AC, water & fresh covers',
    detail: 'Every car is cleaned before your pickup with drinking water and phone charging.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport-transfers',
    title: 'Airport Pickup & Drop',
    tag: '60m Free Wait',
    description: 'On-time airport rides with a driver waiting for you even if your flight is late.',
    suggestedVehicle: 'sedan',
  },
  {
    id: 'custom-tours',
    title: 'Family Holiday Tours',
    tag: 'Custom Trip',
    description: 'Multi-day holiday trips planned around your family schedule and stops.',
    suggestedVehicle: 'suv',
  },
  {
    id: 'hourly-hire',
    title: 'Rent Car by the Hour',
    tag: '4h / 8h / 12h',
    description: 'Keep a car and driver with you for shopping, hospital visits, or city errands.',
    suggestedVehicle: 'sedan',
  },
  {
    id: 'intercity-travel',
    title: 'City-to-City Rides',
    tag: 'Fixed Price',
    description: 'Door-to-door outstation rides with clear pricing and no surprise price jumps.',
    suggestedVehicle: 'suv',
  },
  {
    id: 'events-weddings',
    title: 'Weddings & Group Vans',
    tag: 'Group Rides',
    description: 'Clean cars and big vans to pick up and drop off wedding guests comfortably.',
    suggestedVehicle: 'tempo',
  },
  {
    id: 'corporate-fleet',
    title: 'Office & Business Rides',
    tag: 'Business Bills',
    description: 'Reliable cars for office staff and guests with proper monthly bills.',
    suggestedVehicle: 'luxury',
  },
];

export const INCLUDED_BENEFITS = [
  'AC always included',
  'Driver food & stay included',
  'Pay at the end (UPI, Card, or Cash)',
  'Free cancel up to 2 hours before',
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Pick your cities & date',
    detail: 'Type where you want to be picked up, where you are going, and how many people are traveling.',
  },
  {
    step: '02',
    title: 'Pick a car that fits your budget',
    detail: 'See clear total prices, seat count, and luggage space side by side—no hidden fees.',
  },
  {
    step: '03',
    title: 'Confirm & pay after your ride',
    detail: 'Get your driver’s name and car number right away. Pay via UPI, card, or cash when you finish.',
  },
];

export const SIMPLE_FAQS: SimpleFaqItem[] = [
  {
    id: 'payment',
    question: 'How do I pay for my ride?',
    answer: 'You can pay after your trip finishes using UPI (GPay, PhonePe, Paytm), card, or cash directly.',
  },
  {
    id: 'tolls',
    question: 'Are highway tolls and parking included?',
    answer: 'Your car fare and driver allowance are included in the price shown. Highway tolls, state border fees, and parking are paid as per actual receipts.',
  },
  {
    id: 'flight-delay',
    question: 'What if my flight is delayed?',
    answer: 'Do not worry—we check live flight timings and your driver waits up to 60 minutes after your flight lands for free.',
  },
  {
    id: 'changes',
    question: 'Can I change my plan or cancel?',
    answer: 'Yes! You can cancel for free up to 2 hours before pickup, or call +91 11 4000 8492 anytime to make changes.',
  },
];

export const CHAUFFEUR_ROSTER = [
  { name: 'Vikram Rathore', rating: '4.98', plate: 'DL 1C AB 4499', initials: 'VR' },
  { name: 'Arjun Malhotra', rating: '4.96', plate: 'MH 01 CD 8821', initials: 'AM' },
  { name: 'Rajesh Sharma', rating: '4.99', plate: 'DL 1C EF 3104', initials: 'RS' },
];

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findCityCoordinates(query: string): Coordinates | null {
  const clean = query.trim().toLowerCase();
  if (!clean) return null;
  const exact = INDIAN_CAB_CITIES.find(
    (c) => c.name.toLowerCase() === clean || c.code.toLowerCase() === clean
  );
  if (exact) return { lat: exact.lat, lng: exact.lng };
  const partial = INDIAN_CAB_CITIES.find((c) => clean.includes(c.name.toLowerCase().split(' ')[0]));
  return partial ? { lat: partial.lat, lng: partial.lng } : null;
}

export function computeRouteMetrics(params: {
  fromRaw: string;
  toRaw: string;
  stopRaw?: string;
  tripType: TripTypeId;
  packageKey?: string;
  fallbackCoords?: Coordinates;
}) {
  const matchedTour = SIGNATURE_TOURS.find(
    (t) =>
      t.bookingLabel.toLowerCase() === params.toRaw.trim().toLowerCase() ||
      t.title.toLowerCase() === params.toRaw.trim().toLowerCase()
  );

  if (matchedTour) {
    return {
      isFixedTour: true,
      tourFare: matchedTour.fare,
      oneWayKm: parseInt(matchedTour.distanceLabel, 10) || 400,
      effectiveKm: parseInt(matchedTour.distanceLabel, 10) || 400,
      distanceText: matchedTour.distanceLabel,
      durationText: matchedTour.timeLabel,
    };
  }

  if (params.tripType === 'hourly') {
    const pkg = HOURLY_PACKAGES.find((p) => p.key === params.packageKey) ?? HOURLY_PACKAGES[1];
    return {
      isFixedTour: false,
      tourFare: 0,
      oneWayKm: pkg.includedKm,
      effectiveKm: pkg.includedKm,
      distanceText: `${pkg.includedKm} km pkg`,
      durationText: `${pkg.hours} hrs`,
    };
  }

  const fromCoords = findCityCoordinates(params.fromRaw) ?? params.fallbackCoords ?? { lat: 19.07598, lng: 72.87766 };
  const toCoords = findCityCoordinates(params.toRaw);
  const stopCoords = params.stopRaw ? findCityCoordinates(params.stopRaw) : null;

  let oneWayKm = 148;
  if (toCoords) {
    if (stopCoords) {
      const leg1 = haversineKm(fromCoords.lat, fromCoords.lng, stopCoords.lat, stopCoords.lng);
      const leg2 = haversineKm(stopCoords.lat, stopCoords.lng, toCoords.lat, toCoords.lng);
      oneWayKm = Math.max(12, Math.round((leg1 + leg2) * 1.18));
    } else {
      oneWayKm = Math.max(12, Math.round(haversineKm(fromCoords.lat, fromCoords.lng, toCoords.lat, toCoords.lng) * 1.24));
    }
  } else if (params.toRaw.trim().length > 0) {
    let hash = 0;
    for (let i = 0; i < params.toRaw.length; i += 1) {
      hash = (hash * 31 + params.toRaw.charCodeAt(i)) % 180;
    }
    oneWayKm = Math.round(24 + hash * 1.4) + (params.stopRaw?.trim() ? 18 : 0);
  }

  const effectiveKm = params.tripType === 'round-trip' ? oneWayKm * 2 : oneWayKm;
  const estMins = Math.max(25, Math.round(oneWayKm * 1.22));
  const durationText =
    estMins >= 60
      ? `~${Math.floor(estMins / 60)}h ${String(estMins % 60).padStart(2, '0')}m${
          params.tripType === 'round-trip' ? ' each way' : ''
        }`
      : `~${estMins} min`;

  return {
    isFixedTour: false,
    tourFare: 0,
    oneWayKm,
    effectiveKm,
    distanceText: `${effectiveKm} km`,
    durationText,
  };
}

export function getCabFareBreakdown(params: {
  cab: CabListingSpec;
  metrics: ReturnType<typeof computeRouteMetrics>;
  tripType: TripTypeId;
  packageKey?: string;
  fuelType: FuelType;
}) {
  if (params.metrics.isFixedTour) {
    const multiplier =
      params.cab.fleetId === 'sedan'
        ? 0.85
        : params.cab.fleetId === 'luxury'
        ? 1.25
        : params.cab.fleetId === 'tempo'
        ? 1.55
        : 1;
    const fare = Math.round((params.metrics.tourFare * multiplier) / 10) * 10;
    return {
      fare,
      marketFare: Math.round((fare * 1.14) / 10) * 10,
      includedLabel: `${params.metrics.distanceText} package`,
    };
  }

  const fuelDiscount = params.fuelType === 'CNG' ? 0.94 : 1;
  if (params.tripType === 'hourly') {
    const pkg = HOURLY_PACKAGES.find((p) => p.key === params.packageKey) ?? HOURLY_PACKAGES[1];
    const fare =
      Math.round(
        ((params.cab.baseFare * 2.2 + pkg.includedKm * params.cab.ratePerKm) *
          (pkg.multiplier / 1.2) *
          fuelDiscount) /
          10
      ) * 10;
    return {
      fare,
      marketFare: Math.round((fare * 1.15) / 10) * 10,
      includedLabel: `${pkg.label} included`,
    };
  }

  const fare =
    Math.round(
      ((params.cab.baseFare + params.metrics.effectiveKm * params.cab.ratePerKm) * fuelDiscount) / 10
    ) * 10;

  return {
    fare,
    marketFare: Math.round((fare * 1.14) / 10) * 10,
    includedLabel: `${params.metrics.effectiveKm} km included`,
  };
}

export function getFleetByOptionValue(optionValue: string): FleetItem {
  const normalized = optionValue.toLowerCase();
  if (normalized.includes('luxury') || normalized.includes('innova')) return FLEET_CLASSES[3];
  if (normalized.includes('tempo')) return FLEET_CLASSES[2];
  if (normalized.includes('sedan') || normalized.includes('dzire')) return FLEET_CLASSES[1];
  return FLEET_CLASSES[0];
}
