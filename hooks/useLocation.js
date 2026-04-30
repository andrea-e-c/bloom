'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'bloom_location_v1';

/**
 * useLocation
 *
 * State machine:
 *   'idle'        → haven't tried anything yet (check localStorage first)
 *   'requesting'  → waiting for browser geolocation response
 *   'ready'       → have lat/lng
 *   'denied'      → geolocation denied — show zip input
 *   'error'       → something unexpected went wrong
 */
export function useLocation() {
  const [status, setStatus] = useState('idle');
  const [location, setLocation] = useState(null);  // { lat, lng, source, label }
  const [zipInput, setZipInput] = useState('');
  const [zipError, setZipError] = useState('');

  // ── On mount: restore from localStorage ──────────────────────────
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.lat && parsed.lng) {
          setLocation(parsed);
          setStatus('ready');
          return;
        }
      }
    } catch (error) { /* ignore */ }

    // No stored location — try geolocation
    requestGeolocation();
  }, []);

  // ── Browser geolocation ───────────────────────────────────────────
  const requestGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('denied');
      return;
    }
    setStatus('requesting');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          source: 'geolocation',
          label: null,   // reverse geocode happens server-side
        };
        persist(loc);
        setLocation(loc);
        setStatus('ready');
      },
      (err) => {
        // Permission denied or unavailable — fall back to zip
        console.warn('Geolocation error:', err.code, err.message);
        setStatus('denied');
      },
      { timeout: 8000, maximumAge: 600000 }
    );
  }, []);

  // ── ZIP code → lat/lng via zippopotam.us ─────────────────────────
  const submitZip = useCallback(async (zip) => {
    const clean = zip.replace(/\D/g, '').slice(0, 5);
    if (clean.length !== 5) {
      setZipError('Please enter a 5-digit ZIP code.');
      return;
    }
    setZipError('');
    setStatus('requesting');

    try {
      const res = await fetch(`https://api.zippopotam.us/us/${clean}`);
      if (!res.ok) {
        setZipError('ZIP code not found. Please double-check it.');
        setStatus('denied');
        return;
      }
      const data = await res.json();
      const place = data && data.places && data.places[0];
      if (!place) {
        setZipError('Could not find coordinates for that ZIP code.');
        setStatus('denied');
        return;
      }
      const loc = {
        lat: parseFloat(place.latitude),
        lng: parseFloat(place.longitude),
        source: 'zip',
        label: `${place['place name']}, ${place['state abbreviation']}`,
      };
      persist(loc);
      setLocation(loc);
      setStatus('ready');
    } catch (error) {
      setZipError('Network error — please try again.');
      setStatus('denied');
    }
  }, []);

  // ── Reset (let user change location) ─────────────────────────────
  const reset = useCallback(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
    setLocation(null);
    setZipInput('');
    setZipError('');
    // Use 'idle' so the setup screen shows both options (geo button + zip).
    // The useEffect only runs on mount, so this won't auto-fire geolocation again.
    setStatus('idle');
  }, []);

  return {
    status,       // 'idle' | 'requesting' | 'ready' | 'denied' | 'error'
    location,     // { lat, lng, source, label } | null
    zipInput,
    setZipInput,
    zipError,
    submitZip,
    reset,
    requestGeolocation,
  };
}

function persist(loc) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
  } catch (error) { /* ignore — private browsing etc */ }
}
