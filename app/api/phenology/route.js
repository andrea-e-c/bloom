// ─────────────────────────────────────────────────────────────────
//  Bloom — /api/phenology
//  Fetches iNaturalist observations for a given lat/lng and returns
//  one "now" observation and one "coming soon" observation.
//  iNaturalist API is free, open, no key required.
// ─────────────────────────────────────────────────────────────────

import { NextResponse } from 'next/server';

const INAT_BASE = 'https://api.inaturalist.org/v1';

// ── Phenophase interest scoring ───────────────────────────────────
const PHASE_SCORE = {
  'Open flowers': 10,
  'Flowering': 10,
  'Flower buds': 9,
  'Breaking leaf buds': 9,
  'Colored leaves': 9,
  'Falling leaves': 8,
  'Young leaves': 8,
  'Larvae or caterpillars': 8,
  'Pollen release': 8,
  'Leaves': 7,
  'Ripe fruits': 7,
  'Fruits': 7,
  'Eggs or egg masses': 7,
  'Active individuals': 6,
  'Adults': 6,
};

// ── Prose templates ───────────────────────────────────────────────
const PLANT_PHRASES = {
  'Open flowers': (n) => `${cap(n)} are in full bloom`,
  'Flowering': (n) => `${cap(n)} have begun to flower`,
  'Flower buds': (n) => `${cap(n)} are beginning to flower`,
  'Breaking leaf buds': (n) => `${cap(n)} are just beginning to leaf out`,
  'Young leaves': (n) => `${cap(n)} are showing tender new leaves`,
  'Leaves': (n) => `${cap(n)} have unfurled their first leaves`,
  'Fruits': (n) => `${cap(n)} are beginning to bear fruit`,
  'Ripe fruits': (n) => `${cap(n)} fruit has ripened`,
  'Colored leaves': (n) => `${cap(n)} leaves are turning — color is coming`,
  'Falling leaves': (n) => `${cap(n)} are letting go of their leaves`,
  'Pollen release': (n) => `${cap(n)} are releasing pollen into the air`,
};

const ANIMAL_PHRASES = {
  'Active individuals': (n) => `${cap(n)} are active and moving through the area`,
  'Adults': (n) => `${cap(n)} adults have been spotted nearby`,
  'Larvae or caterpillars': (n) => `${cap(n)} caterpillars are on the move`,
  'Eggs or egg masses': (n) => `${cap(n)} have been laying eggs nearby`,
  'Calling': (n) => `${cap(n)} have been heard calling`,
};

function cap(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function scoreOf(phenophase) {
  return PHASE_SCORE[phenophase] == null ? 4 : PHASE_SCORE[phenophase];
}

// ── iNaturalist annotation IDs ────────────────────────────────────
// Attribute 12 = Plant Phenology
const PLANT_PHENOLOGY = {
  13: 'Flower buds',            // Budding
  14: 'Open flowers',          // Flowering
  15: 'Fruits',                // Fruiting
  // 21 = No Evidence of Flowering — we skip this
};
// Attribute 22 = Life Stage (animals)
const LIFE_STAGE = {
  23: 'Adults',
  24: 'Adults',                // Teneral adult
  25: 'Larvae or caterpillars', // Nymph
  26: 'Larvae or caterpillars', // Larva
  28: 'Larvae or caterpillars', // Pupa
  29: 'Eggs or egg masses',
};

// ── Infer phenophase from iNat observation ────────────────────────
function inferPhenophase(inatObs, now) {
  const annotations = inatObs && inatObs.annotations ? inatObs.annotations : [];
  for (const ann of annotations) {
    const attrId = ann ? ann.controlled_attribute_id : null;
    const valId = ann ? ann.controlled_value_id : null;
    if (attrId === 12 && valId !== 21) {
      const phase = PLANT_PHENOLOGY[valId];
      if (phase) return { phase, annotated: true };
    }
    if (attrId === 22) {
      const phase = LIFE_STAGE[valId];
      if (phase) return { phase, annotated: true };
    }
  }

  // No annotation — infer from season + taxon
  const month = now.getMonth() + 1;
  const iconic = inatObs && inatObs.taxon ? inatObs.taxon.iconic_taxon_name : '';
  if (iconic === 'Plantae') {
    if (month >= 3 && month <= 4) return { phase: 'Breaking leaf buds', annotated: false };
    if (month >= 5 && month <= 8) return { phase: 'Leaves', annotated: false };
    if (month >= 9 && month <= 10) return { phase: 'Colored leaves', annotated: false };
    return { phase: 'Falling leaves', annotated: false };
  }
  return { phase: 'Active individuals', annotated: false };
}

// ── Normalize iNat observation → internal format ──────────────────
function normalizeInat(inatObs, now) {
  // location is "lat,lng" string
  const [latStr, lngStr] = (inatObs && inatObs.location ? inatObs.location : '0,0').split(',');
  const taxon = inatObs && inatObs.taxon ? inatObs.taxon : {};

  // Split binomial name into genus + species
  const nameParts = (taxon && taxon.name ? taxon.name : '').split(' ');
  const genus = nameParts[0] == null ? null : nameParts[0];
  const species = nameParts[1] == null ? null : nameParts[1];
  const isPlant = taxon.iconic_taxon_name === 'Plantae' || taxon.iconic_taxon_name === 'Fungi';
  const { phase, annotated } = inferPhenophase(inatObs, now);

  return {
    common_name: taxon && taxon.preferred_common_name ? taxon.preferred_common_name : taxon && taxon.name ? taxon.name : 'unknown',
    genus,
    species,
    kingdom: isPlant ? 'Plantae' : 'Animalia',
    phenophase_description: phase,
    has_annotation: annotated,
    observation_date: inatObs && inatObs.observed_on ? inatObs.observed_on : '',
    latitude: latStr,
    longitude: lngStr,
    state: null, // not needed
  };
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
  if (!dateStr) return 99;
  const then = new Date(dateStr + 'T12:00:00Z');
  return Math.round((Date.now() - then) / 86400000);
}

// ── Fetch iNaturalist observations ────────────────────────────────
async function fetchInatObsRaw(lat, lng, startDate, endDate, extraParams) {
  const params = new URLSearchParams({
    lat,
    lng,
    radius: '100',     // km — ~60 miles
    d1: startDate,
    d2: endDate,
    quality_grade: 'research', // verified observations only
    per_page: '50',
    order_by: 'observed_on',
    order: 'desc',
    ...extraParams,
  });

  // Include these iconic taxa
  ['Plantae', 'Insecta', 'Aves', 'Amphibia', 'Mammalia', 'Reptilia']
    .forEach((t) => params.append('iconic_taxa[]', t));

  const url = `${INAT_BASE}/observations?${params}`;

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      console.error(`[Bloom] iNat HTTP ${res.status} for ${url}`);
      return [];
    }

    const data = await res.json();
    const results = data && data.results ? data.results : [];
    console.log(
      `[Bloom] iNat: ${data && data.total_results ? data.total_results : '?'} total, ` +
      `got ${results.length} obs (${startDate}→${endDate}, lat=${lat}, lng=${lng}` +
      `${extraParams && extraParams.term_id ? ', annotated' : ''})`
    );
    return results;
  } catch (err) {
    console.error(`[Bloom] iNat fetch error: ${err.message}`);
    return [];
  }
}

// Fetch both annotated and general observations, then deduplicate
async function fetchInatObs(lat, lng, startDate, endDate) {
  const [annotated, general] = await Promise.all([
    // term_id=12 filters for plant phenology annotations
    fetchInatObsRaw(lat, lng, startDate, endDate, { term_id: '12' }),
    fetchInatObsRaw(lat, lng, startDate, endDate, {}),
  ]);

  // Merge, deduplicating by observation ID
  const seen = new Set();
  const merged = [];
  for (const obs of [...annotated, ...general]) {
    if (!seen.has(obs.id)) {
      seen.add(obs.id);
      merged.push(obs);
    }
  }
  return merged;
}

// ── Reverse-geocode lat/lng → city, state ─────────────────────────
async function reverseGeocode(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Bloom-phenology-app/1.0' },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data && data.address ? data.address : {};
    const city = addr.city == null ? null : addr.town == null ? null : addr.village == null ? null : addr.county == null ? null : addr.city;
    const state = addr.state == null ? null : addr.state;
    return city && state ? `${city}, ${state}` : city == null ? state == null ? null : state : null;
  } catch (error) {
    return null;
  }
}

// ── Pick the best observation from a normalized list ──────────────
function pickBest(observations, userLat, userLng) {
  if (!observations.length) return null;

  // Deduplicate by (common_name + phenophase) — keep most recent
  const seen = new Map();
  for (const obs of observations) {
    const key = `${obs.common_name}|${obs.phenophase_description}`;
    if (!seen.has(key) || obs.observation_date > seen.get(key).observation_date) {
      seen.set(key, obs);
    }
  }

  const scored = Array.from(seen.values()).map((obs) => {
    const age = daysAgo(obs.observation_date);
    const dist = distanceMiles(
      userLat, userLng,
      parseFloat(obs.latitude), parseFloat(obs.longitude)
    );
    const phase = scoreOf(obs.phenophase_description);
    const annotationBonus = obs.has_annotation ? 3 : 0;
    const score = phase + annotationBonus - age * 0.25 - dist * 0.04;
    return { obs, score, age, dist };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0] == null ? null : scored[0];
}

// ── Build prose card from a scored observation ────────────────────
function buildCard(scored, type) {
  if (!scored) return null;
  const { obs, age, dist } = scored;
  const name = (obs && obs.common_name ? obs.common_name : 'unknown').toLowerCase();
  const phase = obs.phenophase_description;
  const isPlant = obs.kingdom === 'Plantae';

  const phraseFn = isPlant
    ? (PLANT_PHRASES[phase] == null ? ((n) => `${cap(n)} — ${(phase == null ? '' : phase).toLowerCase()}`) : PLANT_PHRASES[phase])
    : (ANIMAL_PHRASES[phase] == null ? ((n) => `${cap(n)} are active in the area`) : ANIMAL_PHRASES[phase]);

  const headline = phraseFn(name);

  const distText =
    dist <= 2 ? 'within a couple of miles' :
      dist <= 10 ? `about ${dist} miles away` :
        dist <= 30 ? `${dist} miles away` :
          `roughly ${dist} miles from you`;

  const timeText =
    type === 'upcoming' ? `based on last year's records` :
      age === 0 ? 'observed today' :
        age === 1 ? 'observed yesterday' :
          `observed ${age} days ago`;

  return {
    headline,
    detail: `${distText} — ${timeText}`,
    commonName: obs.common_name,
    latinName: obs.genus && obs.species ? `${obs.genus} ${obs.species}` : null,
    phenophase: phase,
    kingdom: isPlant ? 'plant' : 'animal',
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
  const threeWeeksAgo = new Date(now - 21 * 86400000);

  // "Coming soon": same window one year ago shifted +14 days
  const lastYearBase = new Date(now);
  lastYearBase.setFullYear(lastYearBase.getFullYear() - 1);
  const upcomingStart = new Date(lastYearBase.getTime() + 10 * 86400000);
  const upcomingEnd = new Date(lastYearBase.getTime() + 40 * 86400000);

  console.log(
    `[Bloom] lat=${lat}, lng=${lng} | ` +
    `current: ${fmtDate(threeWeeksAgo)}→${fmtDate(now)} | ` +
    `upcoming: ${fmtDate(upcomingStart)}→${fmtDate(upcomingEnd)}`
  );

  // Parallel fetches
  const [currentRaw, upcomingRaw, locationName] = await Promise.all([
    fetchInatObs(lat, lng, fmtDate(threeWeeksAgo), fmtDate(now)),
    fetchInatObs(lat, lng, fmtDate(upcomingStart), fmtDate(upcomingEnd)),
    reverseGeocode(lat, lng),
  ]);

  // Normalize iNat format → internal format
  const currentObs = currentRaw.map((o) => normalizeInat(o, now));
  const upcomingObs = upcomingRaw.map((o) => normalizeInat(o, now));

  const currentBest = pickBest(currentObs, lat, lng);
  const upcomingBest = pickBest(upcomingObs, lat, lng);

  const current = buildCard(currentBest, 'current');
  const upcoming = buildCard(upcomingBest, 'upcoming');

  const season = getSeasonFallback(lat, now);
  const dataSource = current ? 'inat' : 'seasonal';

  console.log(`[Bloom] dataSource=${dataSource} | location="${locationName}"`);

  const payload = {
    current: current == null ? season.current : current,
    upcoming: upcoming == null ? season.upcoming : upcoming,
    locationName: locationName == null ? 'your area' : locationName,
    dataSource,
    fetchedAt: now.toISOString(),
  };

  if (debug) {
    payload._debug = {
      currentObsCount: currentObs.length,
      upcomingObsCount: upcomingObs.length,
      currentBestFound: !!currentBest,
      upcomingBestFound: !!upcomingBest,
      topCurrentObs: currentObs.slice(0, 3).map(o => ({
        name: o.common_name, phase: o.phenophase_description, date: o.observation_date,
      })),
    };
  }

  return NextResponse.json(payload);
}

// ── Seasonal fallback ─────────────────────────────────────────────
function getSeasonFallback(lat, now) {
  const month = now.getMonth() + 1;
  const isNorth = lat >= 0;

  const fallbacks = isNorth ? [
    // Jan
    { current: { headline: "Witch hazel may be flowering — one of winter's only blooms", detail: 'A late-winter phenomenon in the eastern US', commonName: 'witch hazel', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Hamamelis virginiana', observationDate: null }, upcoming: { headline: 'Skunk cabbage will be among the first to emerge', detail: 'Look for it in wet woodland areas in early spring', commonName: 'skunk cabbage', phenophase: 'Breaking leaf buds', kingdom: 'plant', latinName: 'Symplocarpus foetidus', observationDate: null } },
    // Feb
    { current: { headline: 'Red-winged blackbirds are returning to wetlands', detail: "One of the earliest signs of spring's approach", commonName: 'red-winged blackbird', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Agelaius phoeniceus', observationDate: null }, upcoming: { headline: 'Spring peepers will soon fill the night with sound', detail: 'Listen for them on the first warm nights above 50°F', commonName: 'spring peeper', phenophase: 'Calling', kingdom: 'animal', latinName: 'Pseudacris crucifer', observationDate: null } },
    // Mar
    { current: { headline: 'Red maples are among the first trees to flower', detail: 'Their tiny red blossoms appear before any leaves', commonName: 'red maple', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Acer rubrum', observationDate: null }, upcoming: { headline: 'Bloodroot will be blooming in woodland openings', detail: 'Delicate white flowers that last only a day or two', commonName: 'bloodroot', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Sanguinaria canadensis', observationDate: null } },
    // Apr
    { current: { headline: 'Eastern redbud is at peak bloom right now', detail: 'Magenta-pink flowers coat the bare branches before leaves appear', commonName: 'eastern redbud', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Cercis canadensis', observationDate: null }, upcoming: { headline: 'Monarch butterflies will begin their northward migration', detail: 'Watch for them on warm southerly winds', commonName: 'monarch butterfly', phenophase: 'Adults', kingdom: 'animal', latinName: 'Danaus plexippus', observationDate: null } },
    // May
    { current: { headline: 'Black cherry trees are in full flower', detail: 'Their drooping white blossoms attract dozens of pollinators', commonName: 'black cherry', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Prunus serotina', observationDate: null }, upcoming: { headline: 'Fireflies will begin their first flashes of the season', detail: 'Usually a few weeks after the last frost', commonName: 'firefly', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Photinus pyralis', observationDate: null } },
    // Jun
    { current: { headline: "Milkweed is in bloom — a critical moment for monarchs", detail: 'Common milkweed flowers are both food and nursery', commonName: 'common milkweed', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Asclepias syriaca', observationDate: null }, upcoming: { headline: 'Tiger swallowtails will be nectaring on summer wildflowers', detail: 'Look for them on bergamot, Joe-pye weed, and coneflowers', commonName: 'eastern tiger swallowtail', phenophase: 'Adults', kingdom: 'animal', latinName: 'Papilio glaucus', observationDate: null } },
    // Jul
    { current: { headline: 'Black-eyed Susans are painting meadows gold', detail: 'Peak blooming season for many native wildflowers', commonName: 'black-eyed Susan', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Rudbeckia hirta', observationDate: null }, upcoming: { headline: 'Goldenrod will begin its late-summer bloom', detail: "Despite rumors, goldenrod doesn't cause hay fever — ragweed does", commonName: 'goldenrod', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Solidago canadensis', observationDate: null } },
    // Aug
    { current: { headline: 'Cicadas are at the height of their summer chorus', detail: 'The loudest insects in North America, calling for mates', commonName: 'annual cicada', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Neotibicen canicularis', observationDate: null }, upcoming: { headline: 'Monarch butterflies will begin their southward migration', detail: 'They navigate thousands of miles to Mexican overwintering sites', commonName: 'monarch butterfly', phenophase: 'Adults', kingdom: 'animal', latinName: 'Danaus plexippus', observationDate: null } },
    // Sep
    { current: { headline: 'Goldenrod and asters are in their glory', detail: 'The last great banquet of the year for pollinators', commonName: 'goldenrod', phenophase: 'Open flowers', kingdom: 'plant', latinName: 'Solidago canadensis', observationDate: null }, upcoming: { headline: 'Sugar maple color change is just weeks away', detail: 'Shorter days trigger the most brilliant foliage display of the year', commonName: 'sugar maple', phenophase: 'Colored leaves', kingdom: 'plant', latinName: 'Acer saccharum', observationDate: null } },
    // Oct
    { current: { headline: 'Sugar maples are at peak autumn color', detail: 'The result of shorter days and cooler nights breaking down chlorophyll', commonName: 'sugar maple', phenophase: 'Colored leaves', kingdom: 'plant', latinName: 'Acer saccharum', observationDate: null }, upcoming: { headline: 'White-tailed deer rut will begin in earnest', detail: 'Bucks become visible and bold during breeding season', commonName: 'white-tailed deer', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Odocoileus virginianus', observationDate: null } },
    // Nov
    { current: { headline: 'Trees are completing their leaf-drop', detail: 'Energy is now stored in roots and bark for the winter ahead', commonName: 'deciduous trees', phenophase: 'Falling leaves', kingdom: 'plant', latinName: null, observationDate: null }, upcoming: { headline: 'Dark-eyed juncos are arriving from the north', detail: 'These "snowbirds" breed in Canada and winter throughout the US', commonName: 'dark-eyed junco', phenophase: 'Active individuals', kingdom: 'animal', latinName: 'Junco hyemalis', observationDate: null } },
    // Dec
    { current: { headline: 'American holly berries are bright in the winter landscape', detail: 'Important winter food for robins, waxwings, and mockingbirds', commonName: 'American holly', phenophase: 'Ripe fruits', kingdom: 'plant', latinName: 'Ilex opaca', observationDate: null }, upcoming: { headline: 'Great horned owls will begin nesting next month', detail: 'The earliest nesters in North America, laying eggs in January', commonName: 'great horned owl', phenophase: 'Eggs or egg masses', kingdom: 'animal', latinName: 'Bubo virginianus', observationDate: null } },
  ] : [];

  return fallbacks[(month - 1) % 12] == null ? fallbacks[3] : fallbacks[(month - 1) % 12];
}
