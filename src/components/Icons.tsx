import React from 'react';

export const Logo = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Umubano FXR seed logo">
    <rect width="44" height="44" rx="12" fill="#1a4d2e"/>
    <path d="M22 34C22 34 32 28 32 18C32 12 28 8 22 8C16 8 12 12 12 18C12 28 22 34 22 34Z" fill="#8BC34A"/>
    <path d="M22 34V18" stroke="#1a4d2e" strokeWidth="2" strokeLinecap="round"/>
    <path d="M22 18C24 14 28 12 30 14" stroke="#1a4d2e" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const defaults = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': 'true' as const };

export const IconShield = () => (
  <svg {...defaults}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
);

export const IconSprout = () => (
  <svg {...defaults}><path d="M12 22v-4"/><path d="M12 14a4 4 0 0 1 4-4h4v1a4 4 0 0 1-4 4h-4z"/><path d="M12 14a4 4 0 0 0-4-4H4v1a4 4 0 0 0 4 4h4z"/></svg>
);

export const IconTrendingUp = () => (
  <svg {...defaults}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
);

export const IconUsers = () => (
  <svg {...defaults}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);

export const IconFlask = () => (
  <svg {...defaults}><path d="M10 2v7.31"/><path d="M14 2v7.31"/><path d="M8.5 2h7"/><path d="M14 9.3a6 6 0 0 1 3.5 5.7 6 6 0 0 1-12 0 6 6 0 0 1 3.5-5.7"/></svg>
);

export const IconArrowRight = () => (
  <svg {...defaults}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
);

export const IconCheck = () => (
  <svg {...defaults}><polyline points="20 6 9 17 4 12"/></svg>
);

export const IconFungus = () => (
  <svg {...defaults}><path d="M12 2a5 5 0 0 0-5 5c0 2 1.5 3.5 3 4.5V12a5 5 0 0 0 10 0v-.5c1.5-1 3-2.5 3-4.5a5 5 0 0 0-5-5z"/><path d="M10 12v4a2 2 0 0 0 4 0v-4"/><path d="M12 16v4"/><path d="M8 22h8"/></svg>
);
