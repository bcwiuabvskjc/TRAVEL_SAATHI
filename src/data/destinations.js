export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=85';

export const REGIONS = ['All', 'North', 'West', 'South', 'East', 'North-East'];

export const VIBES = [
  'All',
  'Mountains',
  'Beaches',
  'Heritage',
  'Spiritual',
  'Adventure',
  'Food',
];

export const ORIGIN_CITIES = [
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Kolkata',
  'Chennai',
  'Hyderabad',
];

/**
 * Realistic round-trip per-person inter-city travel estimates (in INR)
 * covering train (3AC/2AC) or economy/direct flights depending on tier & distance.
 */
const INTERCITY_BASE_RATES = {
  Delhi: { North: 2200, West: 3800, East: 5200, 'North-East': 6800, South: 6500, andaman: 11500, ladakh: 6400 },
  Mumbai: { North: 5600, West: 2800, East: 6000, 'North-East': 7400, South: 4200, andaman: 11000, ladakh: 8800 },
  Bengaluru: { North: 6400, West: 4400, East: 5800, 'North-East': 7600, South: 2200, andaman: 9200, ladakh: 9500 },
  Kolkata: { North: 5200, West: 6200, East: 2000, 'North-East': 3800, South: 5800, andaman: 8600, ladakh: 8900 },
  Chennai: { North: 6600, West: 5200, East: 5200, 'North-East': 7500, South: 2400, andaman: 8400, ladakh: 9600 },
  Hyderabad: { North: 5800, West: 4200, East: 5000, 'North-East': 7200, South: 2800, andaman: 9400, ladakh: 9200 },
};

export function getInterCityEstimate(originCity, destination, budgetTier) {
  const rates = INTERCITY_BASE_RATES[originCity] || INTERCITY_BASE_RATES.Delhi;
  const baseFare =
    rates[destination.id] ?? rates[destination.region] ?? 5200;

  if (destination.id === 'andaman') {
    if (budgetTier === 'Budget') {
      return {
        perPerson: Math.round(baseFare * 0.9),
        label: `Round-trip Economy Flight from ${originCity}`,
      };
    }
    if (budgetTier === 'Mid-Range') {
      return {
        perPerson: Math.round(baseFare * 1.25),
        label: `Direct / 1-Stop Flight + Port Transfers (${originCity})`,
      };
    }
    return {
      perPerson: Math.round(baseFare * 1.75),
      label: `Flexi Return Flight + Private Chauffeur (${originCity})`,
    };
  }

  if (budgetTier === 'Budget') {
    return {
      perPerson: Math.round(baseFare * 0.65),
      label: `3AC / Sleeper Train or Overnight Volvo from ${originCity}`,
    };
  }
  if (budgetTier === 'Mid-Range') {
    return {
      perPerson: Math.round(baseFare * 1.35),
      label: `Economy Return Flight / 2AC Train from ${originCity}`,
    };
  }
  return {
    perPerson: Math.round(baseFare * 2.15),
    label: `Direct Return Flight + Private Airport Pickup (${originCity})`,
  };
}

export const DESTINATIONS = [
  // ======================== NORTH (4) ========================
  {
    id: 'manali',
    name: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    region: 'North',
    tagline: 'Cedar-scented mountain air, riverside cafes & Himalayan passes',
    description:
      'Tucked in the Kullu Valley along the rushing Beas River, Manali blends bohemian Old Manali cafes with snow-dusted adventures across Solang Valley and the Atal Tunnel into Lahaul.',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Adventure', 'Food'],
    bestSeason: 'Oct – Jun',
    idealDuration: '4–5 Days',
    defaultDays: 4,
    startingBudget: 8500,
    gettingThere: {
      airport: 'Bhuntar Airport (KUU), 50 km away (~1.5 hrs drive)',
      railway: 'Joginder Nagar / Chandigarh Junction (overnight Volvo hub)',
      roadNote: 'Overnight HRTC / private Volvo buses run daily from Delhi ISBT (11–12 hrs).',
    },
    baseDailyCosts: {
      stayPerRoom: 1800,
      transportPerGroup: 1400,
      foodPerPerson: 700,
      activitiesPerPerson: 950,
    },
    highlights: [
      'Cross Atal Tunnel into Sissu Waterfall & Lahaul Valley',
      'Paragliding & ropeway rides at Solang Valley',
      'Cedar forest walks to Hadimba Devi Temple',
      'Riverside cafe hopping along Manu Temple Road in Old Manali',
    ],
    localFood: [
      { name: 'Himachali Siddu with Ghee', spot: 'Johnson’s Cafe & Old Manali stalls', priceRange: '₹120 – ₹280', type: 'Veg' },
      { name: 'Fresh River Trout Fry', spot: 'Cafe 1947, Old Manali', priceRange: '₹450 – ₹650', type: 'Non-Veg' },
      { name: 'Tibetan Thukpa & Tingmo', spot: 'Chopsticks on Mall Road', priceRange: '₹220 – ₹380', type: 'Veg / Non-Veg' },
      { name: 'Apple Crumble & Wood-fired Pizza', spot: 'Dylan’s Toasted & Roasted', priceRange: '₹300 – ₹550', type: 'Veg' },
    ],
    travelTips: [
      'Stay in Old Manali or Vashisht for walkable cafes and quieter mountain views.',
      'Leave for Solang & Atal Tunnel before 8:00 AM to beat Rohtang-bound traffic.',
      'Carry a light windproof jacket even in May–June; evenings dip below 10°C.',
      'Check HRTC or local taxi union fixed rate cards before hiring cabs for Sissu.',
    ],
    bonusSuggestions: [
      { title: 'Vashisht Hot Springs & Jogini Falls Trek', location: 'Vashisht Village', description: 'Short 3 km scenic waterfall hike followed by natural sulphur hot-water baths.', costPerPerson: 350, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Beas River White-Water Rafting', location: 'Babeli, Kullu', description: '7 km exhilarating Grade II–III rafting stretch with certified guides.', costPerPerson: 900, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Naggar Castle & Roerich Art Gallery', location: 'Naggar, Kullu Valley', description: '16th-century stone-and-wood palace overlooking terraced apple orchards.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Live Acoustic Jam & Dinner', location: 'Lazy Dog Lounge, Old Manali', description: 'Riverside wooden deck dinner beside a bonfire with indie mountain music.', costPerPerson: 750, duration: '2 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Arrival, Cedar Shrines & Old Manali Trails',
        morning: [
          { title: 'Hadimba Devi Temple & Van Vihar Walk', location: 'Dhungri Cedar Forest', description: 'Explore the 1553 pagoda-style wooden shrine amidst towering deodar trees.', costPerPerson: 150, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Manu Temple & Old Manali Village Stroll', location: 'Old Manali', description: 'Cross the Manalsu river bridge to browse woollen boutiques and try wood-fired trout.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Mall Road & Tibetan Monastery Market', location: 'Manali Mall Road', description: 'Spin prayer wheels at Gadhan Thekchhokling Gompa and sample hot momos.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Solang Valley, Atal Tunnel & Sissu Excursion',
        morning: [
          { title: 'Solang Valley Gondola & Snow Sports', location: 'Solang Nala', description: 'Take the ropeway up Mt. Phatru for panoramic Dhauladhar views and zorbing.', costPerPerson: 1200, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Atal Tunnel Drive & Sissu Waterfall', location: 'Lahaul Valley', description: 'Drive through the 9 km high-altitude tunnel into dramatic barren-mountain terrain and Sissu Lake.', costPerPerson: 800, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Bonfire & Siddu Supper', location: 'Vashisht / Old Manali', description: 'Warm up with steamed Himachali siddu dipped in walnut chutney and ghee.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Jogini Falls Hike & Vashisht Hot Springs',
        morning: [
          { title: 'Guided Hike to Jogini Waterfalls', location: 'Vashisht Trail', description: 'Walk past apple orchards and pine ridges to the cascading 150-ft falls.', costPerPerson: 300, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Vashisht Baths & Orchard Cafe Lunch', location: 'Vashisht Village', description: 'Soak tired legs in natural geothermal springs and relax over local thukpa.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Riverside Cafe Sunset & Acoustic Night', location: 'Manalsu Riverfront', description: 'Unwind by the rushing river with ginger-honey-lemon tea and live music.', costPerPerson: 650, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Naggar Heritage & Kullu Valley Crafts',
        morning: [
          { title: 'Naggar Castle & Nicholas Roerich Estate', location: 'Naggar Village', description: 'Admire traditional Kathkuni architecture and Himalayan oil paintings.', costPerPerson: 500, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Kullu Handloom Shawl Weaving Co-op', location: 'Kullu Road', description: 'See artisans craft authentic Kinnauri & Kulluvi patterns and grab a roadside dhaba lunch.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Departure Prep & Souvenir Walk', location: 'Mall Road', description: 'Pick up locally pressed apple juice, apricot oil, and woollens before evening Volvo.', costPerPerson: 350, duration: '1.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Slow Mountain Morning & Jana Waterfall',
        morning: [
          { title: 'Jana Waterfall & Mud-House Lunch', location: 'Jana Village', description: 'Offbeat pine forest drive ending at a waterfall and authentic red-rice thali.', costPerPerson: 600, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Himalayan Nyinmapa Buddhist Temple', location: 'Manali Town', description: 'Quiet afternoon meditation amid colourful frescoes and giant prayer wheels.', costPerPerson: 150, duration: '1.5 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Farewell Pahadi Feast', location: 'Old Manali', description: 'Celebrate the last night in the hills with slow-cooked Himachali dham.', costPerPerson: 600, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'rishikesh',
    name: 'Rishikesh & Mussoorie',
    state: 'Uttarakhand',
    region: 'North',
    tagline: 'Emerald Ganga rapids, twilight aarti & misty Garhwal ridges',
    description:
      'Pair the adrenaline and spiritual calm of Rishikesh along the emerald Ganga with the colonial hilltop charm of Landour and Mussoorie just two hours up the Garhwal hills.',
    image:
      'https://images.unsplash.com/photo-1655921779861-9d075a1a38dd?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Spiritual', 'Adventure', 'Mountains'],
    bestSeason: 'Sep – Jun',
    idealDuration: '4 Days',
    defaultDays: 4,
    startingBudget: 7800,
    gettingThere: {
      airport: 'Jolly Grant Airport, Dehradun (DED), 20 km from Rishikesh',
      railway: 'Yog Nagari Rishikesh (YNRK) or Haridwar Junction (HW)',
      roadNote: '5.5-hour smooth highway drive from Delhi via Meerut–Haridwar expressway.',
    },
    baseDailyCosts: {
      stayPerRoom: 1700,
      transportPerGroup: 1300,
      foodPerPerson: 650,
      activitiesPerPerson: 1000,
    },
    highlights: [
      '16 km Ganga river rafting from Shivpuri to Laxman Jhula',
      'Triveni Ghat & Parmarth Niketan sunset Ganga Aarti',
      'Sunrise yoga session & Beatles Ashram mural walk',
      'Landour Bakehouse & Lal Tibba walk above Mussoorie',
    ],
    localFood: [
      { name: 'Chotiwala North Indian Thali', spot: 'Swargashram, Rishikesh', priceRange: '₹240 – ₹380', type: 'Veg' },
      { name: 'Aloo Puri & Garhwali Chai', spot: 'Rajasthani Misthan Bhandar, Triveni', priceRange: '₹80 – ₹160', type: 'Veg' },
      { name: 'Smoothie Bowls & Organic Kombucha', spot: 'Little Buddha Cafe, Tapovan', priceRange: '₹320 – ₹520', type: 'Veg' },
      { name: 'Warm Cinnamon Bun & Cheese Omelette', spot: 'Landour Bakehouse, Mussoorie', priceRange: '₹280 – ₹480', type: 'Veg' },
    ],
    travelTips: [
      'Rishikesh is strictly vegetarian and alcohol-free within municipal limits—respect local norms.',
      'Reach Parmarth Niketan ghat by 5:15 PM in winter (5:45 PM in summer) for front-row aarti seating.',
      'Rent a scooter in Tapovan if staying solo or as a couple—traffic across bridges gets tight.',
      'In Mussoorie, skip crowded Mall Road peak hours and walk the peaceful Chakkar loop in Landour.',
    ],
    bonusSuggestions: [
      { title: 'Neer Garh Waterfall Hike', location: 'Tapovan Hills', description: 'Refreshing tiered jungle waterfall just 5 km above Laxman Jhula.', costPerPerson: 200, duration: '2 hrs', defaultSlot: 'morning' },
      { title: 'Bungee Jumping / Giant Swing', location: 'Mohanchatti', description: 'India’s highest fixed-platform 83m bungee jump run by ex-army jumpmasters.', costPerPerson: 3700, duration: '3 hrs', defaultSlot: 'afternoon' },
      { title: 'Kunjapuri Devi Sunrise Trek', location: 'Narendra Nagar Ridge', description: '360-degree sunrise views over Swargarohini, Chaukhamba & Gangotri peaks.', costPerPerson: 650, duration: '3.5 hrs', defaultSlot: 'morning' },
      { title: 'George Everest Peak Sunset', location: 'Hathipaon, Mussoorie', description: 'Easy ridge hike to Sir George Everest’s 1832 observatory overlooking Doon Valley.', costPerPerson: 300, duration: '2 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Tapovan Ghats, Beatles Ashram & Ganga Aarti',
        morning: [
          { title: 'Morning Hatha Yoga & River Walk', location: 'Tapovan / Swargashram', description: 'Start with a drop-in riverside yoga class and cross Ram Jhula on foot.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Chaurasi Kutia (The Beatles Ashram)', location: 'Rajaji Tiger Reserve Edge', description: 'Wander overgrown meditation domes and vibrant street-art murals in serene forest.', costPerPerson: 300, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Parmarth Niketan Ganga Aarti', location: 'Swargashram Ghat', description: 'Experience resonant bhajans, conch shells, and floating diyas at dusk.', costPerPerson: 150, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Shivpuri Rapids & Beachside Chill',
        morning: [
          { title: '16 km White-Water River Rafting', location: 'Shivpuri to NIM Beach', description: 'Tackle iconic rapids like Roller Coaster and Golf Course with cliff jumping.', costPerPerson: 1100, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Ganga Beach & Tapovan Cafe Hopping', location: 'Laxman Jhula', description: 'Recover with wood-fired pizza and cold coffee overlooking emerald river bends.', costPerPerson: 550, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Triveni Ghat Evening Aarti & Street Chaat', location: 'Triveni Ghat', description: 'Browse local rudraksha stalls and enjoy crisp aloo tikki chaat.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Ascend to Landour & Mussoorie Ridge',
        morning: [
          { title: 'Scenic Drive Up to Mussoorie & Camel’s Back Road', location: 'Mussoorie', description: 'Wind through Dehradun pine forests up to the Queen of the Hills.', costPerPerson: 700, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Landour Loop: Char Dukan & Landour Bakehouse', location: 'Landour Cantonment', description: 'Stroll past Ruskin Bond’s Ivy Cottage and enjoy legendary cinnamon rolls.', costPerPerson: 500, duration: '3 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Lal Tibba Telescopic Sunset', location: 'Lal Tibba', description: 'Watch golden alpenglow touch snow-clad Himalayan peaks from the highest point.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Kempty / Cloud’s End & Farewell Descent',
        morning: [
          { title: 'Cloud’s End Forest Trail', location: 'Western Mussoorie', description: 'Walk quiet oak and rhododendron paths where the British-era town ends.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Company Garden & Mall Road Lunch', location: 'Library Chowk', description: 'Pick up homemade Landour jams and peanut butter before heading back.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Ganga Sunset & Return Journey', location: 'Haridwar / Dehradun', description: 'Quick stop at Har Ki Pauri if taking the evening train or Dehradun airport.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Kunjapuri Sunrise & Sound Healing',
        morning: [
          { title: 'Kunjapuri Temple Sunrise Drive', location: 'Kunjapuri', description: 'Early dawn ascent for a sweeping panorama of the Greater Himalayas.', costPerPerson: 650, duration: '3.5 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Tibetan Singing Bowl Meditation', location: 'Tapovan', description: 'Guided 60-minute acoustic relaxation session followed by herbal lunch.', costPerPerson: 600, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Secret Waterfall Sunset Walk', location: 'Garud Chatti', description: 'Peaceful twilight walk along mountain streams.', costPerPerson: 250, duration: '1.5 hrs', vibeTag: 'Mountains' },
        ],
      },
    ],
  },

  {
    id: 'ladakh',
    name: 'Leh-Ladakh',
    state: 'Ladakh',
    region: 'North',
    tagline: 'Cobalt high-altitude lakes, ancient monasteries & desert dunes',
    description:
      'A surreal cold-desert landscape of soaring 17,000-ft passes, centuries-old Tibetan Buddhist gompas, double-humped Bactrian camels in Nubra, and the shifting blues of Pangong Tso.',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Adventure', 'Spiritual'],
    bestSeason: 'May – Sep',
    idealDuration: '5–6 Days',
    defaultDays: 5,
    startingBudget: 16500,
    gettingThere: {
      airport: 'Kushok Bakula Rimpochee Airport, Leh (IXL) — scenic morning flights from Delhi',
      railway: 'No direct rail; nearest major railhead is Jammu / Chandigarh (road trip via Manali/Srinagar)',
      roadNote: 'Manali–Leh and Srinagar–Leh highways stay open roughly June to September.',
    },
    baseDailyCosts: {
      stayPerRoom: 2400,
      transportPerGroup: 3200,
      foodPerPerson: 800,
      activitiesPerPerson: 1100,
    },
    highlights: [
      'Cross Khardung La (17,582 ft) into Nubra Valley sand dunes',
      'Sunrise beside the cobalt waters of Pangong Tso',
      'Dawn prayers at Thiksey & Hemis Monasteries',
      'Magnetic Hill, Sangam confluence & Shanti Stupa',
    ],
    localFood: [
      { name: 'Ladakhi Skyu & Mutton Thukpa', spot: 'The Tibetan Kitchen, Leh', priceRange: '₹280 – ₹480', type: 'Veg / Non-Veg' },
      { name: 'Apricot Tart & Sea-Buckthorn Juice', spot: 'Neha Snacks / Bon Appetit Leh', priceRange: '₹180 – ₹420', type: 'Veg' },
      { name: 'Steamed Khambir Bread & Butter Tea', spot: 'Alchi Kitchen, Leh/Alchi', priceRange: '₹220 – ₹390', type: 'Veg' },
      { name: 'Wood-Fired Yak Cheese Pizza', spot: 'Gesmo Restaurant, Fort Road', priceRange: '₹380 – ₹580', type: 'Veg' },
    ],
    travelTips: [
      'Spend your first 24–36 hours strictly resting in Leh (11,500 ft) to acclimatize—skip alcohol.',
      'Carry ₹1,500–₹2,500 in cash; ATMs in Nubra and Pangong rarely work and BSNL/Airtel postpaid has best coverage.',
      'Inner Line Permit (ILP) / Ladakh Environment Fee is required for Nubra and Pangong (arranged online or via hotel).',
      'Pack thermal layers, SPF 50+ sunscreen, lip balm, and UV sunglasses even in July.',
    ],
    bonusSuggestions: [
      { title: 'Bactrian Camel Safari at Hunder Dunes', location: 'Hunder, Nubra Valley', description: 'Ride double-humped camels across silvery dunes framed by snow peaks.', costPerPerson: 600, duration: '1.5 hrs', defaultSlot: 'evening' },
      { title: 'Turtuk Village Heritage Walk', location: 'Turtuk (Balti Border Village)', description: 'Visit India’s northernmost Balti apricot orchards and stone watermills.', costPerPerson: 1200, duration: '4 hrs', defaultSlot: 'afternoon' },
      { title: 'Zanskar Sangam River Rafting', location: 'Nimmu Confluence', description: 'Paddle through dramatic canyon walls where the Zanskar meets the Indus.', costPerPerson: 1800, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Stargazing Session in Pangong', location: 'Spangmik Lakeside', description: 'Zero light pollution Milky Way night-sky viewing at 14,270 ft.', costPerPerson: 200, duration: '1.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Leh Arrival, Acclimatization & Shanti Stupa',
        morning: [
          { title: 'Rest, Hydrate & Leh Market Stroll', location: 'Main Bazaar, Leh', description: 'Gentle acclimatization walk with warm ginger tea and sea-buckthorn juice.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        afternoon: [
          { title: 'Leh Palace & Hall of Fame Museum', location: 'Leh Town', description: 'Explore the 17th-century 9-storey royal palace overlooking the Stok range.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Sunset at Shanti Stupa', location: 'Chanspa Hill', description: 'Climb the white-domed stupa for sweeping twilight views of Leh valley.', costPerPerson: 200, duration: '1.5 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Sham Valley: Sangam, Magnetic Hill & Monasteries',
        morning: [
          { title: 'Hall of Fame, Magnetic Hill & Pathar Sahib', location: 'Leh–Kargil Highway', description: 'Witness the optical-illusion hill and sacred Gurudwara Pathar Sahib.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Indus–Zanskar Sangam & Alchi Monastery', location: 'Nimmu & Alchi', description: 'Watch two distinct river hues merge before touring 11th-century Alchi frescoes.', costPerPerson: 600, duration: '3.5 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Authentic Ladakhi Dinner in Leh', location: 'Fort Road', description: 'Savour warm skyu, momos, and apricot-infused desserts.', costPerPerson: 550, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Khardung La Pass to Nubra Valley Dunes',
        morning: [
          { title: 'Drive Over Khardung La (17,582 ft)', location: 'Khardung La', description: 'Pause briefly at the prayer-flag-draped pass before descending into Shyok valley.', costPerPerson: 650, duration: '3.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Diskit Monastery & Maitreya Buddha Statue', location: 'Diskit, Nubra', description: 'Visit the 106-ft gold-and-red Maitreya statue gazing across the Nubra river.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Hunder Sand Dunes & Sunset Walk', location: 'Hunder Village', description: 'Walk cold-desert dunes flanked by willow trees and Himalayan ridges.', costPerPerson: 550, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Shyok Valley Drive to Cobalt Pangong Tso',
        morning: [
          { title: 'Scenic Shyok River Route Departure', location: 'Nubra to Shyok', description: 'Follow the dramatic emerald Shyok canyon dotted with wild seabuckthorn.', costPerPerson: 500, duration: '4 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'First Sight of Pangong Tso', location: 'Spangmik Shore', description: 'Arrive at the 134 km brackish lake shifting from turquoise to deep indigo.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Lakeside Dinner & Milky Way Sky', location: 'Pangong Camp', description: 'Spot shooting stars above silent peaks from a heated lakeside cottage.', costPerPerson: 600, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Pangong Sunrise, Chang La & Thiksey Gompa',
        morning: [
          { title: 'Golden Sunrise by Pangong & Chang La Crossing', location: 'Chang La Pass (17,590 ft)', description: 'Capture mirror-calm lake reflections before crossing Chang La back toward Leh.', costPerPerson: 500, duration: '4 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Thiksey & Hemis Monasteries', location: 'Indus Valley', description: 'Admire the mini-Potala architecture of Thiksey and ancient thangkas at Hemis.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Pashmina & Apricot Shopping in Leh', location: 'Tibetan Market, Leh', description: 'Pick up sun-dried apricots, handwoven Ladakhi socks, and farewell dinner.', costPerPerson: 600, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    region: 'North',
    tagline: 'Dawn boat rides on the Ganga, ancient ghats & Banarasi flavours',
    description:
      'One of the world’s oldest continuously inhabited cities, Kashi awakens with conch shells at dawn, quiet sunrise wooden-boat glides past 84 ghats, brass-bell evening aartis, and soulful street food.',
    image:
      'https://images.unsplash.com/photo-1719324082974-3ec5982b8ccd?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Spiritual', 'Heritage', 'Food'],
    bestSeason: 'Oct – Mar',
    idealDuration: '3 Days',
    defaultDays: 3,
    startingBudget: 6200,
    gettingThere: {
      airport: 'Lal Bahadur Shastri International Airport (VNS), 24 km from ghats',
      railway: 'Varanasi Junction (BSB) or Banaras (BSBS) — Vande Bharat from Delhi',
      roadNote: 'Old city lanes near Dashashwamedh are pedestrian-only; stay near Assi or Godowlia.',
    },
    baseDailyCosts: {
      stayPerRoom: 1600,
      transportPerGroup: 900,
      foodPerPerson: 550,
      activitiesPerPerson: 650,
    },
    highlights: [
      'Subah-e-Banaras sunrise wooden boat ride across the ghats',
      'Grand evening Ganga Aarti at Dashashwamedh Ghat',
      'Kashi Vishwanath Corridor & silk-weaving lanes',
      'Buddhist heritage stupas & museum at Sarnath',
    ],
    localFood: [
      { name: 'Kachori Sabzi & Hot Jalebi', spot: 'Ram Bhandar, Thatheri Bazaar', priceRange: '₹80 – ₹150', type: 'Veg' },
      { name: 'Malaiyyo (Winter Saffron Milk Foam)', spot: 'Chowk Morning Carts (Nov–Feb)', priceRange: '₹50 – ₹90', type: 'Veg' },
      { name: 'Tamatar Chaat & Palak Patta', spot: 'Kashi Chaat Bhandar, Godowlia', priceRange: '₹90 – ₹180', type: 'Veg' },
      { name: 'Clay-Cup Blue Lassi', spot: 'Blue Lassi Shop, Kachori Gali', priceRange: '₹100 – ₹180', type: 'Veg' },
    ],
    travelTips: [
      'Book a rowboat directly at Assi Ghat at 5:30 AM for peaceful dawn views without motor noise.',
      'Prefer staying near Assi Ghat if you want calm morning walks and easier cab drop-offs.',
      'Dress modestly inside temples and carry slip-on footwear for easy removal.',
      'For authentic Banarasi sarees, visit weaver co-ops in Madanpura or Sarai Mohana rather than touts.',
    ],
    bonusSuggestions: [
      { title: 'Banarasi Silk Loom Tour', location: 'Madanpura Weavers Quarter', description: 'Watch master weavers craft intricate zari brocade on handlooms.', costPerPerson: 350, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Ramnagar Fort & Sunset View', location: 'Across the Ganga (East Bank)', description: '18th-century sandstone fort housing vintage royal cars and riverfront terraces.', costPerPerson: 300, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Classical Sitar & Tabla Baithak', location: 'Assi Ghat Heritage Home', description: 'Intimate evening Hindustani classical concert in an old courtyard.', costPerPerson: 500, duration: '1.5 hrs', defaultSlot: 'evening' },
      { title: 'Guided Old-City Street Food Trail', location: 'Chowk & Kachori Gali', description: 'Sample 6 iconic Banarasi chaats, thandai, and paan with a local food historian.', costPerPerson: 850, duration: '2.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Subah-e-Banaras, Kashi Vishwanath & Grand Aarti',
        morning: [
          { title: 'Subah-e-Banaras & Sunrise Boat Ride', location: 'Assi Ghat to Manikarnika', description: 'Watch morning classical raga at Assi before rowing past illuminated sandstone ghats.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Kashi Vishwanath Corridor & Kachori Breakfast', location: 'Vishwanath Gali', description: 'Visit the golden-spired shrine and taste crisp kachori sabzi & Blue Lassi.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Dashashwamedh Ghat Ganga Aarti', location: 'Dashashwamedh Ghat', description: 'Experience the synchronised multi-tiered fire lamps and Vedic chants from a moored boat.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Sarnath Heritage & Chaat Lanes',
        morning: [
          { title: 'Dhamek Stupa & Sarnath Archaeological Museum', location: 'Sarnath (10 km)', description: 'Walk the deer park where Buddha delivered his first sermon and view the Ashoka Lion Capital.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Banarasi Handloom Workshop & BHU Campus', location: 'BHU & Madanpura', description: 'Visit the peaceful Bharat Kala Bhavan museum and New Vishwanath Temple.', costPerPerson: 300, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Tamatar Chaat & Assi Ghat Walk', location: 'Godowlia & Assi', description: 'Tuck into tangy clay-bowl tamatar chaat followed by Banarasi meetha paan.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Ramnagar Fort & Riverside Reflection',
        morning: [
          { title: 'Tulsi Manas Mandir & Sankat Mochan Temple', location: 'Lanka', description: 'Peaceful marble temple walls inscribed with Tulsidas’s Ramcharitmanas.', costPerPerson: 150, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Ramnagar Fort & River Crossing', location: 'Ramnagar', description: 'Tour the sandstone palace museum and enjoy quiet views of Kashi’s skyline.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Twilight Ghat Stroll & Malai Lassi', location: 'Chet Singh Ghat', description: 'Watch evening diyas drift along the quieter southern ghats before departure.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Old Lanes Architecture & Music Tradition',
        morning: [
          { title: 'Heritage Walk Through Old Kashi', location: 'Bengali Tola', description: 'Discover hidden haveli courtyards, akharas, and centuries-old carved doors.', costPerPerson: 500, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Banaras Hindu University Art Walk', location: 'BHU', description: 'Explore expansive tree-lined avenues and rare miniature paintings.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Classical Music Baithak', location: 'Assi Ghat', description: 'Listen to Benares Gharana tabla and sitar compositions.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Slow Riverfront & Culinary Morning',
        morning: [
          { title: 'Dawn Chai & Boat Sketching', location: 'Panchganga Ghat', description: 'Quiet morning tea in kulhads watching river life awaken.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Food' },
        ],
        afternoon: [
          { title: 'Chauk Market Spice & Attar Trail', location: 'Chowk', description: 'Browse traditional attar perfumeries and brassware artisans.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Farewell Sunset at Chet Singh Ghat', location: 'Chet Singh Ghat', description: 'Reflect by the river steps with warm kesar milk.', costPerPerson: 250, duration: '1.5 hrs', vibeTag: 'Spiritual' },
        ],
      },
    ],
  },

  // ======================== WEST (3) ========================
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    region: 'West',
    tagline: 'Terracotta palaces, hilltop forts & royal Rajasthani feasts',
    description:
      'Rajasthan’s vibrant Pink City weaves together honeycomb sandstone facades at Hawa Mahal, sweeping ramparts at Amber Fort, astronomical wonders at Jantar Mantar, and legendary kachori & dal baati.',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Heritage', 'Food'],
    bestSeason: 'Oct – Mar',
    idealDuration: '3–4 Days',
    defaultDays: 4,
    startingBudget: 8200,
    gettingThere: {
      airport: 'Jaipur International Airport (JAI), 12 km from City Centre',
      railway: 'Jaipur Junction (JP) — Shatabdi & Vande Bharat from Delhi (4.5 hrs)',
      roadNote: 'Smooth 4-hour drive from Delhi NCR via the NE4 Delhi–Mumbai Expressway.',
    },
    baseDailyCosts: {
      stayPerRoom: 2100,
      transportPerGroup: 1300,
      foodPerPerson: 700,
      activitiesPerPerson: 850,
    },
    highlights: [
      'Sunrise ramparts & Sheesh Mahal at Amber Fort',
      'Iconic Hawa Mahal facade & City Palace courtyards',
      'Golden-hour Jaipur panorama from Nahargarh Fort',
      'Block-printing workshops in Bagru / Sanganer & Johari Bazaar',
    ],
    localFood: [
      { name: 'Pyaaz Kachori & Mawa Kachori', spot: 'Rawat Mishthan Bhandar, Station Rd', priceRange: '₹60 – ₹160', type: 'Veg' },
      { name: 'Dal Baati Churma Thali', spot: 'Chokhi Dhani / Spice Court', priceRange: '₹450 – ₹950', type: 'Veg' },
      { name: 'Earthen-Pot Kulhad Lassi', spot: 'Lassiwala, MI Road (Shop 312)', priceRange: '₹70 – ₹120', type: 'Veg' },
      { name: 'Laal Maas & Tandoori Kebabs', spot: 'Handi Restaurant, MI Road', priceRange: '₹650 – ₹1,100', type: 'Non-Veg' },
    ],
    travelTips: [
      'Buy the Rajasthan Tourism Composite Ticket (valid 2 days) to cover Amber, Nahargarh, Hawa Mahal & Jantar Mantar.',
      'Photograph Hawa Mahal at 7:30 AM from the rooftop cafes across the street before traffic builds.',
      'Bargain politely at Bapu & Johari Bazaar—start around 60% for mojris, quilts, and lac bangles.',
      'Stay in C-Scheme or Bani Park for leafy heritage havelis with easy Uber/auto access.',
    ],
    bonusSuggestions: [
      { title: 'Hand Block-Printing Workshop', location: 'Sanganer / Anokhi Museum', description: 'Carve and stamp your own organic indigo cotton scarf with local chhipa artisans.', costPerPerson: 850, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Hot Air Balloon Sunrise Over Forts', location: 'Amber Valley', description: 'Drift peacefully above stepwells, Aravalli ridges, and Amer palaces at dawn.', costPerPerson: 9500, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Old City Food & Heritage Walk', location: 'Tripolia & Johari Bazaar', description: 'Guided morning tasting tour of kulfi, samosas, and hidden havelis.', costPerPerson: 750, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Raj Mandir Classic Bollywood Show', location: 'Panch Batti, MI Road', description: 'Catch an evening movie inside Jaipur’s pastel-pink art-deco theatre.', costPerPerson: 400, duration: '3 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Walled City Palaces & Pink Bazaars',
        morning: [
          { title: 'Hawa Mahal Rooftop View & Jantar Mantar', location: 'Badi Chaupar', description: 'Catch morning sun on the 953 jharokha windows, then explore the 18th-century stone observatory.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'City Palace & Mubarak Mahal Courtyards', location: 'Jaleb Chowk', description: 'Admire the Pitam Niwas Chowk peacock gates, royal textiles, and silver urns.', costPerPerson: 700, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Johari Bazaar, MI Road Lassi & Bapu Bazaar', location: 'Old Pink City', description: 'Shop Jaipuri razai quilts and mojris, ending with kulhad lassi and pyaaz kachori.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Amber Hilltop Forts & Stepwells',
        morning: [
          { title: 'Amber Fort & Sheesh Mahal', location: 'Amer (11 km)', description: 'Tour the grand hilltop fort, mirror-mosaic hall, and serene Maota Lake views.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Panna Meena Ka Kund & Jal Mahal', location: 'Amer Road', description: 'Photograph the symmetrical 16th-century stepwell and the floating Water Palace.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Sunset Panorama at Nahargarh Fort', location: 'Aravalli Ridge', description: 'Watch the Pink City light up from Padao terrace above the fort ramparts.', costPerPerson: 550, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Patrika Gate, Crafts & Royal Dining',
        morning: [
          { title: 'Patrika Gate & Albert Hall Museum', location: 'Jawahar Circle & Ram Niwas', description: 'Walk beneath hand-painted Rajasthani archways and view Indo-Saracenic galleries.', costPerPerson: 300, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Anokhi Museum of Hand Printing', location: 'Amer Village', description: 'Discover centuries-old wooden block prints inside a restored haveli.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Traditional Dal Baati Churma Feast', location: 'Chokhi Dhani / Spice Court', description: 'Enjoy folk puppet shows, kalbeliya dance, and slow-roasted baati drowned in ghee.', costPerPerson: 950, duration: '3 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Jaigarh Cannon, Birla Mandir & Departure',
        morning: [
          { title: 'Jaigarh Fort & Jaivana Cannon', location: 'Eagle Hill', description: 'Walk the underground passage connecting Amber and see the world’s largest wheeled cannon.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Gatore Ki Chhatriyan & C-Scheme Cafes', location: 'Gatore & C-Scheme', description: 'Quiet carved marble royal cenotaphs followed by specialty coffee & brunch.', costPerPerson: 550, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'White Marble Birla Mandir & Train/Flight', location: 'Moti Dungri', description: 'Peaceful twilight visit to the glowing marble temple before heading home.', costPerPerson: 150, duration: '1.5 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Galtaji Monkey Temple & Artisanal Jaipur',
        morning: [
          { title: 'Galtaji Sun Temple Gorge', location: 'Galta Hills', description: 'Explore sacred natural spring kunds tucked inside an Aravalli mountain cleft.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Blue Pottery Studio Visit', location: 'Civil Lines', description: 'See quartz-clay turquoise pottery hand-painted and kiln-fired.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Rooftop Dinner Overlooking City Lights', location: 'MI Road', description: 'Savour ker sangri and bajra roti under starlit skies.', costPerPerson: 750, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'udaipur',
    name: 'Udaipur',
    state: 'Rajasthan',
    region: 'West',
    tagline: 'Shimmering marble lakes, candlelit ghats & Aravalli sunsets',
    description:
      'Known as the City of Lakes, Udaipur slows time with boat rides across Lake Pichola, sprawling lakeside courtyards at City Palace, romantic rooftop dining, and Aravalli Monsoon Palace vistas.',
    image:
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Heritage', 'Food', 'Mountains'],
    bestSeason: 'Sep – Mar',
    idealDuration: '3–4 Days',
    defaultDays: 3,
    startingBudget: 9500,
    gettingThere: {
      airport: 'Maharana Pratap Airport (UDR), 22 km east of Old City',
      railway: 'Udaipur City (UDZ) — Mewar Express & Vande Bharat connections',
      roadNote: 'Well connected via NH48 from Ahmedabad (4.5 hrs) and Jaipur (6 hrs).',
    },
    baseDailyCosts: {
      stayPerRoom: 2500,
      transportPerGroup: 1200,
      foodPerPerson: 750,
      activitiesPerPerson: 950,
    },
    highlights: [
      'Sunset boat cruise on Lake Pichola past Jag Mandir',
      'Grand City Palace Museum & Crystal Gallery',
      'Dharohar folk dance at Bagore Ki Haveli',
      'Badi Lake (Bahubali Hills) & Sajjangarh Monsoon Palace',
    ],
    localFood: [
      { name: 'Dal Baati & Ker Sangri', spot: 'Natraj Dining Hall / Millets of Mewar', priceRange: '₹320 – ₹580', type: 'Veg' },
      { name: 'Mirchi Vada & Poha', spot: 'JMB & Chetak Circle stalls', priceRange: '₹50 – ₹110', type: 'Veg' },
      { name: 'Lakeview Mewari Thali', spot: 'Ambrai Restaurant, Amet Haveli', priceRange: '₹850 – ₹1,400', type: 'Veg / Non-Veg' },
      { name: 'Saffron Kulhad Coffee & Malpua', spot: 'Jheel’s Ginger Coffee Bar, Gangaur Ghat', priceRange: '₹180 – ₹360', type: 'Veg' },
    ],
    travelTips: [
      'Stay near Lal Ghat, Gangaur Ghat, or Ambamata for walkable lakefront mornings.',
      'Reach Bagore Ki Haveli by 6:15 PM to get seats for the popular 7:00 PM Dharohar folk show.',
      'Old city lanes are narrow; hire e-rickshaws instead of large SUVs inside Lal Ghat.',
      'Morning light at Bahubali Hills (Badi Lake) is crispest between 6:30 AM and 8:30 AM.',
    ],
    bonusSuggestions: [
      { title: 'Bahubali Hills & Badi Lake Hike', location: 'Badi Village', description: 'Short 15-minute uphill scramble to dramatic twin-bay views over Badi Lake.', costPerPerson: 250, duration: '2 hrs', defaultSlot: 'morning' },
      { title: 'Kumbhalgarh Fort Day Excursion', location: 'Kumbhalgarh (85 km)', description: 'Walk along the world’s second-longest continuous wall amid Aravalli hills.', costPerPerson: 1100, duration: '5 hrs', defaultSlot: 'afternoon' },
      { title: 'Mewari Miniature Painting Class', location: 'Hathi Pol', description: 'Learn fine squirrel-hair brushwork on handmade paper from a master artist.', costPerPerson: 700, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Lake Pichola Candlelit Rooftop Dinner', location: 'Hanuman Ghat', description: 'Dine across the water from the illuminated City Palace facade.', costPerPerson: 1100, duration: '2 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'City Palace, Lake Pichola & Bagore Ki Haveli',
        morning: [
          { title: 'City Palace Museum & Jagdish Temple', location: 'Lal Ghat', description: 'Explore Mewar’s finest marble balconies, Zenana Mahal, and 1651 carved temple.', costPerPerson: 600, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Saheliyon Ki Bari & Fateh Sagar Promenade', location: 'Fateh Sagar', description: 'Stroll lotus-fountain gardens and sip cold kulhad coffee beside the lake.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Sunset Boat Cruise & Bagore Ki Haveli Dance', location: 'Lake Pichola & Gangaur Ghat', description: 'Sail past Lake Palace before watching vibrant Bhavai & Ghoomar folk dances.', costPerPerson: 750, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Bahubali Hills, Bazaars & Sajjangarh',
        morning: [
          { title: 'Bahubali Hills Sunrise & Badi Lake', location: 'Badi Village', description: 'Quiet Aravalli hills viewpoint overlooking glassy emerald reservoir waters.', costPerPerson: 300, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Hathi Pol Bazaar & Millets of Mewar Lunch', location: 'Old City', description: 'Browse miniature paintings, leather journals, and healthy Rajasthani cuisine.', costPerPerson: 550, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Monsoon Palace (Sajjangarh) Sunset', location: 'Bansdara Peak', description: 'Watch sunset paint all seven lakes of Udaipur gold from the hilltop palace.', costPerPerson: 600, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Karni Mata Ropeway & Ambrai Ghat Farewell',
        morning: [
          { title: 'Dudh Talai & Karni Mata Ropeway', location: 'Machla Magra', description: 'Aerial cable-car ride offering bird’s-eye views of Pichola and Aravalli ridges.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Shilpgram Crafts Village', location: 'Havala', description: 'Open-air rural arts village showcasing terracotta, weaving, and folk music.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Ambrai Ghat Twilight & Farewell Dinner', location: 'Amet Haveli Waterfront', description: 'Unwind by the water with gatte ki sabzi and shimmering palace reflections.', costPerPerson: 950, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Eklingji & Ranakpur Temple Trail',
        morning: [
          { title: 'Eklingji & Nagda Ancient Temples', location: 'Kailashpuri (22 km)', description: '108 intricate shrines and thousand-year-old Sahastra Bahu carvings.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Vintage Car Museum & Gulab Bagh', location: 'Sajjan Niwas', description: 'Inspect royal Rolls-Royces from the 1930s and shaded rose gardens.', costPerPerson: 500, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Gangaur Ghat Lantern Walk', location: 'Gangaur Ghat', description: 'Peaceful final evening sketching or photographing illuminated ghats.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Kumbhalgarh Fort Day Out',
        morning: [
          { title: 'Drive Through Aravalli Forests to Kumbhalgarh', location: 'Rajsamand', description: 'Scenic countryside drive past traditional Persian waterwheels.', costPerPerson: 600, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Walk the Great Wall of Kumbhalgarh', location: 'Kumbhalgarh Fort', description: 'Explore Badal Mahal and sweeping 36 km fortress ramparts.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Return & Udaipur Dessert Trail', location: 'Surajpole', description: 'End with hot kesar rabri malpua in the old town.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    region: 'West',
    tagline: 'Golden palm beaches, Latin quarters & laid-back coastal susegad',
    description:
      'Far beyond beach shacks, Goa pairs Portuguese-era terracotta homes in Fontainhas and quiet southern coves like Palolem with spicy vindaloo, spice plantations, and golden Arabian Sea sunsets.',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Beaches', 'Food', 'Adventure'],
    bestSeason: 'Nov – Mar',
    idealDuration: '4 Days',
    defaultDays: 4,
    startingBudget: 10200,
    gettingThere: {
      airport: 'Mopa Manohar Intl (GOX, North) or Dabolim (GOI, Central/South)',
      railway: 'Madgaon (MAO) for South Goa / Thivim (THVM) for North Goa',
      roadNote: 'Pre-paid GoaMiles app or rented scooters/cars work best; local taxis do not use meters.',
    },
    baseDailyCosts: {
      stayPerRoom: 2400,
      transportPerGroup: 1300,
      foodPerPerson: 850,
      activitiesPerPerson: 900,
    },
    highlights: [
      'Pastel-painted Portuguese lanes of Fontainhas, Panjim',
      'Crescent beaches & kayaking in Palolem & Agonda',
      'Chapora Fort & Vagator cliffside sunset',
      'Old Goa UNESCO basilicas & tropical spice farm tour',
    ],
    localFood: [
      { name: 'Goan Fish Curry Rice & Rava Fry', spot: 'Ritz Classic, Panjim / Souza Lobo', priceRange: '₹320 – ₹620', type: 'Non-Veg' },
      { name: 'Poi Bread & Ros Omelette', spot: 'Evening Carts, Mapusa & Panjim', priceRange: '₹70 – ₹140', type: 'Veg / Non-Veg' },
      { name: 'Pork Vindaloo & Bebinca', spot: 'Mum’s Kitchen, Miramar', priceRange: '₹550 – ₹950', type: 'Non-Veg' },
      { name: 'Mushroom Xacuti & Kokum Cooler', spot: 'Artjuna Garden Cafe, Anjuna', priceRange: '₹350 – ₹650', type: 'Veg' },
    ],
    travelTips: [
      'Split your stay: 2 nights in North Goa (Assagao/Anjuna) for cafes + 2 nights in South Goa (Palolem/Agonda) for tranquil beaches.',
      'Download GoaMiles for regulated airport transfers instead of un-metered cab haggling.',
      'Carry a physical driving licence and wear helmets strictly when renting two-wheelers.',
      'Visit Dudhsagar Falls only between October and February when jeep tracks are open.',
    ],
    bonusSuggestions: [
      { title: 'Backwater & Mangrove Kayaking', location: 'Chapora / Sal Backwaters', description: 'Paddle quietly through kingfisher-filled mangroves at golden hour.', costPerPerson: 850, duration: '2 hrs', defaultSlot: 'morning' },
      { title: 'Sahakari Spice Plantation & Lunch', location: 'Ponda', description: 'Guided walk through nutmeg, pepper, and cardamom groves with clay-pot Saraswat lunch.', costPerPerson: 700, duration: '3 hrs', defaultSlot: 'afternoon' },
      { title: 'Divar Island Heritage Ferry Ride', location: 'Ribandar Ferry', description: 'Cross the Mandovi on a car ferry to explore sleepy paddy fields and hilltop churches.', costPerPerson: 350, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Saturday Night Market Stroll', location: 'Arpora (Winter Season)', description: 'Live indie bands, designer stalls, and world street food under palm trees.', costPerPerson: 600, duration: '2.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Latin Quarters, Old Goa & Mandovi Sunset',
        morning: [
          { title: 'Fontainhas Heritage Walk & Panjim Bakeries', location: 'Fontainhas, Panjim', description: 'Wander ochre and cobalt Portuguese lanes and sample fresh poi & serradura.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Basilica of Bom Jesus & Se Cathedral', location: 'Old Goa', description: 'Step inside 16th-century UNESCO baroque architecture and quiet museum cloisters.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Miramar Sunset & Goan Thali Dinner', location: 'Panjim Waterfront', description: 'Watch fishing boats along the Mandovi before a classic fish curry & xacuti dinner.', costPerPerson: 750, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'North Goa: Assagao Cafes, Aguada & Vagator',
        morning: [
          { title: 'Fort Aguada & Sinquerim Coastline', location: 'Candolim', description: 'Explore the 1612 sea-facing laterite fort and 19th-century lighthouse.', costPerPerson: 300, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Assagao Villa Boutiques & Garden Brunch', location: 'Assagao', description: 'Browse indie design studios tucked inside restored Indo-Portuguese villas.', costPerPerson: 850, duration: '3 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Chapora Fort & Vagator Beach Sunset', location: 'Vagator', description: 'Climb the red-laterite cliff walls for sweeping Arabian Sea sunset views.', costPerPerson: 550, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'South Goa Escape: Cabo de Rama & Palolem',
        morning: [
          { title: 'Scenic Drive South & Spice Farm Stop', location: 'Ponda en route South', description: 'Walk shaded cinnamon and vanilla trails with a traditional Saraswat lunch.', costPerPerson: 700, duration: '3 hrs', vibeTag: 'Food' },
        ],
        afternoon: [
          { title: 'Cabo de Rama Cliff & Cola Lagoon', location: 'Canacona', description: 'Discover dramatic coastal cliffs and a freshwater lagoon meeting the sea.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Beaches' },
        ],
        evening: [
          { title: 'Palolem Crescent Bay & Sea Kayaking', location: 'Palolem Beach', description: 'Paddle out across calm turquoise water before a candlelit barefoot shack dinner.', costPerPerson: 850, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Butterfly Beach Cove & Agonda Slow Morning',
        morning: [
          { title: 'Sunrise Boat to Butterfly & Honeymoon Beach', location: 'Palolem Boat Jetty', description: 'Spot playful dolphins and swim in secluded granite-framed coves.', costPerPerson: 800, duration: '2.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Agonda Beach Lounging & Coastal Lunch', location: 'Agonda', description: 'Relax under casuarina shade along one of India’s cleanest, quietest beaches.', costPerPerson: 650, duration: '3 hrs', vibeTag: 'Beaches' },
        ],
        evening: [
          { title: 'Bebinca & Airport/Station Transfer', location: 'Margao', description: 'Pick up spiced cashews and layered bebinca before heading home.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Divar Island & Chorao Bird Sanctuary',
        morning: [
          { title: 'Salim Ali Bird Sanctuary & Divar Ferry', location: 'Chorao & Divar', description: 'Spot kingfishers and mudskippers along peaceful island backwaters.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Reis Magos Fort & Verem Waterfront', location: 'Bardez', description: 'Restored 1551 hilltop fort overlooking Panjim across the river.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Ashwem Beach Twilight Walk', location: 'Ashwem', description: 'Long peaceful shoreline stroll with fresh grilled seafood or veg sizzlers.', costPerPerson: 800, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
    ],
  },

  // ======================== SOUTH (4) ========================
  {
    id: 'kerala',
    name: 'Alleppey & Munnar',
    state: 'Kerala',
    region: 'South',
    tagline: 'Emerald tea slopes, misty Shola ridges & tranquil backwater canals',
    description:
      'God’s Own Country shines brightest when you pair Munnar’s rolling misty tea estates with a serene cruise down Alleppey’s coconut-fringed canals on a traditional kettuvallam houseboat.',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Beaches', 'Mountains', 'Food'],
    bestSeason: 'Sep – Mar',
    idealDuration: '4–5 Days',
    defaultDays: 4,
    startingBudget: 10800,
    gettingThere: {
      airport: 'Cochin International Airport (COK), 108 km from Munnar / 85 km from Alleppey',
      railway: 'Alappuzha (ALLP) or Ernakulam Junction (ERS)',
      roadNote: 'Kochi -> Munnar is a winding 4-hour scenic climb; Munnar -> Alleppey takes ~4.5 hours.',
    },
    baseDailyCosts: {
      stayPerRoom: 2300,
      transportPerGroup: 1800,
      foodPerPerson: 750,
      activitiesPerPerson: 1100,
    },
    highlights: [
      'Shikara or houseboat cruise across Vembanad & Alleppey canals',
      'Sunrise above the clouds at Kolukkumalai or Top Station',
      'Eravikulam National Park & Lockhart Tea Museum',
      'Kathakali performance & authentic Sadya banana-leaf feast',
    ],
    localFood: [
      { name: 'Appam with Vegetable / Chicken Stew', spot: 'Saravana Bhavan / Fort Kochi & Munnar', priceRange: '₹180 – ₹340', type: 'Veg / Non-Veg' },
      { name: 'Karimeen Pollichathu (Pearl Spot Fish)', spot: 'Alleppey Houseboat / Cassia', priceRange: '₹450 – ₹750', type: 'Non-Veg' },
      { name: 'Traditional Kerala Sadya (20+ items)', spot: 'Sree Krishna Inn / Local Mess', priceRange: '₹280 – ₹450', type: 'Veg' },
      { name: 'Cardamom Sulaimani Tea & Banana Fritters', spot: 'Local Chayakkada Stalls', priceRange: '₹40 – ₹100', type: 'Veg' },
    ],
    travelTips: [
      'A 4-hour private shikara boat enters narrow village canals that huge houseboats cannot reach—great value!',
      'Book Eravikulam National Park tickets online early during Nilgiri Tahr season (closed Feb–Mar for calving).',
      'Pack a light sweater for Munnar mornings and mosquito repellent for backwater evenings.',
      'Buy fresh cardamom, black pepper, and filter coffee directly from Munnar spice co-ops.',
    ],
    bonusSuggestions: [
      { title: 'Kolukkumalai 4x4 Sunrise Jeep Safari', location: 'Suryanelli, Munnar', description: 'Bounce up to the world’s highest organic tea estate (7,130 ft) at dawn.', costPerPerson: 1100, duration: '4 hrs', defaultSlot: 'morning' },
      { title: 'Narrow-Canal Backwater Kayaking', location: 'Kainakary, Alleppey', description: 'Dawn paddle past toddy tappers, village bridges, and emerald paddy fields.', costPerPerson: 850, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Kathakali & Kalaripayattu Evening Show', location: 'Punarjani Village, Munnar', description: 'Watch dramatic classical dance-drama and ancient Kerala martial arts.', costPerPerson: 500, duration: '2 hrs', defaultSlot: 'evening' },
      { title: 'Marari Beach Sunset Hammock Time', location: 'Mararikulam (25 mins from Alleppey)', description: 'Quiet palm-lined sandy beach far from tourist crowds.', costPerPerson: 300, duration: '2.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Ascend to Munnar Tea Hills & Waterfalls',
        morning: [
          { title: 'Drive Kochi to Munnar via Cheeyappara Falls', location: 'Adimali Ghat Road', description: 'Pause at cascading roadside waterfalls and lush cardamom plantations.', costPerPerson: 400, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Tea Museum & Blossom Hydel Park', location: 'Nallathanni Estate', description: 'Watch orthodox tea leaves get rolled and dried with freshly brewed tastings.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Kathakali & Kalaripayattu Cultural Show', location: 'Punarjani Village', description: 'See elaborate makeup transformation and thrilling traditional swordsmanship.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Munnar Peaks, Eravikulam & Top Station',
        morning: [
          { title: 'Eravikulam National Park & Anamudi View', location: 'Rajamalai', description: 'Spot endangered Nilgiri Tahr grazing across misty shola grasslands.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Mattupetty Dam, Echo Point & Top Station', location: 'Kundala Valley', description: 'Walk the ridge straddling Kerala and Tamil Nadu above rolling green valleys.', costPerPerson: 450, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Munnar Town Spice Shopping & Appam Dinner', location: 'Old Munnar Bazaar', description: 'Stock up on Nilgiri eucalyptus oil and warm appam with coconut stew.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Descend to Alleppey Backwaters',
        morning: [
          { title: 'Scenic Drive from Hills to Backwaters', location: 'Kottayam – Alleppey', description: 'Watch landscapes shift from misty tea slopes to rubber groves and coconut canals.', costPerPerson: 400, duration: '4 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Houseboat Check-in & Vembanad Cruise', location: 'Alleppey Finishing Point', description: 'Glide past sunken paddy fields and palm islands while lunch is freshly cooked onboard.', costPerPerson: 1800, duration: '4 hrs', vibeTag: 'Beaches' },
        ],
        evening: [
          { title: 'Golden Hour on Canal Deck & Karimeen Dinner', location: 'Kuttanad Backwaters', description: 'Watch kingfishers skim the water at dusk before a spiced banana-leaf supper.', costPerPerson: 650, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Dawn Canals & Marari Beach Finale',
        morning: [
          { title: 'Morning Shikara Ride in Narrow Village Canals', location: 'Kainakary', description: 'Watch village ferries, duck herders, and lotus ponds wake up with fresh coffee.', costPerPerson: 650, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
        afternoon: [
          { title: 'Traditional Kerala Sadya Feast', location: 'Alleppey Town', description: 'Savour 20+ seasonal curries, avial, sambar, and palada payasam on banana leaf.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Marari Beach Sunset & Kochi Departure', location: 'Mararikulam', description: 'Dip your toes in warm Arabian Sea waves before heading back to Kochi.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Fort Kochi Heritage Add-On',
        morning: [
          { title: 'Chinese Fishing Nets & St. Francis Church', location: 'Fort Kochi', description: 'Stroll cobblestone colonial lanes and historic spice warehouses.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Jew Town & Paradesi Synagogue', location: 'Mattancherry', description: 'Browse antique brass shops and fragrant ginger-spice cafes.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Kashi Art Cafe & Marine Drive Sunset', location: 'Kochi', description: 'End with Malabar fish moilee and sea breeze.', costPerPerson: 600, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'coorg',
    name: 'Coorg',
    state: 'Karnataka',
    region: 'South',
    tagline: 'Mist-wrapped coffee estates, monsoon cascades & Kodava hospitality',
    description:
      'Known as the Scotland of India, Kodagu (Coorg) invites you to wake up to freshly roasted Arabica aroma inside heritage estate homestays, hike Western Ghats waterfalls, and savour bold Kodava flavours.',
    image:
      'https://images.unsplash.com/photo-1630641628490-a13d2453b2ef?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Adventure', 'Food'],
    bestSeason: 'Oct – May',
    idealDuration: '3 Days',
    defaultDays: 3,
    startingBudget: 8400,
    gettingThere: {
      airport: 'Kannur Intl (CNN, 90 km) or Bengaluru Kempegowda (BLR, 265 km)',
      railway: 'Mysuru Junction (MYS), 115 km east of Madikeri',
      roadNote: '5.5-hour scenic highway drive from Bengaluru via Mysuru–Kushalnagar.',
    },
    baseDailyCosts: {
      stayPerRoom: 2100,
      transportPerGroup: 1500,
      foodPerPerson: 650,
      activitiesPerPerson: 750,
    },
    highlights: [
      'Guided Arabica & Robusta coffee plantation estate walk',
      'Abbey Falls & misty sunset at Raja’s Seat, Madikeri',
      'Golden Temple (Namdroling Monastery) at Bylakuppe',
      'Tadiandamol peak trek or Mandalpatti 4x4 ridge drive',
    ],
    localFood: [
      { name: 'Pandi Curry & Akki Otti (Rice Flatbread)', spot: 'Coorg Cuisine, Madikeri', priceRange: '₹320 – ₹520', type: 'Non-Veg' },
      { name: 'Kadambuttu & Bamboo Shoot Curry', spot: 'Raintree Restaurant / Estate Homestays', priceRange: '₹260 – ₹440', type: 'Veg' },
      { name: 'Single-Estate Filter Coffee & Honey Cake', spot: 'Ainmane Cafe, Madikeri', priceRange: '₹150 – ₹280', type: 'Veg' },
      { name: 'Noolputtu (String Hoppers) & Koli Curry', spot: 'Taste of Coorg, Madikeri', priceRange: '₹280 – ₹450', type: 'Veg / Non-Veg' },
    ],
    travelTips: [
      'Book a real working coffee-estate homestay near Pollibetta, Suntikoppa, or Virajpet over town hotels.',
      'Reach Mandalpatti jeep stand before 7:30 AM to watch clouds roll below the Western Ghats ridges.',
      'Bring good grip walking shoes and leech socks if visiting during post-monsoon Oct–Nov.',
      'Pick up raw Coorg wildflower honey, dark chocolate, and black pepper at Ainmane Cafe.',
    ],
    bonusSuggestions: [
      { title: 'Mandalpatti 4x4 Cloud-Ridge Jeep Ride', location: 'Mandalpatti Peak', description: 'Rugged hillside jeep climb to dramatic wind-swept shola viewpoints.', costPerPerson: 850, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Dubare Elephant Camp River Visit', location: 'Kaveri Riverbank', description: 'Watch trained camp elephants bathe along shallow Kaveri rapids in the morning.', costPerPerson: 500, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Tadiandamol Peak Guided Trek', location: 'Kakkabe', description: 'Moderate 8 km round-trip hike to Kodagu’s highest summit (5,735 ft).', costPerPerson: 950, duration: '5 hrs', defaultSlot: 'morning' },
      { title: 'Kodava Cooking & Coffee Roasting Session', location: 'Estate Homestay', description: 'Learn traditional spice grinding and pan-roasting Coorg beans.', costPerPerson: 600, duration: '2 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Bylakuppe Monastery, Coffee Estates & Raja’s Seat',
        morning: [
          { title: 'Namdroling Monastery (Golden Temple)', location: 'Bylakuppe', description: 'Marvel at 40-ft gilded Buddha statues and vibrant Tibetan prayer halls en route.', costPerPerson: 200, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Coffee & Pepper Estate Guided Walk', location: 'Suntikoppa / Madikeri', description: 'Walk beneath silver-oak shade tasting Arabica blossoms, cardamom, and estate filter coffee.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Raja’s Seat Sunset & Kodava Dinner', location: 'Madikeri', description: 'Watch orange sunset mist fill the western valleys before trying akki otti & curry.', costPerPerson: 500, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Mandalpatti Ridges, Abbey Falls & Omkareshwara',
        morning: [
          { title: 'Mandalpatti Viewpoint 4x4 Excursion', location: 'Mandalpatti', description: 'Ascend misty mountain switchbacks for sweeping Pushpagiri range views.', costPerPerson: 850, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Abbey Falls & Omkareshwara Temple', location: 'Madikeri', description: 'Walk past spice vines to the roaring cascade and visit the 1820 Indo-Islamic shrine.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Estate Bonfire & Kodava Tasting Platter', location: 'Homestay', description: 'Sip spiced estate coffee beside a crackling wood fire.', costPerPerson: 550, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Talacauvery Source of Kaveri & Dubare',
        morning: [
          { title: 'Talacauvery & Bhagamandala Drive', location: 'Brahmagiri Hills', description: 'Visit the sacred origin spring of the Kaveri river perched high in cool mountain air.', costPerPerson: 400, duration: '3.5 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Dubare Riverfront & Nisargadhama Bamboo Park', location: 'Kushalnagar', description: 'Cross the hanging footbridge over the Kaveri and stroll dense bamboo groves.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Ainmane Coffee Tasting & Departure', location: 'Madikeri', description: 'Grab roasted Peaberry coffee and Coorg honey before heading back.', costPerPerson: 350, duration: '1.5 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Tadiandamol Peak & Nalknad Palace',
        morning: [
          { title: 'Tadiandamol Summit Hike', location: 'Kakkabe', description: 'Trek through shola forest glades to Kodagu’s highest panorama.', costPerPerson: 900, duration: '4.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Nalknad Palace & Chelavara Falls', location: 'Yavakapadi', description: 'Visit the 1792 royal hunting lodge and peaceful hidden waterfall.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Slow Estate Evening', location: 'Virajpet', description: 'Listen to crickets and rain-trees over warm bamboo shoot curry.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Iruppu Falls & Nagarhole Edge',
        morning: [
          { title: 'Iruppu Waterfall Forest Trail', location: 'South Coorg', description: 'Walk across wooden bridges to misty Brahmagiri foothills cascades.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Traditional Coorg Lunch & Bamboo Crafts', location: 'Gonikoppal', description: 'Stop at a family-run kitchen for kadambuttu and spiced chutney.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Twilight Drive Out Through Mysuru', location: 'Hunsur Road', description: 'Scenic return along tree-lined avenues.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
    ],
  },

  {
    id: 'hampi',
    name: 'Hampi',
    state: 'Karnataka',
    region: 'South',
    tagline: 'Surreal granite boulder valleys, Vijayanagara ruins & coracle rides',
    description:
      'A UNESCO World Heritage wonderland where golden granite boulders balance like giant sculptures above 14th-century Vijayanagara temples, banana plantations, and the winding Tungabhadra river.',
    image:
      'https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Heritage', 'Adventure'],
    bestSeason: 'Oct – Feb',
    idealDuration: '3 Days',
    defaultDays: 3,
    startingBudget: 6800,
    gettingThere: {
      airport: 'Jindal Vijayanagar Airport, Toranagallu (VDY, 35 km) or Hubballi (HBX)',
      railway: 'Hosapete Junction (HPT), just 13 km from Hampi Bazaar',
      roadNote: 'Overnight sleeper buses and trains run comfortably from Bengaluru (6–7 hrs) & Hyderabad.',
    },
    baseDailyCosts: {
      stayPerRoom: 1600,
      transportPerGroup: 1100,
      foodPerPerson: 550,
      activitiesPerPerson: 700,
    },
    highlights: [
      'Iconic Stone Chariot & musical pillars at Vittala Temple',
      'Sunrise atop Matanga Hill & Hemakuta granite ridge',
      'Sanapur Lake coracle boat ride & bouldering trails',
      'Lotus Mahal, Elephant Stables & Royal Enclosure',
    ],
    localFood: [
      { name: 'Banana-Leaf South Indian Thali', spot: 'Mango Tree Restaurant, Hampi', priceRange: '₹220 – ₹360', type: 'Veg' },
      { name: 'Wood-Fired Pizza & Lemon Nana', spot: 'Laughing Buddha Cafe, Sanapur', priceRange: '₹300 – ₹480', type: 'Veg' },
      { name: 'Jowar Roti & Ennegayi (Stuffed Brinjal)', spot: 'Local Hosapete / Kamalapura Mess', priceRange: '₹140 – ₹250', type: 'Veg' },
      { name: 'Crisp Masala Dosa & Filter Kaapi', spot: 'Hampi Bazaar Morning Stalls', priceRange: '₹80 – ₹140', type: 'Veg' },
    ],
    travelTips: [
      'Rent a bicycle or e-scooter, or hire a friendly full-day tuk-tuk (₹1,200–₹1,500) to cover both temple zones.',
      'Start sightseeing at 6:00 AM and rest between 12:30 PM and 3:30 PM—granite boulders radiate heat.',
      'Wear socks inside temple stone courtyards; the granite floors get scorching by late morning.',
      'Carry a headlamp or phone torch when hiking Matanga Hill for sunrise or descending after sunset.',
    ],
    bonusSuggestions: [
      { title: 'Sanapur Lake Coracle Ride', location: 'Sanapur Reservoir', description: 'Spin across calm boulder-rimmed waters in traditional round bamboo boats.', costPerPerson: 450, duration: '1.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Beginner Bouldering Session', location: 'Rishimukh / Virupapur', description: 'Try supervised crash-pad bouldering on world-famous Hampi granite.', costPerPerson: 1200, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Anjanadri Hill Sunset Climb', location: 'Anegundi', description: 'Climb 575 whitewashed steps for 360-degree views of rice paddies and boulders.', costPerPerson: 250, duration: '2 hrs', defaultSlot: 'evening' },
      { title: 'Anegundi Village Heritage Walk', location: 'North Bank', description: 'Older than Hampi itself—explore Chintamani temple and banana-fibre craft co-ops.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'morning' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Sacred Centre: Virupaksha, Hemakuta & Vittala',
        morning: [
          { title: 'Virupaksha Temple & Hemakuta Hill', location: 'Hampi Bazaar', description: 'Walk beneath the towering 9-storey gopuram and explore serene monolithic shrines.', costPerPerson: 250, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Vittala Temple & The Stone Chariot', location: 'Vittala Complex', description: 'Ride the battery buggy to marvel at the iconic Stone Chariot and 56 musical pillars.', costPerPerson: 500, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Matanga Hill Golden Sunset', location: 'Matanga Ridge', description: 'Short rocky scramble to Hampi’s highest vantage point over the Tungabhadra.', costPerPerson: 150, duration: '2 hrs', vibeTag: 'Adventure' },
        ],
      },
      {
        dayTitle: 'Royal Enclosure, Lotus Mahal & Hippie Island',
        morning: [
          { title: 'Lotus Mahal, Elephant Stables & Queen’s Bath', location: 'Royal Centre', description: 'Tour Indo-Islamic arches, stepped Pushkarani tanks, and massive stone carvings.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Cross to Sanapur & Coracle Boat Ride', location: 'Sanapur Lake', description: 'Cross the river toward Anegundi rice paddies and float in a round bamboo coracle.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Anjanadri Hill Twilight & Riverside Dinner', location: 'Anegundi', description: 'Climb for sunset panoramas across emerald paddy terraces and boulder hills.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Adventure' },
        ],
      },
      {
        dayTitle: 'Tungabhadra Sunrise, Museum & Departure',
        morning: [
          { title: 'Dawn Walk at Kodandarama & Achyutaraya', location: 'Courtesan Street Trail', description: 'Walk the tranquil riverside path flanked by colonnaded ruins at first light.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'ASI Archaeological Museum & Mango Tree Lunch', location: 'Kamalapura', description: 'See intricate Vijayanagara sculptures and a scale map of the entire empire.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Malyavanta Raghunatha Hill & Hosapete Train', location: 'Malyavanta Ridge', description: 'Catch one last calm boulder-top sunset before boarding your night train/bus.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Anegundi Crafts & Bouldering Day',
        morning: [
          { title: 'Morning Granite Bouldering Intro', location: 'Hampi Boulders', description: 'Learn footwork and spotting on golden granite slabs with local climbers.', costPerPerson: 1100, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Kishkinda Banana-Fibre Craft Co-op', location: 'Anegundi', description: 'Watch village artisans weave bags and mats from dried banana bark.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Tungabhadra Dam Garden Twilight', location: 'Hosapete', description: 'Relax by expansive reservoir views and local North Karnataka snacks.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Badami & Pattadakal Heritage Extension',
        morning: [
          { title: 'Drive to Badami Cave Temples', location: 'Badami (140 km)', description: 'Explore 6th-century Chalukya rock-cut sandstone caves above Agastya Lake.', costPerPerson: 550, duration: '4 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Pattadakal UNESCO Temple Group', location: 'Pattadakal', description: 'Admire seamless fusion of Dravidian and Nagara temple architecture.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Return to Hosapete for Jolada Rotti Dinner', location: 'Hosapete', description: 'End with crispy jowar bhakri, spicy chutney podi, and buttermilk.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'andaman',
    name: 'Havelock & Port Blair',
    state: 'Andaman & Nicobar',
    region: 'South',
    tagline: 'White coral sands, turquoise lagoons & bioluminescent reefs',
    description:
      'Far out in the Bay of Bengal, Swaraj Dweep (Havelock) and Shaheed Dweep (Neil) pair Asia’s top-ranked Radhanagar Beach with vibrant coral snorkeling, mangrove kayaking, and Cellular Jail history.',
    image:
      'https://images.unsplash.com/photo-1599325601183-042bed55081c?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Beaches', 'Adventure'],
    bestSeason: 'Nov – May',
    idealDuration: '5 Days',
    defaultDays: 5,
    startingBudget: 18500,
    gettingThere: {
      airport: 'Veer Savarkar International Airport, Port Blair (IXZ) — direct flights from Chennai, Kolkata, Delhi, Bengaluru',
      railway: 'None (Island territory; inter-island Makruzz / Nautika catamarans connect Havelock & Neil)',
      roadNote: 'Book private high-speed ferry tickets (Makruzz / Nautika) at least 2 weeks in advance.',
    },
    baseDailyCosts: {
      stayPerRoom: 2800,
      transportPerGroup: 1800,
      foodPerPerson: 900,
      activitiesPerPerson: 1600,
    },
    highlights: [
      'Sunset along powdery white sands of Radhanagar Beach (Beach No. 7)',
      'Coral reef snorkeling & scuba diving at Elephant Beach & Nemo Reef',
      'Natural coral bridge & lagoon swim at Neil Island (Shaheed Dweep)',
      'Sound & Light history show at Port Blair’s Cellular Jail',
    ],
    localFood: [
      { name: 'Grilled Red Snapper & Garlic Butter Lobster', spot: 'Full Moon Cafe, Havelock', priceRange: '₹650 – ₹1,400', type: 'Non-Veg' },
      { name: 'Coconut Prawn Curry & Steamed Rice', spot: 'Something Different, Beach No. 2', priceRange: '₹480 – ₹780', type: 'Non-Veg' },
      { name: 'Fresh Tropical Smoothie Bowls & Espresso', spot: 'Anju Coco Resto, Havelock', priceRange: '₹280 – ₹480', type: 'Veg' },
      { name: 'Wood-Fired Veggie Pizza & Tender Coconut', spot: 'Bonova Cafe, Govind Nagar', priceRange: '₹350 – ₹580', type: 'Veg' },
    ],
    travelTips: [
      'Mobile data is patchy on Havelock and Neil—download offline Google Maps and keep printed ferry passes.',
      'Reef-safe sunscreen and a dry-bag keep corals protected and electronics dry on speedboats.',
      'Always keep your final night in Port Blair before your return flight in case rough seas delay morning ferries.',
      'Sunset happens early (~5:15 PM) because of the eastern longitude—plan beach mornings around 6:30 AM!',
    ],
    bonusSuggestions: [
      { title: 'Discover Scuba Diving (No Swim Needed)', location: 'Nemo Reef, Havelock', description: '1-on-1 PADI instructor shore dive to spot parrotfish, clownfish, and soft corals.', costPerPerson: 3500, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Night Bioluminescence Mangrove Kayak', location: 'Havelock Jetty Mangroves', description: 'Paddle under stars as glowing blue phytoplankton swirl around your oar.', costPerPerson: 2500, duration: '2 hrs', defaultSlot: 'evening' },
      { title: 'Ross Island (Netaji Subhas Bose Dweep)', location: 'Port Blair Harbour', description: 'Explore banyan-root-draped colonial ruins and free-roaming spotted deer.', costPerPerson: 650, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Chidiya Tapu Sunset & Munda Pahad Walk', location: 'Southern Port Blair', description: 'Lush coastal forest trail ending at a dramatic driftwood bay.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Port Blair Arrival, Corbyn’s Cove & Cellular Jail',
        morning: [
          { title: 'Arrival & Samudrika Marine Museum', location: 'Port Blair', description: 'Ease into island time with coral exhibits and Andaman tribal heritage.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Corbyn’s Cove Palm Beach', location: 'Port Blair Coast', description: 'Swim in calm bay waters and sip fresh green coconut by the jetty.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
        evening: [
          { title: 'Cellular Jail Tour & Sound & Light Show', location: 'Aberdeen Bazaar', description: 'Walk the historic wings of Kala Pani and experience the moving evening light show.', costPerPerson: 500, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Catamaran to Havelock & Radhanagar Sunset',
        morning: [
          { title: 'High-Speed Ferry to Swaraj Dweep (Havelock)', location: 'Haddo Jetty to Havelock', description: '90-minute scenic cruise across turquoise Andaman Sea swells.', costPerPerson: 1600, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
        afternoon: [
          { title: 'Kalapathar Beach & Rainforest Drive', location: 'Kalapathar', description: 'Admire striking black volcanic rocks set against glowing electric-blue surf.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
        evening: [
          { title: 'Radhanagar Beach Golden Sunset', location: 'Beach No. 7', description: 'Swim in gentle waves backed by towering padauk rainforest trees at sunset.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Elephant Beach Coral Reef & Scuba/Snorkel',
        morning: [
          { title: 'Elephant Beach Snorkeling / Shore Scuba', location: 'Elephant Beach / Nemo Reef', description: 'Swim over staghorn corals and rainbow reef fish in crystal-clear shallows.', costPerPerson: 2200, duration: '3.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Beachfront Seafood & Hammock Nap', location: 'Govind Nagar Beach', description: 'Slow tropical lunch of grilled red snapper or coconut curry under sea-almonds.', costPerPerson: 850, duration: '3 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Bioluminescent Mangrove Kayaking', location: 'Havelock Creek', description: 'Guided night kayak through serene starry mangroves glowing with sea sparkles.', costPerPerson: 2200, duration: '2 hrs', vibeTag: 'Adventure' },
        ],
      },
      {
        dayTitle: 'Shaheed Dweep (Neil Island) Natural Coral Bridge',
        morning: [
          { title: 'Morning Ferry to Neil Island & Bharatpur', location: 'Neil Jetty', description: 'Glass-bottom boat ride over shallow reefs at Bharatpur Beach.', costPerPerson: 1400, duration: '3 hrs', vibeTag: 'Beaches' },
        ],
        afternoon: [
          { title: 'Natural Coral Bridge (Howrah Bridge) Low-Tide Walk', location: 'Laxmanpur II', description: 'Discover starfish, sea cucumbers, and rock pools inside a giant natural coral arch.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Laxmanpur Sunset & Return Ferry to Port Blair', location: 'Laxmanpur I', description: 'Watch coral-pink skies before sailing back to Port Blair for the final night.', costPerPerson: 1300, duration: '3 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Ross Island Ruins & Departure',
        morning: [
          { title: 'Boat to Netaji Subhas Chandra Bose Island', location: 'Ross Island', description: 'Walk beneath dramatic banyan roots wrapping 19th-century bakeries and churches.', costPerPerson: 650, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Chatham Saw Mill & Sagarika Craft Emporium', location: 'Port Blair', description: 'Pick up legal shell crafts, cinnamon, and spiced Andaman tea.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Chidiya Tapu Sunset & Airport Transfer', location: 'Southern Tip', description: 'Catch final ocean-cliff views if taking an evening flight.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
    ],
  },

  // ======================== EAST (2) ========================
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    state: 'West Bengal',
    region: 'East',
    tagline: 'Kanchenjunga dawn, heritage toy trains & first-flush tea gardens',
    description:
      'Perched on a steep Himalayan ridge in northern Bengal, Darjeeling charms with UNESCO Darjeeling Himalayan Railway steam locomotives, Kanchenjunga sunrises, mist-laden tea estates, and iconic bakeries.',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Heritage', 'Food'],
    bestSeason: 'Mar – May & Oct – Dec',
    idealDuration: '3–4 Days',
    defaultDays: 4,
    startingBudget: 8600,
    gettingThere: {
      airport: 'Bagdogra Airport (IXB), 70 km (~3 hrs scenic uphill drive)',
      railway: 'New Jalpaiguri (NJP), 72 km away — shared Sumos & private cabs available',
      roadNote: 'Avoid monsoon landslides (Jul–Aug); Rohini Road is faster while Kurseong offers toy-train views.',
    },
    baseDailyCosts: {
      stayPerRoom: 1900,
      transportPerGroup: 1400,
      foodPerPerson: 650,
      activitiesPerPerson: 750,
    },
    highlights: [
      'UNESCO Himalayan Toy Train joyride to Batasia Loop & Ghum',
      'Sunrise over Mt. Kanchenjunga from Tiger Hill',
      'Happy Valley Tea Estate tasting & Glenary’s bakery breakfast',
      'Himalayan Mountaineering Institute & Padmaja Zoo',
    ],
    localFood: [
      { name: 'English Breakfast & Fresh Cinnamon Rolls', spot: 'Glenary’s Bakery, Nehru Road', priceRange: '₹320 – ₹580', type: 'Veg / Non-Veg' },
      { name: 'Steamed Pork/Veg Momos & Thukpa', spot: 'Kunga Restaurant, Gandhi Road', priceRange: '₹180 – ₹340', type: 'Veg / Non-Veg' },
      { name: 'Nepali Thali (Gundruk & Sel Roti)', spot: 'Sonam’s Kitchen / Local Homestays', priceRange: '₹220 – ₹380', type: 'Veg' },
      { name: 'Single-Estate First Flush Tea Tasting', spot: 'Nathmulls Tea Room, Chowrasta', priceRange: '₹180 – ₹450', type: 'Veg' },
    ],
    travelTips: [
      'Book the Darjeeling–Ghum–Darjeeling Toy Train Joyride on IRCTC 2–4 weeks ahead—steam coaches sell out fast.',
      'Leave for Tiger Hill at 4:00 AM; carry gloves, a thermos of tea, and a woollen beanie.',
      'Ask for First Flush (spring) or Muscatel Second Flush (summer) whole-leaf teas at Nathmulls or Golden Tips.',
      'Keep half a day unscheduled simply to sit on Chowrasta Mall watching clouds drift through the pines.',
    ],
    bonusSuggestions: [
      { title: 'Lamahatta Pine Forest Eco-Walk', location: 'Lamahatta (23 km)', description: 'Fluttering Buddhist prayer flags amid towering dhupi pines and mountain pond.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'morning' },
      { title: 'Singalila Sandakphu Ridge Drive Preview', location: 'Manebhanjan / Tumling', description: 'Vintage Land Rover ridge excursion with views of Everest and Kanchenjunga.', costPerPerson: 1800, duration: '5 hrs', defaultSlot: 'morning' },
      { title: 'Curated Heritage Tea Plucking & Tasting', location: 'Makaibari / Happy Valley', description: 'Walk manicured slopes with tea planters and cup 5 seasonal flushes.', costPerPerson: 550, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Takdah Orchid Centre & Tinchuley View', location: 'Takdah Hills', description: 'Colonial bungalows, hanging bridges, and quiet orange orchards.', costPerPerson: 500, duration: '3 hrs', defaultSlot: 'afternoon' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Chowrasta Mall, Glenary’s & Tea Gardens',
        morning: [
          { title: 'Ascend to Darjeeling & Glenary’s Brunch', location: 'Nehru Road & Chowrasta', description: 'Settle into heritage hill views with flaky croissants and Darjeeling brew.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        afternoon: [
          { title: 'Happy Valley Tea Estate & Factory Tour', location: 'Lebong Cart Road', description: 'Walk steep 1854 tea bushes and learn the art of orthodox rolling and oxidation.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Observatory Hill & Mall Road Stroll', location: 'Chowrasta', description: 'Circle Mahakal Temple bells and browse Tibetan woollens and rare bookshops.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Tiger Hill Sunrise, Batasia Loop & Toy Train',
        morning: [
          { title: 'Tiger Hill Kanchenjunga Dawn & Ghum Monastery', location: 'Tiger Hill (8,482 ft)', description: 'Watch pink alpenglow ignite the third-highest peak in the world, then visit Yiga Choeling.', costPerPerson: 550, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'UNESCO Toy Train Joyride & Batasia Loop', location: 'Darjeeling Station to Ghum', description: 'Chug across spiralling mountain tracks and terraced flower gardens.', costPerPerson: 1100, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Kunga Restaurant Tibetan Dinner', location: 'Gandhi Road', description: 'Warm up with hand-folded momos, spicy chili sauce, and steaming thukpa.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Mountaineering Heritage & Peace Pagoda',
        morning: [
          { title: 'HMI Mountaineering Museum & Padmaja Zoo', location: 'Jawahar Parbat', description: 'Inspect Tenzing Norgay’s 1953 Everest gear and spot elusive red pandas.', costPerPerson: 300, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Japanese Peace Pagoda & Ropeway', location: 'Jalapahar & Singamari', description: 'Glide above mist-filled tea valleys on India’s oldest passenger cable car.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Nathmulls Tea Cupping & Keventer’s Platter', location: 'Laden La Road', description: 'Pick up aromatic estate tins before watching clouds fill the valley.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Mirik Lake & Pashupati Descent',
        morning: [
          { title: 'Lamahatta Pine Forest Morning Walk', location: 'Lamahatta', description: 'Stroll quiet cedar trails lined with prayer flags before descending.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Mirik Sumendu Lake & Gopaldhara Tea Stop', location: 'Mirik Ridge', description: 'Walk the arched footbridge across Mirik’s pine-rimmed lake en route to Bagdogra.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Siliguri / Bagdogra Departure', location: 'Bagdogra / NJP', description: 'Catch evening flight or overnight train with fresh tea packs in tow.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Kalimpong Orchid Nursery Excursion',
        morning: [
          { title: 'Teesta River Viewpoint & Deolo Hill', location: 'Kalimpong (50 km)', description: 'See the emerald Teesta wind below pine hills from Deolo Park.', costPerPerson: 550, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Pine View Cactus Nursery & Zang Dhok Monastery', location: 'Kalimpong', description: 'Explore rare Himalayan orchids and Kalimpong’s famous lollipops and cheese.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Farewell Hilltop Dinner', location: 'Darjeeling', description: 'Enjoy Nepali gundruk soup and sel roti by a warm heater.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'puri-konark',
    name: 'Puri & Konark',
    state: 'Odisha',
    region: 'East',
    tagline: '13th-century stone chariots, temple traditions & Bay of Bengal waves',
    description:
      'Odisha’s golden coastal triangle unites the awe-inspiring 13th-century Sun Temple at Konark, the sacred Jagannath Dham of Puri, Raghunathpur’s artisan pattachitra village, and Asia’s largest brackish lagoon at Chilika.',
    image:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Beaches', 'Heritage', 'Spiritual'],
    bestSeason: 'Oct – Mar',
    idealDuration: '3 Days',
    defaultDays: 3,
    startingBudget: 6900,
    gettingThere: {
      airport: 'Biju Patnaik International Airport, Bhubaneswar (BBI), 60 km from Puri',
      railway: 'Puri Railway Station (PURI) — major Vande Bharat & superfast terminus',
      roadNote: 'Puri to Konark via the Marine Drive (NH316) is a gorgeous 35 km tree-and-sea highway.',
    },
    baseDailyCosts: {
      stayPerRoom: 1700,
      transportPerGroup: 1100,
      foodPerPerson: 550,
      activitiesPerPerson: 700,
    },
    highlights: [
      'UNESCO Konark Sun Temple 24 sculpted stone wheels',
      'Sri Jagannath Temple & Mahaprasad in Puri',
      'Raghurajpur Heritage Crafts Village (Pattachitra art)',
      'Irrawaddy dolphins & migratory birds at Chilika Lake',
    ],
    localFood: [
      { name: 'Ananda Bazar Temple Mahaprasad', spot: 'Jagannath Temple Complex, Puri', priceRange: '₹150 – ₹280', type: 'Veg' },
      { name: 'Chhena Poda (Caramelized Cheese Cake)', spot: 'Kakatua / Puri Grand Road Sweets', priceRange: '₹60 – ₹140', type: 'Veg' },
      { name: 'Dalma & Pakhala Bhata', spot: 'Dalma Restaurant, Puri / Bhubaneswar', priceRange: '₹220 – ₹380', type: 'Veg' },
      { name: 'Chilika Masala Crab & Prawn Curry', spot: 'Satapada / Wildgrass, Puri', priceRange: '₹420 – ₹750', type: 'Non-Veg' },
    ],
    travelTips: [
      'Hire an ASI-certified guide at Konark Sun Temple to decode the sundial wheels and celestial carvings.',
      'Remember that phones, cameras, and leather items are strictly prohibited inside Puri’s Jagannath Temple.',
      'Spend time in Raghurajpur village—every household paints traditional pattachitra palm-leaf scrolls.',
      'Golden Beach (Blue Flag zone) in Puri is spotless and ideal for dawn walks.',
    ],
    bonusSuggestions: [
      { title: 'Chilika Lake Boat Ride at Satapada', location: 'Satapada (50 km)', description: 'Spot rare Irrawaddy dolphins where the Chilika lagoon meets the Bay of Bengal.', costPerPerson: 750, duration: '3.5 hrs', defaultSlot: 'morning' },
      { title: 'Pattachitra Palm-Leaf Painting Demo', location: 'Raghurajpur Village', description: 'Watch national-award-winning families prepare stone pigments and palm manuscripts.', costPerPerson: 400, duration: '2 hrs', defaultSlot: 'afternoon' },
      { title: 'Udayagiri & Khandagiri Caves (Bhubaneswar)', location: 'Bhubaneswar', description: '2nd-century BCE Jain rock-cut caves overlooking the Temple City.', costPerPerson: 300, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Chandrabhaga Lighthouse Sunset', location: 'Konark Coast', description: 'Climb near the estuary where coastal dunes meet fishing catamarans.', costPerPerson: 150, duration: '1.5 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Jagannath Dham, Mahaprasad & Golden Beach',
        morning: [
          { title: 'Sri Jagannath Temple Darshan', location: 'Grand Road, Puri', description: 'Experience centuries-old temple rituals and taste authentic Ananda Bazar Mahaprasad.', costPerPerson: 250, duration: '3 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Raghurajpur Heritage Crafts Village', location: 'Raghurajpur (14 km)', description: 'Meet master artisans crafting vibrant pattachitra scrolls, gotipua masks, and palm art.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Blue Flag Golden Beach & Chhena Poda', location: 'Puri Marine Drive', description: 'Stroll clean wave-washed sands and savour warm smoky chhena poda.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Konark Marine Drive & Sun Temple Marvel',
        morning: [
          { title: 'Puri–Konark Marine Drive & Ramchandi Beach', location: 'Balukhand Sanctuary Coast', description: 'Drive past casuarina forests and spot spotted deer along the empty coastal stretch.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Beaches' },
        ],
        afternoon: [
          { title: 'UNESCO Konark Sun Temple Guided Tour', location: 'Konark', description: 'Decode the colossal 1250 CE stone chariot of Surya, its 24 sundial wheels, and ASI museum.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Chandrabhaga Beach Sunset & Marine Drive', location: 'Chandrabhaga', description: 'Watch coastal fishermen pull nets under golden Bay of Bengal skies.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
      {
        dayTitle: 'Chilika Dolphins & Pipli Applique',
        morning: [
          { title: 'Chilika Lagoon Boat Excursion', location: 'Satapada', description: 'Cruise Asia’s largest brackish lagoon to spot playful Irrawaddy dolphins and sea mouth.', costPerPerson: 750, duration: '3.5 hrs', vibeTag: 'Beaches' },
        ],
        afternoon: [
          { title: 'Pipli Applique Village & Dhauli Peace Pagoda', location: 'Pipli – Bhubaneswar Rd', description: 'Browse brightly stitched canopy umbrellas and visit the Kalinga-era Dhauli stupa.', costPerPerson: 350, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Bhubaneswar Lingaraj / Mukteshwar Twilight', location: 'Old Town, Bhubaneswar', description: 'Admire Kalinga stone toranas lit softly at dusk before train or flight.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Bhubaneswar Caves & Tribal Museum',
        morning: [
          { title: 'Khandagiri & Udayagiri Rock Caves', location: 'Bhubaneswar', description: 'Walk 2,200-year-old carved sandstone dwellings with sweeping city views.', costPerPerson: 250, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        afternoon: [
          { title: 'Odisha State Tribal Museum & Dalma Lunch', location: 'Unit VIII', description: 'Explore beautifully curated exhibitions of Odisha’s 62 indigenous communities.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Ekamra Haat Handloom Walk', location: 'Bhubaneswar', description: 'Pick up Sambalpuri ikat textiles and silver filigree.', costPerPerson: 350, duration: '2 hrs', vibeTag: 'Heritage' },
        ],
      },
      {
        dayTitle: 'Mangalajodi Birdwatching Extension',
        morning: [
          { title: 'Mangalajodi Wetlands Country Boat', location: 'Northern Chilika', description: 'Silent dawn pole-boat safari through reeds teeming with migratory pintails and godwits.', costPerPerson: 650, duration: '3.5 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Odisha Coastal Thali & Rest', location: 'Barkul', description: 'Fresh local lunch overlooking calm lagoon waters.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Return to Puri/Bhubaneswar', location: 'NH16', description: 'Relaxed evening wrap-up.', costPerPerson: 250, duration: '2 hrs', vibeTag: 'Beaches' },
        ],
      },
    ],
  },

  // ======================== NORTH-EAST (2) ========================
  {
    id: 'meghalaya',
    name: 'Shillong & Cherrapunji',
    state: 'Meghalaya',
    region: 'North-East',
    tagline: 'Living root bridges, glass-clear rivers & misty Khasi canyons',
    description:
      'Known as the Abode of Clouds, Meghalaya stuns travellers with double-decker living rubber-tree bridges in Nongriat, emerald crystal waters at Dawki, Asia’s cleanest village Mawlynnong, and indie rock cafés in Shillong.',
    image:
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Adventure'],
    bestSeason: 'Oct – May',
    idealDuration: '4–5 Days',
    defaultDays: 4,
    startingBudget: 11200,
    gettingThere: {
      airport: 'Lokpriya Gopinath Bordoloi Intl, Guwahati (GAU, 120 km) or Shillong Umroi (SHL)',
      railway: 'Guwahati Junction (GHY) — major rail gateway to North-East India',
      roadNote: '3-hour smooth drive up NH6 from Guwahati past shimmering Umiam Lake into Shillong.',
    },
    baseDailyCosts: {
      stayPerRoom: 2000,
      transportPerGroup: 2200,
      foodPerPerson: 700,
      activitiesPerPerson: 850,
    },
    highlights: [
      '3,500-step hike to Double-Decker Living Root Bridge in Nongriat',
      'Crystal-clear boat glide on the Umngot River at Dawki / Shnongpdeng',
      'Laitlum Canyons & Ward’s Lake in Shillong',
      'Nohkalikai Falls & Mawsmai Limestone Caves in Sohra',
    ],
    localFood: [
      { name: 'Jadoh (Spiced Khasi Red Rice) & Dohneiiong', spot: 'Trattoria / Jiva Grill, Police Bazaar', priceRange: '₹220 – ₹420', type: 'Non-Veg' },
      { name: 'Pukhlein & Hot Ginger Chai', spot: 'Khasi Tea Stalls, Sohra', priceRange: '₹60 – ₹120', type: 'Veg' },
      { name: 'Smoked Pork & Bamboo Shoot Platter', spot: 'City Hut Family Dhaba, Shillong', priceRange: '₹380 – ₹650', type: 'Non-Veg' },
      { name: 'Artisanal Khasi Coffee & Blueberry Cheesecake', spot: 'Dylan’s Cafe, Shillong', priceRange: '₹280 – ₹480', type: 'Veg' },
    ],
    travelTips: [
      'Shnongpdeng (7 km upstream from Dawki) is cleaner, quieter, and offers bamboo-rafting & cliff-jumping.',
      'Start the Double-Decker Root Bridge trek from Tyrna by 7:00 AM—expect ~3,500 stone steps each way.',
      'Remember Umngot River is crystal clear only from November to April (monsoon turns it muddy).',
      'Respect Khasi matrilineal culture and carry reusable bottles—Mawlynnong and Sohra enforce zero plastic.',
    ],
    bonusSuggestions: [
      { title: 'Rainbow Falls Extension Beyond Nongriat', location: 'Nongriat Forest', description: 'Continue 45 mins past the double-decker bridge to a sun-lit turquoise plunge pool.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Shnongpdeng Clear-Water Kayaking', location: 'Umngot River', description: 'Paddle across river water so transparent boats seem to float in mid-air.', costPerPerson: 750, duration: '2 hrs', defaultSlot: 'morning' },
      { title: 'Krang Suri Turquoise Waterfall', location: 'Jaintia Hills', description: 'Walk behind a curtain of water cascading into a bright sapphire lagoon.', costPerPerson: 550, duration: '3 hrs', defaultSlot: 'afternoon' },
      { title: 'Live Blues & Indie Jam Night', location: 'Laitumkhrah, Shillong', description: 'Experience India’s rock-music capital with homegrown Khasi bands.', costPerPerson: 600, duration: '2 hrs', defaultSlot: 'evening' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Umiam Lake, Shillong Cafes & Laitlum Canyons',
        morning: [
          { title: 'Guwahati to Shillong via Umiam Lake', location: 'Barapani Viewpoint', description: 'Pause beside pine-bordered reservoir waters before entering Scotland of the East.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Don Bosco Museum & Ward’s Lake', location: 'Mawlai & Police Bazaar', description: 'Seven floors celebrating North-East indigenous cultures, followed by lakeside paths.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Heritage' },
        ],
        evening: [
          { title: 'Laitlum Canyons Sunset & Dylan’s Cafe', location: 'Smit & Laitumkhrah', description: 'Stand at the edge of deep emerald amphitheatre valleys before local music & coffee.', costPerPerson: 550, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Mawlynnong Cleanest Village & Dawki Crystal River',
        morning: [
          { title: 'Mawlynnong Bamboo Skywalk & Riwai Root Bridge', location: 'East Khasi Hills', description: 'Walk spotless stone pathways and an accessible single-tier living root bridge.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Transparent Boating at Shnongpdeng / Dawki', location: 'Umngot River', description: 'Float over pebble riverbeds in clear emerald waters before driving up to Sohra.', costPerPerson: 850, duration: '3 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Stargazing & Mist Walk in Cherrapunji', location: 'Sohra Ridge', description: 'Settle into a cosy hillside cottage overlooking canyon cliffs.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Nongriat Double-Decker Living Root Bridge',
        morning: [
          { title: 'Tyrna to Nongriat Living Root Bridge Trek', location: 'Nongriat Village', description: 'Descend 3,500 stone steps across steel suspension bridges to the 200-year-old twin root bridge.', costPerPerson: 650, duration: '4 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Blue Lagoon Dip & Steady Ascent Back', location: 'Nongriat / Tyrna', description: 'Cool off in natural emerald forest pools before climbing back with bamboo walking sticks.', costPerPerson: 450, duration: '3.5 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Hot Khasi Rice & Pine-Wood Rest', location: 'Cherrapunji', description: 'Rest tired legs with piping hot red rice jadoh and spiced ginger tea.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Nohkalikai Falls, Caves & Return to Guwahati',
        morning: [
          { title: 'Nohkalikai Falls, Seven Sisters & Mawsmai Cave', location: 'Sohra', description: 'See India’s tallest plunge waterfall (1,115 ft) and squeeze through lit limestone caverns.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Elephant Falls & Police Bazaar Souvenirs', location: 'Shillong', description: 'Pick up Khasi black pepper, Lakadong turmeric, and orange honey en route.', costPerPerson: 400, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Highway Descent to Guwahati', location: 'Guwahati Airport / Rail', description: 'Smooth 3-hour descent for evening flights or overnight rail connections.', costPerPerson: 350, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
      },
      {
        dayTitle: 'Krang Suri Waterfall & Sacred Grove',
        morning: [
          { title: 'Mawphlang Sacred Forest Guided Walk', location: 'Mawphlang', description: 'Step into an ancient 800-year-old protected Khasi grove where nothing may be removed.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Krang Suri Falls Lagoon', location: 'Amlarem, Jaintia', description: 'Swim in electric-blue mineral waters framed by forested cliffs.', costPerPerson: 550, duration: '3.5 hrs', vibeTag: 'Adventure' },
        ],
        evening: [
          { title: 'Return to Shillong Laitumkhrah Cafes', location: 'Shillong', description: 'Celebrate with warm homemade momos and live acoustic tunes.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
    ],
  },

  {
    id: 'sikkim',
    name: 'Gangtok & North Sikkim',
    state: 'Sikkim',
    region: 'North-East',
    tagline: 'Alpine glacial lakes, rhododendron valleys & serene gompas',
    description:
      'India’s cleanest, greenest Himalayan state blends Gangtok’s pedestrian MG Marg and Rumtek Monastery with breathtaking high-altitude drives to Tsomgo Lake, Lachung, and flower-filled Yumthang Valley.',
    image:
      'https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=1200&q=80',
    vibes: ['Mountains', 'Spiritual', 'Adventure'],
    bestSeason: 'Mar – Jun & Oct – Dec',
    idealDuration: '5 Days',
    defaultDays: 5,
    startingBudget: 13800,
    gettingThere: {
      airport: 'Pakyong (PYG, 30 km) or Bagdogra Intl (IXB, 125 km / ~4.5 hrs drive)',
      railway: 'New Jalpaiguri (NJP) — follow the emerald Teesta river canyon up NH10',
      roadNote: 'Tsomgo Lake, Nathu La & North Sikkim require Protected Area Permits (arranged via local tour operator with photo + ID).',
    },
    baseDailyCosts: {
      stayPerRoom: 2100,
      transportPerGroup: 2600,
      foodPerPerson: 700,
      activitiesPerPerson: 1000,
    },
    highlights: [
      'Glacial Tsomgo Lake (Changu) & Baba Mandir pass',
      'Yumthang Valley of Flowers & Zero Point snowfields',
      'Rumtek Monastery & Namgyal Institute of Tibetology',
      'Pedestrian-only MG Marg cafes & Temi Tea Estate',
    ],
    localFood: [
      { name: 'Phagshapa, Thukpa & Chicken Momos', spot: 'Taste of Tibet, MG Marg', priceRange: '₹240 – ₹420', type: 'Veg / Non-Veg' },
      { name: 'Sikkimese Kinema & Gundruk Thali', spot: 'Nimtho Restaurant, Gangtok', priceRange: '₹350 – ₹580', type: 'Veg' },
      { name: 'Hot Cheese Momos & Wai Wai Soup', spot: 'Lachung & Tsomgo Stalls', priceRange: '₹100 – ₹180', type: 'Veg' },
      { name: 'Baker’s Cafe Cheesecake & Temi Tea', spot: 'Baker’s Cafe, MG Marg', priceRange: '₹260 – ₹440', type: 'Veg' },
    ],
    travelTips: [
      'Always carry 4 passport photos and original Voter ID/Passport for North Sikkim and Tsomgo/Nathu La permits (Aadhaar alone is often not accepted at border posts).',
      'Nathu La Pass stays closed on Mondays and Tuesdays—plan Tsomgo accordingly.',
      'Only Sikkim-registered taxis are allowed in North Sikkim (Lachung/Lachen); book a 2D/1N package from Gangtok.',
      'Pack motion-sickness bands and warm fleece layers even in May.',
    ],
    bonusSuggestions: [
      { title: 'Zero Point (Yumesamdong, 15,300 ft)', location: 'Beyond Yumthang', description: 'Drive where the civilian road ends amid year-round snow patches and glacial streams.', costPerPerson: 900, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Temi Tea Garden Estate Stop', location: 'South Sikkim', description: 'Sikkim’s only organic tea garden framed by cherry-blossom trees in November.', costPerPerson: 450, duration: '2.5 hrs', defaultSlot: 'afternoon' },
      { title: 'Pelling Skywalk & Pemayangtse', location: 'West Sikkim', description: 'Glass skywalk facing Chenrezig statue and snowy Kanchenjunga ridges.', costPerPerson: 650, duration: '3 hrs', defaultSlot: 'morning' },
      { title: 'Gangtok Ropeway & Enchey Gompa', location: 'Deorali, Gangtok', description: 'Double-cable gondola soaring over terraced hillsides and monastery prayer flags.', costPerPerson: 350, duration: '2 hrs', defaultSlot: 'afternoon' },
    ],
    itineraryDays: [
      {
        dayTitle: 'Ascend Teesta Canyon to Gangtok & MG Marg',
        morning: [
          { title: 'Drive Bagdogra / NJP Up Teesta Gorge', location: 'NH10 Teesta River', description: 'Follow bright turquoise river rapids past Sevoke Coronation Bridge into Sikkim.', costPerPerson: 400, duration: '4.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Submit Permits & Gangtok Ropeway Ride', location: 'Deorali', description: 'Hand over IDs for North Sikkim permits and ride the cable car across town.', costPerPerson: 400, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Car-Free MG Marg Walk & Tibetan Dinner', location: 'MG Marg, Gangtok', description: 'Stroll flower-lined promenade lamps before warm momos at Taste of Tibet.', costPerPerson: 500, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Tsomgo Glacial Lake & Baba Mandir',
        morning: [
          { title: 'Drive to Changu (Tsomgo) Lake (12,310 ft)', location: 'East Sikkim', description: 'Marvel at the sacred oval glacial lake framed by prayer flags and snow peaks.', costPerPerson: 950, duration: '3.5 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Baba Harbhajan Singh Mandir & Yak Ride', location: 'Old Silk Route Edge', description: 'Pay respects at the high-altitude shrine and sip piping hot masala chai.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Spiritual' },
        ],
        evening: [
          { title: 'Authentic Sikkimese Thali at Nimtho', location: 'MG Marg', description: 'Sample traditional fermented bamboo, ningro fern, and buckwheat pancakes.', costPerPerson: 550, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Waterfalls Highway to Lachung Alpine Village',
        morning: [
          { title: 'Seven Sisters & Naga Waterfalls Drive', location: 'North Sikkim Highway', description: 'Wind through misty valleys and towering cardamom forests toward Mangan.', costPerPerson: 500, duration: '4 hrs', vibeTag: 'Mountains' },
        ],
        afternoon: [
          { title: 'Bhim Nala Falls & Lachung Arrival', location: 'Lachung (8,600 ft)', description: 'Check into a timber alpine lodge beside rushing glacial streams.', costPerPerson: 450, duration: '3 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Lachung Monastery & Hearth Dinner', location: 'Lachung', description: 'Warm up with ginger soup, wood-stove warmth, and crisp starlight.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Spiritual' },
        ],
      },
      {
        dayTitle: 'Yumthang Valley of Flowers & Zero Point',
        morning: [
          { title: 'Yumthang Valley & Zero Point Snowfields', location: 'Yumesamdong (15,300 ft)', description: 'Drive past grazing yaks and alpine rhododendrons into untouched Himalayan snow.', costPerPerson: 1100, duration: '4 hrs', vibeTag: 'Adventure' },
        ],
        afternoon: [
          { title: 'Yumthang Hot Springs & Return to Gangtok', location: 'Chungthang Valley', description: 'Stop by river hot springs and descend steadily back toward Gangtok.', costPerPerson: 500, duration: '4 hrs', vibeTag: 'Mountains' },
        ],
        evening: [
          { title: 'Baker’s Cafe & Last-Minute Souvenirs', location: 'MG Marg', description: 'Relax with fresh cheesecake, Temi tea packs, and prayer-flag keepsakes.', costPerPerson: 450, duration: '2 hrs', vibeTag: 'Food' },
        ],
      },
      {
        dayTitle: 'Rumtek Monastery & Descent to Bagdogra',
        morning: [
          { title: 'Rumtek Dharma Chakra Centre & Tibetology', location: 'Rumtek & Deorali', description: 'Walk the golden roof courtyard of Sikkim’s largest Kagyu monastery.', costPerPerson: 400, duration: '3 hrs', vibeTag: 'Spiritual' },
        ],
        afternoon: [
          { title: 'Temi Tea Garden Lunch Stop (Optional Detour)', location: 'Ravangla / Rangpo', description: 'Sip organic Sikkim tea overlooking terraced mountain slopes on the way down.', costPerPerson: 450, duration: '2.5 hrs', vibeTag: 'Food' },
        ],
        evening: [
          { title: 'Bagdogra / NJP Departure', location: 'Siliguri', description: 'Arrive cleanly in time for evening trains or flights home.', costPerPerson: 300, duration: '2 hrs', vibeTag: 'Mountains' },
        ],
      },
    ],
  },
];
