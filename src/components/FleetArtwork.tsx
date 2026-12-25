import { useState } from 'react';
import type { FleetId } from '../data/asnData';

const FLEET_ARTWORK: Record<FleetId, { src: string; alt: string; objectPosition?: string }> = {
  suv: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37__1f257859.jpeg',
    alt: 'ASN Cabs grey Ertiga touring MPV parked overlooking green Himalayan hills',
    objectPosition: 'center 86%',
  },
  sedan: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37_P_d8ab37f5.jpeg',
    alt: 'ASN Cabs white Dzire sedan operating on a wet city road at night',
    objectPosition: 'center 65%',
  },
  tempo: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37_PM_57373fbf.jpeg',
    alt: 'ASN Cabs spacious MPV with doors open ready for boarding',
    objectPosition: 'center 64%',
  },
  luxury: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_12.06.37__1f257859.jpeg',
    alt: 'ASN Cabs touring fleet vehicle framed by scenic mountain peaks',
    objectPosition: 'center 78%',
  },
};

export function FleetArtwork({ fleetId }: { fleetId: FleetId }) {
  const [failed, setFailed] = useState(false);
  const art = FLEET_ARTWORK[fleetId];

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0e1118] via-[#090b10] to-[#000000] overflow-hidden">
      {!failed ? (
        <img
          src={art.src}
          alt={art.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ objectPosition: art.objectPosition }}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-[#cf8047]/80 font-medium">
          ASN {fleetId}
        </div>
      )}
      <div
        aria-hidden="true"
        className="fleet-light-sweep absolute inset-0 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/55 via-transparent to-black/15"
      />
    </div>
  );
}
