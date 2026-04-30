'use client';

import BotanicalIllustration from './BotanicalIllustration';

// ─────────────────────────────────────────────────────────────────
//  Decorative SVG ornaments
// ─────────────────────────────────────────────────────────────────

function CornerOrnament({ flip = false }) {
  return (
    <svg
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 opacity-70"
      style={{ transform: flip ? 'scale(-1,1)' : undefined }}
    >
      <path d="M8 8 L8 32 Q8 40 16 40 L40 40" stroke="#c9932d" strokeWidth="1.5" fill="none"/>
      <path d="M8 8 L8 24 Q8 30 14 30 L32 30" stroke="#c9932d" strokeWidth="0.8" fill="none" opacity="0.6"/>
      <circle cx="8" cy="8" r="3" fill="#c9932d"/>
      <circle cx="40" cy="40" r="2" fill="#c9932d" opacity="0.7"/>
      <path d="M14 14 C18 12 22 14 24 18" stroke="#4a7c59" strokeWidth="1" fill="none"/>
      <path d="M24 18 C26 22 24 26 20 28" stroke="#4a7c59" strokeWidth="1" fill="none"/>
      <circle cx="20" cy="28" r="2.5" fill="#4a7c59" opacity="0.7"/>
      <path d="M16 20 C20 17 22 20 22 24" stroke="#c9932d" strokeWidth="0.6" fill="none" opacity="0.5"/>
    </svg>
  );
}

function FloralDivider() {
  return (
    <div className="flex items-center gap-2 my-1">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9932d88, #c9932d)' }} />
      <svg viewBox="0 0 48 24" xmlns="http://www.w3.org/2000/svg" className="w-12 h-6 flex-shrink-0">
        <circle cx="24" cy="12" r="4" fill="#c9932d" opacity="0.9"/>
        <circle cx="24" cy="12" r="2" fill="#e8c87a"/>
        {[0,60,120,180,240,300].map((a,i) => (
          <ellipse key={i}
            cx={24 + Math.cos(a*Math.PI/180)*9}
            cy={12 + Math.sin(a*Math.PI/180)*9}
            rx="3.5" ry="5.5"
            fill="#c9932d" opacity="0.6"
            transform={`rotate(${a+90} ${24+Math.cos(a*Math.PI/180)*9} ${12+Math.sin(a*Math.PI/180)*9})`}
          />
        ))}
        <path d="M6 12 L14 12" stroke="#4a7c59" strokeWidth="1.2"/>
        <path d="M34 12 L42 12" stroke="#4a7c59" strokeWidth="1.2"/>
        <path d="M8 10 C10 8 12 8 14 10" stroke="#4a7c59" strokeWidth="0.8" fill="none"/>
        <path d="M34 10 C36 8 38 8 40 10" stroke="#4a7c59" strokeWidth="0.8" fill="none"/>
      </svg>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #c9932d, #c9932d88, transparent)' }} />
    </div>
  );
}

function VineDivider() {
  return (
    <div className="flex items-center gap-1">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #4a7c5966, #4a7c59)' }}/>
      <svg viewBox="0 0 32 16" xmlns="http://www.w3.org/2000/svg" className="w-8 h-4 flex-shrink-0">
        <path d="M4 8 C8 4 12 4 16 8 C20 12 24 12 28 8" stroke="#4a7c59" strokeWidth="1.2" fill="none"/>
        <circle cx="10" cy="5" r="2" fill="#5c8c6b" opacity="0.7"/>
        <circle cx="22" cy="11" r="2" fill="#5c8c6b" opacity="0.7"/>
      </svg>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #4a7c59, #4a7c5966, transparent)'}}/>
    </div>
  );
}

function BotanicalBorder() {
  // Decorative repeated leaf motif for the card border
  return (
    <svg viewBox="0 0 600 20" xmlns="http://www.w3.org/2000/svg" className="w-full h-5 opacity-50">
      {[...Array(20)].map((_, i) => (
        <g key={i} transform={`translate(${i * 30 + 5}, 10)`}>
          <ellipse cx="0" cy="0" rx="8" ry="4" fill="#4a7c59"
            transform={`rotate(${i % 2 === 0 ? -25 : 25})`}/>
          <circle cx="0" cy="0" r="1.5" fill="#c9932d" opacity="0.6"/>
        </g>
      ))}
    </svg>
  );
}

// ── Current season label ──────────────────────────────────────────
function getSeason() {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 5) return { label: 'Spring', glyph: '✦' };
  if (m >= 6 && m <= 8) return { label: 'Summer', glyph: '☀' };
  if (m >= 9 && m <= 11) return { label: 'Autumn', glyph: '❧' };
  return { label: 'Winter', glyph: '❄' };
}

function formatDisplayDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
}

// ─────────────────────────────────────────────────────────────────
//  Main BloomCard
// ─────────────────────────────────────────────────────────────────
export default function BloomCard({ data, locationName, onReset }) {
  const { current, upcoming } = data;
  const season = getSeason();
  const displayDate = formatDisplayDate();

  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">

      {/* ── Outer card ───────────────────────────────────────────── */}
      <div
        className="card-frame rounded-sm overflow-hidden"
        style={{ background: '#f7f0dc' }}
      >

        {/* ── Header band ────────────────────────────────────────── */}
        <div
          className="relative px-6 pt-5 pb-4"
          style={{
            background: 'linear-gradient(180deg, #0f2317 0%, #1a3a28 100%)',
            borderBottom: '2px solid #c9932d',
          }}
        >
          {/* Top decorative rule */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 h-px opacity-40" style={{ background: '#c9932d' }}/>
            <span style={{ color: '#c9932d', fontSize: '10px', letterSpacing: '0.3em', fontFamily: 'var(--font-cormorant)', fontVariant: 'small-caps' }}>
              {season.glyph} {season.label} {new Date().getFullYear()} {season.glyph}
            </span>
            <div className="flex-1 h-px opacity-40" style={{ background: '#c9932d' }}/>
          </div>

          {/* BLOOM wordmark */}
          <div className="text-center">
            <h1
              className="font-display font-black tracking-[0.35em] uppercase"
              style={{ color: '#e8c87a', fontSize: 'clamp(2rem, 6vw, 2.8rem)', lineHeight: 1 }}
            >
              Bloom
            </h1>
            <p
              className="mt-1 label-caps"
              style={{ color: '#7aad85', letterSpacing: '0.22em', fontSize: '0.6rem' }}
            >
              A window into the non-human calendar
            </p>
          </div>

          {/* Date */}
          <div className="text-center mt-3">
            <span
              className="font-body italic"
              style={{ color: '#a0c8a8', fontSize: '0.78rem' }}
            >
              {displayDate}
            </span>
          </div>

          {/* Corner ornaments */}
          <div className="absolute top-3 left-3">
            <CornerOrnament />
          </div>
          <div className="absolute top-3 right-3">
            <CornerOrnament flip />
          </div>
        </div>

        {/* ── Botanical border strip ──────────────────────────────── */}
        <div className="px-4 py-1" style={{ background: '#1a3a28' }}>
          <BotanicalBorder />
        </div>

        {/* ── Location ────────────────────────────────────────────── */}
        <div
          className="text-center pt-4 pb-2 px-6"
          style={{ background: 'linear-gradient(180deg, #f0e8d0 0%, #f7f0dc 100%)' }}
        >
          <span
            className="label-caps"
            style={{ color: '#7a3344', letterSpacing: '0.2em', fontSize: '0.65rem' }}
          >
            Nature near {locationName}
          </span>
        </div>

        {/* ── CURRENT OBSERVATION ─────────────────────────────────── */}
        <div className="px-6 pt-2 pb-4 paper-texture inner-frame">

          {/* Section label */}
          <div className="text-center mb-2">
            <span
              className="label-caps"
              style={{ color: '#4a7c59', letterSpacing: '0.25em', fontSize: '0.6rem' }}
            >
              ⸻ Happening Now ⸻
            </span>
          </div>

          <FloralDivider />

          {/* Botanical illustration */}
          <div
            className="mx-auto my-3"
            style={{ width: '220px', height: '170px' }}
          >
            <BotanicalIllustration
              kingdom={current.kingdom}
              phenophase={current.phenophase}
              commonName={current.commonName}
            />
          </div>

          <FloralDivider />

          {/* Species name */}
          <div className="text-center mt-4 mb-1 px-2">
            <h2
              className="font-display font-bold leading-tight"
              style={{ color: '#1a2e22', fontSize: 'clamp(1.5rem, 4.5vw, 2rem)' }}
            >
              {current.headline}
            </h2>
          </div>

          {/* Latin name */}
          {current.latinName && (
            <div className="text-center mb-3">
              <span
                className="font-body italic"
                style={{ color: '#7a5a3a', fontSize: '0.85rem' }}
              >
                {current.latinName}
              </span>
            </div>
          )}

          <VineDivider />

          {/* Observation detail */}
          <div className="text-center mt-3 px-4">
            <p
              className="font-body"
              style={{ color: '#3a4a38', fontSize: '0.95rem', lineHeight: 1.65, fontStyle: 'italic' }}
            >
              {current.detail}
            </p>
          </div>

          {/* Phenophase tag — links to iNaturalist observations for this species */}
          <div className="flex justify-center mt-3">
            <a
              href={`https://www.inaturalist.org/observations?taxon_name=${encodeURIComponent(current.latinName || current.commonName)}&quality_grade=research`}
              target="_blank"
              rel="noopener noreferrer"
              className="label-caps px-3 py-1 transition-all"
              title="See recent observations on iNaturalist"
              style={{
                background: '#1a3a28',
                color: '#7aad85',
                borderRadius: '2px',
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                border: '1px solid #4a7c5940',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = '#c9932d';
                e.currentTarget.style.color = '#0f2317';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = '#1a3a28';
                e.currentTarget.style.color = '#7aad85';
              }}
            >
              {current.phenophase} ↗
            </a>
          </div>
        </div>

        {/* ── Divider between sections ────────────────────────────── */}
        <div
          style={{
            height: '6px',
            background: 'repeating-linear-gradient(90deg, #c9932d 0px, #c9932d 4px, transparent 4px, transparent 10px)',
            opacity: 0.4,
          }}
        />

        {/* ── COMING SOON section ─────────────────────────────────── */}
        {upcoming && (
          <div
            className="px-6 pt-4 pb-5"
            style={{ background: 'linear-gradient(180deg, #ede3c6 0%, #f0e8d0 100%)' }}
          >

            {/* Section header */}
            <div className="text-center mb-2">
              <div className="flex items-center justify-center gap-2">
                <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #c9932d66)' }}/>
                <span
                  className="font-display font-bold uppercase tracking-widest"
                  style={{ color: '#7a3344', fontSize: '0.75rem', letterSpacing: '0.3em' }}
                >
                  On the Horizon
                </span>
                <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #c9932d66, transparent)' }}/>
              </div>
              <p
                className="font-body italic mt-1"
                style={{ color: '#9a7050', fontSize: '0.7rem' }}
              >
                Based on what was seen here last year
              </p>
            </div>

            {/* Illustration — smaller */}
            <div
              className="mx-auto my-2"
              style={{ width: '150px', height: '110px', opacity: 0.85 }}
            >
              <BotanicalIllustration
                kingdom={upcoming.kingdom}
                phenophase={upcoming.phenophase}
                commonName={upcoming.commonName}
              />
            </div>

            {/* Upcoming headline */}
            <div className="text-center px-2 mt-2">
              <h3
                className="font-display font-semibold leading-snug"
                style={{ color: '#2a3a28', fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)' }}
              >
                {upcoming.headline}
              </h3>
              {upcoming.latinName && (
                <p
                  className="font-body italic mt-1"
                  style={{ color: '#8a6a4a', fontSize: '0.78rem' }}
                >
                  {upcoming.latinName}
                </p>
              )}
            </div>

            <VineDivider />

            <div className="text-center mt-2 px-4">
              <p
                className="font-body italic"
                style={{ color: '#5a4a38', fontSize: '0.88rem', lineHeight: 1.6 }}
              >
                {upcoming.detail}
              </p>
            </div>
          </div>
        )}

        {/* ── Footer ──────────────────────────────────────────────── */}
        <div
          className="px-6 py-3"
          style={{
            background: 'linear-gradient(180deg, #1a3a28 0%, #0f2317 100%)',
            borderTop: '2px solid #c9932d',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="label-caps"
              style={{ color: '#4a7c59', fontSize: '0.55rem', letterSpacing: '0.18em' }}
            >
              USA National Phenology Network
            </span>
            <button
              onClick={onReset}
              className="label-caps transition-colors"
              style={{ color: '#7a5a3a', fontSize: '0.55rem', letterSpacing: '0.18em', background: 'none', border: 'none', cursor: 'pointer' }}
              onMouseOver={e => e.target.style.color = '#e8c87a'}
              onMouseOut={e => e.target.style.color = '#7a5a3a'}
            >
              Change location
            </button>
          </div>
        </div>

      </div>
      {/* end card */}
    </div>
  );
}
