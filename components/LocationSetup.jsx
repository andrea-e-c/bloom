'use client';

import { useState } from 'react';

export default function LocationSetup({
  status,
  zipInput,
  setZipInput,
  zipError,
  submitZip,
  requestGeolocation,
}) {
  const [localZip, setLocalZip] = useState(zipInput || '');
  const isRequesting = status === 'requesting';

  const handleSubmit = (e) => {
    e.preventDefault();
    submitZip(localZip);
  };

  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">
      <div
        className="card-frame rounded-sm overflow-hidden"
        style={{ background: '#f7f0dc' }}
      >

        {/* ── Header ─────────────────────────────────────────────── */}
        <div
          style={{
            background: '#0f2317',
            padding: '18px 24px 14px',
            borderBottom: '2px solid #c9932d',
          }}
        >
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

        {/* ── Body ────────────────────────────────────────────────── */}
        <div className="paper-texture" style={{ padding: '28px 24px 32px' }}>

          {/* Small leaf */}
          <svg viewBox="0 0 50 60" xmlns="http://www.w3.org/2000/svg"
            style={{ width: '32px', height: '38px', marginBottom: '18px', display: 'block', opacity: 0.75 }}>
            <path d="M25 54 C25 40 20 30 16 22 C12 14 10 6 16 2 C22 -2 30 2 32 10 C36 22 30 36 27 46 C26 50 25 52 25 54Z"
              fill="#4a7c59"/>
            <path d="M25 54 C25 38 22 27 26 18 C30 9 34 3 30 0" fill="#5c8c6b" opacity="0.5"/>
            <line x1="25" y1="54" x2="25" y2="4" stroke="#2d5238" strokeWidth="0.9"/>
            <path d="M23 28 C17 24 13 22 10 20" stroke="#2d5238" strokeWidth="0.6" fill="none"/>
            <path d="M24 38 C30 34 34 31 37 28" stroke="#2d5238" strokeWidth="0.6" fill="none"/>
          </svg>

          <h2
            className="font-display"
            style={{
              color: '#1a2e22',
              fontSize: 'clamp(1.4rem, 5vw, 1.9rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: '12px',
              letterSpacing: '-0.01em',
            }}
          >
            Where are you?
          </h2>

          <p
            className="font-body"
            style={{
              color: '#5a4a38',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              fontStyle: 'italic',
              marginBottom: '26px',
              maxWidth: '340px',
            }}
          >
            Bloom finds what's stirring in nature within ~60 miles of you —
            no account, no data stored beyond your browser.
          </p>

          {/* Geolocation button */}
          {status !== 'denied' && (
            <>
              <button
                onClick={requestGeolocation}
                disabled={isRequesting}
                className="font-display"
                style={{
                  display: 'block',
                  width: '100%',
                  background: isRequesting ? '#1a4a2e' : '#0f2317',
                  color: isRequesting ? '#7aad85' : '#e8c87a',
                  border: '1px solid #c9932d',
                  padding: '12px 20px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  cursor: isRequesting ? 'wait' : 'pointer',
                  marginBottom: '18px',
                  textAlign: 'left',
                  transition: 'background 0.15s',
                }}
                onMouseOver={e => { if (!isRequesting) e.currentTarget.style.background = '#1a3a28'; }}
                onMouseOut={e => { if (!isRequesting) e.currentTarget.style.background = '#0f2317'; }}
              >
                {isRequesting ? '…finding your location' : '↳ Use my current location'}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                <div style={{ flex: 1, height: '1px', background: '#c9932d33' }} />
                <span className="font-body" style={{ color: '#9a8a72', fontSize: '0.78rem', fontStyle: 'italic' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: '#c9932d33' }} />
              </div>
            </>
          )}

          {/* ZIP form */}
          <form onSubmit={handleSubmit}>
            <label
              className="font-body"
              htmlFor="zip"
              style={{
                display: 'block',
                color: '#4a7c59',
                fontSize: '0.6rem',
                letterSpacing: '0.18em',
                fontVariant: 'small-caps',
                marginBottom: '8px',
              }}
            >
              Enter your ZIP code
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                id="zip"
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder="e.g. 97201"
                value={localZip}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setLocalZip(val);
                  setZipInput(val);
                }}
                className="font-body"
                style={{
                  flex: 1,
                  background: '#f0e8d0',
                  border: '1px solid #c9932d66',
                  padding: '10px 14px',
                  fontSize: '1.1rem',
                  letterSpacing: '0.22em',
                  color: '#1a2e22',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                disabled={isRequesting || localZip.length < 5}
                className="font-display"
                style={{
                  background: localZip.length < 5 ? '#c9932d66' : '#c9932d',
                  color: '#0f2317',
                  border: 'none',
                  padding: '10px 18px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  cursor: localZip.length < 5 ? 'default' : 'pointer',
                  transition: 'background 0.15s',
                }}
              >
                {isRequesting ? '…' : 'Go'}
              </button>
            </div>
            {zipError && (
              <p
                className="font-body"
                style={{ color: '#8b1a1a', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '8px' }}
              >
                {zipError}
              </p>
            )}
          </form>
        </div>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <div
          style={{
            background: '#0f2317',
            borderTop: '1px solid #c9932d44',
            padding: '9px 24px',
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
            iNaturalist · No tracking · No account
          </span>
        </div>

      </div>
    </div>
  );
}
