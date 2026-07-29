import React from 'react';

const rows = [
  { variety: 'Umubano (G2333)', incidence: '68%', yield: 820, preference: '9.2/10', status: 'Susceptible', statusColor: '#EF4444' },
  { variety: 'Vuninkingi (G685)', incidence: '4%', yield: 1050, preference: '3.1/10', status: 'Resistant', statusColor: '#059669' },
  { variety: 'Flora', incidence: '6%', yield: 980, preference: '4.5/10', status: 'Resistant', statusColor: '#059669' },
  { variety: 'Umubano FR (BC4)', incidence: '3%', yield: 1480, preference: '8.9/10', status: 'Resistant', statusColor: '#059669' },
];

export default function Trials() {
  return (
    <section id="impact" style={{ backgroundColor: '#FFFFFF', padding: '80px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 40 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#064E3B', marginBottom: 12 }}>Station Trial Results</h2>
          <p style={{ fontSize: 18, color: '#374151' }}>Multi-location trials confirm agronomic parity with complete resistance.</p>
        </div>
        <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #E5E7EB' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
            <thead>
              <tr style={{ backgroundColor: '#F3F4F6' }}>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>Variety</th>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>Wilt Incidence</th>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>Yield (kg/ha)</th>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>Preference</th>
                <th style={{ textAlign: 'left', padding: '16px 20px', fontSize: 14, fontWeight: 600, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F9FAFB' }}>
                  <td style={{ padding: '14px 20px', fontSize: 15, fontWeight: 600, color: '#111827', borderBottom: '1px solid #E5E7EB' }}>{r.variety}</td>
                  <td style={{ padding: '14px 20px', fontSize: 15, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>{r.incidence}</td>
                  <td style={{ padding: '14px 20px', fontSize: 15, color: '#374151', borderBottom: '1px solid #E5E7EB', fontWeight: 500 }}>{r.yield.toLocaleString()}</td>
                  <td style={{ padding: '14px 20px', fontSize: 15, color: '#374151', borderBottom: '1px solid #E5E7EB' }}>{r.preference}</td>
                  <td style={{ padding: '14px 20px', borderBottom: '1px solid #E5E7EB' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: r.statusColor, backgroundColor: r.statusColor + '15', padding: '4px 10px', borderRadius: 6 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: r.statusColor }}></span>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 16, fontSize: 14, color: '#6B7280' }}>Source: Mock data based on typical RAB station trial structure and reported cultivar performance ranges.</p>
      </div>
    </section>
  );
}
