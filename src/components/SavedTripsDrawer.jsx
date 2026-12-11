import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  FolderOpen,
  Pencil,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { formatINR } from '../utils/tripHelpers';

export default function SavedTripsDrawer({
  isOpen,
  savedTrips,
  destinations,
  onClose,
  onLoadTrip,
  onRenameTrip,
  onDeleteTrip,
}) {
  const [renamingId, setRenamingId] = useState(null);
  const [renameDraft, setRenameDraft] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const startRename = (trip) => {
    setRenamingId(trip.id);
    setRenameDraft(trip.title);
  };

  const confirmRename = (id) => {
    const trimmed = renameDraft.trim();
    if (trimmed) {
      onRenameTrip(id, trimmed);
    }
    setRenamingId(null);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved Trips Drawer"
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#EAE3D9] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE3D9] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F5E5B]/10 text-[#1F5E5B]">
              <Bookmark className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1E242B]">
                Saved Trips ({savedTrips.length})
              </h3>
              <p className="text-xs text-[#525C68]">
                Stored locally in your browser
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved trips drawer"
            className="rounded-lg p-1.5 text-[#525C68] hover:bg-[#FAF7F2] hover:text-[#1E242B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Saved List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {savedTrips.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CEC2] bg-white p-8 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[#C85A32]/60" />
              <p className="mt-3 font-serif text-lg font-semibold text-[#1E242B]">
                No saved itineraries yet
              </p>
              <p className="mt-1 text-xs text-[#525C68] leading-relaxed">
                Customize a trip in the planner and click <strong>Save Trip</strong> to
                keep it here for your next Indian getaway.
              </p>
            </div>
          ) : (
            savedTrips.map((trip) => {
              const dest = destinations.find((d) => d.id === trip.destinationId);
              const isRenaming = renamingId === trip.id;

              return (
                <div
                  key={trip.id}
                  data-testid={`saved-trip-card-${trip.id}`}
                  className="rounded-2xl border border-[#EAE3D9] bg-white p-4 shadow-2xs transition hover:border-[#C85A32]/40"
                >
                  <div className="flex gap-3.5">
                    {dest && (
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      {isRenaming ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={renameDraft}
                            onChange={(e) => setRenameDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') confirmRename(trip.id);
                              if (e.key === 'Escape') setRenamingId(null);
                            }}
                            autoFocus
                            className="w-full rounded-lg border border-[#C85A32] bg-[#FAF7F2] px-2 py-1 text-sm font-semibold text-[#1E242B] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => confirmRename(trip.id)}
                            aria-label="Save trip name"
                            className="rounded-lg bg-[#1F5E5B] p-1.5 text-white cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate font-serif text-base font-semibold text-[#1E242B]">
                            {trip.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => startRename(trip)}
                            aria-label={`Rename ${trip.title}`}
                            className="shrink-0 rounded-md p-1 text-[#525C68] hover:bg-[#FAF7F2] hover:text-[#C85A32] cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      <p className="text-xs font-medium text-[#C85A32]">
                        {dest ? `${dest.name}, ${dest.state}` : trip.destinationId}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#525C68]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {trip.days} Days
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3 w-3" /> {trip.travelers}
                        </span>
                        <span className="rounded-full bg-[#FAF7F2] px-2 py-0.5 font-semibold text-[#1E242B]">
                          {trip.budgetTier}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#EAE3D9] pt-3">
                    <div>
                      <span className="text-[10px] font-medium text-[#525C68] uppercase">
                        Est. Total
                      </span>
                      <p className="font-serif text-base font-bold text-[#1E242B]">
                        {formatINR(trip.cachedTotal || 0)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDeleteTrip(trip.id)}
                        aria-label={`Delete ${trip.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#EAE3D9] px-2.5 py-1.5 text-xs font-semibold text-[#525C68] transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onLoadTrip(trip)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F5E5B] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#164744] cursor-pointer"
                      >
                        <FolderOpen className="h-3.5 w-3.5" />
                        <span>Open</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
