import { FLEET_CLASSES, type FleetId, type FleetItem } from '../data/asnData';
import { FleetArtwork } from './FleetArtwork';
import { Eyebrow, IconArrowUpRight } from './LumoraPrimitives';

interface FleetSectionProps {
  selectedFleetId: FleetId;
  onSelectFleet: (vehicle: FleetItem) => void;
}

export function FleetSection({ selectedFleetId, onSelectFleet }: FleetSectionProps) {
  return (
    <section id="fleet-section" className="bg-white scroll-mt-20">
      <div className="shell px-[1.25rem] sm:px-[2rem] py-[2.25rem]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-[1.5rem]">
          <div className="space-y-1.5">
            <Eyebrow>Our Cars</Eyebrow>
            <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111]">
              Choose a Car That Fits Your Family
            </h2>
          </div>
          <p className="text-[0.86rem] text-[#111111]/65 max-w-[38ch]">
            Click any car below to check exact prices and book right away.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1rem]">
          {FLEET_CLASSES.map((vehicle) => {
            const isSelected = selectedFleetId === vehicle.id;
            return (
              <li key={vehicle.id}>
                <article
                  onClick={() => onSelectFleet(vehicle)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectFleet(vehicle);
                    }
                  }}
                  className={`relative min-h-[16.5rem] h-full overflow-hidden rounded-[1.5rem] bg-[#0a0a0a] p-[1.15rem] text-white cursor-pointer flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'ring-2 ring-[#cf8047]'
                      : 'ring-1 ring-white/10 hover:ring-[#cf8047]/60'
                  }`}
                >
                  <div className="absolute inset-0 opacity-55">
                    <FleetArtwork fleetId={vehicle.id} />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-[#0a0a0a]/45 pointer-events-none"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-2 text-[0.75rem] text-white/75">
                    <span className="tabular-nums pt-1">
                      {vehicle.passengers} · ₹{vehicle.rate}/km
                    </span>
                    <span className="w-[2rem] h-[2rem] grid place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 text-[0.9rem] shrink-0">
                      <IconArrowUpRight />
                    </span>
                  </div>

                  <div className="relative z-10 pt-[2.5rem] space-y-2.5">
                    <div>
                      <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] text-white">
                        {vehicle.name}
                      </h3>
                      <p className="mt-1 text-[0.8rem] text-white/70 leading-snug line-clamp-2">
                        {vehicle.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1 text-[0.78rem]">
                      <span className="text-white/80 tabular-nums">
                        Starts at ₹{vehicle.baseFare}
                      </span>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 font-medium ${
                          isSelected
                            ? 'bg-[#cf8047] text-white'
                            : 'border border-white/25 text-white/90'
                        }`}
                      >
                        {isSelected ? 'Selected ✓' : 'See Prices'}
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
