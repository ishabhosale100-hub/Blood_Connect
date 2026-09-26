import React from 'react';
import { StatusBadge } from '../common/StatusBadge';
import { useApp } from '../../context/AppContext';

export const BloodAvailabilityCard = ({ item }) => {
  const { adjustInventory } = useApp();
  const isCritical = item.isCritical || item.status === 'Critical';

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '10px',
        border: isCritical ? '1px solid #FCA5A5' : '1px solid #E2E8F0',
        borderLeft: isCritical ? '4px solid #DC2626' : '1px solid #E2E8F0',
        padding: '1rem',
        boxShadow: isCritical ? '0 4px 10px rgba(220, 38, 38, 0.08)' : '0 1px 3px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.15s ease'
      }}
    >
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: isCritical ? '#FEE2E2' : '#F1F5F9',
                color: isCritical ? '#DC2626' : '#0F172A',
                fontWeight: 800,
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {item.type}
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0F172A', lineHeight: 1.1 }}>
                {item.group} {item.rh === '+' ? 'Positive' : 'Negative'}
              </div>
            </div>
          </div>

          <StatusBadge status={item.status} size="small" />
        </div>

        <div
          style={{
            fontSize: '0.72rem',
            color: isCritical ? '#B91C1C' : '#64748B',
            fontWeight: isCritical ? 600 : 500,
            marginBottom: '0.85rem',
            minHeight: '1.8rem',
            lineHeight: '1.3'
          }}
        >
          {item.category}
        </div>

        {/* 4 Components breakdown */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '4px',
            backgroundColor: '#F8FAFC',
            borderRadius: '6px',
            padding: '8px 6px',
            textAlign: 'center',
            marginBottom: '0.85rem',
            border: '1px solid #F1F5F9'
          }}
        >
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748B' }}>WB</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>{item.wb}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748B' }}>PRBC</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: isCritical && item.prbc <= 1 ? '#DC2626' : '#0F172A' }}>
              {item.prbc}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748B' }}>PC</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>{item.pc}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748B' }}>FFP</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>{item.ffp}</div>
          </div>
        </div>
      </div>

      {/* Footer / Action */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.65rem',
          borderTop: '1px solid #F1F5F9'
        }}
      >
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
          Total: <strong style={{ color: isCritical ? '#DC2626' : '#0F172A' }}>{item.total} Units</strong>
        </span>

        {isCritical ? (
          <button
            onClick={() => adjustInventory(item.type, 5)}
            style={{
              backgroundColor: '#DC2626',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 10px',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            + Urgent Restock
          </button>
        ) : (
          <button
            onClick={() => adjustInventory(item.type, 1)}
            style={{
              background: 'none',
              border: 'none',
              color: '#DC2626',
              fontSize: '0.74rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '2px'
            }}
          >
            + Quick Add
          </button>
        )}
      </div>
    </div>
  );
};
