import { useEffect, useState, type FormEvent } from 'react';
import { IconClose, LogoMark, PillButton } from './LumoraPrimitives';

interface RequestModalProps {
  open: boolean;
  onClose: () => void;
  onStopScroll: () => void;
  onStartScroll: () => void;
}

export function RequestModal({
  open,
  onClose,
  onStopScroll,
  onStartScroll,
}: RequestModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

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

  useEffect(() => {
    if (!open && status !== 'idle') {
      const id = window.setTimeout(() => {
        setName('');
        setEmail('');
        setDetails('');
        setStatus('idle');
      }, 300);
      return () => window.clearTimeout(id);
    }
  }, [open, status]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    window.setTimeout(() => {
      setStatus('sent');
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-[1rem] bg-[#111111]/30 backdrop-blur-[16px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'heroCardSlideIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both' }}
        className="relative w-full max-w-[32rem] overflow-hidden rounded-[2rem] bg-white p-[1.5rem] sm:p-[2rem] shadow-2xl ring-1 ring-[#e6e5e2]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-[1rem] top-[1rem] w-[2.25rem] h-[2.25rem] grid place-items-center rounded-full bg-[#f1f0ee] text-[#111111]/60 hover:bg-[#e3e2df] hover:text-[#111111] transition-colors cursor-pointer"
        >
          <IconClose />
        </button>

        {status === 'sent' ? (
          <div className="flex flex-col items-center text-center py-[2rem] gap-[1rem]">
            <div className="w-[3.5rem] h-[3.5rem] grid place-items-center rounded-full bg-[#0a0a0a] text-[#cf8047] text-[1.5rem]">
              <LogoMark />
            </div>
            <h2 id="request-modal-title" className="text-[1.5rem] font-semibold text-[#111111]">
              We got your message!
            </h2>
            <p className="max-w-[32ch] text-[0.9rem] text-[#111111]/65 leading-relaxed">
              Thank you — someone from our ASN Cabs team will call or message you within 15 minutes.
            </p>
            <PillButton variant="dark" withArrow={false} onClick={onClose} className="mt-2">
              Close
            </PillButton>
          </div>
        ) : (
          <div>
            <div className="mb-[1.5rem] flex flex-col gap-[0.375rem]">
              <span className="inline-flex items-center gap-[0.5rem] text-[0.875rem] font-medium text-[#b15f2c]">
                <span>24/7 Phone &amp; Trip Help</span>
              </span>
              <h2
                id="request-modal-title"
                className="text-[1.5rem] sm:text-[1.875rem] font-semibold tracking-[-0.01em] text-[#111111]"
              >
                Want us to call you back?
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[1rem]">
              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.8rem] font-medium text-[#111111]/75">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-[1rem] py-[0.75rem] text-[0.9rem] text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors focus:border-[#111111]/30 focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.8rem] font-medium text-[#111111]/75">
                  Phone Number or Email
                </span>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. +91 98110 00000 or email"
                  className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-[1rem] py-[0.75rem] text-[0.9rem] text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors focus:border-[#111111]/30 focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.8rem] font-medium text-[#111111]/75">
                  How can we help?
                </span>
                <textarea
                  rows={3}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us your pickup city, where you want to go, and the date."
                  className="w-full border border-[#e6e5e2] bg-[#f1f0ee]/50 rounded-[0.875rem] px-[1rem] py-[0.75rem] text-[0.9rem] text-[#111111] placeholder:text-[#111111]/40 outline-none resize-none transition-colors focus:border-[#111111]/30 focus:bg-white"
                />
              </label>

              <div className="mt-[0.5rem] flex flex-wrap items-center justify-between gap-[1rem]">
                <span className="text-[0.78rem] text-[#111111]/55">
                  Or call directly: +91 11 4000 8492
                </span>
                <PillButton
                  type="submit"
                  variant="dark"
                  arrow="up-right"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Ask for Callback'}
                </PillButton>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
