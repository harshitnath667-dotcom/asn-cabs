import { Eyebrow } from './LumoraPrimitives';

interface StatDef {
  value: string;
  suffix: string;
  label: string;
}

const ASN_STATS: StatDef[] = [
  { value: '50', suffix: 'k+', label: 'Safe trips completed' },
  { value: '99.8', suffix: '%', label: 'On-time pickups' },
  { value: '12', suffix: '+', label: 'Years serving families' },
  { value: '24', suffix: '/7', label: 'Phone support anytime' },
];

export function StatsSection() {
  return (
    <section className="bg-white">
      <div className="shell px-[1.25rem] sm:px-[2rem] pb-[2.25rem]">
        <div className="rounded-[1.5rem] bg-[#0a0a0a] px-[1.5rem] py-[1.75rem] sm:px-[2.5rem] sm:py-[2rem] text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-[1.5rem]">
            <Eyebrow tone="light">Why travel with us</Eyebrow>
            <p className="text-[0.85rem] text-white/65">
              Clean cars, honest prices, and polite drivers every time.
            </p>
          </div>

          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-[1.5rem] gap-y-[1.5rem]">
            {ASN_STATS.map((stat) => (
              <li key={stat.label}>
                <div className="text-[2.1rem] sm:text-[2.75rem] font-semibold tracking-[-0.02em] leading-none tabular-nums">
                  {stat.value}
                  <span className="text-[#cf8047]">{stat.suffix}</span>
                </div>
                <p className="mt-[0.45rem] text-[0.8rem] text-white/55">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
