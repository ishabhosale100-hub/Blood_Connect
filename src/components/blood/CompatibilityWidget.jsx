import React from 'react';
import { Info } from 'lucide-react';
import { bloodCompatibility } from '../../data/mockStats';

export const CompatibilityWidget = ({ selectedGroup = 'O+' }) => {
  const comp = bloodCompatibility[selectedGroup] || bloodCompatibility['O+'];

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.1rem 1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
        <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          {selectedGroup} Transfusion Compatibility
        </h4>
        <Info size={15} color="#94A3B8" />
      </div>

      <p style={{ fontSize: '0.76rem', color: '#64748B', marginBottom: '0.75rem' }}>
        Patients with <strong>{selectedGroup}</strong> can receive red blood cells from:
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        {comp.receiveFrom.map((grp) => (
          <span
            key={grp}
            style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#B91C1C',
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {grp}
          </span>
        ))}
      </div>

      <div style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: '#475569', fontStyle: 'italic' }}>
        Clinical Rule: {comp.role}
      </div>
    </div>
  );
};
