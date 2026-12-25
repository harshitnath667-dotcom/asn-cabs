import { useEffect, useRef, useState, type ReactNode } from 'react';

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z" />
    </svg>
  );
}

export function IconArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function IconStar({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.9l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94L12 2.5z" />
    </svg>
  );
}

export function IconGlobe({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5" />
    </svg>
  );
}

export function IconClose({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}

export function IconCircleDot({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconMenu({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function useLocalClock() {
  const [clock, setClock] = useState({ time: '9:41am', date: '12 March, 2025' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const rawH = now.getHours();
      const h = rawH % 12 || 12;
      const m = String(now.getMinutes()).padStart(2, '0');
      const mer = rawH >= 12 ? 'pm' : 'am';
      const d = now.getDate();
      const mon = MONTHS[now.getMonth()];
      const y = now.getFullYear();
      setClock({ time: `${h}:${m}${mer}`, date: `${d} ${mon}, ${y}` });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}

export function useInView(threshold = 0.05) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* Simple gentle opacity reveal without staggered jumps */
export function Reveal({
  children,
  ready = true,
  immediate = false,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
  ready?: boolean;
  immediate?: boolean;
  className?: string;
}) {
  const { ref, inView } = useInView(0.04);
  const active = immediate ? ready : ready && inView;

  return (
    <div ref={ref} className={`lum-reveal ${active ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  );
}

/* Clean direct lines without clip-slide animations */
export function LineReveal({
  lines,
  className = '',
}: {
  lines: string[];
  delay?: number;
  lineStagger?: number;
  ready?: boolean;
  immediate?: boolean;
  className?: string;
}) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

/* Clean readable statement without word-by-word cascade animations */
export function WordReveal({
  leadText,
  mutedText,
  className = '',
}: {
  leadText: string;
  mutedText?: string;
  stagger?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      <span>{leadText}</span>
      {mutedText ? <span className="text-[#8d8d8d]"> {mutedText}</span> : null}
    </span>
  );
}

export function Eyebrow({
  children,
  tone = 'dark',
  bordered = false,
  className = '',
}: {
  children: ReactNode;
  tone?: 'dark' | 'light';
  bordered?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[0.875rem] font-medium ${
        tone === 'light' ? 'text-white/70' : 'text-[#111111]/70'
      } ${bordered ? 'border border-[#e6e5e2] rounded-full px-4 py-1.5' : ''} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`w-[0.375rem] h-[0.375rem] rounded-full shrink-0 ${
          tone === 'light' ? 'bg-white/60' : 'bg-[#111111]/50'
        }`}
      />
      <span>{children}</span>
    </span>
  );
}

export function PillButton({
  children,
  variant = 'dark',
  withArrow = true,
  arrow = 'right',
  onClick,
  href,
  type = 'button',
  disabled = false,
  className = '',
}: {
  children: ReactNode;
  variant?: 'dark' | 'light' | 'outline';
  withArrow?: boolean;
  arrow?: 'right' | 'up-right';
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  const variantCls =
    variant === 'dark'
      ? 'bg-[#0a0a0a] text-white hover:bg-[#222222]'
      : variant === 'light'
      ? 'bg-[#f1f0ee] text-[#111111] hover:bg-white'
      : 'border border-[#e6e5e2] bg-transparent text-[#111111] hover:border-[#111111]/40';

  const padCls = withArrow ? 'py-[0.375rem] pl-[1.5rem] pr-[0.375rem]' : 'py-[0.875rem] px-[1.75rem]';

  const badgeCls =
    variant === 'dark' ? 'bg-white text-[#0a0a0a]' : 'bg-[#0a0a0a] text-white';

  const inner = (
    <span
      className={`pill-spring inline-flex items-center gap-[0.75rem] rounded-full text-[0.875rem] font-medium whitespace-nowrap shrink-0 cursor-pointer ${variantCls} ${padCls} ${className}`}
    >
      <span>{children}</span>
      {withArrow && (
        <span className={`w-[2.25rem] h-[2.25rem] rounded-full grid place-items-center text-[1rem] shrink-0 ${badgeCls}`}>
          {arrow === 'up-right' ? (
            <IconArrowUpRight />
          ) : (
            <IconArrowRight />
          )}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {inner}
    </button>
  );
}
