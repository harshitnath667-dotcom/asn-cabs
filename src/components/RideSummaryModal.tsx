import { useEffect } from 'react';
import { BadgeCheck, X, LocateFixed, MapPin, Star } from 'lucide-react';
import type { BookingRecord } from '../data/asnData';

interface RideSummaryModalProps {
  booking: BookingRecord | null;
  onClose: () => void;
}

export function RideSummaryModal({ booking, onClose }: RideSummaryModalProps) {
  useEffect(() => {
    if (!booking) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#111111]/35 backdrop-blur-[16px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ride-summary-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white border border-[#e6e5e2] rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="bg-[#0a0a0a] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BadgeCheck className="w-6 h-6 text-[#cf8047] shrink-0" />
            <div>
              <p className="text-[0.74rem] text-[#cf8047] font-medium">
                {booking.tripModeLabel || 'Your Ride is Confirmed'}
              </p>
              <h3 id="ride-summary-title" className="text-[1.125rem] font-semibold leading-tight">
                Your Booking Details
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking details"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between text-[0.84rem] bg-[#f1f0ee] px-4 py-2.5 rounded-[0.875rem]">
            <span className="text-[#111111]/65">Booking Number</span>
            <span className="font-semibold text-[#b15f2c] tabular-nums">
              {booking.ref}
            </span>
          </div>

          <div className="space-y-2 bg-[#f1f0ee]/60 border border-[#e6e5e2] p-4 rounded-[1rem]">
            <div className="flex items-start gap-2.5">
              <LocateFixed className="w-4 h-4 text-[#b15f2c] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[0.7rem] text-[#111111]/55 block">
                  Pick-up
                </span>
                <p className="text-[0.86rem] font-medium text-[#111111] truncate">{booking.pickup}</p>
              </div>
            </div>

            {booking.stopOver && (
              <div className="pl-6 text-[0.78rem] text-[#b15f2c] font-medium">
                Stop on the way: {booking.stopOver}
              </div>
            )}

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#0a0a0a] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[0.7rem] text-[#111111]/55 block">
                  Drop-off
                </span>
                <p className="text-[0.86rem] font-medium text-[#111111] truncate">{booking.dropoff}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[0.82rem]">
            <div className="bg-[#f1f0ee] p-3 rounded-[0.875rem]">
              <span className="text-[0.7rem] text-[#111111]/55 block">
                Car &amp; Fuel
              </span>
              <span className="font-semibold text-[#111111] block truncate">{booking.vehicle}</span>
              {(booking.passengersCount || booking.bagsCount !== undefined) && (
                <span className="text-[0.74rem] text-[#111111]/65 tabular-nums">
                  {booking.passengersCount ?? 1} People · {booking.bagsCount ?? 0} Bags
                </span>
              )}
            </div>
            <div className="bg-[#f1f0ee] p-3 rounded-[0.875rem]">
              <span className="text-[0.7rem] text-[#111111]/55 block">
                Date &amp; Time
              </span>
              <span className="font-semibold text-[#111111] tabular-nums block">
                {booking.date} · {booking.time}
              </span>
              {booking.returnDate && (
                <span className="text-[0.74rem] text-[#111111]/65 tabular-nums">
                  Return: {booking.returnDate}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center bg-[#f1f0ee]/60 border border-[#e6e5e2] p-3 rounded-[1rem]">
            <div>
              <span className="text-[0.7rem] text-[#111111]/55 block">Distance</span>
              <span className="text-[0.88rem] font-semibold text-[#111111] tabular-nums">
                {booking.distance}
              </span>
            </div>
            <div>
              <span className="text-[0.7rem] text-[#111111]/55 block">Travel Time</span>
              <span className="text-[0.88rem] font-semibold text-[#111111] tabular-nums">
                {booking.duration}
              </span>
            </div>
            <div className="bg-[#0a0a0a] rounded-[0.65rem] py-1">
              <span className="text-[0.68rem] text-[#cf8047] block font-medium">
                Total Price
              </span>
              <span className="text-[0.9rem] text-white font-semibold tabular-nums">
                {booking.fareText}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#0a0a0a] text-white rounded-[1rem] px-4 py-3 gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#cf8047] text-white flex items-center justify-center font-semibold text-xs shrink-0">
                {booking.chauffeurInitials}
              </div>
              <div className="min-w-0">
                <p className="text-[0.82rem] font-semibold flex items-center gap-1 truncate">
                  <span>{booking.chauffeurName}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-0.5 tabular-nums">
                    {booking.chauffeurRating}
                    <Star className="w-3 h-3 fill-[#cf8047] text-[#cf8047]" />
                  </span>
                </p>
                <p className="text-[0.74rem] text-white/70 truncate">
                  Driver assigned · Car {booking.vehiclePlate}
                </p>
              </div>
            </div>
            <span className="text-[0.74rem] font-medium text-[#cf8047] bg-white/10 px-2.5 py-1 rounded-full shrink-0 tabular-nums">
              {booking.etaMinutes} min away
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#0a0a0a] text-white text-[0.88rem] py-3.5 rounded-full font-medium hover:bg-[#b15f2c] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
