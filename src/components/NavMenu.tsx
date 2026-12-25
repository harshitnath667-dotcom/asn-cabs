import { useEffect } from 'react';
import type { AppPageId } from '../data/asnData';
import { IconArrowRight, IconClose, LogoMark } from './LumoraPrimitives';

export interface NavItem {
  label: string;
  page?: AppPageId;
  action?: 'contact';
}

interface NavMenuProps {
  open: boolean;
  activePage: AppPageId;
  items: NavItem[];
  onClose: () => void;
  onNavigatePage: (page: AppPageId) => void;
  onOpenRequest: () => void;
  onStopScroll: () => void;
  onStartScroll: () => void;
}

export function NavMenu({
  open,
  activePage,
  items,
  onClose,
  onNavigatePage,
  onOpenRequest,
  onStopScroll,
  onStartScroll,
}: NavMenuProps) {

  useEffect(() => {
    if (!open) return;
    onStopScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      onStartScroll();
    };
  }, [open, onClose, onStopScroll, onStartScroll]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[115] flex flex-col bg-[#0a0a0a] text-white"
    >
      <div className="shell w-full flex items-center justify-between px-[1.25rem] py-[1.25rem] sm:px-[2rem] sm:py-[1.5rem]">
        <button
          type="button"
          onClick={() => {
            onClose();
            onNavigatePage('home');
          }}
          className="inline-flex items-center gap-[0.5rem] text-[1.125rem] font-semibold tracking-[-0.01em] cursor-pointer"
        >
          <LogoMark className="text-[1.25rem] text-[#cf8047]" />
          <span>ASN Cabs</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-[0.5rem] border border-white/15 rounded-[0.875rem] px-[1rem] py-[0.5rem] text-[0.75rem] font-medium uppercase tracking-[0.05em] text-white/70 hover:border-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <IconClose className="text-[0.875rem]" />
          <span>Close</span>
        </button>
      </div>

      <nav className="shell w-full flex-1 flex flex-col justify-center px-[1.25rem] sm:px-[2rem]">
        <ul className="flex flex-col gap-[0.25rem]">
          {items.map((item, idx) => {
            const isCurrent = item.page === activePage;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (item.action === 'contact') {
                      onOpenRequest();
                    } else if (item.page) {
                      onNavigatePage(item.page);
                    }
                  }}
                  className="group w-full flex items-baseline gap-[1rem] py-[0.5rem] text-left text-[2rem] sm:text-[3.25rem] font-semibold tracking-[-0.02em] leading-[1.1] cursor-pointer"
                >
                  <span
                    className={`text-[1rem] font-normal transition-colors tabular-nums ${
                      isCurrent ? 'text-[#cf8047]' : 'text-white/30 group-hover:text-[#cf8047]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`transition-colors duration-200 ${
                      isCurrent ? 'text-white' : 'text-white/75 group-hover:text-white'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shell w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[0.75rem] border-t border-white/10 px-[1.25rem] sm:px-[2rem] py-[1.5rem] text-[0.8rem] text-white/60">
        <span>Call anytime: +91 11 4000 8492</span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenRequest();
          }}
          className="inline-flex items-center gap-[0.5rem] text-white/80 hover:text-white hover:underline cursor-pointer self-start sm:self-auto"
        >
          <span>Need help? Ask us</span>
          <IconArrowRight />
        </button>
      </div>
    </div>
  );
}
