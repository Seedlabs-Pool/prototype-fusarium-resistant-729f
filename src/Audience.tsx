import React from 'react';

const audiences = [
  {
    title: 'Smallholder Farmers',
    desc: 'Regain high yields on contaminated land without changing your staking, spacing, or fertilization practices.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    title: 'Seed Companies',
    desc: 'A scientifically de-risked product with clear Mendelian inheritance, known market demand, and breeder-ready documentation.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    title: 'Agricultural Distributors',
    desc: 'Drop-in replacement for your best-selling climbing bean SKU. No new agronomic training required for extension staff.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"/>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
];

export default function Audience() {
  return (
    <section style={{ backgroundColor: '#F0FDF4', padding: '80px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#064E3B', marginBottom: 12 }}>Built for Rwanda's Seed Value Chain</h2>
          <p style={{ fontSize: 18, color: '#374151' }}>From breeder to field, every stakeholder benefits from a predictable, high-performance resistant line.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {audiences.map((a, i) => (
            <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 32, textAlign: 'center', border: '1px solid #D1FAE5' }}>
              <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: 64, height: 64, backgroundColor: '#ECFDF5', borderRadius: '50%', marginBottom: 20 }}>
                {a.icon}
              </div>
              <h3 style={{ fontSize: 20, color: '#111827', marginBottom: 10 }}>{a.title}</h3>
              <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6 }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
