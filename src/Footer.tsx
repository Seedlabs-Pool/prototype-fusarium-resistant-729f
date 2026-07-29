import React from 'react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#064E3B', color: '#FFFFFF', padding: '48px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <title>Logo</title>
                <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 6C9 6 7 9 7 12C7 16 9 19 12 21C15 19 17 16 17 12C17 9 15 6 12 6Z" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5"/>
                <path d="M12 8V16M8 12L12 16L16 12" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontSize: 20, fontWeight: 700 }}>Umubano FR</span>
            </div>
            <p style={{ fontSize: 15, color: '#D1FAE5', lineHeight: 1.6 }}>
              Restoring productivity to Rwandan bean fields through precision breeding.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#A7F3D0', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Product</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li><a href="#science" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: 15, opacity: 0.9 }}>Breeding Science</a></li>
                <li><a href="#impact" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: 15, opacity: 0.9 }}>Trial Data</a></li>
                <li><a href="#calculator" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: 15, opacity: 0.9 }}>Yield Calculator</a></li>
              </ul>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#A7F3D0', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Contact</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li><span style={{ color: '#FFFFFF', fontSize: 15, opacity: 0.9 }}>seed@umubanofr.rw</span></li>
                <li><span style={{ color: '#FFFFFF', fontSize: 15, opacity: 0.9 }}>Kigali, Rwanda</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #065F46', paddingTop: 24, fontSize: 14, color: '#A7F3D0' }}>
          © {new Date().getFullYear()} Umubano FR Seed Initiative. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
