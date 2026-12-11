import { getInterCityEstimate } from '../data/destinations';

export const STORAGE_KEY = 'travel_saathi_saved_trips_v1';

export const TIER_CONFIG = {
  Budget: {
    label: 'Budget',
    stayMult: 1.0,
    transportMult: 1.0,
    foodMult: 1.0,
    activityMult: 1.0,
    stayDesc: 'Hostels, homestays & cosy guesthouses',
    transportDesc: 'Shared cabs, autos & local buses',
    foodDesc: 'Local dhabas, street stalls & mess thalis',
  },
  'Mid-Range': {
    label: 'Mid-Range',
    stayMult: 2.1,
    transportMult: 1.75,
    foodMult: 1.65,
    activityMult: 1.35,
    stayDesc: 'Boutique 3–4★ hotels & heritage havelis',
    transportDesc: 'Private AC sedan & guided transfers',
    foodDesc: 'Iconic cafes, regional restaurants & thalis',
  },
  Luxury: {
    label: 'Luxury',
    stayMult: 4.5,
    transportMult: 3.0,
    foodMult: 2.8,
    activityMult: 2.1,
    stayDesc: '5★ palace resorts & luxury retreats',
    transportDesc: 'Chauffeured Innova Crysta & private guides',
    foodDesc: 'Fine dining, curated tastings & chef tables',
  },
};

export function formatINR(amount) {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

let uidCounter = 1;
export function createActivityId(prefix = 'act') {
  uidCounter += 1;
  return `${prefix}_${Date.now()}_${uidCounter}_${Math.random().toString(36).slice(2, 6)}`;
}

export function roundTo50(val) {
  return Math.max(0, Math.round(val / 50) * 50);
}

function cloneActivity(act, activityMult, selectedVibe) {
  const scaledCost = roundTo50((act.costPerPerson || 0) * activityMult);
  return {
    id: createActivityId(),
    title: act.title,
    location: act.location,
    description: act.description,
    costPerPerson: scaledCost,
    duration: act.duration || '2 hrs',
    vibeTag: act.vibeTag || '',
    matchesVibe:
      Boolean(selectedVibe && selectedVibe !== 'All' && act.vibeTag === selectedVibe),
  };
}

/**
 * Generates an editable day-by-day itinerary (2 to 7 days) tailored to destination,
 * duration, budgetTier, and optional travel vibe.
 */
export function generateItinerary(destination, days, budgetTier, selectedVibe = 'All') {
  const tier = TIER_CONFIG[budgetTier] || TIER_CONFIG['Mid-Range'];
  const clampedDays = Math.min(7, Math.max(2, Number(days) || 3));
  const templateDays = destination.itineraryDays || [];
  const bonus = destination.bonusSuggestions || [];

  const result = [];

  for (let i = 0; i < clampedDays; i += 1) {
    if (i < templateDays.length) {
      const tpl = templateDays[i];
      result.push({
        dayNumber: i + 1,
        dayTitle: tpl.dayTitle,
        morning: (tpl.morning || []).map((a) =>
          cloneActivity(a, tier.activityMult, selectedVibe)
        ),
        afternoon: (tpl.afternoon || []).map((a) =>
          cloneActivity(a, tier.activityMult, selectedVibe)
        ),
        evening: (tpl.evening || []).map((a) =>
          cloneActivity(a, tier.activityMult, selectedVibe)
        ),
      });
    } else {
      // Authentic extra days (Days 6 & 7) assembled from bonusSuggestions & highlights
      const offset = i - templateDays.length;
      const b1 = bonus[(offset * 2) % Math.max(bonus.length, 1)];
      const b2 = bonus[(offset * 2 + 1) % Math.max(bonus.length, 1)];
      const highlight =
        destination.highlights[(i + 1) % destination.highlights.length] ||
        `Slow discovery walk in ${destination.name}`;

      result.push({
        dayNumber: i + 1,
        dayTitle:
          offset === 0
            ? `Offbeat ${destination.name} & Local Experiences`
            : `Slow Leisure Morning & Farewell ${destination.name}`,
        morning: [
          cloneActivity(
            b1 || {
              title: highlight,
              location: destination.name,
              description: `Unrushed morning excursion exploring ${destination.name} at your own pace.`,
              costPerPerson: 500,
              duration: '3 hrs',
              vibeTag: destination.vibes[0] || 'Heritage',
            },
            tier.activityMult,
            selectedVibe
          ),
        ],
        afternoon: [
          cloneActivity(
            b2 || {
              title: `Artisan Market & Regional Lunch`,
              location: `${destination.name} Old Town`,
              description: `Sample local flavours and pick up regional crafts before evening leisure.`,
              costPerPerson: 450,
              duration: '2.5 hrs',
              vibeTag: 'Food',
            },
            tier.activityMult,
            selectedVibe
          ),
        ],
        evening: [
          cloneActivity(
            {
              title:
                offset === 0
                  ? `Golden Hour Viewpoint & Cafe Unwind`
                  : `Farewell Dinner & Return Transfer`,
              location: destination.name,
              description:
                offset === 0
                  ? `Soak in twilight views over ${destination.name} with chai and regional snacks.`
                  : `Wrap up memories in ${destination.state} with a celebratory dinner before heading home.`,
              costPerPerson: 500,
              duration: '2 hrs',
              vibeTag: 'Food',
            },
            tier.activityMult,
            selectedVibe
          ),
        ],
      });
    }
  }

  return result;
}

/**
 * Live INR budget calculator reflecting Stay, Local Transport, Food,
 * Live Activities sum from the editable itinerary, and optional Inter-City estimate.
 */
export function calculateBudget({
  destination,
  days,
  travelers,
  budgetTier,
  itineraryDays,
  includeInterCity,
  originCity,
}) {
  const tier = TIER_CONFIG[budgetTier] || TIER_CONFIG['Mid-Range'];
  const safeDays = Math.max(2, Number(days) || 3);
  const safeTravelers = Math.max(1, Number(travelers) || 2);
  const nights = Math.max(safeDays - 1, 1);
  const rooms = Math.ceil(safeTravelers / 2);
  const vehicles = Math.ceil(safeTravelers / 4);

  const base = destination.baseDailyCosts || {
    stayPerRoom: 2000,
    transportPerGroup: 1400,
    foodPerPerson: 700,
    activitiesPerPerson: 800,
  };

  const stay = Math.round((base.stayPerRoom * tier.stayMult * rooms * nights) / 50) * 50;
  const transport =
    Math.round((base.transportPerGroup * tier.transportMult * vehicles * safeDays) / 50) * 50;
  const food =
    Math.round((base.foodPerPerson * tier.foodMult * safeTravelers * safeDays) / 50) * 50;

  let activitiesPerPersonSum = 0;
  let activityCount = 0;
  (itineraryDays || []).forEach((day) => {
    ['morning', 'afternoon', 'evening'].forEach((slot) => {
      (day[slot] || []).forEach((act) => {
        activitiesPerPersonSum += Number(act.costPerPerson) || 0;
        activityCount += 1;
      });
    });
  });

  const activities = Math.round(activitiesPerPersonSum * safeTravelers);

  let interCity = 0;
  let interCityLabel = '';
  if (includeInterCity) {
    const est = getInterCityEstimate(originCity || 'Delhi', destination, budgetTier);
    interCity = est.perPerson * safeTravelers;
    interCityLabel = est.label;
  }

  const groundTotal = stay + transport + food + activities;
  const total = groundTotal + interCity;
  const perPerson = Math.round(total / safeTravelers);
  const dailyAverage = Math.round(total / safeDays);

  return {
    stay,
    transport,
    food,
    activities,
    activityCount,
    interCity,
    interCityLabel,
    groundTotal,
    total,
    perPerson,
    dailyAverage,
    rooms,
    nights,
    vehicles,
  };
}

export function getDayCostPerPerson(day) {
  let sum = 0;
  ['morning', 'afternoon', 'evening'].forEach((slot) => {
    (day[slot] || []).forEach((act) => {
      sum += Number(act.costPerPerson) || 0;
    });
  });
  return sum;
}

export function formatWhatsAppSummary(trip, destination, budget, includeInterCity, originCity) {
  const lines = [
    `*${trip.title}*`,
    `${destination.name}, ${destination.state} (${destination.region} India)`,
    `${trip.days} Days • ${trip.travelers} ${trip.travelers === 1 ? 'Traveler' : 'Travelers'} • ${trip.budgetTier} Tier`,
    `Best Season: ${destination.bestSeason}`,
    '',
    '--- DAY-BY-DAY ITINERARY ---',
  ];

  (trip.itineraryDays || []).forEach((day) => {
    lines.push(`\n*Day ${day.dayNumber}: ${day.dayTitle}*`);
    const slotLabels = [
      ['morning', 'Morning'],
      ['afternoon', 'Afternoon'],
      ['evening', 'Evening'],
    ];
    slotLabels.forEach(([key, label]) => {
      const items = day[key] || [];
      items.forEach((act) => {
        lines.push(
          `• ${label}: ${act.title} (${act.location}) — ${formatINR(act.costPerPerson)}/person`
        );
      });
    });
  });

  lines.push('\n--- ESTIMATED INR BUDGET ---');
  lines.push(`• Stay (${budget.nights} nights, ${budget.rooms} ${budget.rooms === 1 ? 'room' : 'rooms'}): ${formatINR(budget.stay)}`);
  lines.push(`• Local Transport: ${formatINR(budget.transport)}`);
  lines.push(`• Food & Dining: ${formatINR(budget.food)}`);
  lines.push(`• Activities (${budget.activityCount}): ${formatINR(budget.activities)}`);
  if (includeInterCity && budget.interCity > 0) {
    lines.push(`• Round-Trip Travel (${originCity}): ${formatINR(budget.interCity)}`);
  }
  lines.push(`*Total Estimate: ${formatINR(budget.total)}* (${formatINR(budget.perPerson)} / person)`);
  lines.push('\nPlanned with Travel Saathi');

  return lines.join('\n');
}

export function loadSavedTrips() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistSavedTrips(trips) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    return true;
  } catch {
    return false;
  }
}
