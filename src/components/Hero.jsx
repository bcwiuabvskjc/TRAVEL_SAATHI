import React from 'react';
import {
  Calendar,
  MapPin,
  Minus,
  Plus,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { HERO_IMAGE, VIBES } from '../data/destinations';

const BUDGET_TIERS = ['Budget', 'Mid-Range', 'Luxury'];

export default function Hero({
  destinations,
  formState,
  onChangeForm,
  onGenerate,
  onSurpriseMe,
}) {
  const { destinationId, days, travelers, budgetTier, vibe } = formState;

  const matchingDestinations =
    vibe === 'All'
      ? destinations
      : destinations.filter((d) => d.vibes.includes(vibe));

  const handleVibeSelect = (nextVibe) => {
    const nextMatches =
      nextVibe === 'All'
        ? destinations
        : destinations.filter((d) => d.vibes.includes(nextVibe));

    const currentStillMatches = nextMatches.some((d) => d.id === destinationId);
    onChangeForm({
      ...formState,
      vibe: nextVibe,
      destinationId:
        currentStillMatches || nextMatches.length === 0
          ? destinationId
          : nextMatches[0].id,
    });
  };

  const handleSelectChange = (e) => {
    const val = e.target.value;
    if (val === '__surprise__') {
      onSurpriseMe();
      return;
    }
    onChangeForm({ ...formState, destinationId: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <section className="no-print relative pb-14">
      {/* Full-bleed Scenic Indian Backdrop */}
      <div className="relative min-h-[470px] sm:min-h-[520px] lg:min-h-[560px] w-full overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Scenic Dal Lake shikaras and Himalayan mountains in Kashmir, India"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Warm Editorial Scrim for Crisp Typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E242B]/70 via-[#1E242B]/55 to-[#1E242B]/85" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-center px-4 pt-16 pb-36 sm:px-6 sm:pt-20 sm:pb-40 lg:px-8 lg:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#D98A2B]" />
            <span>Curated Indian Domestic Travel • Prices in ₹ INR</span>
          </div>

          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
            Plan Your Next Indian Getaway, Effortlessly
          </h1>

          <p className="mt-4 max-w-2xl text-base text-[#EAE3D9] sm:text-lg leading-relaxed">
            From Ladakh’s cobalt lakes and Jaipur’s sandstone forts to Kerala’s misty tea
            slopes—build an editable day-by-day itinerary with transparent ₹ INR budgets in seconds.
          </p>
        </div>
      </div>

      {/* Floating Translucent White Quick-Planner Card */}
      <div className="relative z-10 mx-auto -mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#EAE3D9] bg-white/95 p-5 shadow-xl backdrop-blur-md sm:p-6 lg:p-7"
        >
          {/* Travel Vibe Filter Chips + Surprise Me */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE3D9] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold tracking-wider text-[#525C68] uppercase">
                Travel Vibe:
              </span>
              {VIBES.map((item) => {
                const active = vibe === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleVibeSelect(item)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1F5E5B] text-white shadow-xs'
                        : 'border border-[#EAE3D9] bg-[#FAF7F2] text-[#525C68] hover:border-[#1F5E5B]/40 hover:text-[#1E242B]'
                    }`}
                  >
                    {item === 'All' ? 'All Vibes' : item}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#525C68]">
                {matchingDestinations.length} matching{' '}
                {matchingDestinations.length === 1 ? 'destination' : 'destinations'}
              </span>
              <button
                type="button"
                onClick={onSurpriseMe}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D98A2B]/40 bg-[#D98A2B]/10 px-3 py-1.5 text-xs font-semibold text-[#AD4722] transition-colors hover:bg-[#D98A2B]/20 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Surprise Me</span>
              </button>
            </div>
          </div>

          {/* Main Quick-Planner Controls Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            {/* Destination Dropdown */}
            <div className="lg:col-span-4">
              <label
                htmlFor="hero-destination"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#525C68] uppercase"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C85A32]" />
                <span>Destination</span>
              </label>
              <select
                id="hero-destination"
                value={destinationId}
                onChange={handleSelectChange}
                className="w-full rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#1E242B] transition-colors focus:border-[#C85A32] focus:bg-white focus:outline-none"
              >
                <option value="__surprise__">✨ Surprise Me (Top Vibe Match)</option>
                {vibe !== 'All' && (
                  <optgroup label={`Best for ${vibe} (${matchingDestinations.length})`}>
                    {matchingDestinations.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        ★ {dest.name}, {dest.state}
                      </option>
                    ))}
                  </optgroup>
                )}
                <optgroup
                  label={
                    vibe === 'All'
                      ? 'All 15 Curated Indian Destinations'
                      : 'Other Destinations'
                  }
                >
                  {destinations
                    .filter((d) => vibe === 'All' || !d.vibes.includes(vibe))
                    .map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name}, {dest.state} ({dest.region})
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>

            {/* Duration Stepper */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#525C68] uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#C85A32]" />
                <span>Duration</span>
              </label>
              <div className="flex items-center justify-between rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onChangeForm({ ...formState, days: Math.max(2, days - 1) })
                  }
                  disabled={days <= 2}
                  aria-label="Decrease trip duration"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1E242B] shadow-2xs transition hover:bg-[#EAE3D9] disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-bold text-[#1E242B]">
                  {days} Days
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeForm({ ...formState, days: Math.min(7, days + 1) })
                  }
                  disabled={days >= 7}
                  aria-label="Increase trip duration"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1E242B] shadow-2xs transition hover:bg-[#EAE3D9] disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Travelers Stepper */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#525C68] uppercase">
                <Users className="h-3.5 w-3.5 text-[#C85A32]" />
                <span>Travelers</span>
              </label>
              <div className="flex items-center justify-between rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onChangeForm({
                      ...formState,
                      travelers: Math.max(1, travelers - 1),
                    })
                  }
                  disabled={travelers <= 1}
                  aria-label="Decrease travelers"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1E242B] shadow-2xs transition hover:bg-[#EAE3D9] disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-bold text-[#1E242B]">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeForm({
                      ...formState,
                      travelers: Math.min(10, travelers + 1),
                    })
                  }
                  disabled={travelers >= 10}
                  aria-label="Increase travelers"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1E242B] shadow-2xs transition hover:bg-[#EAE3D9] disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Budget Tier Segmented Control */}
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#525C68] uppercase">
                <Wallet className="h-3.5 w-3.5 text-[#C85A32]" />
                <span>Budget Tier</span>
              </label>
              <div className="grid grid-cols-3 rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] p-1">
                {BUDGET_TIERS.map((tier) => {
                  const selected = budgetTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() =>
                        onChangeForm({ ...formState, budgetTier: tier })
                      }
                      className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#1E242B] text-white shadow-xs'
                          : 'text-[#525C68] hover:text-[#1E242B]'
                      }`}
                    >
                      {tier === 'Mid-Range' ? 'Mid' : tier}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit CTA */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                data-testid="generate-itinerary-btn"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#AD4722] active:scale-[0.99] cursor-pointer"
              >
                <span>Generate Plan</span>
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
