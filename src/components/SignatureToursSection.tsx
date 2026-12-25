import { SIGNATURE_TOURS, type TourId, type TourItem } from '../data/asnData';
import { TourArtwork } from './TourArtwork';
import { Eyebrow, IconArrowUpRight } from './LumoraPrimitives';

interface SignatureToursSectionProps {
  selectedTourId: TourId | null;
  onSelectTour: (tour: TourItem) => void;
  onCustomizeClick: () => void;
}

export function SignatureToursSection({
  selectedTourId,
  onSelectTour,
  onCustomizeClick,
}: SignatureToursSectionProps) {
  return (
    <section id="tours-section" className="bg-white scroll-mt-20">
      <div className="shell px-[1.25rem] sm:px-[2rem] py-[2.25rem] border-t border-[#e6e5e2]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-[1.5rem]">
          <div className="space-y-1">
            <Eyebrow>Holiday Trips</Eyebrow>
            <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111]">
              Popular Family Tours
            </h2>
          </div>

          <button
            type="button"
            onClick={onCustomizeClick}
            className="text-[0.84rem] font-medium text-[#b15f2c] hover:underline cursor-pointer whitespace-nowrap"
          >
            Plan a Custom Trip →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1rem]">
          {SIGNATURE_TOURS.map((tour) => {
            const isSelected = selectedTourId === tour.id;
            return (
              <article
                key={tour.id}
                className={`rounded-[1.25rem] overflow-hidden flex flex-col sm:flex-row bg-[#f1f0ee] transition-colors ${
                  isSelected
                    ? 'ring-2 ring-[#b15f2c]'
                    : 'ring-1 ring-[#e6e5e2] hover:ring-[#111111]/25'
                }`}
              >
                <div className="h-32 sm:h-auto sm:w-36 shrink-0 relative overflow-hidden bg-[#0a0a0a]">
                  <TourArtwork tourId={tour.id} />
                </div>
                <div className="p-[1rem] sm:p-[1.15rem] flex-1 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1">
                    <span className="text-[0.7rem] uppercase tracking-[0.04em] text-[#b15f2c] font-medium tabular-nums block">
                      {tour.duration} · {tour.distanceLabel}
                    </span>
                    <h3 className="text-[1.125rem] font-semibold tracking-[-0.01em] text-[#111111]">
                      {tour.title}
                    </h3>
                    <p className="text-[0.8rem] text-[#111111]/60 leading-snug line-clamp-2">
                      {tour.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#e6e5e2]">
                    <span className="text-[1.05rem] font-semibold text-[#111111] tabular-nums">
                      {tour.priceDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTour(tour)}
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#b15f2c] text-white'
                          : 'bg-[#0a0a0a] text-white hover:bg-[#b15f2c]'
                      }`}
                    >
                      <span>{isSelected ? 'Selected ✓' : 'Book Tour'}</span>
                      <IconArrowUpRight className="text-[0.85rem]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
