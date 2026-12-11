import React, { useEffect, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Clock,
  Copy,
  Lightbulb,
  MapPin,
  Pencil,
  Plane,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Train,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import BudgetEstimator from './BudgetEstimator';
import { formatINR, getDayCostPerPerson } from '../utils/tripHelpers';

const SLOTS = [
  { key: 'morning', label: 'Morning', icon: Sunrise, badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  { key: 'afternoon', label: 'Afternoon', icon: Sun, badge: 'bg-orange-50 text-orange-800 border-orange-200' },
  { key: 'evening', label: 'Evening', icon: Sunset, badge: 'bg-teal-50 text-[#1F5E5B] border-teal-200' },
];

export default function ItineraryPlanner({
  trip,
  destination,
  budget,
  isAlreadySaved,
  includeInterCity,
  originCity,
  onToggleInterCity,
  onChangeOriginCity,
  onUpdateTitle,
  onChangeTier,
  onChangeDays,
  onChangeTravelers,
  onAddActivity,
  onEditActivity,
  onDeleteActivity,
  onMoveActivity,
  onResetItinerary,
  onSaveTrip,
  onCopyWhatsApp,
}) {
  const [selectedDayIndex, setSelectedDayIndex] = useState('all'); // 'all' or number
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(trip.title);
  const [copied, setCopied] = useState(false);

  // Activity inline edit state
  const [editingKey, setEditingKey] = useState(null); // `${dayIdx}:${slot}:${actId}`
  const [editDraft, setEditDraft] = useState(null);

  // Add activity inline drawer per day
  const [addingDayIdx, setAddingDayIdx] = useState(null);
  const [newAct, setNewAct] = useState({
    slot: 'morning',
    title: '',
    location: '',
    costPerPerson: '300',
    duration: '2 hrs',
    description: '',
  });

  useEffect(() => {
    setTitleDraft(trip.title);
    if (
      selectedDayIndex !== 'all' &&
      selectedDayIndex >= (trip.itineraryDays?.length || 0)
    ) {
      setSelectedDayIndex('all');
    }
  }, [trip.id, trip.title, trip.itineraryDays?.length, selectedDayIndex]);

  const handleSaveTitle = () => {
    const trimmed = titleDraft.trim();
    if (trimmed) {
      onUpdateTitle(trimmed);
    } else {
      setTitleDraft(trip.title);
    }
    setIsEditingTitle(false);
  };

  const handleCopy = () => {
    onCopyWhatsApp();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleStartEdit = (dayIdx, slot, act) => {
    setEditingKey(`${dayIdx}:${slot}:${act.id}`);
    setEditDraft({
      title: act.title,
      location: act.location,
      costPerPerson: String(act.costPerPerson ?? 0),
      duration: act.duration || '2 hrs',
      description: act.description || '',
    });
  };

  const handleConfirmEdit = (dayIdx, slot, actId) => {
    if (!editDraft || !editDraft.title.trim()) return;
    onEditActivity(dayIdx, slot, actId, {
      title: editDraft.title.trim(),
      location: editDraft.location.trim() || destination.name,
      costPerPerson: Math.max(0, Number(editDraft.costPerPerson) || 0),
      duration: editDraft.duration.trim() || '2 hrs',
      description: editDraft.description.trim(),
    });
    setEditingKey(null);
    setEditDraft(null);
  };

  const handleOpenAddForm = (dayIdx) => {
    setAddingDayIdx(dayIdx);
    setNewAct({
      slot: 'afternoon',
      title: '',
      location: destination.name,
      costPerPerson: '350',
      duration: '2 hrs',
      description: '',
    });
  };

  const handleSubmitAdd = (e, dayIdx) => {
    e.preventDefault();
    if (!newAct.title.trim()) return;
    onAddActivity(dayIdx, newAct.slot, {
      title: newAct.title.trim(),
      location: newAct.location.trim() || destination.name,
      costPerPerson: Math.max(0, Number(newAct.costPerPerson) || 0),
      duration: newAct.duration.trim() || '2 hrs',
      description:
        newAct.description.trim() ||
        `Custom stop added to Day ${dayIdx + 1} in ${destination.name}.`,
    });
    setAddingDayIdx(null);
  };

  const visibleDays =
    selectedDayIndex === 'all'
      ? trip.itineraryDays.map((d, idx) => ({ day: d, idx }))
      : trip.itineraryDays[selectedDayIndex]
        ? [{ day: trip.itineraryDays[selectedDayIndex], idx: selectedDayIndex }]
        : [];

  return (
    <section
      id="planner"
      className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:px-8"
    >
      {/* Active Trip Header Banner */}
      <div className="print-card mb-8 rounded-2xl border border-[#EAE3D9] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={destination.image}
              alt={`${destination.name}, ${destination.state}`}
              className="h-20 w-full rounded-xl object-cover sm:h-22 sm:w-32 shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1F5E5B]">
                <span className="rounded-full bg-[#1F5E5B]/10 px-2.5 py-0.5">
                  {destination.region} India
                </span>
                <span>•</span>
                <span>{destination.state}</span>
                <span>•</span>
                <span>Best: {destination.bestSeason}</span>
              </div>

              {/* Editable Trip Title */}
              <div className="mt-1.5 flex items-center gap-2">
                {isEditingTitle ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={titleDraft}
                      onChange={(e) => setTitleDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveTitle();
                        if (e.key === 'Escape') {
                          setTitleDraft(trip.title);
                          setIsEditingTitle(false);
                        }
                      }}
                      autoFocus
                      className="rounded-lg border border-[#C85A32] bg-[#FAF7F2] px-3 py-1 font-serif text-xl font-semibold text-[#1E242B] focus:outline-none sm:text-2xl"
                    />
                    <button
                      type="button"
                      onClick={handleSaveTitle}
                      aria-label="Confirm trip title"
                      className="rounded-lg bg-[#1F5E5B] p-1.5 text-white cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h2
                      data-testid="planner-trip-title"
                      className="font-serif text-2xl font-semibold text-[#1E242B] sm:text-3xl"
                    >
                      {trip.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setIsEditingTitle(true)}
                      aria-label="Edit trip title"
                      className="no-print rounded-lg p-1.5 text-[#525C68] transition hover:bg-[#FAF7F2] hover:text-[#C85A32] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#525C68]">
                <span>{trip.days} Days</span>
                <span>•</span>
                <span>
                  {trip.travelers} {trip.travelers === 1 ? 'Traveler' : 'Travelers'}
                </span>
                <span>•</span>
                <span className="font-semibold text-[#C85A32]">
                  {trip.budgetTier} Tier
                </span>
                {trip.vibe && trip.vibe !== 'All' && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-[#1F5E5B]">
                      <Sparkles className="h-3 w-3" /> {trip.vibe} Focus
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="no-print flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onSaveTrip}
              data-testid="save-trip-btn"
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-2xs transition-all cursor-pointer ${
                isAlreadySaved
                  ? 'border border-[#1F5E5B] bg-[#1F5E5B]/10 text-[#1F5E5B] hover:bg-[#1F5E5B]/15'
                  : 'bg-[#1F5E5B] text-white hover:bg-[#164744]'
              }`}
            >
              {isAlreadySaved ? (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  <span>Update Saved</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" />
                  <span>Save Trip</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              data-testid="copy-whatsapp-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#1E242B] transition hover:border-[#C85A32]/40 hover:bg-[#F3EDE3] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#1F5E5B]" />
                  <span className="text-[#1F5E5B]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#C85A32]" />
                  <span>WhatsApp Summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#1E242B] transition hover:border-[#C85A32]/40 hover:bg-[#F3EDE3] cursor-pointer"
            >
              <Printer className="h-4 w-4 text-[#525C68]" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={onResetItinerary}
              title="Reset itinerary to curated activities"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE3D9] bg-white px-3 py-2.5 text-sm font-medium text-[#525C68] transition hover:bg-[#FAF7F2] hover:text-[#1E242B] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden xl:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Planner + Sticky Budget Estimator */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Day-by-Day Editable Itinerary + Essentials */}
        <div className="lg:col-span-8 space-y-6">
          {/* Day Filter Pill Bar */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDayIndex('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedDayIndex === 'all'
                  ? 'bg-[#1E242B] text-white shadow-2xs'
                  : 'border border-[#EAE3D9] bg-white text-[#525C68] hover:text-[#1E242B]'
              }`}
            >
              All {trip.days} Days
            </button>
            {trip.itineraryDays.map((day, idx) => {
              const active = selectedDayIndex === idx;
              return (
                <button
                  key={day.dayNumber}
                  type="button"
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#C85A32] text-white shadow-2xs'
                      : 'border border-[#EAE3D9] bg-white text-[#525C68] hover:border-[#C85A32]/40 hover:text-[#1E242B]'
                  }`}
                >
                  Day {day.dayNumber}
                </button>
              );
            })}
          </div>

          {/* Day Cards */}
          <div className="space-y-6">
            {visibleDays.map(({ day, idx }) => {
              const dayCostPerPerson = getDayCostPerPerson(day);
              const isAddingHere = addingDayIdx === idx;

              return (
                <div
                  key={day.dayNumber}
                  className="print-card rounded-2xl border border-[#EAE3D9] bg-white p-5 shadow-xs sm:p-6"
                >
                  {/* Day Heading */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE3D9] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C85A32]/12 font-serif text-base font-bold text-[#C85A32]">
                        {day.dayNumber}
                      </span>
                      <div>
                        <span className="text-[11px] font-semibold tracking-wider text-[#525C68] uppercase">
                          Day {day.dayNumber}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#1E242B]">
                          {day.dayTitle}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#FAF7F2] border border-[#EAE3D9] px-3 py-1 text-xs font-semibold text-[#1E242B]">
                        Activities: {formatINR(dayCostPerPerson)} / person
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          isAddingHere ? setAddingDayIdx(null) : handleOpenAddForm(idx)
                        }
                        data-testid={`add-activity-day-${day.dayNumber}`}
                        className="no-print inline-flex items-center gap-1 rounded-full bg-[#1F5E5B]/10 px-3 py-1.5 text-xs font-semibold text-[#1F5E5B] transition hover:bg-[#1F5E5B] hover:text-white cursor-pointer"
                      >
                        {isAddingHere ? (
                          <>
                            <X className="h-3.5 w-3.5" />
                            <span>Close</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add Activity</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Inline Add Activity & 1-Click Suggestions Drawer */}
                  {isAddingHere && (
                    <div className="no-print mt-4 rounded-xl border border-[#1F5E5B]/25 bg-[#FAF7F2] p-4">
                      {/* 1-Click Curated Suggestions */}
                      {destination.bonusSuggestions?.length > 0 && (
                        <div className="mb-4 border-b border-[#EAE3D9] pb-3.5">
                          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#1F5E5B]">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>1-Click Curated Local Experiences:</span>
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {destination.bonusSuggestions.map((sug) => (
                              <button
                                key={sug.title}
                                type="button"
                                onClick={() => {
                                  onAddActivity(idx, sug.defaultSlot || 'afternoon', {
                                    title: sug.title,
                                    location: sug.location,
                                    costPerPerson: sug.costPerPerson,
                                    duration: sug.duration,
                                    description: sug.description,
                                  });
                                  setAddingDayIdx(null);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1E242B] shadow-2xs transition hover:border-[#C85A32] hover:text-[#C85A32] cursor-pointer"
                              >
                                <Plus className="h-3 w-3 text-[#C85A32]" />
                                <span>{sug.title}</span>
                                <span className="font-semibold text-[#525C68]">
                                  ({formatINR(sug.costPerPerson)})
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Custom Activity Form */}
                      <form
                        onSubmit={(e) => handleSubmitAdd(e, idx)}
                        className="grid grid-cols-1 gap-3 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-3">
                          <label className="mb-1 block text-[11px] font-semibold text-[#525C68] uppercase">
                            Time Slot
                          </label>
                          <select
                            value={newAct.slot}
                            onChange={(e) =>
                              setNewAct({ ...newAct, slot: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2 text-xs font-semibold text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          >
                            <option value="morning">Morning</option>
                            <option value="afternoon">Afternoon</option>
                            <option value="evening">Evening</option>
                          </select>
                        </div>

                        <div className="sm:col-span-5">
                          <label className="mb-1 block text-[11px] font-semibold text-[#525C68] uppercase">
                            Activity Title *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Sunset Heritage Walk"
                            value={newAct.title}
                            onChange={(e) =>
                              setNewAct({ ...newAct, title: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-3 py-2 text-xs font-medium text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-[11px] font-semibold text-[#525C68] uppercase">
                            ₹ / Person
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="50"
                            value={newAct.costPerPerson}
                            onChange={(e) =>
                              setNewAct({ ...newAct, costPerPerson: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2 text-xs font-semibold text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-[11px] font-semibold text-[#525C68] uppercase">
                            Duration
                          </label>
                          <input
                            type="text"
                            placeholder="2 hrs"
                            value={newAct.duration}
                            onChange={(e) =>
                              setNewAct({ ...newAct, duration: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2 text-xs font-medium text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-4">
                          <input
                            type="text"
                            placeholder="Location / Spot"
                            value={newAct.location}
                            onChange={(e) =>
                              setNewAct({ ...newAct, location: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-3 py-2 text-xs text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-6">
                          <input
                            type="text"
                            placeholder="Brief note (optional)"
                            value={newAct.description}
                            onChange={(e) =>
                              setNewAct({ ...newAct, description: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#EAE3D9] bg-white px-3 py-2 text-xs text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <button
                            type="submit"
                            className="w-full rounded-lg bg-[#C85A32] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#AD4722] cursor-pointer"
                          >
                            Add Stop
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Morning / Afternoon / Evening Timeline Slots */}
                  <div className="mt-5 space-y-5">
                    {SLOTS.map((slot) => {
                      const SlotIcon = slot.icon;
                      const items = day[slot.key] || [];
                      return (
                        <div
                          key={slot.key}
                          className="relative border-l-2 border-[#EAE3D9] pl-4 sm:pl-5"
                        >
                          <div className="mb-2.5 flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${slot.badge}`}
                            >
                              <SlotIcon className="h-3 w-3" />
                              <span>{slot.label}</span>
                            </span>
                          </div>

                          {items.length === 0 ? (
                            <p className="rounded-xl border border-dashed border-[#EAE3D9] bg-[#FAF7F2]/60 px-3.5 py-2.5 text-xs italic text-[#525C68]">
                              Free time for rest or cafe-hopping. Use “Add Activity” above to fill this slot.
                            </p>
                          ) : (
                            <div className="space-y-3">
                              {items.map((act) => {
                                const isEditingThis =
                                  editingKey === `${idx}:${slot.key}:${act.id}`;

                                if (isEditingThis && editDraft) {
                                  return (
                                    <div
                                      key={act.id}
                                      className="rounded-xl border border-[#C85A32]/50 bg-[#FAF7F2] p-3.5 space-y-2.5"
                                    >
                                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                                        <input
                                          type="text"
                                          value={editDraft.title}
                                          onChange={(e) =>
                                            setEditDraft({
                                              ...editDraft,
                                              title: e.target.value,
                                            })
                                          }
                                          aria-label="Edit activity title"
                                          className="sm:col-span-6 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                                        />
                                        <input
                                          type="text"
                                          value={editDraft.location}
                                          onChange={(e) =>
                                            setEditDraft({
                                              ...editDraft,
                                              location: e.target.value,
                                            })
                                          }
                                          aria-label="Edit activity location"
                                          className="sm:col-span-3 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-xs text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                                        />
                                        <input
                                          type="number"
                                          min="0"
                                          step="50"
                                          value={editDraft.costPerPerson}
                                          onChange={(e) =>
                                            setEditDraft({
                                              ...editDraft,
                                              costPerPerson: e.target.value,
                                            })
                                          }
                                          aria-label="Edit activity cost per person in INR"
                                          className="sm:col-span-3 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E242B] focus:border-[#C85A32] focus:outline-none"
                                        />
                                      </div>
                                      <textarea
                                        rows={2}
                                        value={editDraft.description}
                                        onChange={(e) =>
                                          setEditDraft({
                                            ...editDraft,
                                            description: e.target.value,
                                          })
                                        }
                                        aria-label="Edit activity notes"
                                        className="w-full rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-1.5 text-xs text-[#525C68] focus:border-[#C85A32] focus:outline-none"
                                      />
                                      <div className="flex items-center justify-end gap-2">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setEditingKey(null);
                                            setEditDraft(null);
                                          }}
                                          className="rounded-lg border border-[#EAE3D9] bg-white px-3 py-1 text-xs font-semibold text-[#525C68] cursor-pointer"
                                        >
                                          Cancel
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleConfirmEdit(idx, slot.key, act.id)
                                          }
                                          className="rounded-lg bg-[#1F5E5B] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                                        >
                                          Save Changes
                                        </button>
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <div
                                    key={act.id}
                                    data-testid="activity-card"
                                    className="group rounded-xl border border-[#EAE3D9] bg-[#FAF7F2]/70 p-3.5 transition-all hover:border-[#C85A32]/35 hover:bg-white"
                                  >
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                      <div className="space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <h4 className="text-sm font-bold text-[#1E242B]">
                                            {act.title}
                                          </h4>
                                          {act.matchesVibe && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#1F5E5B]/12 px-2 py-0.5 text-[10px] font-semibold text-[#1F5E5B]">
                                              <Sparkles className="h-2.5 w-2.5" />
                                              Matches Vibe
                                            </span>
                                          )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#525C68]">
                                          <span className="inline-flex items-center gap-1">
                                            <MapPin className="h-3 w-3 text-[#C85A32]" />
                                            {act.location}
                                          </span>
                                          {act.duration && (
                                            <span className="inline-flex items-center gap-1">
                                              <Clock className="h-3 w-3 text-[#525C68]" />
                                              {act.duration}
                                            </span>
                                          )}
                                        </div>

                                        {act.description && (
                                          <p className="pt-0.5 text-xs leading-relaxed text-[#525C68]">
                                            {act.description}
                                          </p>
                                        )}
                                      </div>

                                      {/* Right Price & Inline Controls */}
                                      <div className="flex shrink-0 items-center justify-between gap-2 sm:flex-col sm:items-end">
                                        <span className="rounded-lg bg-white border border-[#EAE3D9] px-2.5 py-1 text-xs font-bold text-[#1E242B]">
                                          {formatINR(act.costPerPerson)}
                                          <span className="font-normal text-[#525C68]">
                                            {' '}
                                            / person
                                          </span>
                                        </span>

                                        <div className="no-print flex items-center gap-1 opacity-100 sm:opacity-80 sm:group-hover:opacity-100 transition-opacity">
                                          <select
                                            aria-label={`Move ${act.title} to another time slot`}
                                            value={slot.key}
                                            onChange={(e) =>
                                              onMoveActivity(
                                                idx,
                                                slot.key,
                                                e.target.value,
                                                act.id
                                              )
                                            }
                                            className="rounded-md border border-[#EAE3D9] bg-white px-1.5 py-1 text-[11px] font-medium text-[#525C68] focus:outline-none cursor-pointer"
                                          >
                                            <option value="morning">Morning</option>
                                            <option value="afternoon">Afternoon</option>
                                            <option value="evening">Evening</option>
                                          </select>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleStartEdit(idx, slot.key, act)
                                            }
                                            aria-label={`Edit ${act.title}`}
                                            className="rounded-md border border-[#EAE3D9] bg-white p-1.5 text-[#525C68] hover:border-[#C85A32] hover:text-[#C85A32] cursor-pointer"
                                          >
                                            <Pencil className="h-3 w-3" />
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              onDeleteActivity(idx, slot.key, act.id)
                                            }
                                            aria-label={`Remove ${act.title}`}
                                            className="rounded-md border border-[#EAE3D9] bg-white p-1.5 text-[#525C68] hover:border-red-300 hover:text-red-600 cursor-pointer"
                                          >
                                            <Trash2 className="h-3 w-3" />
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Local Food, Getting There & Travel Tips Strip */}
          <div className="print-card rounded-2xl border border-[#EAE3D9] bg-white p-5 shadow-xs sm:p-6 space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-[#C85A32]" />
                <h3 className="font-serif text-xl font-semibold text-[#1E242B]">
                  Must-Try Local Food in {destination.name}
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {destination.localFood.map((food) => (
                  <div
                    key={food.name}
                    className="rounded-xl border border-[#EAE3D9] bg-[#FAF7F2] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#1E242B]">
                        {food.name}
                      </h4>
                      <span className="shrink-0 rounded-full bg-white border border-[#EAE3D9] px-2 py-0.5 text-[10px] font-semibold text-[#1F5E5B]">
                        {food.type}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#525C68]">{food.spot}</p>
                    <p className="mt-1.5 text-xs font-bold text-[#C85A32]">
                      {food.priceRange}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[#EAE3D9] pt-5 md:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#1E242B]">
                  <Plane className="h-4 w-4 text-[#1F5E5B]" />
                  <span>Getting There & Best Season</span>
                </h4>
                <div className="mt-2.5 space-y-2 text-xs text-[#525C68]">
                  <p>
                    <strong className="text-[#1E242B]">Best Time:</strong>{' '}
                    {destination.bestSeason}
                  </p>
                  <p>
                    <strong className="text-[#1E242B]">Airport:</strong>{' '}
                    {destination.gettingThere.airport}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <Train className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
                    <span>
                      <strong className="text-[#1E242B]">Rail:</strong>{' '}
                      {destination.gettingThere.railway}
                    </span>
                  </p>
                  <p className="italic">{destination.gettingThere.roadNote}</p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#1E242B]">
                  <Lightbulb className="h-4 w-4 text-[#D98A2B]" />
                  <span>Saathi Insider Travel Tips</span>
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#525C68]">
                  {destination.travelTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C85A32]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live Budget Estimator */}
        <div className="lg:col-span-4">
          <BudgetEstimator
            trip={trip}
            budget={budget}
            includeInterCity={includeInterCity}
            originCity={originCity}
            onToggleInterCity={onToggleInterCity}
            onChangeOriginCity={onChangeOriginCity}
            onChangeTier={onChangeTier}
            onChangeTravelers={onChangeTravelers}
            onChangeDays={onChangeDays}
          />
        </div>
      </div>
    </section>
  );
}
