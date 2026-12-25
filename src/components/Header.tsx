import { useEffect, useState } from 'react';
import type { AppPageId, BookingRecord } from '../data/asnData';
import { IconMenu, LogoMark } from './LumoraPrimitives';

interface HeaderProps {
  activePage: AppPageId;
  recentBookings: BookingRecord[];
  onViewBooking: (booking: BookingRecord) => void;
  onNavigatePage: (page: AppPageId) => void;
  onOpenMenu: () => void;
  onOpenRequest: () => void;
}

const PRIMARY_NAV: { label: string; page: AppPageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Book a Cab', page: 'cabs' },
  { label: 'Our Cars', page: 'fleet' },
  { label: 'Tours', page: 'tours' },
  { label: 'Help & FAQ', page: 'faq' },
];

export function Header({
  activePage,
  recentBookings,
  onViewBooking,
  onNavigatePage,
  onOpenMenu,
  onOpenRequest,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showSolidBg = scrolled || activePage !== 'home';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        showSolidBg
          ? 'bg-white/95 backdrop-blur-md border-b border-[#e6e5e2]/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="shell flex items-center justify-between gap-[1.5rem] px-[1.25rem] py-[0.95rem] sm:px-[2rem] sm:py-[1.05rem]">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => onNavigatePage('home')}
          className="inline-flex items-center gap-[0.5rem] text-[1.125rem] font-semibold tracking-[-0.01em] text-[#111111] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogoMark className="text-[1.25rem] text-[#b15f2c]" />
          <span>ASN Cabs</span>
        </button>

        {/* Primary nav (desktop) */}
        <nav className="hidden lg:flex items-center" aria-label="Primary navigation">
          <ul className="flex items-center gap-[1.75rem] text-[0.9rem] font-medium">
            {PRIMARY_NAV.map((item) => {
              const isCurrent = item.page === activePage;
              return (
                <li key={item.page}>
                  <button
                    type="button"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => onNavigatePage(item.page)}
                    className={`inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b-2 transition-colors ${
                      isCurrent
                        ? 'text-[#111111] border-[#b15f2c]'
                        : 'text-[#111111]/65 border-transparent hover:text-[#111111]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: My Booking + Need Help / Mobile Menu */}
        <div className="flex items-center gap-[0.65rem] shrink-0">
          {recentBookings.length > 0 && (
            <button
              type="button"
              onClick={() => onViewBooking(recentBookings[0])}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#b15f2c]/40 bg-[#b15f2c]/10 px-[0.85rem] py-[0.45rem] text-[0.78rem] font-medium text-[#b15f2c] hover:bg-[#b15f2c] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>My Booking</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRequest}
            className="hidden lg:inline-flex items-center rounded-full bg-[#0a0a0a] hover:bg-[#b15f2c] text-white px-[1.1rem] py-[0.55rem] text-[0.8rem] font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Need Help?</span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden border border-[#e6e5e2]/80 bg-white/80 hover:bg-white rounded-[0.875rem] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-[0.45rem] px-[0.85rem] py-[0.5rem] text-[0.78rem] font-medium text-[#111111]">
              <IconMenu className="text-[0.95rem]" />
              <span>Menu</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
