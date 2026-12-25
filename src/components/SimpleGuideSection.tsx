import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { BOOKING_STEPS, SIMPLE_FAQS } from '../data/asnData';
import { Eyebrow } from './LumoraPrimitives';

interface SimpleGuideSectionProps {
  onOpenRequest: () => void;
}

export function SimpleGuideSection({ onOpenRequest }: SimpleGuideSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(SIMPLE_FAQS[0].id);

  return (
    <section id="guide-section" className="bg-white scroll-mt-20">
      <div className="shell px-[1.25rem] sm:px-[2rem] py-[2.25rem] border-t border-[#e6e5e2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[2rem] items-start">
          {/* Left column: 3 compact steps + direct helpline */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1">
              <Eyebrow>Easy 3 Steps</Eyebrow>
              <h2 className="text-[1.65rem] sm:text-[1.875rem] font-semibold tracking-[-0.02em] text-[#111111]">
                How to book your cab
              </h2>
            </div>

            <div className="space-y-2.5">
              {BOOKING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[1rem] bg-[#f1f0ee] border border-[#e6e5e2] px-4 py-3 flex items-start gap-3"
                >
                  <span className="text-[0.78rem] font-semibold text-[#b15f2c] tabular-nums pt-0.5 shrink-0">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[0.98rem] font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="text-[0.82rem] text-[#111111]/70 leading-snug mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[1rem] bg-[#0a0a0a] text-white px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#cf8047] shrink-0" />
                <div>
                  <span className="text-[0.72rem] text-white/65 block">
                    Prefer to book on a phone call? Call 24/7
                  </span>
                  <span className="text-[0.98rem] font-semibold tabular-nums">
                    +91 11 4000 8492
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenRequest}
                className="text-[0.82rem] font-medium text-[#cf8047] hover:underline cursor-pointer"
              >
                Ask Us to Call You →
              </button>
            </div>
          </div>

          {/* Right column: Compact FAQ accordion */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1">
              <Eyebrow>Questions &amp; Answers</Eyebrow>
              <h2 className="text-[1.65rem] sm:text-[1.875rem] font-semibold tracking-[-0.02em] text-[#111111]">
                Common questions
              </h2>
            </div>

            <div className="divide-y divide-[#e6e5e2] border-t border-b border-[#e6e5e2]">
              {SIMPLE_FAQS.map((faq) => {
                const isOpen = faq.id === openFaqId;
                return (
                  <div key={faq.id} className="py-[0.85rem]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span className="text-[0.92rem] font-medium text-[#111111]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#111111]/55 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#b15f2c]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 pr-5 text-[0.82rem] text-[#111111]/65 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
