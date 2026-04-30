'use client';

// ─────────────────────────────────────────────────────────────────
//  LoadingCard — skeleton shown while phenology data is fetching
// ─────────────────────────────────────────────────────────────────
export default function LoadingCard() {
  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">
      <div className="card-frame rounded-sm overflow-hidden" style={{ background: '#f7f0dc' }}>

        {/* Header */}
        <div
          className="px-6 pt-5 pb-4 text-center"
          style={{
            background: 'linear-gradient(180deg, #0f2317 0%, #1a3a28 100%)',
            borderBottom: '2px solid #c9932d',
          }}
        >
          <h1
            className="font-display font-black tracking-[0.35em] uppercase"
            style={{ color: '#e8c87a', fontSize: 'clamp(2rem, 6vw, 2.8rem)', lineHeight: 1 }}
          >
            Bloom
          </h1>
          <p className="mt-2 font-body italic" style={{ color: '#4a7c59', fontSize: '0.78rem' }}>
            Reading the landscape…
          </p>
        </div>

        {/* Skeleton body */}
        <div className="px-6 py-6 paper-texture">

          <div className="text-center mb-4">
            <div className="shimmer h-3 w-32 mx-auto rounded mb-2" />
          </div>

          {/* Illustration placeholder */}
          <div className="mx-auto my-4 flex items-center justify-center"
            style={{ width: '200px', height: '160px' }}>
            <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-20">
              {/* Gentle spinning leaf */}
              <g style={{ transformOrigin: '100px 80px', animation: 'spin 4s linear infinite' }}>
                <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                <path d="M100 20 C100 20 130 40 130 80 C130 120 100 140 100 140 C100 140 70 120 70 80 C70 40 100 20 100 20Z"
                  fill="#4a7c59" />
                <line x1="100" y1="20" x2="100" y2="140" stroke="#2d5238" strokeWidth="2"/>
                <path d="M100 60 C85 55 75 55 68 58" stroke="#2d5238" strokeWidth="1.2" fill="none"/>
                <path d="M100 60 C115 55 125 55 132 58" stroke="#2d5238" strokeWidth="1.2" fill="none"/>
                <path d="M100 90 C82 84 72 83 65 86" stroke="#2d5238" strokeWidth="1.2" fill="none"/>
                <path d="M100 90 C118 84 128 83 135 86" stroke="#2d5238" strokeWidth="1.2" fill="none"/>
              </g>
            </svg>
          </div>

          {/* Skeleton lines */}
          <div className="space-y-3 mt-4">
            <div className="shimmer h-6 w-4/5 mx-auto rounded" />
            <div className="shimmer h-4 w-2/5 mx-auto rounded" />
            <div className="shimmer h-px w-3/4 mx-auto" style={{ background: '#c9932d40' }}/>
            <div className="shimmer h-4 w-3/5 mx-auto rounded" />
            <div className="shimmer h-4 w-2/5 mx-auto rounded" />
          </div>

        </div>

        {/* Coming soon skeleton */}
        <div className="px-6 py-5" style={{ background: '#ede3c6' }}>
          <div className="text-center mb-3">
            <div className="shimmer h-3 w-28 mx-auto rounded" />
          </div>
          <div className="space-y-2">
            <div className="shimmer h-5 w-3/4 mx-auto rounded" />
            <div className="shimmer h-4 w-1/2 mx-auto rounded" />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3" style={{ background: '#0f2317', borderTop: '2px solid #c9932d' }}>
          <div className="shimmer h-2 w-1/2 mx-auto rounded" style={{ background: '#1a3a28' }} />
        </div>
      </div>
    </div>
  );
}
