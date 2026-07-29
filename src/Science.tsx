import React, { useState } from 'react';

const steps = [
  { name: 'F1 Hybrid', umubano: 50, resistance: 100, desc: 'Cross Umubano (G2333) × Vuninkingi (G685). All F1 plants are resistant due to dominant allele inheritance.' },
  { name: 'BC1 Generation', umubano: 75, resistance: 100, desc: 'Backcross F1 to Umubano. Progeny segregate 1:1; only resistant plants are kept, recovering 75% of the elite parent genome.' },
  { name: 'BC2 Generation', umubano: 87.5, resistance: 100, desc: 'Second backcross to Umubano. Agronomic traits strongly resemble the elite parent while resistance remains fixed.' },
  { name: 'BC3 Generation', umubano: 93.75, resistance: 100, desc: 'Third backcross. Near-isogenic line with minimal donor parent genome beyond the resistance locus.' },
  { name: 'BC4 Elite Line', umubano: 96.875, resistance: 100, desc: 'Commercial-ready Umubano FR. Retains elite yield, taste, and climbing habit with complete Fusarium immunity.' },
];

export default function Science() {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <section id="science" style={{ backgroundColor: '#064E3B', color: '#FFFFFF', padding: '80px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', marginBottom: 16, color: '#FFFFFF' }}>Precision Backcross Breeding</h2>
          <p style={{ fontSize: 18, color: '#D1FAE5', lineHeight: 1.6 }}>
            Research confirms Fusarium resistance in climbing beans is governed by one major dominant gene. By crossing Vuninkingi (G685) with Umubano (G2333) and backcrossing to the elite parent, we recover over 96% of Umubano's high-yield genome by the BC4 generation—while retaining 100% resistance through phenotypic selection.
          </p>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', color: '#111827', borderRadius: 16, padding: '32px 24px', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <h3 style={{ fontSize: 22, color: '#064E3B' }}>{step.name}</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0} style={{ padding: '8px 16px', borderRadius: 6, backgroundColor: index === 0 ? '#E5E7EB' : '#F3F4F6', color: index === 0 ? '#9CA3AF' : '#111827', fontWeight: 600, border: '1px solid #E5E7EB' }}>Previous</button>
              <button onClick={() => setIndex(Math.min(steps.length - 1, index + 1))} disabled={index === steps.length - 1} style={{ padding: '8px 16px', borderRadius: 6, backgroundColor: index === steps.length - 1 ? '#E5E7EB' : '#059669', color: index === steps.length - 1 ? '#9CA3AF' : '#FFFFFF', fontWeight: 600, border: '1px solid transparent' }}>Next Generation</button>
            </div>
          </div>

          <p style={{ fontSize: 16, color: '#374151', marginBottom: 32, minHeight: 48 }}>{step.desc}</p>

          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: '#374151' }}>Umubano Elite Genome Recovery</span>
              <span style={{ fontWeight: 700, fontSize: 14, color: '#059669' }}>{step.umubano}%</span>
            </div>
            <div style={{ height: 24, backgroundColor: '#F3F4F6', borderRadius: 12, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
              <div style={{ width: `${step.umubano}%`, height: '100%', backgroundColor: '#059669', transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 12, color: '#6B7280' }}>
              <span>Vuninkingi donor</span>
              <span>Umubano elite</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: '#374151' }}>Fusarium Resistance Retention</span>
              <span style={{ fontWeight: 700, fontSize: 14, color: '#B45309' }}>{step.resistance}%</span>
            </div>
            <div style={{ height: 24, backgroundColor: '#F3F4F6', borderRadius: 12, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
              <div style={{ width: `${step.resistance}%`, height: '100%', backgroundColor: '#B45309', transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ marginTop: 8, fontSize: 13, color: '#6B7280' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Resistance is fixed via dominant allele selection at each backcross.
              </span>
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 200px', backgroundColor: '#F0FDF4', borderRadius: 10, padding: 16, border: '1px solid #A7F3D0' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#065F46', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Elite Parent</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#064E3B' }}>Umubano (G2333)</div>
              <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4 }}>High yield, preferred taste, susceptible to Fusarium wilt.</div>
            </div>
            <div style={{ flex: '1 1 200px', backgroundColor: '#FFFBEB', borderRadius: 10, padding: 16, border: '1px solid #FDE68A' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#92400E', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Donor Parent</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#78350F' }}>Vuninkingi (G685)</div>
              <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4 }}>Carries single dominant resistance gene; lower commercial yield.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
