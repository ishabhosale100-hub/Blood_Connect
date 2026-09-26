import React from 'react';
import { Logo } from '../common/Logo';
import { User, Radio } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OperationsHeader = () => {
  const { broadcastSos } = useApp();

  return (
    <header
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        padding: '0.65rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 850
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <Logo subtitle="Operations Hub" />

        <div
          className="hide-mobile"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#F8FAFC',
            border: '1px solid #E2E8F0',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: '#475569'
          }}
        >
          <span>Metropolitan Dispatch Unit</span>
          <span
            style={{
              backgroundColor: '#D1FAE5',
              color: '#065F46',
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '0.72rem',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontWeight: 700
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#10B981'
              }}
            />
            Connected
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={() => {
            broadcastSos('O-', 3400);
          }}
          style={{
            backgroundColor: '#DC2626',
            color: '#FFFFFF',
            padding: '0.45rem 0.95rem',
            borderRadius: '6px',
            fontSize: '0.8rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 1px 2px rgba(220, 38, 38, 0.2)'
          }}
        >
          <Radio size={14} />
          Dispatch Alert
        </button>

        <div
          style={{
            backgroundColor: '#F8FAFC',
            border: '1px solid #CBD5E1',
            padding: '0.4rem 0.85rem',
            borderRadius: '6px',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#334155',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#DC2626',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px'
            }}
          >
            <User size={12} />
          </div>
          Hospital Coordinator
        </div>
      </div>
    </header>
  );
};
