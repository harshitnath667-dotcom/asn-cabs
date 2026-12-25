import type { TourId } from '../data/asnData';

export function TourArtwork({ tourId }: { tourId: TourId }) {
  switch (tourId) {
    case 'golden-triangle':
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#12100d]">
          <svg
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
            viewBox="0 0 180 200"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="gtSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#17130e" />
                <stop offset="55%" stopColor="#2e2315" />
                <stop offset="100%" stopColor="#59401f" />
              </linearGradient>
              <radialGradient id="gtHalo" cx="50%" cy="46%" r="48%">
                <stop offset="0%" stopColor="#ffcc00" stopOpacity="0.48" />
                <stop offset="55%" stopColor="#ffcc00" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#ffcc00" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="gtMarble" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b1916" />
                <stop offset="100%" stopColor="#0a0908" />
              </linearGradient>
            </defs>
            <rect width="180" height="200" fill="url(#gtSky)" />
            <rect width="180" height="200" fill="url(#gtHalo)" />
            <circle cx="90" cy="84" r="34" fill="none" stroke="#ffcc00" strokeOpacity="0.32" strokeWidth="0.75" />
            <circle cx="90" cy="84" r="24" fill="#ffcc00" fillOpacity="0.88" />
            {/* Taj silhouette in fine architectural relief */}
            <g fill="url(#gtMarble)" stroke="#ffcc00" strokeOpacity="0.45" strokeWidth="0.65">
              {/* Outer minarets */}
              <path d="M24 148 L26 84 L31 84 L33 148 Z" />
              <circle cx="28.5" cy="81" r="3" />
              <path d="M147 148 L149 84 L154 84 L156 148 Z" />
              <circle cx="151.5" cy="81" r="3" />
              {/* Flanking domes */}
              <path d="M46 116 Q56 99 66 116 Z" />
              <path d="M114 116 Q124 99 134 116 Z" />
              {/* Main plinth & iwan facade */}
              <rect x="42" y="114" width="96" height="36" />
              {/* Central onion dome */}
              <path d="M68 114 Q68 82 90 71 Q112 82 112 114 Z" />
              <line x1="90" y1="62" x2="90" y2="72" stroke="#ffcc00" strokeOpacity="0.8" strokeWidth="1" />
              {/* Arches */}
              <path d="M80 150 L80 129 Q90 116 100 129 L100 150 Z" fill="#ffcc00" fillOpacity="0.16" />
              <path d="M52 142 L52 128 Q57 121 62 128 L62 142 Z" fill="#ffcc00" fillOpacity="0.12" />
              <path d="M118 142 L118 128 Q123 121 128 128 L128 142 Z" fill="#ffcc00" fillOpacity="0.12" />
            </g>
            {/* Reflecting pool */}
            <rect x="0" y="150" width="180" height="50" fill="#0d0c0a" />
            <line x1="0" y1="150" x2="180" y2="150" stroke="#ffcc00" strokeOpacity="0.4" strokeWidth="0.8" />
            <path d="M72 150 L54 200 L126 200 L108 150 Z" fill="#ffcc00" fillOpacity="0.08" />
            <line x1="76" y1="162" x2="104" y2="162" stroke="#ffcc00" strokeOpacity="0.28" strokeWidth="0.8" />
            <line x1="68" y1="176" x2="112" y2="176" stroke="#ffcc00" strokeOpacity="0.2" strokeWidth="0.8" />
            <text
              x="12"
              y="22"
              fill="#ffcc00"
              fillOpacity="0.65"
              fontSize="7.5"
              letterSpacing="1.8"
              fontFamily="Space Grotesk, sans-serif"
            >
              27.17° N
            </text>
          </svg>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-r border-[#cf8047]/20"
          />
        </div>
      );

    case 'himalayan-escape':
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#0c1118]">
          <svg
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
            viewBox="0 0 180 200"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="himSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#090e16" />
                <stop offset="55%" stopColor="#162234" />
                <stop offset="100%" stopColor="#2c3a4f" />
              </linearGradient>
              <radialGradient id="himGlow" cx="62%" cy="32%" r="42%">
                <stop offset="0%" stopColor="#ffcc00" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ffcc00" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="himPeakA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2b3646" />
                <stop offset="100%" stopColor="#0e131b" />
              </linearGradient>
              <linearGradient id="himPeakB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#171d27" />
                <stop offset="100%" stopColor="#07090d" />
              </linearGradient>
            </defs>
            <rect width="180" height="200" fill="url(#himSky)" />
            <rect width="180" height="200" fill="url(#himGlow)" />
            <circle cx="114" cy="60" r="18" fill="#ffcc00" fillOpacity="0.16" />
            <circle cx="114" cy="60" r="9" fill="#f8fafc" fillOpacity="0.82" />
            {/* Far ridge */}
            <polygon points="-8,158 46,84 102,158" fill="url(#himPeakA)" stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.6" />
            <polygon points="46,84 34,104 47,98 60,104" fill="#f8fafc" fillOpacity="0.28" />
            {/* Dominant peak */}
            <polygon points="34,174 108,52 188,174" fill="url(#himPeakB)" stroke="#ffcc00" strokeOpacity="0.32" strokeWidth="0.7" />
            <polygon points="108,52 89,86 108,76 126,89" fill="#f8fafc" fillOpacity="0.38" />
            <polygon points="108,52 108,76 126,89" fill="#ffcc00" fillOpacity="0.18" />
            {/* Foreground pass + winding road */}
            <path d="M0 156 Q60 138 110 154 T180 146 L180 200 L0 200 Z" fill="#080a0f" />
            <path
              d="M74 200 Q114 182 88 168 T108 148"
              fill="none"
              stroke="#ffcc00"
              strokeOpacity="0.58"
              strokeWidth="1.2"
            />
            <text
              x="12"
              y="22"
              fill="#ffcc00"
              fillOpacity="0.65"
              fontSize="7.5"
              letterSpacing="1.8"
              fontFamily="Space Grotesk, sans-serif"
            >
              31.10° N
            </text>
          </svg>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-r border-[#cf8047]/20"
          />
        </div>
      );

    case 'royal-rajasthan':
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#140e0a]">
          <svg
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
            viewBox="0 0 180 200"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="rrSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#120c09" />
                <stop offset="55%" stopColor="#2c1b10" />
                <stop offset="100%" stopColor="#4f2d14" />
              </linearGradient>
              <radialGradient id="rrGlow" cx="50%" cy="62%" r="55%">
                <stop offset="0%" stopColor="#ffcc00" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#ffcc00" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="180" height="200" fill="url(#rrSky)" />
            <rect width="180" height="200" fill="url(#rrGlow)" />
            {/* Layered palace facade */}
            <g fill="#120d0a" stroke="#ffcc00" strokeOpacity="0.52" strokeWidth="0.7">
              <rect x="26" y="102" width="128" height="98" />
              {/* Three chhatri domes */}
              <path d="M62 102 Q90 66 118 102 Z" />
              <path d="M30 102 Q46 78 62 102 Z" />
              <path d="M118 102 Q134 78 150 102 Z" />
              <line x1="90" y1="58" x2="90" y2="74" strokeOpacity="0.85" />
              {/* Scalloped arch bays */}
              <rect x="44" y="120" width="18" height="30" rx="9" fill="#ffcc00" fillOpacity="0.22" />
              <rect x="78" y="114" width="24" height="38" rx="12" fill="#ffcc00" fillOpacity="0.28" />
              <rect x="118" y="120" width="18" height="30" rx="9" fill="#ffcc00" fillOpacity="0.22" />
              {/* Courtyard band */}
              <line x1="26" y1="164" x2="154" y2="164" strokeOpacity="0.38" />
              <rect x="64" y="164" width="52" height="36" fill="#0b0806" strokeOpacity="0.4" />
            </g>
            {/* Desert horizon lines */}
            <path d="M0 184 Q52 174 106 184 T180 180 L180 200 L0 200 Z" fill="#0a0705" />
            <text
              x="12"
              y="22"
              fill="#ffcc00"
              fillOpacity="0.65"
              fontSize="7.5"
              letterSpacing="1.8"
              fontFamily="Space Grotesk, sans-serif"
            >
              26.91° N
            </text>
          </svg>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-r border-[#cf8047]/20"
          />
        </div>
      );

    case 'kerala-backwaters':
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#0c1412]">
          <svg
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
            viewBox="0 0 180 200"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="kbSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0b1312" />
                <stop offset="52%" stopColor="#182a25" />
                <stop offset="100%" stopColor="#3c4028" />
              </linearGradient>
              <radialGradient id="kbSun" cx="68%" cy="38%" r="40%">
                <stop offset="0%" stopColor="#ffcc00" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ffcc00" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="180" height="200" fill="url(#kbSky)" />
            <rect width="180" height="200" fill="url(#kbSun)" />
            <circle cx="122" cy="70" r="22" fill="#ffcc00" fillOpacity="0.82" />
            {/* Far bank silhouette */}
            <path d="M0 128 Q45 112 96 126 T180 120 L180 138 L0 138 Z" fill="#0d1714" />
            {/* Palm silhouettes */}
            <g fill="none" stroke="#080e0d" strokeLinecap="round">
              <path d="M26 146 Q34 94 24 52" strokeWidth="3.5" />
              <path d="M24 52 Q2 44 -6 62" strokeWidth="2.8" />
              <path d="M24 52 Q48 40 58 58" strokeWidth="2.8" />
              <path d="M24 52 Q42 62 46 80" strokeWidth="2.2" />
              <path d="M24 52 Q6 64 2 80" strokeWidth="2.2" />
            </g>
            {/* Traditional houseboat */}
            <g>
              <path d="M36 130 L144 130 L128 148 L50 148 Z" fill="#0d100f" stroke="#ffcc00" strokeOpacity="0.48" strokeWidth="0.7" />
              <path d="M54 130 Q90 88 126 130 Z" fill="#181c1a" stroke="#ffcc00" strokeOpacity="0.38" strokeWidth="0.7" />
              <rect x="81" y="108" width="18" height="14" rx="2" fill="#ffcc00" fillOpacity="0.72" />
            </g>
            {/* Still lagoon water */}
            <rect x="0" y="148" width="180" height="52" fill="#090f0e" />
            <line x1="0" y1="148" x2="180" y2="148" stroke="#ffcc00" strokeOpacity="0.3" strokeWidth="0.7" />
            <line x1="58" y1="162" x2="132" y2="162" stroke="#ffcc00" strokeOpacity="0.22" strokeWidth="0.8" />
            <line x1="72" y1="176" x2="118" y2="176" stroke="#ffcc00" strokeOpacity="0.16" strokeWidth="0.8" />
            <text
              x="12"
              y="22"
              fill="#ffcc00"
              fillOpacity="0.65"
              fontSize="7.5"
              letterSpacing="1.8"
              fontFamily="Space Grotesk, sans-serif"
            >
              09.49° N
            </text>
          </svg>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-r border-[#cf8047]/20"
          />
        </div>
      );
  }
}
