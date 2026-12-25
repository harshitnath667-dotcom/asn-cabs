import { useState, useEffect } from 'react';
import type { AppPageId } from '../data/asnData';
import { IconClose, LogoMark, PillButton } from './LumoraPrimitives';

type PolicyTopic = 'privacy' | 'terms' | 'support' | null;

const TOPIC_CONTENT: Record<Exclude<PolicyTopic, null>, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'ASN Cabs only uses your pickup address, trip time, and phone number to send your driver and create your trip bill. We never share your details with anyone else.',
  },
  terms: {
    title: 'Booking Terms',
    body: 'Airport pickups include 60 minutes of free waiting time. Highway tolls and parking fees are paid as per actual receipts. You can cancel for free up to 2 hours before pickup.',
  },
  support: {
    title: '24/7 Customer Support',
    body: 'Call our team anytime on +91 11 4000 8492 or email concierge@asncabs.in. We are happy to help with bookings, changes, or custom family trips.',
  },
};

interface FooterProps {
  onNavigatePage: (page: AppPageId) => void;
  onOpenRequest: () => void;
}

export function Footer({ onNavigatePage, onOpenRequest }: FooterProps) {
  const [topic, setTopic] = useState<PolicyTopic>(null);

  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTopic(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [topic]);

  return (
    <>
      <footer className="relative overflow-hidden rounded-t-[1.75rem] bg-[#0a0a0a] text-white">
        <div className="shell relative z-10 px-[1.25rem] sm:px-[2rem] pt-[2.5rem] pb-[1.5rem]">
          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[1.25rem] border-b border-white/10 pb-[2rem]">
            <h2 className="text-[1.75rem] sm:text-[2.35rem] font-semibold tracking-[-0.02em] leading-[1.08]">
              Ready to travel? Book a cab in under a minute.
            </h2>

            <div className="shrink-0">
              <PillButton variant="light" arrow="up-right" onClick={() => onNavigatePage('cabs')}>
                Find a Car
              </PillButton>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2rem] py-[2rem]">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-[0.5rem] text-[1.05rem] font-semibold">
                <LogoMark className="text-[1.15rem] text-[#cf8047]" />
                <span>ASN Cabs</span>
              </div>
              <p className="max-w-[18rem] text-[0.82rem] text-white/60 leading-relaxed">
                Safe, clean AC cars with verified drivers for airport pickups, city rides, and family tours across India.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[0.75rem] font-medium text-white/45">Pages</p>
              <ul className="space-y-2 text-[0.84rem]">
                {[
                  { label: 'Home', page: 'home' as const },
                  { label: 'Book a Cab', page: 'cabs' as const },
                  { label: 'Our Cars', page: 'fleet' as const },
                  { label: 'Tours & Services', page: 'tours' as const },
                  { label: 'Help & FAQ', page: 'faq' as const },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigatePage(link.page)}
                      className="anim-link inline-flex text-white/80 cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[0.75rem] font-medium text-white/45">Rides We Offer</p>
              <ul className="space-y-2 text-[0.84rem]">
                {[
                  'Airport Pickup & Drop',
                  'One-Way City Rides',
                  'Rent by the Hour',
                  'Family Holiday Tours',
                  'Wedding Group Vans',
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('tours')}
                      className="anim-link inline-flex text-white/80 cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[0.75rem] font-medium text-white/45">Need Help?</p>
              <ul className="space-y-2 text-[0.84rem]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenRequest}
                    className="anim-link inline-flex text-white/80 cursor-pointer"
                  >
                    Ask for a Callback
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('support')}
                    className="anim-link inline-flex text-white/80 cursor-pointer"
                  >
                    Call +91 11 4000 8492
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('support')}
                    className="anim-link inline-flex text-white/80 cursor-pointer"
                  >
                    concierge@asncabs.in
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('cabs')}
                    className="anim-link inline-flex text-white/80 cursor-pointer"
                  >
                    Check Car Prices
                  </button>
                </li>
                <li>
                  <a
                    href="/asn-cabs.html"
                    download="asn-cabs.html"
                    className="anim-link inline-flex text-[#cf8047] cursor-pointer"
                  >
                    Download Website (HTML)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-[1rem] border-t border-white/10 pt-[1.25rem] text-[0.75rem] text-white/45">
            <p>© 2026 ASN Cabs. All rights reserved.</p>
            <div className="flex items-center gap-[1.5rem]">
              <a
                href="/asn-cabs.html"
                download="asn-cabs.html"
                className="anim-link cursor-pointer text-white/70"
              >
                Download HTML
              </a>
              <button
                type="button"
                onClick={() => setTopic('privacy')}
                className="anim-link cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => setTopic('terms')}
                className="anim-link cursor-pointer"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => setTopic('support')}
                className="anim-link cursor-pointer"
              >
                Support
              </button>
            </div>
          </div>
        </div>
      </footer>

      {topic && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#111111]/40 backdrop-blur-[12px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTopic(null);
          }}
        >
          <div className="w-full max-w-md bg-white border border-[#e6e5e2] rounded-[2rem] shadow-2xl p-[1.75rem] space-y-4">
            <div className="flex items-center justify-between border-b border-[#e6e5e2] pb-3">
              <h3 className="text-[1.125rem] font-semibold text-[#111111]">
                {TOPIC_CONTENT[topic].title}
              </h3>
              <button
                type="button"
                onClick={() => setTopic(null)}
                aria-label="Close dialog"
                className="w-9 h-9 grid place-items-center rounded-full bg-[#f1f0ee] text-[#111111]/70 hover:bg-[#e3e2df] cursor-pointer"
              >
                <IconClose />
              </button>
            </div>
            <p className="text-[0.875rem] text-[#111111]/70 leading-relaxed">
              {TOPIC_CONTENT[topic].body}
            </p>
            <button
              type="button"
              onClick={() => setTopic(null)}
              className="w-full bg-[#0a0a0a] text-white text-[0.8rem] font-medium py-3 rounded-full hover:bg-[#b15f2c] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
