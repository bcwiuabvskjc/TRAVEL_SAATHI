import React from 'react';
import { Compass, Heart, MapPin } from 'lucide-react';

export default function Footer({ onSelectRegion }) {
  const regionLinks = ['North', 'West', 'South', 'East', 'North-East'];

  return (
    <footer className="no-print border-t border-[#EAE3D9] bg-[#1E242B] text-[#EAE3D9]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C85A32] text-white">
                <Compass className="h-5 w-5" />
              </span>
              <span className="font-serif text-xl font-semibold text-white">
                Travel Saathi
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-[#B8C0C8] leading-relaxed">
              Your thoughtful domestic travel companion across India. Craft editable day-by-day
              itineraries, discover authentic regional food, and budget every rupee clearly in ₹ INR.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
              Explore by Region
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              {regionLinks.map((reg) => (
                <li key={reg}>
                  <button
                    type="button"
                    onClick={() => onSelectRegion(reg)}
                    className="inline-flex items-center gap-1.5 text-[#B8C0C8] transition-colors hover:text-[#D98A2B] cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C85A32]" />
                    <span>{reg} India</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
              Indian Travel Seasons Guide
            </h4>
            <div className="mt-3 space-y-2 text-xs text-[#B8C0C8]">
              <p>
                <strong className="text-white">Oct – Mar:</strong> Rajasthan, Goa, Varanasi,
                Hampi, Kerala, Puri & Andaman at their best.
              </p>
              <p>
                <strong className="text-white">Mar – Jun:</strong> Himachal, Uttarakhand,
                Darjeeling, Sikkim & Meghalaya bloom in crisp mountain air.
              </p>
              <p>
                <strong className="text-white">May – Sep:</strong> High-altitude passes open
                across Leh-Ladakh & Spiti valleys.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9AA4B0] sm:flex-row">
          <p>© {new Date().getFullYear()} Travel Saathi. Crafted for Indian domestic explorers.</p>
          <p className="inline-flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-[#C85A32] text-[#C85A32]" />
            <span>for Incredible India • All estimates in ₹ INR</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
