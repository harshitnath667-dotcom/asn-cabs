import { useState } from 'react';
import { ArrowRight, Eye, Layers } from 'lucide-react';
import type { FleetId } from '../data/asnData';
import { Eyebrow } from './LumoraPrimitives';

interface Hotspot {
  id: string;
  xPct: number;
  yPct: number;
  title: string;
  detail: string;
}

interface RideShowcaseItem {
  id: string;
  fleetId: FleetId;
  index: string;
  label: string;
  backdropWord: string;
  subtitle: string;
  accentNote: string;
  interiorSrc: string;
  interiorAlt: string;
  interiorHotspots: Hotspot[];
  stickerSrc: string;
  stickerAlt: string;
  stickerHotspots: Hotspot[];
}

const RIDE_ITEMS: RideShowcaseItem[] = [
  {
    id: 'suv',
    fleetId: 'suv',
    index: '01',
    label: 'Ertiga Touring MPV',
    backdropWord: 'TOURING',
    subtitle: 'Clean beige fabric 7-seater with roof AC vents.',
    accentNote: 'Midrange Family & Hill Trips',
    interiorSrc: '/src/assets/images/interior_ertiga_touring_1798097111491.jpg',
    interiorAlt: 'Empty midrange Indian Ertiga MPV interior with beige fabric seats overlooking green Himalayan hills',
    interiorHotspots: [
      {
        id: 'roof-vents',
        xPct: 50,
        yPct: 8,
        title: 'Roof-Mounted Rear AC Vents',
        detail: 'Separate blower controls keep second and third rows cool on highway and hill drives.',
      },
      {
        id: 'windshield',
        xPct: 48,
        yPct: 34,
        title: 'Wide Hill-Station Sightlines',
        detail: 'Tall front and side glass gives every passenger a crisp view of winding mountain roads.',
      },
      {
        id: 'water-console',
        xPct: 52,
        yPct: 82,
        title: 'Chilled Water & Storage',
        detail: 'Clean center holder stocked with drinking water and easy charging access.',
      },
    ],
    stickerSrc: '/src/assets/images/regenerated_image_1798096646292.jpg',
    stickerAlt: 'Illustrated ASN Cabs touring vehicle rolling forward',
    stickerHotspots: [
      {
        id: 'wheels',
        xPct: 54,
        yPct: 74,
        title: 'Heavy-Duty Touring Tyres',
        detail: 'High-sidewall tread balanced for smooth urban tarmac and mountain climbs.',
      },
      {
        id: 'glass',
        xPct: 60,
        yPct: 28,
        title: 'Panoramic Cabin Visibility',
        detail: 'Tall greenhouse windows for sweeping views across Jaipur, Agra, and Shimla.',
      },
      {
        id: 'rear',
        xPct: 16,
        yPct: 45,
        title: 'Deep Luggage Bay',
        detail: 'Ample capacity for full family suitcases and multi-day tour gear.',
      },
    ],
  },
  {
    id: 'sedan',
    fleetId: 'sedan',
    index: '02',
    label: 'Dzire City Sedan',
    backdropWord: 'COMFORT',
    subtitle: 'Spotless dual-tone seats and rear AC vents.',
    accentNote: 'Daily Commute & Airport Runs',
    interiorSrc: '/src/assets/images/interior_dzire_sedan_1798097112068.jpg',
    interiorAlt: 'Empty midrange Indian Swift Dzire sedan interior with clean dual-tone seats on a rainy night street',
    interiorHotspots: [
      {
        id: 'bench',
        xPct: 28,
        yPct: 68,
        title: 'Clean Dual-Tone Rear Bench',
        detail: 'Freshly vacuumed fabric seats with fitted headrest covers and rubber floor mats.',
      },
      {
        id: 'rear-ac',
        xPct: 56,
        yPct: 67,
        title: 'Rear AC Vent Console',
        detail: 'Dedicated center vent aimed straight toward backseat passengers during summer traffic.',
      },
      {
        id: 'phone-mount',
        xPct: 74,
        yPct: 38,
        title: 'Dash Navigation Mount',
        detail: 'Clean windshield sightline with live GPS route tracking ready for pickup.',
      },
    ],
    stickerSrc: '/assets/aistudio/whatsapp-image-2026-12-24-at-12-06-37-pm-03-3.0mm_af9ddf1d.png',
    stickerAlt: 'Illustrated die-cut sticker of sparkling clean ASN Cabs vehicle with doors open',
    stickerHotspots: [
      {
        id: 'doors',
        xPct: 68,
        yPct: 50,
        title: 'Wide-Swing Boarding',
        detail: 'Dual wide-opening doors for effortless passenger entry and exit.',
      },
      {
        id: 'seats',
        xPct: 50,
        yPct: 38,
        title: 'Sanitized Interiors',
        detail: 'Cleaned before every booking with fresh headrest covers and chilled water.',
      },
      {
        id: 'lamps',
        xPct: 33,
        yPct: 54,
        title: 'Projector Night Optics',
        detail: 'High-clarity dual beams engineered for safe late-night highway transfers.',
      },
    ],
  },
  {
    id: 'tempo',
    fleetId: 'tempo',
    index: '03',
    label: 'Tempo Traveller',
    backdropWord: 'GROUPS',
    subtitle: 'Pushback seating, luggage racks, and curtains.',
    accentNote: '12+ Seater Outstation Van',
    interiorSrc: '/src/assets/images/interior_tempo_midrange_1798097112951.jpg',
    interiorAlt: 'Empty midrange Indian Tempo Traveller passenger van aisle with grey pushback seats and white headrest covers',
    interiorHotspots: [
      {
        id: 'racks',
        xPct: 26,
        yPct: 20,
        title: 'Overhead Luggage Racks',
        detail: 'Sturdy metal racks run both sides for backpacks, jackets, and cabin bags.',
      },
      {
        id: 'pushback',
        xPct: 34,
        yPct: 66,
        title: 'Pushback Tourist Seats',
        detail: 'Neat grey-and-beige cushioned seats fitted with crisp freshly changed headrest covers.',
      },
      {
        id: 'curtains',
        xPct: 82,
        yPct: 48,
        title: 'Full Curtains & Tall Glass',
        detail: 'Large highway windows with tied-back sun curtains for bright day or relaxed evening travel.',
      },
    ],
    stickerSrc: '/assets/aistudio/whatsapp-image-2026-12-24-at-12-06-37-pm-01-3.0mm_089714fa.png',
    stickerAlt: 'Illustrated die-cut sticker of chauffeur preparing ASN Cabs cabin',
    stickerHotspots: [
      {
        id: 'driver',
        xPct: 54,
        yPct: 28,
        title: 'Verified Chauffeur',
        detail: 'Background-checked, multilingual professionals trained in defensive driving.',
      },
      {
        id: 'dash',
        xPct: 22,
        yPct: 40,
        title: 'Clean Cockpit Setup',
        detail: 'GPS telemetry, fast USB-C charging, and route briefing ready ahead of pickup.',
      },
      {
        id: 'rear-door',
        xPct: 78,
        yPct: 48,
        title: 'Rear Climate Vents',
        detail: 'Dedicated roof-mounted AC vents keep second and third rows effortlessly cool.',
      },
    ],
  },
  {
    id: 'luxury',
    fleetId: 'luxury',
    index: '04',
    label: 'Innova Touring',
    backdropWord: 'CLASSIC',
    subtitle: 'Captain seats with armrests and fold-out tray.',
    accentNote: 'Extra-Legroom Family MPV',
    interiorSrc: '/src/assets/images/interior_innova_crysta_1798097113381.jpg',
    interiorAlt: 'Empty midrange Indian Innova touring MPV cabin with tan captain seats overlooking India Gate at dusk',
    interiorHotspots: [
      {
        id: 'roof-ac',
        xPct: 48,
        yPct: 12,
        title: 'Dual-Row Ceiling AC Vents',
        detail: 'Even airflow across the entire cabin with warm cabin dome reading lamps.',
      },
      {
        id: 'tray',
        xPct: 52,
        yPct: 50,
        title: 'Fold-Out Seatback Tray',
        detail: 'Convenient practical tray for tea, snacks, or holding a phone on long highway runs.',
      },
      {
        id: 'captain-seat',
        xPct: 76,
        yPct: 64,
        title: 'Captain Seats & Tissue Kit',
        detail: 'Supportive armrests, clean white headrest covers, bottled water, and tissues in the door pocket.',
      },
    ],
    stickerSrc: '/assets/aistudio/whatsapp-image-2026-12-24-at-12-06-37-01-3.0mm_dc2972bf.png',
    stickerAlt: 'High-angle illustrated die-cut sticker of ASN Cabs touring roofline',
    stickerHotspots: [
      {
        id: 'roof',
        xPct: 42,
        yPct: 26,
        title: 'High-Roof Comfort',
        detail: 'Extended cabin height eliminates cramped posture on 6+ hour outstation drives.',
      },
      {
        id: 'side',
        xPct: 46,
        yPct: 68,
        title: 'Commercial Reflective Trim',
        detail: 'All-India tourist permit safety markers for clear night visibility on highways.',
      },
      {
        id: 'front',
        xPct: 86,
        yPct: 58,
        title: 'Responsive Front End',
        detail: 'Agile turning radius built for busy Delhi lanes and tight hill-station curves.',
      },
    ],
  },
];

interface StickerShowcaseSectionProps {
  onReserveClick: (fleetId?: FleetId) => void;
}

export function StickerShowcaseSection({ onReserveClick }: StickerShowcaseSectionProps) {
  const [viewMode, setViewMode] = useState<'interior' | 'sticker'>('interior');
  const [activeId, setActiveId] = useState<string>(RIDE_ITEMS[0].id);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    RIDE_ITEMS[0].interiorHotspots[0].id
  );

  const activeItem = RIDE_ITEMS.find((s) => s.id === activeId) ?? RIDE_ITEMS[0];
  const currentHotspots =
    viewMode === 'interior' ? activeItem.interiorHotspots : activeItem.stickerHotspots;
  const activeHotspot =
    currentHotspots.find((h) => h.id === activeHotspotId) ?? currentHotspots[0];

  const handleSelectRide = (item: RideShowcaseItem) => {
    setActiveId(item.id);
    const spots = viewMode === 'interior' ? item.interiorHotspots : item.stickerHotspots;
    setActiveHotspotId(spots[0].id);
  };

  const handleSwitchMode = (nextMode: 'interior' | 'sticker') => {
    setViewMode(nextMode);
    const spots =
      nextMode === 'interior' ? activeItem.interiorHotspots : activeItem.stickerHotspots;
    setActiveHotspotId(spots[0].id);
  };

  return (
    <section id="sticker-showcase" className="bg-white scroll-mt-20">
      <div className="shell px-[1.25rem] sm:px-[2rem] py-[2.25rem]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-[1.25rem]">
          <div className="space-y-1">
            <Eyebrow>Look Inside Our Cars</Eyebrow>
            <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111]">
              See Seats &amp; Space
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#f1f0ee] border border-[#e6e5e2]">
            <button
              type="button"
              onClick={() => handleSwitchMode('interior')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'interior'
                  ? 'bg-[#0a0a0a] text-white'
                  : 'text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Inside Photo</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('sticker')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'sticker'
                  ? 'bg-[#0a0a0a] text-white'
                  : 'text-[#111111]/65 hover:text-[#111111]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Outside View</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1rem] items-stretch">
          <div
            className={`lg:col-span-8 relative min-h-[18rem] sm:min-h-[21rem] rounded-[1.5rem] bg-[#0a0a0a] flex items-center justify-center shadow-md overflow-hidden ${
              viewMode === 'interior' ? 'p-0' : 'p-5 sm:p-7'
            }`}
          >
            {viewMode === 'interior' ? (
              <div className="relative w-full h-full min-h-[18rem] sm:min-h-[21rem] overflow-hidden">
                <img
                  key={activeItem.interiorSrc}
                  src={activeItem.interiorSrc}
                  alt={activeItem.interiorAlt}
                  referrerPolicy="no-referrer"
                  className="sticker-enter w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-black/30"
                />
              </div>
            ) : (
              <div className="relative z-20 w-full max-w-[26rem]">
                <img
                  key={activeItem.stickerSrc}
                  src={activeItem.stickerSrc}
                  alt={activeItem.stickerAlt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="sticker-enter relative z-10 w-full h-auto max-h-[14.5rem] object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.85)] rounded-xl"
                />
              </div>
            )}

            <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 bg-[#0a0a0a]/80 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full text-[0.72rem] text-white/95">
              <span className="text-[#cf8047] font-semibold tabular-nums">{activeItem.index}</span>
              <span className="opacity-50">·</span>
              <span>{activeItem.accentNote}</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute bottom-3 left-3 right-3 z-30 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 rounded-[1rem] px-4 py-2.5 shadow-lg">
              <div className="min-w-0 flex-1">
                <p className="text-[0.8rem] font-semibold text-[#cf8047] truncate">
                  {activeHotspot.title}
                </p>
                <p className="text-[0.78rem] text-white/80 truncate">{activeHotspot.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => onReserveClick(activeItem.fleetId)}
                className="shrink-0 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-[#0a0a0a] bg-white px-4 py-1.5 rounded-full hover:bg-[#cf8047] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book This Car</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right selector list */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-[0.55rem]">
            {RIDE_ITEMS.map((item) => {
              const isSelected = item.id === activeItem.id;
              const thumbSrc = viewMode === 'interior' ? item.interiorSrc : item.stickerSrc;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectRide(item)}
                  className={`text-left p-[0.65rem] rounded-[1rem] border flex items-center gap-3 transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0a0a0a] border-[#0a0a0a] text-white shadow-sm'
                      : 'bg-[#f1f0ee] border-transparent text-[#111111] hover:border-[#111111]/20'
                  }`}
                >
                  <div
                    className={`w-20 h-12 shrink-0 rounded-[0.6rem] overflow-hidden flex items-center justify-center ${
                      viewMode === 'interior' ? 'bg-black p-0' : 'bg-white/10 p-1'
                    }`}
                  >
                    <img
                      src={thumbSrc}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full ${
                        viewMode === 'interior' ? 'object-cover' : 'object-contain'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[0.86rem] font-semibold block truncate">
                      {item.index}. {item.label}
                    </span>
                    <span
                      className={`text-[0.75rem] line-clamp-1 ${
                        isSelected ? 'text-white/70' : 'text-[#111111]/60'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="sm:hidden bg-[#f1f0ee] rounded-[1rem] p-3.5 space-y-2">
              <div>
                <p className="text-[0.8rem] font-semibold text-[#b15f2c]">{activeHotspot.title}</p>
                <p className="text-[0.78rem] text-[#111111]/70 leading-snug mt-0.5">
                  {activeHotspot.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onReserveClick(activeItem.fleetId)}
                className="w-full inline-flex items-center justify-center gap-1.5 text-[0.8rem] font-medium text-white bg-[#0a0a0a] px-4 py-2 rounded-full"
              >
                <span>Book This Car</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
