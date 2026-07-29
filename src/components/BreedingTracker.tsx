import React, { useState } from 'react';
import { IconArrowRight, IconCheck, IconFlask } from './Icons';

export default function BreedingTracker() {
  const [step, setStep] = useState(0);
  const steps = [
    { name: 'F1 Hybrid', umubano: 50, desc: 'Cross Umubano (susceptible) × Vuninkingi (resistant). All progeny carry one dominant resistance gene.' },
    { name: 'BC1', umubano: 75, desc: 'Backcross to Umubano. Select resistant plants. Genome is now 75% Umubano.' },
    { name: 'BC2', umubano: 87.5, desc: 'Second backcross. Resistant progeny recover 87.5% of the elite Umubano genome.' },
    { name: 'BC3 (Commercial)', umubano: 93.75, desc: 'Third backcross. Near-isogenic line with >93% Umubano identity and full Fusarium resistance.' },
  ];

  const current = steps[step];
  const donor = 100 - current.umubano;

  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e5e7eb' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <div style={{ color: '#1a4d2e' }}><IconFlask /></div>
        <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#1a4d2e' }}>Backcross Breeding Visualizer</h3>
      </div>
      <p style={{ margin: '0 0 24px', color: '#4b5563', lineHeight: 1.6, fontSize: '0.95rem' }}>
        See how we recover the Umubano genome while retaining the single dominant resistance gene from Vuninkingi.
      </p>

      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1a4d2e' }}>{current.name}</span>
          <span style={{ fontSize: '0.875rem', color: '#4b5563' }}>Step {step + 1} of {steps.length}</span>
        </div>

        <div style={{ height: 32, display: 'flex', borderRadius: 8, overflow: 'hidden', marginBottom: 8, border: '1px solid #e5e7eb' }}>
          <div style={{ width: `${current.umubano}%`, background: '#8BC34A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1a4d2e', fontSize: 12, fontWeight: 700, transition: 'width 0.5s ease' }}>Umubano</div>
          <div style={{ width: `${donor}%`, background: '#1a4d2e', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, transition: 'width 0.5s ease' }}>Resistance</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#4b5563', flexWrap: 'wrap', gap: 8 }}>
          <span>Elite genome recovery: <strong style={{ color: '#1a4d2e' }}>{current.umubano}%</strong></span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#1a4d2e', fontWeight: 600 }}>
            <IconCheck /> Resistance gene present
          </span>
        </div>
      </div>

      <p style={{ margin: '0 0 24px', color: '#374151', lineHeight: 1.6, minHeight: 48, fontSize: '0.95rem' }}>{current.desc}</p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          style={{ padding: '10px 20px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', color: '#374151', fontWeight: 600, cursor: step === 0 ? 'not-allowed' : 'pointer', opacity: step === 0 ? 0.5 : 1, fontSize: '0.95rem' }}
        >
          Previous
        </button>
        <button
          onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
          disabled={step === steps.length - 1}
          style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#1a4d2e', color: '#fff', fontWeight: 600, cursor: step === steps.length - 1 ? 'not-allowed' : 'pointer', opacity: step === steps.length - 1 ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.95rem' }}
        >
          Next Generation <IconArrowRight />
        </button>
        {step === steps.length - 1 && (
          <button
            onClick={() => setStep(0)}
            style={{ padding: '10px 20px', borderRadius: 8, border: '1px solid #1a4d2e', background: '#f0fdf4', color: '#1a4d2e', fontWeight: 600, cursor: 'pointer', fontSize: '0.95rem' }}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
