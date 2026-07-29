import React from 'react';

export default function Header() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #E5E7EB' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, paddingBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'inherit' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Umubano FR logo">
            <title>Umubano FR Logo</title>
            <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 6C9 6 7 9 7 12C7 16 9 19 12 21C15 19 17 16 17 12C17 9 15 6 12 6Z" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5"/>
            <path d="M12 8V16M8 12L12 16L16 12" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#064E3B', lineHeight: 1.2 }}>Umubano FR</div>
            <div style={{ fontSize: 13, color: '#059669', fontWeight: 500, letterSpacing: '0.02em' }}>Fusarium-Resistant Seed</div>
          </div>
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <a href="#problem" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: 15 }}>Problem</a>
          <a href="#science" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: 15 }}>Science</a>
          <a href="#impact" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: 15 }}>Impact</a>
          <a href="#calculator" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: 15 }}>ROI</a>
          <a href="#reserve" data-cta="nav-reserve" style={{ backgroundColor: '#B45309', color: '#FFFFFF', padding: '10px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>Reserve Sample</a>
        </nav>
      </div>
    </header>
  );
}
