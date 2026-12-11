import React from 'react';
import {
  BedDouble,
  Car,
  Minus,
  Plane,
  Plus,
  Ticket,
  Utensils,
} from 'lucide-react';
import { ORIGIN_CITIES } from '../data/destinations';
import { TIER_CONFIG, formatINR } from '../utils/tripHelpers';

const TIERS = ['Budget', 'Mid-Range', 'Luxury'];

export default function BudgetEstimator({
  trip,
  budget,
  includeInterCity,
  originCity,
  onToggleInterCity,
  onChangeOriginCity,
  onChangeTier,
  onChangeTravelers,
  onChangeDays,
}) {
  const tierInfo = TIER_CONFIG[trip.budgetTier] || TIER_CONFIG['Mid-Range'];

  const rows = [
    {
      key: 'stay',
      label: 'Accommodation',
      sub: `${budget.nights} ${budget.nights === 1 ? 'night' : 'nights'} • ${budget.rooms} ${budget.rooms === 1 ? 'room' : 'rooms'} (${tierInfo.stayDesc})`,
      amount: budget.stay,
      color: 'bg-[#C85A32]',
      icon: BedDouble,
    },
    {
      key: 'transport',
      label: 'Local Transport',
      sub: `${trip.days} days • ${tierInfo.transportDesc}`,
      amount: budget.transport,
      color: 'bg-[#D98A2B]',
      icon: Car,
    },
    {
      key: 'food',
      label: 'Food & Dining',
      sub: `${trip.travelers} ${trip.travelers === 1 ? 'guest' : 'guests'} • ${tierInfo.foodDesc}`,
      amount: budget.food,
      color: 'bg-[#1F5E5B]',
      icon: Utensils,
    },
    {
      key: 'activities',
      label: 'Activities & Entry',
      sub: `Synced live with ${budget.activityCount} itinerary ${budget.activityCount === 1 ? 'item' : 'items'}`,
      amount: budget.activities,
      color: 'bg-[#525C68]',
      icon: Ticket,
    },
  ];

  if (includeInterCity && budget.interCity > 0) {
    rows.push({
      key: 'interCity',
      label: `Round-Trip (${originCity})`,
      sub: budget.interCityLabel,
      amount: budget.interCity,
      color: 'bg-[#1E242B]',
      icon: Plane,
    });
  }

  return (
    <aside
      id="budget-widget"
      className="print-card rounded-2xl border border-[#EAE3D9] bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
    >
      <div className="flex items-start justify-between gap-2 border-b border-[#EAE3D9] pb-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#1F5E5B] uppercase">
            Live INR Estimator
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1E242B]">
            Trip Budget Breakdown
          </h3>
        </div>
        <span className="rounded-full bg-[#F3EDE3] px-2.5 py-1 text-xs font-bold text-[#C85A32]">
          ₹ INR
        </span>
      </div>

      {/* Hero Total */}
      <div className="mt-4 rounded-xl bg-[#FAF7F2] p-4 border border-[#EAE3D9]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-[#525C68] uppercase">
            Total Estimate
          </span>
          <span className="text-xs font-medium text-[#525C68]">
            ~{formatINR(budget.dailyAverage)} / day
          </span>
        </div>
        <div
          data-testid="budget-total-amount"
          className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1E242B]"
        >
          {formatINR(budget.total)}
        </div>
        <p className="mt-1 text-sm font-semibold text-[#1F5E5B]">
          {formatINR(budget.perPerson)} per person{' '}
          <span className="font-normal text-[#525C68]">
            ({trip.travelers} {trip.travelers === 1 ? 'traveler' : 'travelers'})
          </span>
        </p>

        {/* Visual Proportion Bar */}
        <div className="mt-3.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#EAE3D9]">
          {rows.map((row) => {
            const pct = budget.total > 0 ? (row.amount / budget.total) * 100 : 0;
            return (
              <div
                key={row.key}
                style={{ width: `${pct}%` }}
                title={`${row.label}: ${formatINR(row.amount)} (${Math.round(pct)}%)`}
                className={`${row.color} transition-all duration-300`}
              />
            );
          })}
        </div>
      </div>

      {/* Quick Tier & Party Adjusters */}
      <div className="no-print mt-4 space-y-3 border-b border-[#EAE3D9] pb-4">
        <div>
          <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#525C68] uppercase">
            Comfort Tier
          </span>
          <div className="grid grid-cols-3 rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] p-1">
            {TIERS.map((tier) => {
              const active = trip.budgetTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => onChangeTier(tier)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C85A32] text-white shadow-2xs'
                      : 'text-[#525C68] hover:text-[#1E242B]'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-2.5 py-1.5">
            <span className="text-xs font-medium text-[#525C68]">Days</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeDays(Math.max(2, trip.days - 1))}
                disabled={trip.days <= 2}
                aria-label="Decrease budget days"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#1E242B] shadow-2xs disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-5 text-center text-xs font-bold text-[#1E242B]">
                {trip.days}
              </span>
              <button
                type="button"
                onClick={() => onChangeDays(Math.min(7, trip.days + 1))}
                disabled={trip.days >= 7}
                aria-label="Increase budget days"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#1E242B] shadow-2xs disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-2.5 py-1.5">
            <span className="text-xs font-medium text-[#525C68]">Guests</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeTravelers(Math.max(1, trip.travelers - 1))}
                disabled={trip.travelers <= 1}
                aria-label="Decrease budget guests"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#1E242B] shadow-2xs disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-5 text-center text-xs font-bold text-[#1E242B]">
                {trip.travelers}
              </span>
              <button
                type="button"
                onClick={() => onChangeTravelers(Math.min(10, trip.travelers + 1))}
                disabled={trip.travelers >= 10}
                aria-label="Increase budget guests"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#1E242B] shadow-2xs disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Itemized Cost Rows */}
      <ul className="mt-4 space-y-3.5">
        {rows.map((row) => {
          const Icon = row.icon;
          const pct = budget.total > 0 ? Math.round((row.amount / budget.total) * 100) : 0;
          return (
            <li key={row.key} className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF7F2] border border-[#EAE3D9] text-[#1E242B]">
                  <Icon className="h-4 w-4 text-[#C85A32]" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-[#1E242B]">
                      {row.label}
                    </span>
                    <span className="text-[11px] font-medium text-[#525C68]">
                      ({pct}%)
                    </span>
                  </div>
                  <p className="text-xs text-[#525C68] leading-snug">{row.sub}</p>
                </div>
              </div>
              <span className="shrink-0 text-sm font-bold text-[#1E242B]">
                {formatINR(row.amount)}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Optional Inter-City Flight/Train Toggle */}
      <div className="no-print mt-5 rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="toggle-intercity"
            className="flex items-center gap-2 text-xs font-semibold text-[#1E242B] cursor-pointer"
          >
            <Plane className="h-4 w-4 text-[#1F5E5B]" />
            <span>Include Round-Trip Flight / Train</span>
          </label>
          <button
            id="toggle-intercity"
            type="button"
            role="switch"
            aria-checked={includeInterCity}
            onClick={() => onToggleInterCity(!includeInterCity)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              includeInterCity ? 'bg-[#1F5E5B]' : 'bg-[#D6CEC2]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                includeInterCity ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {includeInterCity ? (
          <div className="mt-3 flex items-center justify-between gap-2">
            <label
              htmlFor="origin-city-select"
              className="text-xs font-medium text-[#525C68]"
            >
              Departing from:
            </label>
            <select
              id="origin-city-select"
              value={originCity}
              onChange={(e) => onChangeOriginCity(e.target.value)}
              className="rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E242B] focus:border-[#1F5E5B] focus:outline-none"
            >
              {ORIGIN_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="mt-1.5 text-[11px] text-[#525C68]">
            Currently showing on-ground costs only. Toggle on to estimate return flights or AC trains.
          </p>
        )}
      </div>
    </aside>
  );
}
