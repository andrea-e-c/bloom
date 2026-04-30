'use client';

import BotanicalIllustration from './BotanicalIllustration';

function formatDisplayDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
}

// ─────────────────────────────────────────────────────────────────
//  BloomCard — redesigned for a human, editorial feel
// ─────────────────────────────────────────────────────────────────
export default function BloomCard({ data, locationName, onReset }) {
  const { current, upcoming } = data;
  const displayDate = formatDisplayDate();
  const inatUrl = `https://www.inaturalist.org/observations?taxon_name=${encodeURIComponent(current.latinName || current.commonName)}&quality_grade=research`;

  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">
      <div
        className="card-frame rounded-sm overflow-hidden"
        style={{ background: '#f7f0dc' }}
      >

        {/* ── Header: editorial two-column ────────────────────────── */}
        <div
          style={{
            background: '#0f2317',
            padding: '18px 24px 14px',
            borderBottom: '2px solid #c9932d',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <h1
              className="font-display"
              style={{
                color: '#e8c87a',
                fontSize: 'clamp(2rem, 7vw, 2.6rem)',
                fontWeight: 900,
                letterSpacing: '0.28em',
                lineHeight: 1,
              }}
            >
              Bloom
            </h1>
            <span
              className="font-body"
              style={{
                color: '#7aad85',
                fontSize: '0.72rem',
                lineHeight: 1.35,
                textAlign: 'right',
                fontStyle: 'italic',
                maxWidth: '150px',
              }}
            >
              {displayDate}
            </span>
          </div>
          <p
            className="font-body"
            style={{
              color: '#3d6b4a',
              fontSize: '0.6rem',
              letterSpacing: '0.18em',
              fontVariant: 'small-caps',
              marginTop: '6px',
            }}
          >
            A window into the non-human calendar
          </p>
        </div>

        {/* ── Location ────────────────────────────────────────────── */}
        <div
          style={{
            padding: '10px 24px 0',
            background: 'linear-gradient(180deg, #ede8d4 0%, #f7f0dc 60%)',
          }}
        >
          <span
            className="font-body"
            style={{
              color: '#7a3344',
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              fontVariant: 'small-caps',
            }}
          >
            Nature near {locationName}
          </span>
        </div>

        {/* ── Current observation ──────────────────────────────────── */}
        <div
          className="paper-texture"
          style={{ padding: '16px 24px 28px' }}
        >
          {/* "Now" label — small, left, the only section label */}
          <span
            className="font-body"
            style={{
              display: 'block',
              color: '#c9932d',
              fontSize: '0.58rem',
              letterSpacing: '0.28em',
              fontVariant: 'small-caps',
              marginBottom: '10px',
            }}
          >
            Happening now
          </span>

          {/* Two-column: text left, illustration right */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '3fr 1fr',
              gap: '0 18px',
              alignItems: 'start',
            }}
          >
            {/* Text */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2
                className="font-display"
                style={{
                  color: '#1a2e22',
                  fontSize: 'clamp(1.8rem, 5.5vw, 2.6rem)',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  marginBottom: '10px',
                  letterSpacing: '-0.01em',
                }}
              >
                {current.headline}
              </h2>

              {current.latinName && (
                <p
                  className="font-body"
                  style={{
                    color: '#7a5a3a',
                    fontSize: '0.78rem',
                    fontStyle: 'italic',
                    marginBottom: '16px',
                  }}
                >
                  {current.latinName}
                </p>
              )}

              {/* Detail text — intentionally roman, not italic */}
              <p
                className="font-body"
                style={{
                  color: '#4a5a48',
                  fontSize: '0.88rem',
                  lineHeight: 1.65,
                  marginBottom: '18px',
                }}
              >
                {current.detail}
              </p>

              {/* iNaturalist link */}
              <a
                href={inatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body"
                title="See recent observations on iNaturalist"
                style={{
                  display: 'inline-block',
                  color: '#4a7c59',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  fontVariant: 'small-caps',
                  textDecoration: 'none',
                  borderBottom: '1px solid #4a7c5966',
                  paddingBottom: '1px',
                  transition: 'color 0.15s, border-color 0.15s',
                }}
                onMouseOver={e => {
                  e.currentTarget.style.color = '#c9932d';
                  e.currentTarget.style.borderBottomColor = '#c9932d';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.color = '#4a7c59';
                  e.currentTarget.style.borderBottomColor = '#4a7c5966';
                }}
              >
                {current.phenophase} on iNaturalist ↗
              </a>
            </div>

            {/* Illustration — oversized, bleeds left into text column */}
            <div style={{
              height: '280px',
              width: '260px',
              marginLeft: '-110px',
              marginTop: '-20px',
              position: 'relative',
              zIndex: 1,
              overflow: 'visible',
            }}>
              <BotanicalIllustration
                kingdom={current.kingdom}
                phenophase={current.phenophase}
                commonName={current.commonName}
              />
            </div>
          </div>
        </div>

        {/* ── Single gold rule — the one ornamental moment ─────────── */}
        <div style={{ margin: '0 24px' }}>
          <hr className="gold-rule" />
        </div>

        {/* ── Coming soon ──────────────────────────────────────────── */}
        {upcoming && (
          <div style={{ padding: '20px 24px 26px', background: '#ede8d4' }}>

            {/* Header row: mauve label left, qualifier right */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '14px',
              }}
            >
              <span
                className="font-body"
                style={{
                  color: '#7a5a8a',   /* ← the unexpected colour */
                  fontSize: '0.62rem',
                  letterSpacing: '0.2em',
                  fontVariant: 'small-caps',
                }}
              >
                On the Horizon
              </span>
              <span
                className="font-body"
                style={{
                  color: '#9a8a72',
                  fontSize: '0.64rem',
                  fontStyle: 'italic',
                }}
              >
                based on last year's records
              </span>
            </div>

            {/* Illustration floats right within text */}
            <div
              style={{
                float: 'right',
                width: '110px',
                height: '100px',
                marginLeft: '16px',
                marginBottom: '4px',
                opacity: 0.82,
              }}
            >
              <BotanicalIllustration
                kingdom={upcoming.kingdom}
                phenophase={upcoming.phenophase}
                commonName={upcoming.commonName}
              />
            </div>

            <h3
              className="font-display"
              style={{
                color: '#2a3a28',
                fontSize: 'clamp(1.15rem, 3.5vw, 1.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                marginBottom: '8px',
              }}
            >
              {upcoming.headline}
            </h3>

            {upcoming.latinName && (
              <p
                className="font-body"
                style={{
                  color: '#8a6a4a',
                  fontSize: '0.75rem',
                  fontStyle: 'italic',
                  marginBottom: '10px',
                }}
              >
                {upcoming.latinName}
              </p>
            )}

            <p
              className="font-body"
              style={{
                color: '#5a4a38',
                fontSize: '0.86rem',
                lineHeight: 1.65,
                fontStyle: 'italic',
              }}
            >
              {upcoming.detail}
            </p>

            <div style={{ clear: 'both' }} />
          </div>
        )}

        {/* ── Footer ──────────────────────────────────────────────── */}
        <div
          style={{
            background: '#0f2317',
            borderTop: '2px solid #c9932d',
            padding: '9px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            className="font-body"
            style={{
              color: '#3d6b4a',
              fontSize: '0.55rem',
              letterSpacing: '0.15em',
              fontVariant: 'small-caps',
            }}
          >
            iNaturalist
          </span>
          <button
            onClick={onReset}
            className="font-body"
            style={{
              color: '#7a6a58',
              fontSize: '0.55rem',
              letterSpacing: '0.15em',
              fontVariant: 'small-caps',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.15s',
            }}
            onMouseOver={e => e.currentTarget.style.color = '#e8c87a'}
            onMouseOut={e => e.currentTarget.style.color = '#7a6a58'}
          >
            Change location
          </button>
        </div>

      </div>
    </div>
  );
}
