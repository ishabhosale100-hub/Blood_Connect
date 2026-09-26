import React, { useState } from 'react';
import { Radio, Zap, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const UrgentBroadcastCard = ({ bloodGroup = 'O+' }) => {
  const { broadcastSos } = useApp();
  const [broadcasting, setBroadcasting] = useState(false);

  const handleBroadcast = () => {
    setBroadcasting(true);
    broadcastSos(bloodGroup, 3400);
    setTimeout(() => {
      setBroadcasting(false);
    }, 2000);
  };

  return (
    <div
      style={{
        backgroundColor: '#DC2626',
        color: '#FFFFFF',
        borderRadius: '12px',
        padding: '1.25rem',
        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Radio size={16} color="#FFFFFF" />
        </div>
        <div>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1.1 }}>
            Can't find enough units?
          </div>
          <div
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: '#FEE2E2',
              textTransform: 'uppercase'
            }}
          >
            URGENT GRID BROADCAST
          </div>
        </div>
      </div>

      <p style={{ fontSize: '0.8rem', lineHeight: '1.45', color: '#FEF2F2' }}>
        Broadcast an Urgent Request directly to <strong style={{ color: '#FFFFFF', textDecoration: 'underline' }}>3,400+ verified nearby {bloodGroup} donors</strong> in a single click. Immediate trauma response protocol.
      </p>

      <button
        onClick={handleBroadcast}
        disabled={broadcasting}
        style={{
          backgroundColor: '#FFFFFF',
          color: '#DC2626',
          border: 'none',
          borderRadius: '8px',
          padding: '0.65rem 1rem',
          fontSize: '0.86rem',
          fontWeight: 800,
          cursor: broadcasting ? 'wait' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transition: 'transform 0.1s ease'
        }}
      >
        <Zap size={15} fill="#DC2626" />
        {broadcasting ? 'Pinging Donors...' : '1-Click SOS Broadcast'}
      </button>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          fontSize: '0.68rem',
          color: '#FEE2E2',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '0.5rem'
        }}
      >
        <ShieldCheck size={12} />
        Free Emergency Dispatch Protocol | AABB Compliant
      </div>
    </div>
  );
};
