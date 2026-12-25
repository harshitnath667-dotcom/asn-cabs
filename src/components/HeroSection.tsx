import { Phone } from 'lucide-react';
import {
  Eyebrow,
  IconCircleDot,
  IconStar,
  PillButton,
} from './LumoraPrimitives';

interface HeroSectionProps {
  etaMinutes: number;
  onBookClick: () => void;
  onExploreFleet: () => void;
}

const SERVICE_CITIES = [
  'Delhi NCR',
  'Mumbai',
  'Pune',
  'Agra',
  'Jaipur',
  'Shimla',
  'Manali',
];

export function HeroSection({
  etaMinutes,
  onBookClick,
  onExploreFleet,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden rounded-b-[1.75rem] bg-[#c9c9c9]"
    >
      {/* Full-bleed ASN Cabs background photo */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37__1f257859.jpeg"
          alt="ASN Cabs family car ready for pickup across India"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 78%' }}
        />
      </div>

      {/* Light legibility vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.48) 50%, rgba(255,255,255,0.82) 100%)',
        }}
      />

      {/* Compact Hero Grid */}
      <div className="shell relative z-20 flex flex-col gap-[1.5rem] px-[1.25rem] pt-[5.75rem] pb-[2rem] sm:px-[2rem] lg:grid lg:grid-cols-12 lg:items-center lg:gap-[2rem] lg:pt-[6.75rem] lg:pb-[2.75rem]">
        {/* Left column */}
        <div className="lg:col-span-7 flex flex-col gap-[1rem] sm:gap-[1.15rem]">
          <Eyebrow>Trusted Taxi &amp; Family Cars Across India</Eyebrow>

          <h1 className="max-w-[18ch] text-[2.25rem] sm:text-[3rem] md:text-[3.35rem] font-semibold leading-[1.04] tracking-[-0.02em] text-[#111111]">
            Safe, comfortable rides with trusted drivers
          </h1>

          <p className="max-w-[44ch] text-[0.98rem] text-[#111111]/80 leading-relaxed">
            Clean AC cars, clear prices upfront, and friendly drivers for airport pickups, city-to-city trips, and family holidays.
          </p>

          <div className="flex flex-wrap items-center gap-[0.65rem]">
            <span className="inline-flex items-center gap-0.5 text-[#b15f2c] text-[0.95rem]" aria-label="5 out of 5 rating">
              <IconStar />
              <IconStar />
              <IconStar />
              <IconStar />
              <IconStar />
            </span>
            <span className="text-[0.85rem] font-medium text-[#111111]/85 tabular-nums">
              50,000+ happy trips · Car arrives in ~{etaMinutes} mins
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[0.75rem] pt-1">
            <PillButton variant="dark" onClick={onBookClick}>
              Book a Cab
            </PillButton>
            <PillButton variant="outline" withArrow={false} onClick={onExploreFleet} className="bg-white/75 backdrop-blur-sm">
              See Our Cars
            </PillButton>
          </div>
        </div>

        {/* Right column: Simple Phone Support card + Service Cities */}
        <div className="lg:col-span-5 relative flex flex-col items-start lg:items-end gap-[1.15rem]">
          <div className="w-full max-w-[23rem] lg:w-[20.5rem] rounded-[1.25rem] bg-white/90 p-[1rem] shadow-sm ring-1 ring-[#e6e5e2] backdrop-blur-md space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#0a0a0a] text-[#cf8047] grid place-items-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[0.72rem] font-medium text-[#111111]/55">
                  Prefer booking by phone? Call 24/7
                </p>
                <p className="text-[1rem] font-semibold text-[#111111] tabular-nums">
                  +91 11 4000 8492
                </p>
              </div>
            </div>
            <p className="text-[0.78rem] text-[#111111]/70 leading-snug border-t border-[#e6e5e2] pt-2">
              Pay easily after your ride via UPI, card, or cash. Free cancel up to 2 hours before.
            </p>
          </div>

          <div className="w-full max-w-[23rem] lg:w-[20.5rem]">
            <p className="mb-[0.45rem] text-[0.75rem] font-medium text-[#111111]/70 text-left lg:text-right">
              Popular cities we serve
            </p>
            <ul className="grid grid-cols-3 sm:grid-cols-4 gap-x-[0.75rem] gap-y-[0.45rem]">
              {SERVICE_CITIES.map((city) => (
                <li
                  key={city}
                  className="flex items-center gap-[0.25rem] text-[0.75rem] font-medium text-[#111111]/85 whitespace-nowrap"
                >
                  <IconCircleDot className="text-[0.75rem] text-[#b15f2c] shrink-0" />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onExploreFleet}
            aria-label="See our family cars"
            className="hidden sm:block self-end -mb-3 lg:-mb-6 w-28 lg:w-32 cursor-pointer"
          >
            <img
              src="/assets/aistudio/whatsapp-image-2026-12-24-at-12-06-37-03-3.0mm_5ab57d6d.png"
              alt="ASN Cabs family car sticker"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(10,10,10,0.32)]"
            />
          </button>
        </div>
      </div>

      {/* Compact bottom status bar */}
      <div className="shell relative z-20 flex items-center justify-between gap-[0.75rem] border-t border-[#111111]/10 px-[1.25rem] sm:px-[2rem] py-[0.85rem] text-[0.75rem] font-medium text-[#111111]/70">
        <span>Trusted since 2012</span>
        <span className="hidden sm:inline">Open 24/7 · Pay after your trip</span>
        <span className="inline-flex items-center gap-[0.4rem]">
          <span>Search for a ride below</span>
          <span aria-hidden="true">↓</span>
        </span>
      </div>
    </section>
  );
}
