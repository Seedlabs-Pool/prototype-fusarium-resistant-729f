import React, { useState } from 'react';

export default function Calculator() {
  const [hectares, setHectares] = useState(0.5);
  const [yieldPerHa, setYieldPerHa] = useState(1500);
  const [price, setPrice] = useState(450);
  const [lossRate, setLossRate] = useState(50);

  const potentialRevenue = hectares * yieldPerHa * price;
  const infectedRevenue = hectares * (yieldPerHa * (1 - lossRate / 100)) * price;
  const resistantRevenue = hectares * (yieldPerHa * 0.95) * price;
  const annualGain = resistantRevenue - infectedRevenue;
  const maxRev = Math.max(potentialRevenue, infectedRevenue, resistantRevenue, 1);

  return (
    <section id="calculator" style={{ backgroundColor: '#FFFBEB', padding: '80px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 40 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#78350F', marginBottom: 12 }}>Calculate Your Field's Potential</h2>
          <p style={{ fontSize: 18, color: '#451A03' }}>See the income difference between farming susceptible seed and Umubano FR on Fusarium-affected land.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 300px', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 28, border: '1px solid #FDE68A' }}>
            <h3 style={{ fontSize: 18, color: '#78350F', marginBottom: 24 }}>Your Farm Inputs</h3>
            
            <div style={{ marginBottom: 20 }}>
              <label htmlFor="hectares" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Field Size (hectares)</label>
              <input id="hectares" type="number" step="0.1" min="0.1" value={hectares} onChange={e => setHectares(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #D1D5DB', fontSize: 16 }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label htmlFor="yield" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Expected Yield (kg/ha)</label>
              <input id="yield" type="number" min="0" value={yieldPerHa} onChange={e => setYieldPerHa(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #D1D5DB', fontSize: 16 }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label htmlFor="price" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Market Price (RWF/kg)</label>
              <input id="price" type="number" min="0" value={price} onChange={e => setPrice(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #D1D5DB', fontSize: 16 }} />
            </div>

            <div>
              <label htmlFor="loss" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Expected Fusarium Yield Loss: {lossRate}%</label>
              <input id="loss" type="range" min="10" max="80" value={lossRate} onChange={e => setLossRate(parseInt(e.target.value))} style={{ width: '100%', accentColor: '#B45309' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7280', marginTop: 4 }}>
                <span>Low (10%)</span>
                <span>Severe (80%)</span>
              </div>
            </div>
          </div>

          <div style={{ flex: '1 1 300px', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 28, border: '1px solid #FDE68A' }}>
            <h3 style={{ fontSize: 18, color: '#78350F', marginBottom: 24 }}>Projected Annual Revenue</h3>

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 14, color: '#6B7280' }}>Current Variety (Infected)</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#EF4444' }}>{Math.round(infectedRevenue).toLocaleString()} RWF</span>
              </div>
              <div style={{ height: 20, backgroundColor: '#F3F4F6', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ width: `${(infectedRevenue / maxRev) * 100}%`, height: '100%', backgroundColor: '#EF4444', borderRadius: 10 }} />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 14, color: '#6B7280' }}>Umubano FR (Resistant)</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#059669' }}>{Math.round(resistantRevenue).toLocaleString()} RWF</span>
              </div>
              <div style={{ height: 20, backgroundColor: '#F3F4F6', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ width: `${(resistantRevenue / maxRev) * 100}%`, height: '100%', backgroundColor: '#059669', borderRadius: 10 }} />
              </div>
            </div>

            <div style={{ backgroundColor: '#F0FDF4', borderRadius: 10, padding: 20, border: '1px solid #A7F3D0', marginBottom: 20 }}>
              <div style={{ fontSize: 14, color: '#065F46', fontWeight: 600, marginBottom: 4 }}>Annual Income Gain</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#064E3B' }}>+{Math.round(annualGain).toLocaleString()} RWF</div>
              <div style={{ fontSize: 14, color: '#059669', marginTop: 4 }}>per season on {hectares} ha</div>
            </div>

            <p style={{ fontSize: 13, color: '#6B7280' }}>Assumes 5% standard agronomic loss for the resistant variety. Does not include seed cost differential.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
