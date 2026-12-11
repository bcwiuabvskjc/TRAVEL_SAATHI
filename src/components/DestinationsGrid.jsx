import React from 'react';
import { Calendar, Clock, MapPin, Search, Sparkles } from 'lucide-react';
import { REGIONS, VIBES } from '../data/destinations';
import { formatINR } from '../utils/tripHelpers';

export default function DestinationsGrid({
  destinations,
  regionFilter,
  vibeFilter,
  searchQuery,
  onChangeRegion,
  onChangeVibe,
  onChangeSearch,
  onResetFilters,
  onOpenModal,
  onQuickPlan,
}) {
  const filtered = destinations.filter((dest) => {
    const matchRegion = regionFilter === 'All' || dest.region === regionFilter;
    const matchVibe = vibeFilter === 'All' || dest.vibes.includes(vibeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.state.toLowerCase().includes(q) ||
      dest.tagline.toLowerCase().includes(q);
    return matchRegion && matchVibe && matchSearch;
  });

  return (
    <section
      id="explore"
      className="no-print border-t border-[#EAE3D9] bg-[#F3EDE3]/60 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C85A32] uppercase">
              15 Handpicked Domestic Escapes
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1E242B] sm:text-4xl">
              Curated Destinations Across India
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#525C68]">
              Click any destination card to read local food guides, airport access, and tips—or
              jump straight into planning with realistic ₹ INR estimates.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#525C68]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Search state, city, vibe..."
              aria-label="Search destinations"
              className="w-full rounded-xl border border-[#EAE3D9] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#1E242B] shadow-2xs focus:border-[#C85A32] focus:outline-none"
            />
          </div>
        </div>

        {/* Region & Vibe Filter Toolbar */}
        <div className="mt-7 space-y-3">
          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((reg) => {
              const count =
                reg === 'All'
                  ? destinations.length
                  : destinations.filter((d) => d.region === reg).length;
              const active = regionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => onChangeRegion(reg)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1E242B] text-white shadow-xs'
                      : 'border border-[#EAE3D9] bg-white text-[#525C68] hover:border-[#1E242B]/30 hover:text-[#1E242B]'
                  }`}
                >
                  <span>{reg === 'All' ? 'All Regions' : `${reg} India`}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-[#FAF7F2] text-[#525C68]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vibe Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#525C68]">Vibe:</span>
            {VIBES.map((vibe) => {
              const active = vibeFilter === vibe;
              return (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => onChangeVibe(vibe)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#C85A32] text-white shadow-2xs'
                      : 'border border-[#EAE3D9] bg-white/80 text-[#525C68] hover:text-[#C85A32]'
                  }`}
                >
                  {vibe === 'All' ? 'All Vibes' : vibe}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid or Graceful Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D6CEC2] bg-white p-10 text-center">
            <p className="font-serif text-xl font-semibold text-[#1E242B]">
              No destinations match that exact combination
            </p>
            <p className="mt-1.5 text-sm text-[#525C68]">
              Try clearing a vibe filter or exploring all regions of India.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#AD4722] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                onClick={() => onOpenModal(dest)}
                data-testid={`dest-card-${dest.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE3D9] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE3D9]">
                  <img
                    src={dest.image}
                    alt={`${dest.name}, ${dest.state}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#1E242B] backdrop-blur-xs">
                    {dest.region}
                  </span>

                  <span className="absolute top-3 right-3 rounded-full bg-[#1F5E5B]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {dest.vibes[0]}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C85A32]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{dest.state}</span>
                  </div>

                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#1E242B] group-hover:text-[#C85A32] transition-colors">
                    {dest.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm text-[#525C68] leading-relaxed">
                    {dest.tagline}
                  </p>

                  {/* Metadata Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 border border-[#EAE3D9]">
                      <Calendar className="h-3 w-3 text-[#1F5E5B]" />
                      {dest.bestSeason}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 border border-[#EAE3D9]">
                      <Clock className="h-3 w-3 text-[#D98A2B]" />
                      {dest.idealDuration}
                    </span>
                  </div>

                  {/* Card Footer Price + Quick Plan Action */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#EAE3D9] pt-4">
                    <div>
                      <span className="block text-[11px] font-medium text-[#525C68]">
                        Starting from
                      </span>
                      <span className="font-serif text-lg font-bold text-[#1E242B]">
                        {formatINR(dest.startingBudget)}
                      </span>
                      <span className="text-xs text-[#525C68]"> / person</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickPlan(dest);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF7F2] border border-[#EAE3D9] px-3.5 py-2 text-xs font-bold text-[#1E242B] transition-all hover:border-[#C85A32] hover:bg-[#C85A32] hover:text-white cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Plan Trip</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
