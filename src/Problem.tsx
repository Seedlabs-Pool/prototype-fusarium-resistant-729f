import React from 'react';

const stats = [
  {
    title: '60% Yield Loss',
    desc: 'Infected Umubano fields see yield reductions of 40–60% within a single season due to vascular wilt.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10M18 20V4M6 20v-4"/>
      </svg>
    ),
  },
  {
    title: 'Persistent Pathogen',
    desc: 'Fusarium oxysporum f. sp. phaseoli survives in soil for years, making rotation alone insufficient.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#92400E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20M2 12c0-5 4-9 9-9s9 4 9 9M2 12c0 5 4 9 9 9s9-4 9-9"/>
      </svg>
    ),
  },
  {
    title: 'Farmer Abandonment',
    desc: 'Smallholders are forced to switch to lower-yield bush beans or leave fertile fields fallow.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
];

export default function Problem() {
  return (
    <section id="problem" style={{ backgroundColor: '#FFFFFF', padding: '80px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#064E3B', marginBottom: 16 }}>The Fusarium Crisis in Rwandan Bean Fields</h2>
          <p style={{ fontSize: 18, color: '#374151' }}>
            Soil-borne <em>Fusarium oxysporum</em> f. sp. <em>phaseoli</em> is forcing farmers to abandon their most productive climbing bean cultivar. Without resistant genetics, management options are limited and expensive.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 12, padding: 28 }}>
              <div style={{ marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ fontSize: 20, color: '#111827', marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
