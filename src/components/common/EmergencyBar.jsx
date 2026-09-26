import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const EmergencyBar = () => {
  const navigate = useNavigate();
  const { broadcastSos } = useApp();

  return (
    <div
      style={{
        backgroundColor: '#DC2626',
        color: '#FFFFFF',
        fontSize: '0.75rem',
        fontWeight: 600,
        padding: '6px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        borderBottom: '1px solid #B91C1C'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 0 0 2px rgba(255,255,255,0.4)',
              animation: 'pulse 1.5s infinite'
            }}
          />
          <span style={{ letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            CITY BLOOD EMERGENCY DISPATCHER: <span style={{ color: '#FEF08A' }}>ACTIVE</span>
          </span>
        </div>

        <span style={{ opacity: 0.5 }}>|</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Phone size={13} />
          <span>24/7 Priority SOS: <strong style={{ color: '#FFFFFF' }}>+1 800-BLOOD-CONNECT</strong></span>
        </div>

        <span style={{ opacity: 0.5 }} className="hide-mobile">|</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="hide-mobile">
          <span
            style={{
              display: 'inline-block',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#4ADE80'
            }}
          />
          <span style={{ color: '#F1F5F9' }}>Live Regional Sync: 142 Banks</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={() => {
            broadcastSos('O-', 3400);
            navigate('/blood-request');
          }}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#DC2626',
            padding: '3px 10px',
            borderRadius: '4px',
            fontSize: '0.72rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            border: 'none',
            transition: 'background-color 0.15s ease'
          }}
        >
          <Zap size={12} fill="#DC2626" />
          Urgent Dispatch
        </button>
      </div>
    </div>
  );
};
