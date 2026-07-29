import React, { useState } from 'react';
import { Logo, IconShield, IconSprout, IconTrendingUp, IconUsers, IconFungus, IconCheck, IconArrowRight } from './components/Icons';
import BreedingTracker from './components/BreedingTracker';
import YieldChart from './components/YieldChart';

export default function App() {
  const [area, setArea] = useState(10);

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f1', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', color: '#1f2937' }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f0f4f1; color: #1f2937; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
        h1, h2, h3, h4, p { margin: 0; }
        button { font-family: inherit; }
        .container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .section { padding: 64px 0; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
        .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
        .card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03); border: 1px solid #e5e7eb; }
        .text-center { text-align: center; }
        .btn-primary { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #1a4d2e; color: #fff; padding: 14px 28px; border-radius: 8px; border: none; font-size: 1rem; font-weight: 600; cursor: pointer; line-height: 1; transition: background 0.2s; }
        .btn-primary:hover { background: #143d24; }
        .hero { background: linear-gradient(135deg, #1a4d2e 0%, #2d6a4f 100%); color: #fff; padding: 80px 0 96px; }
        .hero h1 { font-size: clamp(1.75rem, 5vw, 2.75rem); line-height: 1.15; margin-bottom: 16px; max-width: 680px; }
        .hero p { font-size: clamp(1rem, 2.5vw, 1.25rem); line-height: 1.5; margin-bottom: 32px; max-width: 560px; color: #e8f5e9; }
        .tagline { font-size: 0.875rem; font-weight: 500; color: #a7f3d0; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; display: block; }
        .section-title { font-size: clamp(1.5rem, 4vw, 2rem); color: #1a4d2e; margin-bottom: 12px; }
        .section-subtitle { font-size: 1.125rem; color: #4b5563; margin-bottom: 40px; max-width: 640px; line-height: 1.5; }
        .icon-circle { width: 48px; height: 48px; border-radius: 12px; background: #e8f5e9; color: #1a4d2e; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
        .stat-value { font-size: 2rem; font-weight: 700; color: #1a4d2e; }
        .stat-label { font-size: 0.875rem; color: #4b5563; margin-top: 4px; }
        @media (max-width: 640px) {
          .section { padding: 40px 0; }
          .container { padding: 0 16px; }
          .hero { padding: 60px 0 72px; }
        }
      `}</style>

      <header style={{ borderBottom: '1px solid #e5e7eb', background: '#fff' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 24px' }}>
          <Logo />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.25rem', color: '#1a4d2e', lineHeight: 1.2 }}>Umubano FXR</div>
            <div style={{ fontSize: '0.875rem', color: '#4b5563', lineHeight: 1.2 }}>Fusarium-Resistant Climbing Bean Seed</div>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <span className="tagline">Restore Productivity to Infected Fields</span>
          <h1>The high-yield Umubano bean you trust—now protected against Fusarium wilt.</h1>
          <p>A scientifically backcrossed seed line that delivers a drop-in replacement for farmers who abandoned plots to <em>Fusarium oxysporum</em> f. sp. <em>phaseoli</em>.</p>
          <button className="btn-primary" data-cta="reserve-stock">
            Reserve Seed Stock <IconArrowRight />
          </button>
        </div>
      </section>

      <main>
        <section className="section">
          <div className="container">
            <div className="grid-2">
              <div>
                <h2 className="section-title">The Threat to Rwanda's Harvest</h2>
                <p className="section-subtitle" style={{ marginBottom: 24 }}>
                  Soil-borne Fusarium wilt is forcing smallholder farmers to abandon their most productive climbing bean fields. The popular Umubano (G2333) cultivar is highly susceptible, leading to total crop loss in contaminated soils.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div className="icon-circle" style={{ flexShrink: 0 }}><IconFungus /></div>
                    <div>
                      <strong style={{ color: '#1f2937', display: 'block', marginBottom: 4 }}>Soil-Borne Infection</strong>
                      <span style={{ color: '#4b5563', fontSize: '0.95rem' }}>Pathogen persists in soil for years. Crop rotation is often insufficient for small plots.</span>
                    </div>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div className="icon-circle" style={{ flexShrink: 0, transform: 'rotate(180deg)' }}><IconTrendingUp /></div>
                    <div>
                      <strong style={{ color: '#1f2937', display: 'block', marginBottom: 4 }}>Yield Collapse</strong>
                      <span style={{ color: '#4b5563', fontSize: '0.95rem' }}>Infected Umubano fields can see yield drops of over 80%, devastating household income.</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#fef2f2', borderColor: '#fecaca' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ color: '#b91c1c' }}><IconFungus /></div>
                  <h3 style={{ margin: 0, color: '#7f1d1d', fontSize: '1.1rem' }}>Field Impact Data</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <div className="stat-value" style={{ color: '#b91c1c' }}>80%</div>
                    <div className="stat-label">Average yield loss in infected Umubano plots</div>
                  </div>
                  <div>
                    <div className="stat-value" style={{ color: '#b91c1c' }}>5+ yrs</div>
                    <div className="stat-label">Pathogen survival in soil without host</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <h2 className="section-title">Precision Backcross Science</h2>
            <p className="section-subtitle">
              Resistance is governed by a single dominant gene. Our backcross program introgresses this trait into elite Umubano germplasm, recovering over 93% of the parent genome in just three generations.
            </p>
            <BreedingTracker />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-title">Field Trial Results</h2>
            <p className="section-subtitle">
              Multi-location trials in Fusarium-contaminated fields across Southern and Northern Province demonstrate the agronomic equivalence and disease superiority of the BC3 line.
            </p>
            <YieldChart />
          </div>
        </section>

        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            <h2 className="section-title text-center" style={{ margin: '0 auto 12px' }}>Why Choose Umubano FXR?</h2>
            <p className="section-subtitle text-center" style={{ margin: '0 auto 40px' }}>
              Everything farmers love about Umubano, fortified for problem soils.
            </p>
            <div className="grid-4">
              {[
                { icon: <IconSprout />, title: 'Drop-In Replacement', desc: 'Same growth habit, cooking quality, and market class as standard Umubano. No retraining needed.' },
                { icon: <IconShield />, title: 'Single-Gene Protection', desc: 'Dominant resistance is highly heritable and follows predictable Mendelian segregation for reliable breeding.' },
                { icon: <IconTrendingUp />, title: 'Yield Security', desc: 'Maintains 2.4 t/ha even in heavily infested soils where standard lines collapse.' },
                { icon: <IconCheck />, title: 'Rapid Deployment', desc: 'BC3 near-isogenic line is ready for immediate seed multiplication and distribution.' },
              ].map((b, i) => (
                <div className="card" key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <div className="icon-circle">{b.icon}</div>
                  <h4 style={{ margin: '0 0 8px', color: '#1a4d2e', fontSize: '1.1rem' }}>{b.title}</h4>
                  <p style={{ margin: 0, color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.5 }}>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-title text-center" style={{ margin: '0 auto 12px' }}>Built for Your Business</h2>
            <p className="section-subtitle text-center" style={{ margin: '0 auto 40px' }}>
              Whether you farm, breed, or distribute, Umubano FXR is designed for commercial scale.
            </p>
            <div className="grid-3">
              {[
                { icon: <IconUsers />, title: 'Smallholder Farmers', desc: 'Reclaim abandoned fields. Plant the same way you always have with confidence in contaminated soils.' },
                { icon: <IconSprout />, title: 'Seed Companies', desc: 'License BC3 foundation stock with full pedigree records and Mendelian selection protocols.' },
                { icon: <IconTrendingUp />, title: 'Distributors', desc: 'Supply high-demand resistant seed to cooperatives in endemic regions with documented performance data.' },
              ].map((c, i) => (
                <div className="card" key={i} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="icon-circle" style={{ margin: '0 auto 16px' }}>{c.icon}</div>
                  <h4 style={{ margin: '0 0 8px', color: '#1a4d2e', fontSize: '1.1rem' }}>{c.title}</h4>
                  <p style={{ margin: 0, color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.5 }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: '#1a4d2e', color: '#fff' }}>
          <div className="container text-center">
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', marginBottom: 16 }}>Ready to Reclaim Your Fields?</h2>
            <p style={{ fontSize: '1.125rem', color: '#e8f5e9', maxWidth: 600, margin: '0 auto 32px', lineHeight: 1.5 }}>
              Join the pre-commercial registry for Umubano FXR foundation seed. Limited stock available for the upcoming growing season.
            </p>

            <div className="card" style={{ maxWidth: 420, margin: '0 auto 32px', textAlign: 'left' }}>
              <label htmlFor="area-input" style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#1f2937', fontSize: '0.95rem' }}>Field Size (ares)</label>
              <input
                id="area-input"
                type="number"
                min="0"
                value={area}
                onChange={(e) => setArea(Math.max(0, parseInt(e.target.value) || 0))}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: '1rem', marginBottom: 12, color: '#1f2937' }}
              />
              <div style={{ color: '#4b5563', fontSize: '0.95rem' }}>
                Estimated seed need: <strong style={{ color: '#1a4d2e', fontSize: '1.1rem' }}>{(area * 0.25).toFixed(1)} kg</strong>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#4b5563', marginTop: 8 }}>Based on a standard rate of 25 kg/ha for climbing beans.</div>
            </div>

            <button className="btn-primary" style={{ background: '#fff', color: '#1a4d2e' }} data-cta="reserve-stock-footer">
              Reserve Seed Stock
            </button>
          </div>
        </section>
      </main>

      <footer style={{ background: '#111827', color: '#9ca3af', padding: '40px 0', fontSize: '0.875rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'center' }}>
          <div style={{ color: '#fff', fontWeight: 600 }}>Umubano FXR</div>
          <div>Fusarium-Resistant Climbing Bean Seed Line</div>
          <div style={{ marginTop: 8 }}>© 2024 BeanGuard Seed Initiative. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
