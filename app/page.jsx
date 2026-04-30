'use client';

import { useEffect, useState } from 'react';
import { useLocation } from '../hooks/useLocation';
import BloomCard     from '../components/BloomCard';
import LocationSetup from '../components/LocationSetup';
import LoadingCard   from '../components/LoadingCard';

// ─────────────────────────────────────────────────────────────────
//  Root page — orchestrates location → data → display
// ─────────────────────────────────────────────────────────────────
export default function Home() {
  const {
    status, location,
    zipInput, setZipInput,
    zipError, submitZip,
    reset, requestGeolocation,
  } = useLocation();

  const [phenoData,    setPhenoData]    = useState(null);
  const [locationName, setLocationName] = useState('your area');
  const [fetching,     setFetching]     = useState(false);
  const [fetchError,   setFetchError]   = useState(null);

  // Clear stale data when location is reset
  useEffect(() => {
    if (status === 'idle') {
      setPhenoData(null);
      setLocationName('your area');
      setFetchError(null);
    }
  }, [status]);

  // Fetch phenology data whenever we get a location
  useEffect(() => {
    if (status !== 'ready' || !location) return;

    let cancelled = false;
    setFetching(true);
    setFetchError(null);

    fetch(`/api/phenology?lat=${location.lat}&lng=${location.lng}`)
      .then((r) => {
        if (!r.ok) throw new Error(`API error ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        setPhenoData(data);
        setLocationName(
          location.label ??      // set by zip lookup
          data.locationName ??   // reverse-geocoded by server
          'your area'
        );
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Phenology fetch error:', err);
        setFetchError('Could not reach the phenology database. Showing seasonal defaults.');
      })
      .finally(() => {
        if (!cancelled) setFetching(false);
      });

    return () => { cancelled = true; };
  }, [status, location]);

  // ── Render ──────────────────────────────────────────────────────

  // Location not yet determined — show setup screen
  if (status === 'idle' || status === 'requesting' || status === 'denied') {
    return (
      <main className="min-h-screen flex items-center justify-center bg-forest py-4">
        <LocationSetup
          status={status}
          zipInput={zipInput}
          setZipInput={setZipInput}
          zipError={zipError}
          submitZip={submitZip}
          requestGeolocation={requestGeolocation}
        />
      </main>
    );
  }

  // Location ready but data still loading
  if (status === 'ready' && (fetching || !phenoData)) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-forest py-4">
        <LoadingCard />
      </main>
    );
  }

  // Data ready — show the card
  return (
    <main className="min-h-screen flex items-center justify-center bg-forest py-4">
      {fetchError && (
        <p
          className="fixed top-3 left-1/2 -translate-x-1/2 font-body italic text-sm px-4 py-2 z-50"
          style={{ background: '#1a3a28', color: '#e8c87a', border: '1px solid #c9932d44', borderRadius: '2px' }}
        >
          {fetchError}
        </p>
      )}
      {phenoData && (
        <BloomCard
          data={phenoData}
          locationName={locationName}
          onReset={reset}
        />
      )}
    </main>
  );
}
