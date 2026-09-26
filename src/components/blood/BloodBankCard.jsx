import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ChevronRight, CheckCircle2, Truck, ShieldCheck, Building } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BloodBankCard = ({ bank, selectedGroup = 'O+' }) => {
  const { addToast } = useApp();
  const [reserved, setReserved] = useState(false);

  const handleReserve = () => {
    setReserved(true);
    addToast(`Successfully placed reservation for 1 unit of ${selectedGroup} at ${bank.name}! Courier notified.`, 'success');
  };

  // Determine progress bar color based on available units
  const units = bank.availableUnits || 10;
  const barColor = units > 10 ? '#10B981' : units > 6 ? '#F59E0B' : '#DC2626';
  const barWidth = Math.min(100, Math.max(15, (units / 20) * 100));

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        transition: 'all 0.15s ease'
      }}
    >
      {/* Header Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              backgroundColor: '#FEF2F2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#DC2626',
              flexShrink: 0
            }}
          >
            <Building size={22} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '2px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                {bank.name}
              </h3>
              {bank.badge && (
                <span
                  style={{
                    backgroundColor: '#ECFDF5',
                    color: '#065F46',
                    border: '1px solid #A7F3D0',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <ShieldCheck size={11} />
                  {bank.badge}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#64748B', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <MapPin size={13} color="#94A3B8" />
                {bank.address}
              </span>
              <span>•</span>
              <span style={{ color: '#047857', fontWeight: 600 }}>{bank.hours}</span>
            </div>
          </div>
        </div>

        {/* Blood Group Tag Box */}
        <div
          style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '8px',
            padding: '6px 12px',
            textAlign: 'center',
            minWidth: '70px',
            flexShrink: 0
          }}
        >
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#DC2626', lineHeight: 1.1 }}>
            {selectedGroup}
          </div>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#991B1B' }}>
            {bank.bloodGroupTag || 'PRBC Stock'}
          </div>
        </div>
      </div>

      {/* 3 Metrics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          padding: '10px 14px',
          backgroundColor: '#F8FAFC',
          borderRadius: '8px',
          border: '1px solid #F1F5F9'
        }}
      >
        {/* Available Units */}
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '2px' }}>
            AVAILABLE UNITS
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', marginBottom: '4px' }}>
            <span style={{ color: units <= 5 ? '#DC2626' : '#0F172A' }}>{units} Units</span>{' '}
            <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748B' }}>({bank.statusText || 'Ready'})</span>
          </div>
          <div style={{ width: '100%', height: '4px', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ width: `${barWidth}%`, height: '100%', backgroundColor: barColor, borderRadius: '999px' }} />
          </div>
        </div>

        {/* Distance & Courier */}
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '2px' }}>
            DISTANCE & COURIER
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>
            {bank.distanceKm} km <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748B' }}>away</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
            <Truck size={12} />
            <span>~{bank.courierTime}</span>
          </div>
        </div>

        {/* Verification Sync */}
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '2px' }}>
            VERIFICATION SYNC
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
            {bank.verificationSync}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
            {bank.verificationMethod}
          </div>
        </div>
      </div>

      {/* Action Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          paddingTop: '4px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={handleReserve}
            disabled={reserved}
            style={{
              backgroundColor: reserved ? '#059669' : '#DC2626',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '6px',
              padding: '0.5rem 1rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: reserved ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'background-color 0.15s ease'
            }}
          >
            {reserved ? <CheckCircle2 size={14} /> : null}
            {reserved ? 'Units Reserved' : 'Reserve Units'}
          </button>

          <a
            href={`tel:${bank.phone}`}
            style={{
              backgroundColor: '#FFFFFF',
              color: '#334155',
              border: '1px solid #CBD5E1',
              borderRadius: '6px',
              padding: '0.5rem 0.85rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textDecoration: 'none'
            }}
          >
            <Phone size={13} />
            {bank.phone}
          </a>
        </div>

        <Link
          to={`/blood-bank-details/${bank.id}`}
          style={{
            color: '#334155',
            fontSize: '0.8rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            textDecoration: 'none'
          }}
        >
          View Full Bank Inventory
          <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
};
