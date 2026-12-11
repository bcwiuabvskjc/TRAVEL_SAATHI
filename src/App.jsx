import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DESTINATIONS } from './data/destinations';
import {
  TIER_CONFIG,
  calculateBudget,
  createActivityId,
  formatWhatsAppSummary,
  generateItinerary,
  loadSavedTrips,
  persistSavedTrips,
  roundTo50,
} from './utils/tripHelpers';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ItineraryPlanner from './components/ItineraryPlanner';
import DestinationsGrid from './components/DestinationsGrid';
import DestinationModal from './components/DestinationModal';
import SavedTripsDrawer from './components/SavedTripsDrawer';
import Footer from './components/Footer';

function buildTrip({ destination, days, travelers, budgetTier, vibe }) {
  return {
    id: `trip_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: `${days}-Day ${destination.name} Escape`,
    destinationId: destination.id,
    days,
    travelers,
    budgetTier,
    vibe: vibe || 'All',
    itineraryDays: generateItinerary(destination, days, budgetTier, vibe),
    updatedAt: new Date().toISOString(),
  };
}

export default function App() {
  const defaultDest =
    DESTINATIONS.find((d) => d.id === 'jaipur') || DESTINATIONS[0];

  const [formState, setFormState] = useState({
    destinationId: defaultDest.id,
    days: 4,
    travelers: 2,
    budgetTier: 'Mid-Range',
    vibe: 'All',
  });

  const [activeTrip, setActiveTrip] = useState(() =>
    buildTrip({
      destination: defaultDest,
      days: 4,
      travelers: 2,
      budgetTier: 'Mid-Range',
      vibe: 'All',
    })
  );

  const [includeInterCity, setIncludeInterCity] = useState(false);
  const [originCity, setOriginCity] = useState('Delhi');
  const [savedTrips, setSavedTrips] = useState(() => loadSavedTrips());
  const [selectedModalDest, setSelectedModalDest] = useState(null);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Explore grid filters
  const [exploreRegion, setExploreRegion] = useState('All');
  const [exploreVibe, setExploreVibe] = useState('All');
  const [exploreSearch, setExploreSearch] = useState('');

  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const activeDestination = useMemo(
    () =>
      DESTINATIONS.find((d) => d.id === activeTrip.destinationId) ||
      DESTINATIONS[0],
    [activeTrip.destinationId]
  );

  const budget = useMemo(
    () =>
      calculateBudget({
        destination: activeDestination,
        days: activeTrip.days,
        travelers: activeTrip.travelers,
        budgetTier: activeTrip.budgetTier,
        itineraryDays: activeTrip.itineraryDays,
        includeInterCity,
        originCity,
      }),
    [activeDestination, activeTrip, includeInterCity, originCity]
  );

  const isAlreadySaved = useMemo(
    () => savedTrips.some((t) => t.id === activeTrip.id),
    [savedTrips, activeTrip.id]
  );

  const scrollToPlanner = () => {
    const el = document.getElementById('planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerateFromHero = (overrideForm) => {
    const cfg = overrideForm || formState;
    const dest =
      DESTINATIONS.find((d) => d.id === cfg.destinationId) || DESTINATIONS[0];
    setActiveTrip(
      buildTrip({
        destination: dest,
        days: cfg.days,
        travelers: cfg.travelers,
        budgetTier: cfg.budgetTier,
        vibe: cfg.vibe,
      })
    );
    scrollToPlanner();
  };

  const handleSurpriseMe = () => {
    const pool =
      formState.vibe === 'All'
        ? DESTINATIONS
        : DESTINATIONS.filter((d) => d.vibes.includes(formState.vibe));
    const filteredPool =
      pool.length > 1 ? pool.filter((d) => d.id !== formState.destinationId) : pool;
    const picked =
      filteredPool[Math.floor(Math.random() * filteredPool.length)] || DESTINATIONS[0];

    const nextForm = {
      ...formState,
      destinationId: picked.id,
      days: picked.defaultDays || formState.days,
    };
    setFormState(nextForm);
    handleGenerateFromHero(nextForm);
    showToast(`Picked ${picked.name}, ${picked.state} for you!`);
  };

  const handlePlanSpecificDestination = (dest) => {
    const nextForm = {
      ...formState,
      destinationId: dest.id,
      days: dest.defaultDays || formState.days,
    };
    setFormState(nextForm);
    setSelectedModalDest(null);
    handleGenerateFromHero(nextForm);
  };

  const handleUpdateTitle = (nextTitle) => {
    setActiveTrip((prev) => ({
      ...prev,
      title: nextTitle,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeTier = (nextTier) => {
    setFormState((prev) => ({ ...prev, budgetTier: nextTier }));
    setActiveTrip((prev) => {
      const oldMult = (TIER_CONFIG[prev.budgetTier] || TIER_CONFIG['Mid-Range']).activityMult;
      const newMult = (TIER_CONFIG[nextTier] || TIER_CONFIG['Mid-Range']).activityMult;
      const ratio = newMult / oldMult;
      const scaledDays = prev.itineraryDays.map((day) => ({
        ...day,
        morning: day.morning.map((a) => ({
          ...a,
          costPerPerson: roundTo50(a.costPerPerson * ratio),
        })),
        afternoon: day.afternoon.map((a) => ({
          ...a,
          costPerPerson: roundTo50(a.costPerPerson * ratio),
        })),
        evening: day.evening.map((a) => ({
          ...a,
          costPerPerson: roundTo50(a.costPerPerson * ratio),
        })),
      }));
      return {
        ...prev,
        budgetTier: nextTier,
        itineraryDays: scaledDays,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleChangeTravelers = (nextTravelers) => {
    setFormState((prev) => ({ ...prev, travelers: nextTravelers }));
    setActiveTrip((prev) => ({
      ...prev,
      travelers: nextTravelers,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeDays = (nextDays) => {
    const clamped = Math.min(7, Math.max(2, nextDays));
    setFormState((prev) => ({ ...prev, days: clamped }));
    setActiveTrip((prev) => {
      const dest =
        DESTINATIONS.find((d) => d.id === prev.destinationId) || DESTINATIONS[0];
      const fresh = generateItinerary(dest, clamped, prev.budgetTier, prev.vibe);
      const merged = fresh.map((day, idx) =>
        idx < prev.itineraryDays.length ? prev.itineraryDays[idx] : day
      );
      return {
        ...prev,
        days: clamped,
        itineraryDays: merged,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleAddActivity = (dayIdx, slot, actData) => {
    setActiveTrip((prev) => {
      const nextDays = prev.itineraryDays.map((day, i) => {
        if (i !== dayIdx) return day;
        const created = {
          id: createActivityId('custom'),
          title: actData.title,
          location: actData.location,
          description: actData.description,
          costPerPerson: Number(actData.costPerPerson) || 0,
          duration: actData.duration || '2 hrs',
          vibeTag: '',
          matchesVibe: false,
        };
        return {
          ...day,
          [slot]: [...(day[slot] || []), created],
        };
      });
      return {
        ...prev,
        itineraryDays: nextDays,
        updatedAt: new Date().toISOString(),
      };
    });
    showToast(`Added "${actData.title}" to Day ${dayIdx + 1}`);
  };

  const handleEditActivity = (dayIdx, slot, actId, updatedFields) => {
    setActiveTrip((prev) => {
      const nextDays = prev.itineraryDays.map((day, i) => {
        if (i !== dayIdx) return day;
        return {
          ...day,
          [slot]: (day[slot] || []).map((a) =>
            a.id === actId ? { ...a, ...updatedFields } : a
          ),
        };
      });
      return {
        ...prev,
        itineraryDays: nextDays,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleDeleteActivity = (dayIdx, slot, actId) => {
    setActiveTrip((prev) => {
      const nextDays = prev.itineraryDays.map((day, i) => {
        if (i !== dayIdx) return day;
        return {
          ...day,
          [slot]: (day[slot] || []).filter((a) => a.id !== actId),
        };
      });
      return {
        ...prev,
        itineraryDays: nextDays,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleMoveActivity = (dayIdx, fromSlot, toSlot, actId) => {
    if (fromSlot === toSlot) return;
    setActiveTrip((prev) => {
      const nextDays = prev.itineraryDays.map((day, i) => {
        if (i !== dayIdx) return day;
        const target = (day[fromSlot] || []).find((a) => a.id === actId);
        if (!target) return day;
        return {
          ...day,
          [fromSlot]: day[fromSlot].filter((a) => a.id !== actId),
          [toSlot]: [...(day[toSlot] || []), target],
        };
      });
      return {
        ...prev,
        itineraryDays: nextDays,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleResetItinerary = () => {
    setActiveTrip((prev) => ({
      ...prev,
      itineraryDays: generateItinerary(
        activeDestination,
        prev.days,
        prev.budgetTier,
        prev.vibe
      ),
      updatedAt: new Date().toISOString(),
    }));
    showToast(`Reset ${activeDestination.name} itinerary to curated plan`);
  };

  const handleSaveTrip = () => {
    const tripToSave = {
      ...activeTrip,
      includeInterCity,
      originCity,
      cachedTotal: budget.total,
      updatedAt: new Date().toISOString(),
    };
    setSavedTrips((prev) => {
      const exists = prev.some((t) => t.id === tripToSave.id);
      const next = exists
        ? prev.map((t) => (t.id === tripToSave.id ? tripToSave : t))
        : [tripToSave, ...prev];
      persistSavedTrips(next);
      return next;
    });
    showToast(
      isAlreadySaved
        ? `Updated "${tripToSave.title}" in Saved Trips`
        : `Saved "${tripToSave.title}" locally!`
    );
  };

  const handleLoadSavedTrip = (trip) => {
    setActiveTrip(trip);
    setIncludeInterCity(Boolean(trip.includeInterCity));
    if (trip.originCity) {
      setOriginCity(trip.originCity);
    }
    setFormState({
      destinationId: trip.destinationId,
      days: trip.days,
      travelers: trip.travelers,
      budgetTier: trip.budgetTier,
      vibe: trip.vibe || 'All',
    });
    setIsSavedDrawerOpen(false);
    scrollToPlanner();
    showToast(`Loaded "${trip.title}"`);
  };

  const handleRenameSavedTrip = (id, newTitle) => {
    setSavedTrips((prev) => {
      const next = prev.map((t) =>
        t.id === id ? { ...t, title: newTitle, updatedAt: new Date().toISOString() } : t
      );
      persistSavedTrips(next);
      return next;
    });
    if (activeTrip.id === id) {
      setActiveTrip((prev) => ({ ...prev, title: newTitle }));
    }
    showToast('Trip renamed');
  };

  const handleDeleteSavedTrip = (id) => {
    setSavedTrips((prev) => {
      const next = prev.filter((t) => t.id !== id);
      persistSavedTrips(next);
      return next;
    });
    showToast('Removed trip from Saved Trips');
  };

  const handleCopyWhatsApp = async () => {
    const text = formatWhatsAppSummary(
      activeTrip,
      activeDestination,
      budget,
      includeInterCity,
      originCity
    );
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast('WhatsApp-ready itinerary copied to clipboard!');
  };

  const handleFooterRegionSelect = (region) => {
    setExploreRegion(region);
    setExploreVibe('All');
    setExploreSearch('');
    const el = document.getElementById('explore');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E242B]">
      <Navbar
        savedCount={savedTrips.length}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
      />

      <main className="flex-1">
        <Hero
          destinations={DESTINATIONS}
          formState={formState}
          onChangeForm={setFormState}
          onGenerate={() => handleGenerateFromHero()}
          onSurpriseMe={handleSurpriseMe}
        />

        <ItineraryPlanner
          trip={activeTrip}
          destination={activeDestination}
          budget={budget}
          isAlreadySaved={isAlreadySaved}
          includeInterCity={includeInterCity}
          originCity={originCity}
          onToggleInterCity={setIncludeInterCity}
          onChangeOriginCity={setOriginCity}
          onUpdateTitle={handleUpdateTitle}
          onChangeTier={handleChangeTier}
          onChangeDays={handleChangeDays}
          onChangeTravelers={handleChangeTravelers}
          onAddActivity={handleAddActivity}
          onEditActivity={handleEditActivity}
          onDeleteActivity={handleDeleteActivity}
          onMoveActivity={handleMoveActivity}
          onResetItinerary={handleResetItinerary}
          onSaveTrip={handleSaveTrip}
          onCopyWhatsApp={handleCopyWhatsApp}
        />

        <DestinationsGrid
          destinations={DESTINATIONS}
          regionFilter={exploreRegion}
          vibeFilter={exploreVibe}
          searchQuery={exploreSearch}
          onChangeRegion={setExploreRegion}
          onChangeVibe={setExploreVibe}
          onChangeSearch={setExploreSearch}
          onResetFilters={() => {
            setExploreRegion('All');
            setExploreVibe('All');
            setExploreSearch('');
          }}
          onOpenModal={setSelectedModalDest}
          onQuickPlan={handlePlanSpecificDestination}
        />
      </main>

      <Footer onSelectRegion={handleFooterRegionSelect} />

      <DestinationModal
        destination={selectedModalDest}
        onClose={() => setSelectedModalDest(null)}
        onPlanHere={handlePlanSpecificDestination}
      />

      <SavedTripsDrawer
        isOpen={isSavedDrawerOpen}
        savedTrips={savedTrips}
        destinations={DESTINATIONS}
        onClose={() => setIsSavedDrawerOpen(false)}
        onLoadTrip={handleLoadSavedTrip}
        onRenameTrip={handleRenameSavedTrip}
        onDeleteTrip={handleDeleteSavedTrip}
      />

      {/* Subtle Floating Toast */}
      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#1F5E5B]/25 bg-[#1E242B] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#D98A2B]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
