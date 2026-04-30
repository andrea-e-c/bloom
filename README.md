# 🌿 Bloom

> A hyperlocal "what's happening in nature right now" app.
> One quiet card per day. No gamification. No streaks. Just a small window into the non-human calendar around you.

---

## How it works

1. Bloom asks for your location (browser geolocation or ZIP code)
2. It queries the **USA National Phenology Network** open data API for real observations within ~70 miles
3. It shows you one beautifully-designed card: what's happening *now*, and what's coming *soon*
4. If NPN has no recent data for your area, it falls back to a curated seasonal calendar


## Embed on Squarespace

Add a **Code Block** to any Squarespace page and paste:

```html
<iframe
  src="https://YOUR-VERCEL-URL.vercel.app"
  allow="geolocation"
  width="100%"
  height="620"
  style="border: none; display: block; max-width: 600px; margin: 0 auto;"
  title="Bloom — Nature near you"
></iframe>
```

Replace `YOUR-VERCEL-URL` with your actual Vercel URL.

**Important:** The `allow="geolocation"` attribute is required for the location prompt to work inside an iframe. Without it, Bloom will fall back to the ZIP code form, which still works fine.

---

## Local development

```bash
cd bloom
npm install
npm run dev
# → http://localhost:3000
```

---

## Data sources

- **[USA National Phenology Network](https://www.usanpn.org/data/observational)** — free, open, no API key required. Observations come from volunteers, researchers, and automated sensors across the US.
- **[zippopotam.us](https://www.zippopotam.us/)** — free ZIP-to-lat/lng lookup, used client-side if geolocation is unavailable.
- **[Nominatim / OpenStreetMap](https://nominatim.org/)** — free reverse geocoding used server-side to get city/state name from coordinates.

---

## Project structure

```
bloom/
├── app/
│   ├── layout.jsx              # Root layout, Google Fonts
│   ├── page.jsx                # Main page — location → data → card
│   ├── globals.css             # Tailwind + custom ornamental CSS
│   └── api/
│       └── phenology/
│           └── route.js        # Server-side NPN data fetch + prose generator
├── components/
│   ├── BloomCard.jsx           # Maximalist botanical card UI
│   ├── BotanicalIllustration.jsx  # Contextual inline SVG illustrations
│   ├── LocationSetup.jsx       # Onboarding: geolocation + ZIP fallback
│   └── LoadingCard.jsx         # Skeleton loading state
├── hooks/
│   └── useLocation.js          # Location state machine + localStorage
├── next.config.js              # iframe embedding headers
├── tailwind.config.js
└── package.json
```

---

## Notes on NPN data

- NPN data is updated as volunteers submit observations — coverage varies by region
- If NPN returns no data for your area (common in urban areas or off-season), Bloom falls back to a curated seasonal calendar based on your latitude and the current month
- The "On the Horizon" section uses observations from the same ~70-mile area, same time period, from one year ago — a reasonable proxy for what to expect in the coming weeks

---

*Built with Next.js · Deployed on Vercel · Data from USA-NPN*
