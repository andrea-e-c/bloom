'use client';

import { useState } from 'react';

// ─────────────────────────────────────────────────────────────────
//  LocationSetup — onboarding screen shown when we don't have
//  a location yet.
// ─────────────────────────────────────────────────────────────────
export default function LocationSetup({
  status,
  zipInput,
  setZipInput,
  zipError,
  submitZip,
  requestGeolocation,
}) {
  const [localZip, setLocalZip] = useState(zipInput || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    submitZip(localZip);
  };

  const isRequesting = status === 'requesting';

  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">
      <div
        className="card-frame rounded-sm overflow-hidden"
        style={{ background: '#f7f0dc' }}
      >

        {/* Header */}
        <div
          className="px-6 pt-6 pb-5 text-center"
          style={{
            background: 'linear-gradient(180deg, #0f2317 0%, #1a3a28 100%)',
            borderBottom: '2px solid #c9932d',
          }}
        >
          <h1
            className="font-display font-black tracking-[0.35em] uppercase"
            style={{ color: '#e8c87a', fontSize: 'clamp(2rem, 6vw, 2.6rem)', lineHeight: 1 }}
          >
            Bloom
          </h1>
          <p
            className="mt-2 font-body italic"
            style={{ color: '#7aad85', fontSize: '0.85rem' }}
          >
            A window into the non-human calendar
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-7 paper-texture text-center">

          {/* Decorative leaf SVG */}
          <div className="flex justify-center mb-5">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 opacity-80">
              <path d="M40 72 C40 55 35 45 30 35 C25 25 22 15 28 8 C34 1 44 4 48 12 C54 24 50 38 45 50 C42 58 40 65 40 72Z"
                fill="#4a7c59"/>
              <path d="M40 72 C40 55 45 45 50 35 C55 25 58 15 52 8"
                fill="#5c8c6b" opacity="0.6"/>
              <path d="M40 72 C40 58 38 45 32 36 C26 27 22 15 28 8" stroke="#2d5238" strokeWidth="1" fill="none"/>
              <path d="M38 45 C32 40 26 38 22 35" stroke="#2d5238" strokeWidth="0.7" fill="none"/>
              <path d="M41 55 C47 50 52 46 56 43" stroke="#2d5238" strokeWidth="0.7" fill="none"/>
              <circle cx="40" cy="72" r="3" fill="#c9932d" opacity="0.7"/>
            </svg>
          </div>

          <h2
            className="font-display font-bold mb-3"
            style={{ color: '#1a2e22', fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}
          >
            Where are you?
          </h2>
          <p
            className="font-body italic mb-6"
            style={{ color: '#5a4a38', fontSize: '0.92rem', lineHeight: 1.65, maxWidth: '320px', margin: '0 auto 1.5rem' }}
          >
            Bloom finds what's stirring in nature within ~70 miles of you —
            no account, no data stored beyond your browser.
          </p>

          {/* Geolocation button — only show if not denied */}
          {status !== 'denied' && (
            <>
              <button
                onClick={requestGeolocation}
                disabled={isRequesting}
                className="w-full font-display font-semibold tracking-wider uppercase py-3 px-6 mb-4 transition-all"
                style={{
                  background: isRequesting
                    ? 'linear-gradient(180deg, #2d5238 0%, #1a3a28 100%)'
                    : 'linear-gradient(180deg, #1a4a2e 0%, #0f2317 100%)',
                  color: isRequesting ? '#7aad85' : '#e8c87a',
                  border: '1px solid #c9932d',
                  borderRadius: '2px',
                  fontSize: '0.82rem',
                  letterSpacing: '0.15em',
                  cursor: isRequesting ? 'wait' : 'pointer',
                }}
              >
                {isRequesting ? '…Finding your location' : '✦ Use my current location'}
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px" style={{ background: '#c9932d44' }}/>
                <span className="font-body italic" style={{ color: '#9a8a72', fontSize: '0.78rem' }}>or</span>
                <div className="flex-1 h-px" style={{ background: '#c9932d44' }}/>
              </div>
            </>
          )}

          {/* ZIP form — always shown if denied, optional otherwise */}
          <form onSubmit={handleSubmit} className="text-left">
            <label
              className="label-caps block mb-2"
              style={{ color: '#4a7c59', fontSize: '0.6rem', letterSpacing: '0.2em' }}
              htmlFor="zip"
            >
              Enter your ZIP code
            </label>
            <div className="flex gap-2">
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
                className="flex-1 font-body px-3 py-2 text-center"
                style={{
                  background: '#f0e8d0',
                  border: '1px solid #c9932d88',
                  borderRadius: '2px',
                  color: '#1a2e22',
                  fontSize: '1.1rem',
                  letterSpacing: '0.25em',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                disabled={isRequesting || localZip.length < 5}
                className="font-display font-semibold uppercase px-4 py-2 transition-opacity"
                style={{
                  background: 'linear-gradient(180deg, #c9932d 0%, #a07020 100%)',
                  color: '#0f2317',
                  border: 'none',
                  borderRadius: '2px',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  cursor: localZip.length < 5 ? 'default' : 'pointer',
                  opacity: localZip.length < 5 ? 0.5 : 1,
                }}
              >
                {isRequesting ? '…' : 'Go'}
              </button>
            </div>
            {zipError && (
              <p className="mt-2 font-body italic" style={{ color: '#8b1a1a', fontSize: '0.8rem' }}>
                {zipError}
              </p>
            )}
          </form>

        </div>

        {/* Footer */}
        <div
          className="px-6 py-3 text-center"
          style={{
            background: '#0f2317',
            borderTop: '1px solid #c9932d44',
          }}
        >
          <span
            className="label-caps"
            style={{ color: '#4a7c59', fontSize: '0.55rem', letterSpacing: '0.18em' }}
          >
            Data from USA National Phenology Network · No tracking · No account needed
          </span>
        </div>
      </div>
    </div>
  );
}
