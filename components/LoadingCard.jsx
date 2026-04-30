'use client';

export default function LoadingCard() {
  return (
    <div className="fade-up w-full max-w-xl mx-auto px-4 py-6">
      <div className="card-frame rounded-sm overflow-hidden" style={{ background: '#f7f0dc' }}>

        {/* Header */}
        <div style={{ background: '#0f2317', padding: '18px 24px 14px', borderBottom: '2px solid #c9932d' }}>
          <h1
            className="font-display"
            style={{ color: '#e8c87a', fontSize: 'clamp(2rem, 7vw, 2.6rem)', fontWeight: 900, letterSpacing: '0.28em', lineHeight: 1 }}
          >
            Bloom
          </h1>
          <p className="font-body" style={{ color: '#3d6b4a', fontSize: '0.6rem', letterSpacing: '0.18em', fontVariant: 'small-caps', marginTop: '6px' }}>
            Reading the landscape…
          </p>
        </div>

        {/* Skeleton body */}
        <div className="paper-texture" style={{ padding: '16px 24px 28px' }}>
          <div className="shimmer" style={{ width: '80px', height: '10px', marginBottom: '14px' }} />

          {/* Two-column skeleton matching the real layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 148px', gap: '0 18px' }}>
            <div>
              <div className="shimmer" style={{ width: '100%', height: '36px', marginBottom: '10px' }} />
              <div className="shimmer" style={{ width: '85%', height: '28px', marginBottom: '12px' }} />
              <div className="shimmer" style={{ width: '55%', height: '12px', marginBottom: '16px' }} />
              <div className="shimmer" style={{ width: '90%', height: '10px', marginBottom: '6px' }} />
              <div className="shimmer" style={{ width: '75%', height: '10px', marginBottom: '6px' }} />
              <div className="shimmer" style={{ width: '60%', height: '10px', marginBottom: '18px' }} />
              <div className="shimmer" style={{ width: '120px', height: '10px' }} />
            </div>
            {/* Illustration placeholder with spinning leaf */}
            <div style={{ height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg"
                style={{ width: '60px', height: '80px', opacity: 0.18 }}>
                <style>{`@keyframes sway { 0%,100% { transform: rotate(-8deg); } 50% { transform: rotate(8deg); } }`}</style>
                <g style={{ transformOrigin: '40px 95px', animation: 'sway 3s ease-in-out infinite' }}>
                  <path d="M40 5 C40 5 60 25 60 55 C60 80 40 95 40 95 C40 95 20 80 20 55 C20 25 40 5 40 5Z" fill="#4a7c59"/>
                  <line x1="40" y1="5" x2="40" y2="95" stroke="#2d5238" strokeWidth="1.5"/>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Gold rule */}
        <div style={{ margin: '0 24px' }}>
          <hr className="gold-rule" />
        </div>

        {/* Coming soon skeleton */}
        <div style={{ padding: '20px 24px 26px', background: '#ede8d4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div className="shimmer" style={{ width: '90px', height: '10px' }} />
            <div className="shimmer" style={{ width: '120px', height: '10px' }} />
          </div>
          <div className="shimmer" style={{ width: '100%', height: '22px', marginBottom: '8px' }} />
          <div className="shimmer" style={{ width: '70%', height: '18px', marginBottom: '12px' }} />
          <div className="shimmer" style={{ width: '90%', height: '10px', marginBottom: '6px' }} />
          <div className="shimmer" style={{ width: '65%', height: '10px' }} />
        </div>

        {/* Footer */}
        <div style={{ background: '#0f2317', borderTop: '2px solid #c9932d', padding: '9px 24px' }}>
          <div className="shimmer" style={{ width: '60px', height: '8px', background: '#1a3a28' }} />
        </div>
      </div>
    </div>
  );
}
