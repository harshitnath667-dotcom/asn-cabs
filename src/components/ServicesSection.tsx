import { useState } from 'react';
import { SERVICES, type FleetId, type ServiceId } from '../data/asnData';
import { Eyebrow, IconArrowUpRight } from './LumoraPrimitives';

interface ServicesSectionProps {
  onSelectService?: (serviceId: ServiceId, suggestedVehicle?: FleetId) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<ServiceId | null>(null);

  return (
    <section id="services-section" className="bg-white scroll-mt-20">
      <div className="shell px-[1.25rem] sm:px-[2rem] py-[2.25rem] border-t border-[#e6e5e2]">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-[1.5rem]">
          <div className="space-y-1">
            <Eyebrow>Rides We Offer</Eyebrow>
            <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111]">
              How We Can Help
            </h2>
          </div>
          <p className="text-[0.86rem] text-[#111111]/65 max-w-[38ch]">
            Click any option below to see matching cars and clear prices.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[0.875rem]">
          {SERVICES.map((service, index) => {
            const isActive = activeId === service.id;
            return (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(service.id);
                    onSelectService?.(service.id, service.suggestedVehicle);
                  }}
                  className={`w-full h-full text-left rounded-[1.25rem] p-[1.15rem] border flex flex-col justify-between gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0a0a0a] border-[#0a0a0a] text-white'
                      : 'bg-[#f1f0ee] border-[#e6e5e2] text-[#111111] hover:border-[#111111]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[0.72rem] font-medium uppercase tracking-[0.04em] tabular-nums ${
                        isActive ? 'text-[#cf8047]' : 'text-[#b15f2c]'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')} · {service.tag}
                    </span>
                    <span
                      className={`w-[2rem] h-[2rem] grid place-items-center rounded-full text-[0.9rem] shrink-0 ${
                        isActive
                          ? 'bg-[#cf8047] text-white'
                          : 'bg-[#0a0a0a] text-white'
                      }`}
                    >
                      <IconArrowUpRight />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[1.125rem] font-semibold tracking-[-0.01em]">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-1 text-[0.8rem] leading-snug ${
                        isActive ? 'text-white/70' : 'text-[#111111]/60'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
