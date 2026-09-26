import React from 'react';
import { districtDensityData } from '../../data/mockStats';
import { Radio, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DistrictDensityChart = () => {
  const { broadcastSos } = useApp();

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}
    >
      {/* Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            City-Wide Stock & District Density
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.7rem', fontWeight: 700 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#047857' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
              Optimal (&gt;350u)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#B45309' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              Moderate
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#B91C1C' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#DC2626' }} />
              Critical (&lt;100u)
            </span>
          </div>
        </div>

        <p style={{ fontSize: '0.74rem', color: '#64748B', margin: '2px 0 0 0' }}>
          Real-time inventory levels across metro municipal zones
        </p>
      </div>

      {/* Critical Shortage Alert Box */}
      <div
        style={{
          backgroundColor: '#FEF2F2',
          border: '1px solid #FECACA',
          borderRadius: '8px',
          padding: '10px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: '#FEE2E2',
              color: '#DC2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Radio size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#991B1B' }}>
              Critical Shortage: O-Negative in East Suburbs
            </div>
            <div style={{ fontSize: '0.72rem', color: '#B91C1C' }}>
              Sub-district level at 18 units (Threshold: 50). Automated donor geo-ping armed.
            </div>
          </div>
        </div>

        <button
          onClick={() => broadcastSos('O-', 850)}
          style={{
            backgroundColor: '#DC2626',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '6px',
            padding: '6px 12px',
            fontSize: '0.75rem',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          Dispatch Geofence Alert
        </button>
      </div>

      {/* 4 Zone Blocks */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '8px'
        }}
      >
        {districtDensityData.map((dist) => (
          <div
            key={dist.name}
            style={{
              backgroundColor: dist.isDeficit ? '#450A0A' : '#1E293B',
              color: '#FFFFFF',
              borderRadius: '8px',
              padding: '12px',
              border: dist.isDeficit ? '1px solid #DC2626' : '1px solid #334155',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '85px'
            }}
          >
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
              {dist.name}
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
                {dist.units} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>units</span>
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  color: dist.isDeficit ? '#FCA5A5' : '#CBD5E1',
                  fontWeight: dist.isDeficit ? 700 : 500,
                  marginTop: '2px'
                }}
              >
                {dist.banks} {typeof dist.banks === 'number' ? 'Banks' : ''}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary progress bars */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          paddingTop: '0.5rem',
          borderTop: '1px solid #F1F5F9'
        }}
      >
        {/* Whole Blood */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px' }}>
            <span style={{ fontWeight: 700, color: '#334155' }}>Whole Blood Reserves</span>
            <span style={{ fontWeight: 800, color: '#0F172A' }}>1,210 Units</span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ width: '75%', height: '100%', backgroundColor: '#10B981', borderRadius: '999px' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#64748B', marginTop: '3px' }}>
            <span>Safe minimum: 900</span>
            <span style={{ color: '#059669', fontWeight: 700 }}>Buffer: +34%</span>
          </div>
        </div>

        {/* Platelets & Plasma */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px' }}>
            <span style={{ fontWeight: 700, color: '#334155' }}>Platelet & Plasma Packs</span>
            <span style={{ fontWeight: 800, color: '#0F172A' }}>632 Units</span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ width: '55%', height: '100%', backgroundColor: '#F59E0B', borderRadius: '999px' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#64748B', marginTop: '3px' }}>
            <span>Safe minimum: 600</span>
            <span style={{ color: '#D97706', fontWeight: 700 }}>Close to Threshold</span>
          </div>
        </div>
      </div>
    </div>
  );
};
