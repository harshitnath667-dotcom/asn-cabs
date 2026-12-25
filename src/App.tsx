import { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import {
  CHAUFFEUR_ROSTER,
  FLEET_CLASSES,
  HOURLY_PACKAGES,
  type AppPageId,
  type BookingRecord,
  type FleetId,
  type FleetItem,
  type ServiceId,
  type TourId,
  type TourItem,
} from './data/asnData';
import { Header } from './components/Header';
import { NavMenu, type NavItem } from './components/NavMenu';
import { RequestModal } from './components/RequestModal';
import { HeroSection } from './components/HeroSection';
import { CabSearchBar, type SearchState } from './components/CabSearchBar';
import { CabListingsPage, type ConfirmBookingPayload } from './components/CabListingsPage';
import { FleetSection } from './components/FleetSection';
import { StickerShowcaseSection } from './components/StickerShowcaseSection';
import { SignatureToursSection } from './components/SignatureToursSection';
import { ServicesSection } from './components/ServicesSection';
import { SimpleGuideSection } from './components/SimpleGuideSection';
import { StatsSection } from './components/StatsSection';
import { RideSummaryModal } from './components/RideSummaryModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'asn_cabs_bookings_v1';

const NAV_MENU_ITEMS: NavItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'Book a Cab', page: 'cabs' },
  { label: 'Our Cars', page: 'fleet' },
  { label: 'Tours & Services', page: 'tours' },
  { label: 'Help & FAQ', page: 'faq' },
  { label: 'Need Help?', action: 'contact' },
];

const VALID_PAGES: AppPageId[] = ['home', 'cabs', 'fleet', 'tours', 'faq'];

function readInitialPageFromHash(): AppPageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase() as AppPageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function computeDispatchEta(lat: number, lng: number) {
  const dLat = (lat - 28.6315) * 111;
  const dLng = (lng - 77.2167) * 97;
  const distKm = Math.max(0.8, Math.hypot(dLat, dLng) + 1.2);
  const etaMinutes = Math.max(4, Math.min(18, Math.round(distKm * 2.1)));
  return {
    etaMinutes,
    etaDistKm: distKm.toFixed(1),
  };
}

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPageId>(() => readInitialPageFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);

  const [selectedTourId, setSelectedTourId] = useState<TourId | null>(null);
  const [selectedFleetId, setSelectedFleetId] = useState<FleetId>('suv');

  const [search, setSearch] = useState<SearchState>({
    tripType: 'one-way',
    fromCity: 'Mumbai',
    toCity: 'Pune',
    stopCity: '',
    showStop: false,
    departDate: '2026-12-25',
    returnDate: '2026-12-27',
    pickupTime: '10:00',
    packageKey: HOURLY_PACKAGES[1].key,
    passengers: 2,
    bags: 1,
    pickupCoords: { lat: 19.07598, lng: 72.87766 },
  });

  const [recentBookings, setRecentBookings] = useState<BookingRecord[]>(() => loadSavedBookings());
  const [activeModalBooking, setActiveModalBooking] = useState<BookingRecord | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const applyAdaptiveGrid = () => {
      const FONT_BASE = 16;
      const baseWidth = 1920;
      const coef = 0.6666;
      const w = window.innerWidth;
      const widthReduction = ((baseWidth - w) / baseWidth) * 100;
      const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100;
      if (size > FONT_BASE) {
        document.documentElement.style.fontSize = `${size}px`;
      } else {
        document.documentElement.style.removeProperty('font-size');
      }
    };
    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid);
    return () => window.removeEventListener('resize', applyAdaptiveGrid);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
    const html = document.documentElement;
    html.style.position = 'relative';
    html.style.overflow = 'hidden';
    html.style.height = '100%';
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
    const html = document.documentElement;
    html.style.removeProperty('position');
    html.style.removeProperty('overflow');
    html.style.removeProperty('height');
  }, []);

  const navigatePage = useCallback((page: AppPageId) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentBookings));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [recentBookings]);

  const dispatchEta = computeDispatchEta(search.pickupCoords.lat, search.pickupCoords.lng);

  const handleSelectTour = useCallback(
    (tour: TourItem) => {
      setSelectedTourId(tour.id);
      setSearch((prev) => ({
        ...prev,
        tripType: 'round-trip',
        fromCity: prev.fromCity || 'New Delhi',
        toCity: tour.bookingLabel,
      }));
      navigatePage('cabs');
    },
    [navigatePage]
  );

  const handleSelectFleet = useCallback(
    (vehicle: FleetItem) => {
      setSelectedFleetId(vehicle.id);
      navigatePage('cabs');
    },
    [navigatePage]
  );

  const handleSelectService = useCallback(
    (_serviceId: ServiceId, suggestedVehicle?: FleetId) => {
      if (suggestedVehicle) {
        const fleet = FLEET_CLASSES.find((f) => f.id === suggestedVehicle);
        if (fleet) setSelectedFleetId(fleet.id);
      }
      navigatePage('cabs');
    },
    [navigatePage]
  );

  const handleConfirmBooking = useCallback(
    (payload: ConfirmBookingPayload) => {
      const chauffeur =
        CHAUFFEUR_ROSTER[recentBookings.length % CHAUFFEUR_ROSTER.length] ?? CHAUFFEUR_ROSTER[0];
      const record: BookingRecord = {
        ref: `#ASN-${Math.floor(1000 + Math.random() * 9000)}`,
        pickup: payload.pickup,
        dropoff: payload.dropoff,
        stopOver: payload.stopOver,
        tripModeLabel: payload.tripModeLabel,
        passengersCount: payload.passengersCount,
        bagsCount: payload.bagsCount,
        fuelType: payload.fuelType,
        vehicle: payload.vehicleOption,
        date: search.departDate || '2026-12-25',
        time: search.pickupTime || '10:00',
        returnDate: payload.returnDate,
        distance: payload.distanceText,
        duration: payload.durationText,
        fareText: payload.fareText,
        chauffeurName: chauffeur.name,
        chauffeurRating: chauffeur.rating,
        vehiclePlate: chauffeur.plate,
        chauffeurInitials: chauffeur.initials,
        etaMinutes: dispatchEta.etaMinutes,
        createdAt: new Date().toISOString(),
      };
      setRecentBookings((prev) => [record, ...prev.slice(0, 9)]);
      setActiveModalBooking(record);
    },
    [recentBookings.length, search.departDate, search.pickupTime, dispatchEta.etaMinutes]
  );

  const latestBooking = recentBookings[0];

  return (
    <div className="min-h-dvh flex flex-col bg-white text-[#111111]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header
        activePage={activePage}
        recentBookings={recentBookings}
        onViewBooking={(b) => setActiveModalBooking(b)}
        onNavigatePage={navigatePage}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenRequest={() => setRequestOpen(true)}
      />

      <main id="main" className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              etaMinutes={dispatchEta.etaMinutes}
              onBookClick={() => navigatePage('cabs')}
              onExploreFleet={() => navigatePage('fleet')}
            />

            <section className="bg-white">
              <div className="shell px-[1.25rem] sm:px-[2rem] py-[2rem]">
                <CabSearchBar
                  search={search}
                  onChange={setSearch}
                  etaMinutes={dispatchEta.etaMinutes}
                  trackedChauffeur={
                    latestBooking
                      ? { name: latestBooking.chauffeurName, etaMinutes: latestBooking.etaMinutes }
                      : undefined
                  }
                  showSearchCta
                  onSearchSubmit={() => navigatePage('cabs')}
                  eyebrow="Quick Ride Search"
                  title="Where do you want to go?"
                />
              </div>
            </section>

            <StatsSection />
          </>
        )}

        {activePage === 'cabs' && (
          <CabListingsPage
            search={search}
            onSearchChange={setSearch}
            selectedFleetId={selectedFleetId}
            onSelectFleetId={setSelectedFleetId}
            etaMinutes={dispatchEta.etaMinutes}
            trackedChauffeur={
              latestBooking
                ? { name: latestBooking.chauffeurName, etaMinutes: latestBooking.etaMinutes }
                : undefined
            }
            onConfirmBooking={handleConfirmBooking}
            onBackHome={() => navigatePage('home')}
          />
        )}

        {activePage === 'fleet' && (
          <div className="pt-[4.25rem]">
            <FleetSection selectedFleetId={selectedFleetId} onSelectFleet={handleSelectFleet} />
            <StickerShowcaseSection
              onReserveClick={(fleetId) => {
                if (fleetId) setSelectedFleetId(fleetId);
                navigatePage('cabs');
              }}
            />
          </div>
        )}

        {activePage === 'tours' && (
          <div className="pt-[4.25rem]">
            <SignatureToursSection
              selectedTourId={selectedTourId}
              onSelectTour={handleSelectTour}
              onCustomizeClick={() => setRequestOpen(true)}
            />
            <ServicesSection onSelectService={handleSelectService} />
          </div>
        )}

        {activePage === 'faq' && (
          <div className="pt-[4.25rem]">
            <SimpleGuideSection onOpenRequest={() => setRequestOpen(true)} />
          </div>
        )}
      </main>

      <Footer onNavigatePage={navigatePage} onOpenRequest={() => setRequestOpen(true)} />

      <NavMenu
        open={menuOpen}
        activePage={activePage}
        items={NAV_MENU_ITEMS}
        onClose={() => setMenuOpen(false)}
        onNavigatePage={navigatePage}
        onOpenRequest={() => setRequestOpen(true)}
        onStopScroll={stopScroll}
        onStartScroll={startScroll}
      />

      <RequestModal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        onStopScroll={stopScroll}
        onStartScroll={startScroll}
      />

      <RideSummaryModal
        booking={activeModalBooking}
        onClose={() => setActiveModalBooking(null)}
      />
    </div>
  );
}
