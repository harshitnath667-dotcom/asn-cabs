import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Fuel, Star } from 'lucide-react';
import {
  CAB_LISTING_MODELS,
  HOURLY_PACKAGES,
  INCLUDED_BENEFITS,
  TRIP_TYPES,
  computeRouteMetrics,
  getCabFareBreakdown,
  type CabCategoryFilter,
  type CabListingSpec,
  type FleetId,
  type FuelType,
} from '../data/asnData';
import { CabSearchBar, type SearchState } from './CabSearchBar';

export interface ConfirmBookingPayload {
  pickup: string;
  dropoff: string;
  stopOver?: string;
  tripModeLabel: string;
  passengersCount: number;
  bagsCount: number;
  fuelType: FuelType;
  vehicleOption: string;
  returnDate?: string;
  distanceText: string;
  durationText: string;
  fareText: string;
}

interface CabListingsPageProps {
  search: SearchState;
  onSearchChange: (updater: (prev: SearchState) => SearchState) => void;
  selectedFleetId: FleetId;
  onSelectFleetId: (fleetId: FleetId) => void;
  etaMinutes: number;
  trackedChauffeur?: { name: string; etaMinutes: number };
  onConfirmBooking: (payload: ConfirmBookingPayload) => void;
  onBackHome: () => void;
}

export function CabListingsPage({
  search,
  onSearchChange,
  selectedFleetId,
  onSelectFleetId,
  etaMinutes,
  trackedChauffeur,
  onConfirmBooking,
  onBackHome,
}: CabListingsPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<CabCategoryFilter>('all');
  const [fuelFilter, setFuelFilter] = useState<'all' | FuelType>('all');
  const [sortBy, setSortBy] = useState<'price' | 'seats'>('price');
  const [selectedFuels, setSelectedFuels] = useState<Record<string, FuelType>>({
    'dzire-sedan': 'CNG',
    'ertiga-suv': 'CNG',
    'innova-touring': 'Diesel',
    'tempo-traveller': 'Diesel',
  });
  const [bookedCabId, setBookedCabId] = useState<string | null>(null);

  const effectiveFrom = search.fromCity || 'Mumbai';
  const effectiveTo =
    search.toCity || (search.tripType === 'airport' ? 'IGI Airport (T3), Delhi' : 'Pune');

  const routeMetrics = useMemo(
    () =>
      computeRouteMetrics({
        fromRaw: effectiveFrom,
        toRaw: effectiveTo,
        stopRaw: search.showStop ? search.stopCity : undefined,
        tripType: search.tripType,
        packageKey: search.packageKey,
        fallbackCoords: search.pickupCoords,
      }),
    [
      effectiveFrom,
      effectiveTo,
      search.showStop,
      search.stopCity,
      search.tripType,
      search.packageKey,
      search.pickupCoords,
    ]
  );

  const filteredCabs = useMemo(() => {
    const list = CAB_LISTING_MODELS.filter((cab) => {
      if (categoryFilter !== 'all' && cab.category !== categoryFilter) return false;
      if (fuelFilter !== 'all' && !cab.fuelOptions.includes(fuelFilter)) return false;
      return true;
    }).map((cab) => {
      const chosenFuel =
        fuelFilter !== 'all' && cab.fuelOptions.includes(fuelFilter)
          ? fuelFilter
          : selectedFuels[cab.id] ?? cab.fuelOptions[0];
      const pricing = getCabFareBreakdown({
        cab,
        metrics: routeMetrics,
        tripType: search.tripType,
        packageKey: search.packageKey,
        fuelType: chosenFuel,
      });
      const fitsCapacity = search.passengers <= cab.seats && search.bags <= cab.bags;
      return {
        cab,
        chosenFuel,
        pricing,
        fitsCapacity,
      };
    });

    list.sort((a, b) => {
      if (sortBy === 'seats') return b.cab.seats - a.cab.seats;
      return a.pricing.fare - b.pricing.fare;
    });
    return list;
  }, [
    categoryFilter,
    fuelFilter,
    selectedFuels,
    routeMetrics,
    search.tripType,
    search.packageKey,
    search.passengers,
    search.bags,
    sortBy,
  ]);

  const handleBookCab = (item: {
    cab: CabListingSpec;
    chosenFuel: FuelType;
    pricing: { fare: number };
  }) => {
    onSelectFleetId(item.cab.fleetId);
    const tripLabel =
      TRIP_TYPES.find((t) => t.id === search.tripType)?.label ?? 'Outstation One-Way';
    onConfirmBooking({
      pickup: effectiveFrom,
      dropoff:
        search.tripType === 'hourly'
          ? HOURLY_PACKAGES.find((p) => p.key === search.packageKey)?.label ?? '8 Hrs · 80 km'
          : effectiveTo,
      stopOver: search.showStop && search.stopCity.trim() ? search.stopCity.trim() : undefined,
      tripModeLabel: tripLabel,
      passengersCount: search.passengers,
      bagsCount: search.bags,
      fuelType: item.chosenFuel,
      vehicleOption: `${item.cab.modelName} (${item.chosenFuel})`,
      returnDate: search.tripType === 'round-trip' ? search.returnDate : undefined,
      distanceText: routeMetrics.distanceText,
      durationText: routeMetrics.durationText,
      fareText: `₹${item.pricing.fare.toLocaleString('en-IN')}`,
    });
    setBookedCabId(item.cab.id);
    setTimeout(() => setBookedCabId(null), 2400);
  };

  return (
    <section className="bg-white pt-[5.25rem] pb-[3rem]">
      <div className="shell px-[1.25rem] sm:px-[2rem] space-y-[1.25rem]">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#111111]/75 hover:text-[#111111] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <span className="text-[0.82rem] text-[#111111]/60 tabular-nums">
            {filteredCabs.length} car{filteredCabs.length === 1 ? '' : 's'} available
          </span>
        </div>

        <CabSearchBar
          search={search}
          onChange={onSearchChange}
          etaMinutes={etaMinutes}
          trackedChauffeur={trackedChauffeur}
          eyebrow="Step 1 · Your Trip Details"
          title="Choose Your Car"
        />

        {/* Filter & Route Summary Bar */}
        <div className="bg-[#f1f0ee] border border-[#e6e5e2] rounded-[1rem] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#e6e5e2]">
              {(
                [
                  { id: 'all', label: 'All Cars' },
                  { id: 'sedan', label: 'Small (4 Seats)' },
                  { id: 'suv', label: 'Family (6–7 Seats)' },
                  { id: 'tempo', label: 'Large Van (12 Seats)' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 rounded-md text-[0.76rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat.id
                      ? 'bg-[#0a0a0a] text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#e6e5e2]">
              {(['all', 'CNG', 'Diesel', 'Petrol'] as const).map((fuel) => (
                <button
                  key={fuel}
                  type="button"
                  onClick={() => setFuelFilter(fuel)}
                  className={`px-2.5 py-1 rounded-md text-[0.76rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    fuelFilter === fuel
                      ? 'bg-[#b15f2c] text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {fuel === 'all' ? 'Any Fuel' : fuel}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[0.8rem]">
            <span className="font-medium text-[#111111] tabular-nums">
              {search.tripType === 'hourly'
                ? `${effectiveFrom} · ${routeMetrics.distanceText} (${routeMetrics.durationText})`
                : `${effectiveFrom}${
                    search.showStop && search.stopCity.trim() ? ` → ${search.stopCity.trim()}` : ''
                  } ${search.tripType === 'round-trip' ? '⇄' : '→'} ${effectiveTo} · ${
                    routeMetrics.distanceText
                  } · ${routeMetrics.durationText}`}
            </span>

            <select
              aria-label="Sort cars"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'price' | 'seats')}
              className="bg-white border border-[#e6e5e2] rounded-lg px-2.5 py-1 text-[0.76rem] font-medium text-[#111111] cursor-pointer focus:outline-none"
            >
              <option value="price">Price: Low to High</option>
              <option value="seats">Most Seats First</option>
            </select>
          </div>
        </div>

        {/* Cab Listing Cards */}
        <div className="space-y-3">
          {filteredCabs.map(({ cab, chosenFuel, pricing, fitsCapacity }) => {
            const isPreselected = cab.fleetId === selectedFleetId;
            const isJustBooked = bookedCabId === cab.id;

            return (
              <div
                key={cab.id}
                className={`bg-white rounded-[1.25rem] border p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-colors ${
                  isPreselected
                    ? 'border-[#b15f2c] ring-1 ring-[#b15f2c]/30'
                    : 'border-[#e6e5e2] hover:border-[#111111]/25'
                }`}
              >
                <div className="lg:col-span-5 flex items-center gap-4">
                  <div className="w-28 sm:w-32 h-22 rounded-[0.875rem] overflow-hidden bg-[#0a0a0a] shrink-0">
                    <img
                      src={cab.imageSrc}
                      alt={cab.imageAlt}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: cab.imagePosition }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-[0.74rem]">
                      <span className="font-semibold text-[#b15f2c]">
                        {cab.badge || cab.category.toUpperCase()}
                      </span>
                      <span className="text-[#111111]/35">·</span>
                      <span className="inline-flex items-center gap-0.5 font-semibold text-[#111111] tabular-nums">
                        <Star className="w-3 h-3 fill-[#b15f2c] text-[#b15f2c]" />
                        {cab.rating}
                      </span>
                      <span className="text-[#111111]/55 hidden sm:inline">({cab.tripsCount})</span>
                    </div>

                    <h3 className="text-[1.1rem] font-semibold text-[#111111] truncate">
                      {cab.modelName}
                    </h3>

                    <p className="text-[0.8rem] text-[#111111]/65 truncate">
                      {cab.equivalentText} · Up to {cab.seats} people · {cab.bags} bags · AC
                    </p>

                    {!fitsCapacity && (
                      <p className="text-[0.74rem] font-medium text-[#b15f2c]">
                        May feel tight for {search.passengers} people / {search.bags} bags — try a bigger car below
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 lg:border-l border-[#e6e5e2] pt-3 lg:pt-0 lg:pl-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[0.74rem] font-medium text-[#111111]/60 mr-1">
                      <Fuel className="w-3 h-3 text-[#b15f2c]" />
                      Fuel:
                    </span>
                    {cab.fuelOptions.map((fuelOpt) => {
                      const activeFuel = chosenFuel === fuelOpt;
                      return (
                        <button
                          key={fuelOpt}
                          type="button"
                          onClick={() =>
                            setSelectedFuels((prev) => ({ ...prev, [cab.id]: fuelOpt }))
                          }
                          className={`px-2.5 py-0.5 rounded-full text-[0.74rem] font-medium border transition-colors cursor-pointer ${
                            activeFuel
                              ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                              : 'bg-[#f1f0ee] text-[#111111]/75 border-transparent hover:border-[#111111]/20'
                          }`}
                        >
                          {fuelOpt}
                        </button>
                      );
                    })}
                  </div>

                  <ul className="space-y-0.5 text-[0.8rem] text-[#111111]/75">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#b15f2c] shrink-0" />
                      <span>
                        {pricing.includedLabel} · Extra ₹{cab.ratePerKm} per km
                      </span>
                    </li>
                    {cab.highlights.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#b15f2c] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-2 border-t lg:border-t-0 lg:border-l border-[#e6e5e2] pt-3 lg:pt-0 lg:pl-4">
                  <div className="lg:text-right">
                    <span className="text-[0.76rem] text-[#111111]/45 line-through tabular-nums block">
                      ₹{pricing.marketFare.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[1.5rem] font-semibold text-[#111111] tabular-nums leading-tight">
                      ₹{pricing.fare.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[0.72rem] text-[#111111]/60 block">
                      Highway tolls &amp; parking paid separately
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleBookCab({ cab, chosenFuel, pricing })}
                    className={`px-5 py-2.5 rounded-full text-[0.84rem] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isJustBooked
                        ? 'bg-[#b15f2c] text-white'
                        : 'bg-[#0a0a0a] hover:bg-[#b15f2c] text-white'
                    }`}
                  >
                    {isJustBooked ? 'Booked ✓' : 'Book This Car'}
                  </button>
                </div>
              </div>
            );
          })}

          {filteredCabs.length === 0 && (
            <div className="bg-[#f1f0ee] border border-[#e6e5e2] rounded-[1.25rem] p-8 text-center space-y-2">
              <p className="text-[0.95rem] font-medium text-[#111111]">
                No cars match those filters right now.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('all');
                  setFuelFilter('all');
                }}
                className="text-[0.86rem] font-medium text-[#b15f2c] hover:underline cursor-pointer"
              >
                Show all cars again
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[0.8rem] text-[#111111]/70">
          <span className="font-medium text-[#111111]">Included with every ride:</span>
          {INCLUDED_BENEFITS.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#b15f2c]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
