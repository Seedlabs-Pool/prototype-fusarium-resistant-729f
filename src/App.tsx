import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Problem from './Problem';
import Science from './Science';
import Trials from './Trials';
import Calculator from './Calculator';
import Audience from './Audience';
import Footer from './Footer';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: '#111827', backgroundColor: '#F0FDF4', minHeight: '100vh' }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { line-height: 1.6; }
        h1, h2, h3 { line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; }
        button { cursor: pointer; border: none; font-family: inherit; }
        input, select { font-family: inherit; font-size: 1rem; }
        ::selection { background: #A7F3D0; color: #064E3B; }
        .container { width: 100%; max-width: 1200px; margin-left: auto; margin-right: auto; padding-left: 16px; padding-right: 16px; }
        @media (min-width: 640px) { .container { padding-left: 24px; padding-right: 24px; } }
        @media (min-width: 1024px) { .container { padding-left: 32px; padding-right: 32px; } }
      `}</style>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Science />
        <Trials />
        <Calculator />
        <Audience />
      </main>
      <Footer />
    </div>
  );
}
