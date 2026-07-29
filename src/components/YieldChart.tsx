import React from 'react';

export default function YieldChart() {
  const data = [
    { label: 'Umubano FXR', yield: 2.4, survival: 98, color: '#1a4d2e' },
    { label: 'Standard Umubano', yield: 0.3, survival: 5, color: '#9ca3af' },
    { label: 'Local Check', yield: 1.1, survival: 45, color: '#d97706' },
  ];

  const maxYield = 3.0;
  const chartHeight = 160;
  const barWidth = 48;
  const gap = 32;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e5e7eb' }}>
        <h4 style={{ margin: '0 0 16px', fontSize: '1rem', color: '#1f2937' }}>Yield in Fusarium-Contaminated Soil (t/ha)</h4>
        <svg width="100%" height={chartHeight + 40} viewBox={`0 0 ${(barWidth + gap) * data.length + gap} ${chartHeight + 40}`} preserveAspectRatio="xMidYMid meet">
          <line x1={gap} y1={chartHeight} x2={(barWidth + gap) * data.length} y2={chartHeight} stroke="#e5e7eb" strokeWidth={1}/>
          {data.map((d, i) => {
            const x = gap + i * (barWidth + gap);
            const h = (d.yield / maxYield) * chartHeight;
            return (
              <g key={i}>
                <rect x={x} y={chartHeight - h} width={barWidth} height={h} fill={d.color} rx={4} />
                <text x={x + barWidth / 2} y={chartHeight - h - 8} textAnchor="middle" fill="#1f2937" fontSize="12" fontWeight="600">{d.yield}</text>
                <text x={x + barWidth / 2} y={chartHeight + 20} textAnchor="middle" fill="#4b5563" fontSize="11">{d.label}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e5e7eb' }}>
        <h4 style={{ margin: '0 0 16px', fontSize: '1rem', color: '#1f2937' }}>Plant Survival Rate (%)</h4>
        <svg width="100%" height={chartHeight + 40} viewBox={`0 0 ${(barWidth + gap) * data.length + gap} ${chartHeight + 40}`} preserveAspectRatio="xMidYMid meet">
          <line x1={gap} y1={chartHeight} x2={(barWidth + gap) * data.length} y2={chartHeight} stroke="#e5e7eb" strokeWidth={1}/>
          {data.map((d, i) => {
            const x = gap + i * (barWidth + gap);
            const h = (d.survival / 100) * chartHeight;
            return (
              <g key={i}>
                <rect x={x} y={chartHeight - h} width={barWidth} height={h} fill={d.color} rx={4} />
                <text x={x + barWidth / 2} y={chartHeight - h - 8} textAnchor="middle" fill="#1f2937" fontSize="12" fontWeight="600">{d.survival}%</text>
                <text x={x + barWidth / 2} y={chartHeight + 20} textAnchor="middle" fill="#4b5563" fontSize="11">{d.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
