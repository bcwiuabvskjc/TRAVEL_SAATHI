import React, { useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lightbulb,
  MapPin,
  Plane,
  Sparkles,
  Train,
  Utensils,
  X,
} from 'lucide-react';
import { formatINR } from '../utils/tripHelpers';

export default function DestinationModal({ destination, onClose, onPlanHere }) {
  useEffect(() => {
    if (!destination) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dest-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#EAE3D9] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative h-56 sm:h-64 shrink-0 overflow-hidden">
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.state}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E242B]/85 via-[#1E242B]/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E242B] shadow-md transition hover:bg-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-[#C85A32] px-2.5 py-0.5">
                {destination.region} India
              </span>
              <span className="inline-flex items-center gap-1 text-[#EAE3D9]">
                <MapPin className="h-3.5 w-3.5" /> {destination.state}
              </span>
            </div>
            <h3
              id="modal-dest-title"
              className="mt-1 font-serif text-2xl font-semibold sm:text-3xl"
            >
              {destination.name}
            </h3>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#EAE3D9] bg-white p-3">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#525C68] uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#1F5E5B]" /> Best Season
              </span>
              <p className="mt-1 text-sm font-bold text-[#1E242B]">
                {destination.bestSeason}
              </p>
            </div>
            <div className="rounded-xl border border-[#EAE3D9] bg-white p-3">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#525C68] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#D98A2B]" /> Ideal Stay
              </span>
              <p className="mt-1 text-sm font-bold text-[#1E242B]">
                {destination.idealDuration}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-xl border border-[#EAE3D9] bg-white p-3">
              <span className="block text-[11px] font-semibold text-[#525C68] uppercase">
                Starting Budget
              </span>
              <p className="mt-1 font-serif text-base font-bold text-[#C85A32]">
                {formatINR(destination.startingBudget)} / person
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#525C68]">
            {destination.description}
          </p>

          {/* Vibes + Highlights */}
          <div className="rounded-xl border border-[#EAE3D9] bg-white p-4">
            <h4 className="text-xs font-bold tracking-wider text-[#1E242B] uppercase">
              Trip Highlights
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {destination.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#1E242B]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F5E5B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Food */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#1E242B] uppercase">
              <Utensils className="h-4 w-4 text-[#C85A32]" />
              <span>Signature Dishes & Spots</span>
            </h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {destination.localFood.map((food) => (
                <div
                  key={food.name}
                  className="rounded-xl border border-[#EAE3D9] bg-white p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#1E242B]">
                      {food.name}
                    </span>
                    <span className="text-[11px] font-bold text-[#C85A32]">
                      {food.priceRange}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#525C68]">{food.spot}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Getting There & Tips */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#EAE3D9] bg-white p-4 sm:grid-cols-2">
            <div className="space-y-1.5 text-xs text-[#525C68]">
              <h4 className="flex items-center gap-1.5 font-bold text-[#1E242B]">
                <Plane className="h-3.5 w-3.5 text-[#1F5E5B]" /> How to Reach
              </h4>
              <p>
                <strong className="text-[#1E242B]">Air:</strong>{' '}
                {destination.gettingThere.airport}
              </p>
              <p className="flex items-start gap-1">
                <Train className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
                <span>
                  <strong className="text-[#1E242B]">Rail:</strong>{' '}
                  {destination.gettingThere.railway}
                </span>
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-[#525C68]">
              <h4 className="flex items-center gap-1.5 font-bold text-[#1E242B]">
                <Lightbulb className="h-3.5 w-3.5 text-[#D98A2B]" /> Local Tips
              </h4>
              <ul className="space-y-1">
                {destination.travelTips.slice(0, 2).map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#EAE3D9] bg-white px-5 py-4 sm:px-6">
          <div className="flex flex-wrap gap-1.5">
            {destination.vibes.map((v) => (
              <span
                key={v}
                className="rounded-full bg-[#FAF7F2] border border-[#EAE3D9] px-2.5 py-0.5 text-xs font-semibold text-[#525C68]"
              >
                {v}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onPlanHere(destination)}
            data-testid="modal-plan-here-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD4722] cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Plan a Trip Here</span>
          </button>
        </div>
      </div>
    </div>
  );
}
