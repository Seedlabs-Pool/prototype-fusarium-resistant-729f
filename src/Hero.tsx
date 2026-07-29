import React from 'react';

export default function Hero() {
  return (
    <section style={{ background: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)', padding: '80px 0 96px' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 48 }}>
        <div style={{ flex: '1 1 320px', maxWidth: 640 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', border: '1px solid #A7F3D0', color: '#065F46', padding: '6px 14px', borderRadius: 9999, fontSize: 14, fontWeight: 600, marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, backgroundColor: '#059669', borderRadius: '50%', display: 'inline-block' }}></span>
            BC4 Elite Line Available 2025
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#064E3B', marginBottom: 20 }}>
            Reclaim Your Fields with Umubano FR
          </h1>
          <p style={{ fontSize: 18, color: '#1F2937', marginBottom: 32, maxWidth: 540, lineHeight: 1.6 }}>
            The high-yield Umubano (G2333) climbing bean you trust, now protected by a single dominant resistance gene from Vuninkingi as a drop-in replacement for <em>Fusarium</em>-contaminated soils.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <button data-cta="reserve-sample" style={{ backgroundColor: '#B45309', color: '#FFFFFF', padding: '16px 32px', borderRadius: 8, fontSize: 18, fontWeight: 700, boxShadow: '0 4px 6px -1px rgba(180, 83, 9, 0.3)' }}>
              Reserve Seed Sample
            </button>
            <a href="#science" style={{ color: '#065F46', fontWeight: 600, fontSize: 16, textDecoration: 'underline', textUnderlineOffset: 4 }}>See the science</a>
          </div>
          <p style={{ marginTop: 20, fontSize: 14, color: '#4B5563' }}>
            Developed for Rwandan smallholders. Compatible with existing staking and fertilization practices.
          </p>
        </div>
        <div style={{ flex: '1 1 280px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg style={{ maxWidth: '100%', height: 'auto' }} width="320" height="320" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a protected bean plant">
            <title>Protected Bean Plant</title>
            <circle cx="100" cy="100" r="90" fill="#FFFFFF" opacity="0.6"/>
            <path d="M100 180 Q100 100 100 50" stroke="#059669" strokeWidth="4" strokeLinecap="round"/>
            <path d="M100 140 Q70 130 60 110 Q80 120 100 130" fill="#34D399" opacity="0.9"/>
            <path d="M100 110 Q130 100 140 80 Q120 90 100 100" fill="#34D399" opacity="0.9"/>
            <ellipse cx="82" cy="155" rx="7" ry="18" fill="#B45309" transform="rotate(-25 82 155)"/>
            <ellipse cx="118" cy="165" rx="7" ry="18" fill="#B45309" transform="rotate(25 118 165)"/>
            <ellipse cx="85" cy="115" rx="7" ry="18" fill="#B45309" transform="rotate(-15 85 115)"/>
            <path d="M100 40 C85 40 75 50 75 65 C75 85 90 95 100 100 C110 95 125 85 125 65 C125 50 115 40 100 40Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5"/>
            <path d="M100 55 L100 85 M85 70 L100 80 L115 70" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
