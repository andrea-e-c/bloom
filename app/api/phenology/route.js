// ─────────────────────────────────────────────────────────────────
//  Bloom — /api/phenology
//  Fetches USA-NPN phenology data for a given lat/lng and returns
//  one "now" observation and one "coming soon" observation.
// ─────────────────────────────────────────────────────────────────

import { NextResponse } from 'next/server';

const NPN_BASE = 'https://www.usanpn.org/npn_portal';

// ── Phenophase interest scoring ───────────────────────────────────
// Higher = more visually interesting / narrative-worthy
const PHASE_SCORE = {
  'Open flowers': 10,
  'Flowering': 10,
  'Breaking leaf buds': 9,
  'Colored leaves': 9,
  'Falling leaves': 8,
  'Leaves': 8,
  'Initial growth': 8,
  'Larvae or caterpillars': 8,
  'Ripe fruits': 7,
  'Fruits': 7,
  'Eggs or egg masses': 7,
  'Active individuals': 6,
  'Adults': 6,
  'Pollen release': 8,
  'Emerging needles': 7,
  'Young leaves': 8,
};

// ── Prose templates ───────────────────────────────────────────────
const PLANT_PHRASES = {
  'Open flowers': (n) => `${cap(n)} are in full bloom`,
  'Flowering': (n) => `${cap(n)} have begun to flower`,
  'Breaking leaf buds': (n) => `${cap(n)} are just beginning to leaf out`,
  'Leaves': (n) => `${cap(n)} have unfurled their first leaves`,
  'Young leaves': (n) => `${cap(n)} are showing tender new leaves`,
  'Initial growth': (n) => `${cap(n)} are pushing their first new growth`,
  'Fruits': (n) => `${cap(n)} are beginning to bear fruit`,
  'Ripe fruits': (n) => `${cap(n)} fruit has ripened`,
  'Colored leaves': (n) => `${cap(n)} leaves are turning — color is coming`,
  'Falling leaves': (n) => `${cap(n)} are letting go of their leaves`,
  'Pollen release': (n) => `${cap(n)} are releasing pollen into the air`,
  'Emerging needles': (n) => `${cap(n)} are putting out fresh needles`,
};

const ANIMAL_PHRASES = {
  'Active individuals': (n) => `${cap(n)} are active and moving through the area`,
  'Adults': (n) => `${cap(n)} adults have been spotted nearby`,
  'Larvae or caterpillars': (n) => `${cap(n)} caterpillars are hatching`,
  'Eggs or egg masses': (n) => `${cap(n)} have been laying eggs`,
  'Calling': (n) => `${cap(n)} have been heard calling`,
  'Singing': (n) => `${cap(n)} song is in the air`,
  'Flying': (n) => `${cap(n)} are on the wing`,
  'Foraging': (n) => `${cap(n)} are foraging`,
};

function cap(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function scoreOf(phenophase) {
  const score = PHASE_SCORE[phenophase];
  return score == null ? 4 : score;
}

// ── Haversine distance in miles ───────────────────────────────────
function distanceMiles(lat1, lng1, lat2, lng2) {
  const R = 3959;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// ── Date helpers ──────────────────────────────────────────────────
function fmtDate(d) {
  return d.toISOString().split('T')[0];
}

function daysAgo(dateStr) {
  const then = new Date(dateStr + 'T12:00:00Z');
  const now = new Date();
  return Math.round((now - then) / 86400000);
}

// ── Bounding box ~70-mile radius ──────────────────────────────────
function bbox(lat, lng, deg = 1.1) {
  return {
    bottom_left_x1: (lng - deg).toFixed(4),
    bottom_left_y1: (lat - deg).toFixed(4),
    upper_right_x2: (lng + deg).toFixed(4),
    upper_right_y2: (lat + deg).toFixed(4),
  };
}

// ── Fetch NPN observations ────────────────────────────────────────
async function fetchObs(lat, lng, startDate, endDate) {
  const box = bbox(lat, lng);
  // Note: phenophase_status is NOT a valid NPN query param — we filter post-fetch
  const params = new URLSearchParams({
    start_date:       startDate,
    end_date:         endDate,
    bottom_left_x1:   box.bottom_left_x1,
    bottom_left_y1:   box.bottom_left_y1,
    upper_right_x2:   box.upper_right_x2,
    upper_right_y2:   box.upper_right_y2,
    limit:            '200',
  });

  const url = `${NPN_BASE}/observations/getObservations.json?${params}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      console.error(`[Bloom] NPN HTTP ${res.status} for ${url}`);
      return [];
    }

    // Read as text first so we can log the raw body on parse failures
    const text = await res.text();

    if (!text || text.trim() === '' || text.trim() === 'null') {
      console.log(`[Bloom] NPN returned empty/null (${startDate}→${endDate})`);
      return [];
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error(`[Bloom] NPN JSON parse error: ${e.message} — body: ${text.slice(0, 300)}`);
      return [];
    }

    // NPN may return an error object, a single object, or an array
    if (!Array.isArray(data)) {
      console.error(`[Bloom] NPN non-array response: ${JSON.stringify(data).slice(0, 300)}`);
      return [];
    }

    // Filter to positive observations only (phenophase_status == 1)
    const positive = data.filter(
      (obs) => obs.phenophase_status === 1 || obs.phenophase_status === '1'
    );

    console.log(
      `[Bloom] NPN: ${data.length} raw obs → ${positive.length} positive ` +
      `(${startDate}→${endDate}, lat=${lat}, lng=${lng})`
    );

    return positive;
  } catch (err) {
    console.error(`[Bloom] NPN fetch threw: ${err.message}`);
    return [];
  }
}

// ── Reverse-geocode lat/lng → city, state ─────────────────────────
async function reverseGeocode(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Bloom-phenology-app/1.0' },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const city =
      data && data.address && data.address.city ||
      data && data.address && data.address.town ||
      data && data.address && data.address.village ||
      data && data.address && data.address.county ||
      null;
    const state = data && data.address && data.address.state || null;
    return city && state ? `${city}, ${state}` : city || state || null;
  } catch (error) {
    return null;
  }
}

// ── Pick the best observation from a list ─────────────────────────
function pickBest(observations, userLat, userLng) {
  if (!observations.length) return null;

  // Deduplicate by (common_name, phenophase_description) — keep most recent
  const seen = new Map();
  for (const obs of observations) {
    const key = `${obs.common_name}|${obs.phenophase_description}`;
    if (!seen.has(key) || obs.observation_date > seen.get(key).observation_date) {
      seen.set(key, obs);
    }
  }

  const unique = Array.from(seen.values());

  // Score each
  const scored = unique.map((obs) => {
    const age = daysAgo(obs.observation_date);   // lower = better
    const dist = distanceMiles(
      userLat, userLng,
      parseFloat(obs.latitude), parseFloat(obs.longitude)
    );
    const phase = scoreOf(obs.phenophase_description);
    // Composite: interest − age penalty − distance penalty
    const score = phase - age * 0.25 - dist * 0.04;
    return { obs, score, age, dist };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0] == null ? null : scored[0];
}

// ── Build the prose card from an observation ──────────────────────
function buildCard(scored, type) {
  if (!scored) return null;
  const { obs, age, dist } = scored;
  const name = obs && obs.common_name ? obs.common_name.toLowerCase() : 'unknown species';
  const phase = obs.phenophase_description;
  const kingdom = obs && obs.kingdom ? obs.kingdom : '';

  const isPlant = kingdom === 'Plantae';
  const phraseFn = isPlant
    ? (PLANT_PHRASES[phase] ?? ((n) => `${cap(n)} — ${phase?.toLowerCase()}`))
    : (ANIMAL_PHRASES[phase] ?? ((n) => `${cap(n)} are active in the area`));

  const headline = phraseFn(name);

  const distText =
    dist <= 2 ? 'within a couple of miles' :
      dist <= 10 ? `about ${dist} miles away` :
        dist <= 30 ? `${dist} miles away` :
          `roughly ${dist} miles from you`;

  const timeText =
    type === 'upcoming'
      ? `based on last year's records`
      : age === 0 ? 'observed today'
        : age === 1 ? 'observed yesterday'
          : `observed ${age} days ago`;

  // Season sub-headline for upcoming
  const weeksOut = type === 'upcoming' ? Math.round(14 / 7) : null;

  return {
    headline,
    detail: `${distText} — ${timeText}`,
    commonName: obs.common_name,
    latinName: obs.genus && obs.species ? `${obs.genus} ${obs.species}` : null,
    phenophase: phase,
    kingdom: isPlant ? 'plant' : 'animal',
    state: obs.state,
    weeksOut,
    observationDate: obs.observation_date,
  };
}

// ── Main handler ──────────────────────────────────────────────────
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = parseFloat(searchParams.get('lat'));
  const lng = parseFloat(searchParams.get('lng'));
  const debug = searchParams.get('debug') === '1';

  if (isNaN(lat) || isNaN(lng)) {
    return NextResponse.json({ error: 'lat and lng are required' }, { status: 400 });
  }

  const now = new Date();
  const threeWeeksAgo = new Date(now - 21 * 86_400_000);

  // "Coming soon": same window, one year back, shifted +14 days forward
  const lastYearBase = new Date(now);
  lastYearBase.setFullYear(lastYearBase.getFullYear() - 1);
  const upcomingStart = new Date(lastYearBase.getTime() + 10 * 86_400_000);
  const upcomingEnd   = new Date(lastYearBase.getTime() + 40 * 86_400_000);

  console.log(
    `[Bloom] Request: lat=${lat}, lng=${lng}, ` +
    `current: ${fmtDate(threeWeeksAgo)}→${fmtDate(now)}, ` +
    `upcoming: ${fmtDate(upcomingStart)}→${fmtDate(upcomingEnd)}`
  );

  // Parallel fetches
  const [currentObs, upcomingObs, locationName] = await Promise.all([
    fetchObs(lat, lng, fmtDate(threeWeeksAgo), fmtDate(now)),
    fetchObs(lat, lng, fmtDate(upcomingStart),  fmtDate(upcomingEnd)),
    reverseGeocode(lat, lng),
  ]);

  const currentBest  = pickBest(currentObs,  lat, lng);
  const upcomingBest = pickBest(upcomingObs, lat, lng);

  const current  = buildCard(currentBest,  'current');
  const upcoming = buildCard(upcomingBest, 'upcoming');

  const season     = getSeasonFallback(lat, now);
  const dataSource = current ? 'npn' : 'seasonal';

  console.log(`[Bloom] dataSource=${dataSource}, locationName=${locationName}`);

  const payload = {
    current:      current  ?? season.current,
    upcoming:     upcoming ?? season.upcoming,
    locationName: locationName ?? 'your area',
    dataSource,
    fetchedAt:    now.toISOString(),
  };

  // ?debug=1 appends raw counts for troubleshooting
  if (debug) {
    payload._debug = {
      currentObsCount:  currentObs.length,
      upcomingObsCount: upcomingObs.length,
      currentBestFound:  !!currentBest,
      upcomingBestFound: !!upcomingBest,
      dateRangeCurrent:  `${fmtDate(threeWeeksAgo)} → ${fmtDate(now)}`,
      dateRangeUpcoming: `${fmtDate(upcomingStart)} → ${fmtDate(upcomingEnd)}`,
      bbox: bbox(lat, lng),
    };
  }

  return NextResponse.json(payload);
}

// ── Seasonal fallback (rough northern-hemisphere defaults) ─────────
function getSeasonFallback(lat, now) {
  const month = now.getMonth() + 1; // 1–12
  const isNorth = lat >= 0;

  const fallbacks = isNorth
    ? [
      // Jan
      { current: { headline: 'Witch hazel may be flowering — one of winter\'s only blooms', detail: 'A late-winter phenomenon in the eastern US', commonName: 'witch hazel', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Hamamelis virginiana', observationDate: null }, upcoming: { headline: 'Skunk cabbage will be among the first to emerge', detail: 'Look for it in wet woodland areas in early spring', commonName: 'skunk cabbage', phenophase: 'Initial growth', kingdom: 'plant', latinName: 'Symplocarpus foetidus', observationDate: null } },
      // Feb
      { current: { headline: 'Red-winged blackbirds are returning to wetlands', detail: 'One of the earliest signs of spring\'s approach', commonName: 'red-winged blackbird', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Agelaius phoeniceus', observationDate: null }, upcoming: { headline: 'Spring peepers will soon fill the night with sound', detail: 'Listen for them on the first warm nights above 50°F', commonName: 'spring peeper', phenophase: 'Calling', kingdom: 'animal', latinName: 'Pseudacris crucifer', observationDate: null } },
      // Mar
      { current: { headline: 'Red maples are among the first trees to flower', detail: 'Their tiny red blossoms appear before any leaves', commonName: 'red maple', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Acer rubrum', observationDate: null }, upcoming: { headline: 'Bloodroot will be blooming in woodland openings', detail: 'Delicate white flowers that last only a day or two', commonName: 'bloodroot', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Sanguinaria canadensis', observationDate: null } },
      // Apr
      { current: { headline: 'Eastern redbud is at peak bloom right now', detail: 'Magenta-pink flowers coat the bare branches before leaves appear', commonName: 'eastern redbud', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Cercis canadensis', observationDate: null }, upcoming: { headline: 'Monarch butterflies will begin their northward migration', detail: 'Watch for them on warm southerly winds', commonName: 'monarch butterfly', phenophase: 'Adults', kingdom: 'animal', latinName: 'Danaus plexippus', observationDate: null } },
      // May
      { current: { headline: 'Black cherry trees are in full flower', detail: 'Their drooping white blossoms attract dozens of pollinators', commonName: 'black cherry', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Prunus serotina', observationDate: null }, upcoming: { headline: 'Fireflies will begin their first flashes of the season', detail: 'Usually a few weeks after the last frost', commonName: 'firefly', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Photinus pyralis', observationDate: null } },
      // Jun
      { current: { headline: 'Milkweed is in bloom — a critical moment for monarchs', detail: 'Common milkweed flowers are both food and nursery', commonName: 'common milkweed', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Asclepias syriaca', observationDate: null }, upcoming: { headline: 'Tiger swallowtails will be nectaring on summer wildflowers', detail: 'Look for them on bergamot, Joe-pye weed, and coneflowers', commonName: 'eastern tiger swallowtail', phenophase: 'Adults', kingdom: 'animal', latinName: 'Papilio glaucus', observationDate: null } },
      // Jul
      { current: { headline: 'Black-eyed Susans are painting meadows gold', detail: 'Peak blooming season for many native wildflowers', commonName: 'black-eyed Susan', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Rudbeckia hirta', observationDate: null }, upcoming: { headline: 'Goldenrod will begin its late-summer bloom', detail: 'Despite rumors, goldenrod doesn\'t cause hay fever — ragweed does', commonName: 'goldenrod', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Solidago canadensis', observationDate: null } },
      // Aug
      { current: { headline: 'Cicadas are at the height of their summer chorus', detail: 'The loudest insects in North America, calling for mates', commonName: 'annual cicada', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Neotibicen canicularis', observationDate: null }, upcoming: { headline: 'Monarch butterflies will begin their southward migration', detail: 'They navigate thousands of miles to Mexican overwintering sites', commonName: 'monarch butterfly', phenophase: 'Adults', kingdom: 'animal', latinName: 'Danaus plexippus', observationDate: null } },
      // Sep
      { current: { headline: 'Goldenrod and asters are in their glory', detail: 'The last great banquet of the year for pollinators', commonName: 'goldenrod', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Solidago canadensis', observationDate: null }, upcoming: { headline: 'Sugar maple color change is just weeks away', detail: 'Shorter days trigger the most brilliant foliage display of the year', commonName: 'sugar maple', phenophase: 'Colored leaves', kingdom: 'plant', latinName: 'Acer saccharum', observationDate: null } },
      // Oct
      { current: { headline: 'Sugar maples are at peak autumn color', detail: 'The result of shorter days and cooler nights breaking down chlorophyll', commonName: 'sugar maple', phenophase: 'Colored leaves', kingdom: 'plant', latinName: 'Acer saccharum', observationDate: null }, upcoming: { headline: 'White-tailed deer rut will begin in earnest', detail: 'Bucks become visible and bold during breeding season', commonName: 'white-tailed deer', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Odocoileus virginianus', observationDate: null } },
      // Nov
      { current: { headline: 'Trees are completing their leaf-drop', detail: 'Energy is now stored in roots and bark for the winter ahead', commonName: 'various deciduous trees', phenophase: 'Falling leaves', kingdom: 'plant', latinName: null, observationDate: null }, upcoming: { headline: 'Dark-eyed juncos are arriving from the north', detail: 'These "snowbirds" breed in Canada and winter throughout the US', commonName: 'dark-eyed junco', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Junco hyemalis', observationDate: null } },
      // Dec
      { current: { headline: 'American holly berries are bright in the winter landscape', detail: 'Important winter food for robins, waxwings, and mockingbirds', commonName: 'American holly', phenophase: 'Ripe fruits', kingdom: 'plant', latinName: 'Ilex opaca', observationDate: null }, upcoming: { headline: 'Great horned owls will begin nesting next month', detail: 'The earliest nesters in North America, laying eggs in January', commonName: 'great horned owl', phenophase: 'Eggs or egg masses', kingdom: 'animal', latinName: 'Bubo virginianus', observationDate: null } },
    ]
    : []; // southern hemisphere fallbacks could be added here

  const entry = fallbacks[(month - 1) % 12] ?? fallbacks[3];
  return { current: entry.current, upcoming: entry.upcoming };
}
