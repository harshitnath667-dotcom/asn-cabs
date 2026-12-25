import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  Calendar,
  Clock,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  Users,
  X,
} from 'lucide-react';
import {
  HOURLY_PACKAGES,
  INDIAN_CAB_CITIES,
  POPULAR_QUICK_ROUTES,
  TRIP_TYPES,
  findCityCoordinates,
  type Coordinates,
  type QuickRoutePreset,
  type TripTypeId,
} from '../data/asnData';
import { Eyebrow } from './LumoraPrimitives';

export interface SearchState {
  tripType: TripTypeId;
  fromCity: string;
  toCity: string;
  stopCity: string;
  showStop: boolean;
  departDate: string;
  returnDate: string;
  pickupTime: string;
  packageKey: string;
  passengers: number;
  bags: number;
  pickupCoords: Coordinates;
}

interface CabSearchBarProps {
  search: SearchState;
  onChange: (updater: (prev: SearchState) => SearchState) => void;
  etaMinutes: number;
  trackedChauffeur?: { name: string; etaMinutes: number };
  showSearchCta?: boolean;
  onSearchSubmit?: () => void;
  title?: string;
  eyebrow?: string;
}

export function CabSearchBar({
  search,
  onChange,
  etaMinutes,
  trackedChauffeur,
  showSearchCta = false,
  onSearchSubmit,
  title = 'Search & Book Your Ride',
  eyebrow = 'Cab Search',
}: CabSearchBarProps) {
  const [activeDropdown, setActiveDropdown] = useState<'from' | 'to' | 'stop' | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: globalThis.MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filterCitySuggestions = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return INDIAN_CAB_CITIES.slice(0, 6);
    const matches = INDIAN_CAB_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
    return matches.length > 0 ? matches.slice(0, 6) : INDIAN_CAB_CITIES.slice(0, 6);
  };

  const handleSwapCities = () => {
    onChange((prev) => {
      const nextFrom = prev.toCity;
      const nextTo = prev.fromCity;
      const coords = findCityCoordinates(nextFrom) ?? prev.pickupCoords;
      return {
        ...prev,
        fromCity: nextFrom,
        toCity: nextTo,
        pickupCoords: coords,
      };
    });
  };

  const handleQuickRoute = (route: QuickRoutePreset) => {
    const coords = findCityCoordinates(route.fromCity) ?? search.pickupCoords;
    onChange((prev) => ({
      ...prev,
      tripType: route.tripType,
      fromCity: route.fromCity,
      toCity: route.toCity,
      showStop: Boolean(route.stopCity),
      stopCity: route.stopCity ?? '',
      pickupCoords: coords,
    }));
    setActiveDropdown(null);
    if (showSearchCta && onSearchSubmit) {
      onSearchSubmit();
    }
  };

  const triggerExactGps = (e?: MouseEvent<HTMLButtonElement>) => {
    e?.stopPropagation();
    const applyCoords = (lat: number, lng: number, label: string) => {
      onChange((prev) => ({
        ...prev,
        fromCity: label,
        pickupCoords: { lat, lng },
      }));
      setGpsStatus('GPS synced');
      setTimeout(() => setGpsStatus(null), 2200);
    };

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => applyCoords(pos.coords.latitude, pos.coords.longitude, 'Current Location'),
        () => applyCoords(19.07598, 72.87766, 'Mumbai'),
        { timeout: 5000 }
      );
    } else {
      applyCoords(19.07598, 72.87766, 'Mumbai');
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#f1f0ee] p-[1.15rem] sm:p-[1.5rem] rounded-[1.5rem] border border-[#e6e5e2] space-y-[1rem]"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e5e2] pb-[0.8rem]">
        <div className="space-y-0.5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-[1.4rem] sm:text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.1] text-[#111111]">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={triggerExactGps}
            className="inline-flex items-center gap-1.5 bg-[#cf8047] text-white px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium hover:bg-[#b15f2c] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LocateFixed className="w-3.5 h-3.5" />
            <span>{gpsStatus ? 'Location Found ✓' : 'Use My Location'}</span>
          </button>
          <span className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium tabular-nums whitespace-nowrap">
            <span>
              {trackedChauffeur
                ? `Driver ${trackedChauffeur.name.split(' ')[0]} · ${trackedChauffeur.etaMinutes} min away`
                : `Car ready in ~${etaMinutes} mins`}
            </span>
          </span>
        </div>
      </div>

      {/* Trip Type Tabs + Popular Routes */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex flex-wrap items-center gap-1 bg-white p-1 rounded-[0.875rem] border border-[#e6e5e2]">
          {TRIP_TYPES.map((type) => {
            const active = search.tripType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    tripType: type.id,
                    toCity:
                      type.id === 'airport' && !prev.toCity
                        ? 'IGI Airport (T3), Delhi'
                        : prev.toCity,
                  }))
                }
                className={`px-3 py-1.5 rounded-[0.65rem] text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0a0a0a] text-white'
                    : 'text-[#111111]/70 hover:text-[#111111]'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[0.75rem] font-medium text-[#111111]/60 mr-0.5">
            Popular:
          </span>
          {POPULAR_QUICK_ROUTES.map((route) => {
            const active =
              search.fromCity.toLowerCase() === route.fromCity.toLowerCase() &&
              search.toCity.toLowerCase() === route.toCity.toLowerCase();
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => handleQuickRoute(route)}
                className={`text-[0.75rem] px-3 py-1 rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#b15f2c] text-white border-[#b15f2c] font-medium'
                    : 'bg-white hover:border-[#b15f2c] text-[#111111] border-[#e6e5e2]'
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* From / Swap / To (or Hourly Package) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-end">
        <div className="lg:col-span-5 relative space-y-1">
          <label
            htmlFor="pickup-input"
            className="block text-[0.78rem] font-medium text-[#111111]/75"
          >
            Pick-up City or Address
          </label>
          <div className="relative">
            <LocateFixed className="w-4 h-4 text-[#b15f2c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="pickup-input"
              type="text"
              value={search.fromCity}
              placeholder="Where should we pick you up?"
              onFocus={() => setActiveDropdown('from')}
              onChange={(e) => {
                const val = e.target.value;
                onChange((prev) => ({ ...prev, fromCity: val }));
                setActiveDropdown('from');
              }}
              className="w-full bg-white border border-[#e6e5e2] rounded-[0.875rem] py-2.5 pl-9 pr-3 text-[#111111] text-[0.88rem] font-medium placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111]/45"
            />
          </div>

          {activeDropdown === 'from' && (
            <ul className="absolute z-40 left-0 right-0 mt-1 bg-white border border-[#e6e5e2] rounded-[0.875rem] shadow-lg py-1 max-h-52 overflow-auto">
              {filterCitySuggestions(search.fromCity).map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange((prev) => ({
                        ...prev,
                        fromCity: city.name,
                        pickupCoords: { lat: city.lat, lng: city.lng },
                      }));
                      setActiveDropdown(null);
                    }}
                    className="w-full px-3.5 py-2 text-left text-[0.84rem] hover:bg-[#f1f0ee] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-medium text-[#111111]">{city.name}</span>
                    <span className="text-[0.75rem] text-[#111111]/55">{city.state}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {search.tripType !== 'hourly' && (
          <div className="hidden lg:flex lg:col-span-1 justify-center pb-1">
            <button
              type="button"
              onClick={handleSwapCities}
              title="Switch pick-up and drop-off cities"
              aria-label="Switch pick-up and drop-off cities"
              className="w-9 h-9 rounded-full bg-white border border-[#e6e5e2] hover:border-[#b15f2c] text-[#111111]/75 hover:text-[#b15f2c] grid place-items-center transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {search.tripType === 'hourly' ? (
          <div className="lg:col-span-7 space-y-1">
            <span className="block text-[0.78rem] font-medium text-[#111111]/75">
              Choose Hours &amp; Distance
            </span>
            <div className="grid grid-cols-3 gap-2">
              {HOURLY_PACKAGES.map((pkg) => {
                const active = search.packageKey === pkg.key;
                return (
                  <button
                    key={pkg.key}
                    type="button"
                    onClick={() => onChange((prev) => ({ ...prev, packageKey: pkg.key }))}
                    className={`py-2.5 px-2 rounded-[0.875rem] border text-[0.82rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                        : 'bg-white text-[#111111] border-[#e6e5e2] hover:border-[#b15f2c]'
                    }`}
                  >
                    {pkg.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="lg:col-span-6 relative space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="dropoff-input"
                className="block text-[0.78rem] font-medium text-[#111111]/75"
              >
                Drop-off City or Destination
              </label>
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    showStop: !prev.showStop,
                    stopCity: prev.showStop ? '' : prev.stopCity,
                  }))
                }
                className="text-[0.75rem] font-medium text-[#b15f2c] hover:underline cursor-pointer"
              >
                {search.showStop ? '− Remove Stop' : '+ Add a Stop on the Way'}
              </button>
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="w-4 h-4 text-[#b15f2c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="dropoff-input"
                  type="text"
                  value={search.toCity}
                  placeholder={search.tripType === 'airport' ? 'Airport name or terminal' : 'Where are you going?'}
                  onFocus={() => setActiveDropdown('to')}
                  onChange={(e) => {
                    const val = e.target.value;
                    onChange((prev) => ({ ...prev, toCity: val }));
                    setActiveDropdown('to');
                  }}
                  className="w-full bg-white border border-[#e6e5e2] rounded-[0.875rem] py-2.5 pl-9 pr-3 text-[#111111] text-[0.88rem] font-medium placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111]/45"
                />
              </div>
              <button
                type="button"
                onClick={handleSwapCities}
                aria-label="Switch pick-up and drop-off cities"
                className="lg:hidden px-3 rounded-[0.875rem] bg-white border border-[#e6e5e2] text-[#111111]/70 grid place-items-center cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            {activeDropdown === 'to' && (
              <ul className="absolute z-40 left-0 right-0 mt-1 bg-white border border-[#e6e5e2] rounded-[0.875rem] shadow-lg py-1 max-h-52 overflow-auto">
                {filterCitySuggestions(search.toCity).map((city) => (
                  <li key={city.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({ ...prev, toCity: city.name }));
                        setActiveDropdown(null);
                      }}
                      className="w-full px-3.5 py-2 text-left text-[0.84rem] hover:bg-[#f1f0ee] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="font-medium text-[#111111]">{city.name}</span>
                      <span className="text-[0.75rem] text-[#111111]/55">{city.state}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Optional Stop-over Input */}
      {search.showStop && search.tripType !== 'hourly' && (
        <div className="relative bg-white border border-[#e6e5e2] rounded-[0.875rem] px-3 py-2 flex items-center gap-2.5">
          <span className="text-[0.76rem] font-medium text-[#b15f2c] shrink-0">
            Stop on the way:
          </span>
          <input
            type="text"
            value={search.stopCity}
            onFocus={() => setActiveDropdown('stop')}
            onChange={(e) => {
              const val = e.target.value;
              onChange((prev) => ({ ...prev, stopCity: val }));
              setActiveDropdown('stop');
            }}
            placeholder="Type a city or place to stop at (e.g. Lonavala)"
            className="flex-1 bg-transparent text-[0.86rem] text-[#111111] placeholder:text-[#111111]/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onChange((prev) => ({ ...prev, showStop: false, stopCity: '' }))}
            aria-label="Remove stop"
            className="text-[#111111]/45 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {activeDropdown === 'stop' && (
            <ul className="absolute z-40 left-0 right-0 top-full mt-1 bg-white border border-[#e6e5e2] rounded-[0.875rem] shadow-lg py-1 max-h-44 overflow-auto">
              {filterCitySuggestions(search.stopCity).map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange((prev) => ({ ...prev, stopCity: city.name }));
                      setActiveDropdown(null);
                    }}
                    className="w-full px-3.5 py-2 text-left text-[0.84rem] hover:bg-[#f1f0ee] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-medium text-[#111111]">{city.name}</span>
                    <span className="text-[0.75rem] text-[#111111]/55">{city.state}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Dates, Time, People, Bags + Optional Search CTA */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-2.5 items-end">
        <div className="lg:col-span-2 space-y-1">
          <label
            htmlFor="pickup-date-input"
            className="block text-[0.78rem] font-medium text-[#111111]/75"
          >
            Pickup Date
          </label>
          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-[#b15f2c] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="pickup-date-input"
              type="date"
              value={search.departDate}
              onChange={(e) => onChange((prev) => ({ ...prev, departDate: e.target.value }))}
              className="w-full bg-white border border-[#e6e5e2] rounded-[0.875rem] py-2 pl-8 pr-2 text-[#111111] text-[0.82rem] tabular-nums focus:outline-none focus:border-[#111111]/45"
            />
          </div>
        </div>

        {search.tripType === 'round-trip' && (
          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="return-date-input"
              className="block text-[0.78rem] font-medium text-[#111111]/75"
            >
              Return Date
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#b15f2c] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="return-date-input"
                type="date"
                value={search.returnDate}
                onChange={(e) => onChange((prev) => ({ ...prev, returnDate: e.target.value }))}
                className="w-full bg-white border border-[#e6e5e2] rounded-[0.875rem] py-2 pl-8 pr-2 text-[#111111] text-[0.82rem] tabular-nums focus:outline-none focus:border-[#111111]/45"
              />
            </div>
          </div>
        )}

        <div className="lg:col-span-2 space-y-1">
          <label
            htmlFor="pickup-time-input"
            className="block text-[0.78rem] font-medium text-[#111111]/75"
          >
            Pickup Time
          </label>
          <div className="relative">
            <Clock className="w-3.5 h-3.5 text-[#b15f2c] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="pickup-time-input"
              type="time"
              value={search.pickupTime}
              onChange={(e) => onChange((prev) => ({ ...prev, pickupTime: e.target.value }))}
              className="w-full bg-white border border-[#e6e5e2] rounded-[0.875rem] py-2 pl-8 pr-2 text-[#111111] text-[0.82rem] tabular-nums focus:outline-none focus:border-[#111111]/45"
            />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-1">
          <span className="block text-[0.78rem] font-medium text-[#111111]/75">
            People
          </span>
          <div className="bg-white border border-[#e6e5e2] rounded-[0.875rem] py-1.5 px-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#111111] tabular-nums">
              <Users className="w-3.5 h-3.5 text-[#b15f2c]" />
              <span>{search.passengers}</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Fewer people"
                onClick={() =>
                  onChange((prev) => ({ ...prev, passengers: Math.max(1, prev.passengers - 1) }))
                }
                className="w-6 h-6 rounded-md bg-[#f1f0ee] hover:bg-[#e6e5e2] grid place-items-center text-[#111111] cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <button
                type="button"
                aria-label="More people"
                onClick={() =>
                  onChange((prev) => ({ ...prev, passengers: Math.min(14, prev.passengers + 1) }))
                }
                className="w-6 h-6 rounded-md bg-[#f1f0ee] hover:bg-[#e6e5e2] grid place-items-center text-[#111111] cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-1">
          <span className="block text-[0.78rem] font-medium text-[#111111]/75">
            Suitcases / Bags
          </span>
          <div className="bg-white border border-[#e6e5e2] rounded-[0.875rem] py-1.5 px-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#111111] tabular-nums">
              <Briefcase className="w-3.5 h-3.5 text-[#b15f2c]" />
              <span>{search.bags}</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Fewer bags"
                onClick={() => onChange((prev) => ({ ...prev, bags: Math.max(0, prev.bags - 1) }))}
                className="w-6 h-6 rounded-md bg-[#f1f0ee] hover:bg-[#e6e5e2] grid place-items-center text-[#111111] cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <button
                type="button"
                aria-label="More bags"
                onClick={() => onChange((prev) => ({ ...prev, bags: Math.min(10, prev.bags + 1) }))}
                className="w-6 h-6 rounded-md bg-[#f1f0ee] hover:bg-[#e6e5e2] grid place-items-center text-[#111111] cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {showSearchCta && (
          <div
            className={`col-span-2 sm:col-span-4 ${
              search.tripType === 'round-trip' ? 'lg:col-span-2' : 'lg:col-span-4'
            }`}
          >
            <button
              type="button"
              onClick={onSearchSubmit}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0a0a0a] hover:bg-[#b15f2c] text-white text-[0.86rem] font-medium py-2.5 px-5 rounded-[0.875rem] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>See Available Cars</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
