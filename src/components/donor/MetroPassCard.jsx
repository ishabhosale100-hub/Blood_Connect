import React from 'react';
import { ShieldCheck, QrCode, Download, Share2, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MetroPassCard = ({
  donorName = 'Elena Vance',
  bloodGroup = 'O-',
  district = 'Downtown Central District'
}) => {
  const { addToast } = useApp();

  const handleSaveToWallet = () => {
    addToast('Digital MetroPass ID saved to your device wallet!', 'success');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast('Invitation link copied to clipboard!', 'info');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* MetroPass Credential Card */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          padding: '1.25rem',
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="#DC2626" />
              MetroPass ID
            </div>
            <div style={{ fontSize: '0.7rem', color: '#64748B' }}>Digital Health Credential</div>
          </div>

          <span
            style={{
              backgroundColor: '#ECFDF5',
              color: '#065F46',
              border: '1px solid #A7F3D0',
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            Active Lifesaver
          </span>
        </div>

        {/* Digital Wallet Card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #991B1B 0%, #DC2626 50%, #B91C1C 100%)',
            color: '#FFFFFF',
            borderRadius: '10px',
            padding: '1.25rem',
            boxShadow: '0 8px 16px -2px rgba(220, 38, 38, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '170px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle background drop pattern */}
          <div
            style={{
              position: 'absolute',
              right: '-10px',
              bottom: '-15px',
              opacity: 0.1,
              pointerEvents: 'none'
            }}
          >
            <svg width="120" height="120" viewBox="0 0 36 36" fill="white">
              <path d="M18 5C18 5 9 15.5 9 22C9 26.9706 13.0294 31 18 31C22.9706 31 27 26.9706 27 22C27 15.5 18 5 18 5Z" />
            </svg>
          </div>

          {/* Top row of card */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.05em', color: '#FEE2E2', textTransform: 'uppercase' }}>
                DONOR NAME
              </div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.01em', marginTop: '2px' }}>
                {donorName || 'Elena Vance'}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#FECACA' }}>
                {district || 'Downtown Central District'}
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                color: '#DC2626',
                borderRadius: '8px',
                padding: '4px 10px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ fontSize: '0.6rem', fontWeight: 800, color: '#991B1B' }}>TYPE</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, lineHeight: 1 }}>{bloodGroup}</div>
            </div>
          </div>

          {/* Bottom row of card */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '4px',
                  borderRadius: '4px',
                  color: '#0F172A',
                  display: 'flex'
                }}
              >
                <QrCode size={30} />
              </div>
              <div style={{ fontSize: '0.68rem', lineHeight: '1.3' }}>
                <div style={{ color: '#FEE2E2' }}>MEMBERSHIP SINCE</div>
                <div style={{ fontWeight: 700 }}>Today</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#FECACA' }}>
                  ID: MEDID-8821-{bloodGroup.replace('+', 'P').replace('-', 'N')}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1 }}>0</div>
              <div style={{ fontSize: '0.62rem', color: '#FEE2E2' }}>Donations Saved</div>
            </div>
          </div>
        </div>

        {/* Tier text */}
        <div style={{ marginTop: '1rem', padding: '8px 10px', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid #F1F5F9' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={13} color="#DC2626" />
            Tier: City Guardian (Level 1) • 1st Donation Pending
          </div>
          <div style={{ fontSize: '0.7rem', color: '#64748B', marginTop: '2px' }}>
            Complete your initial donation to unlock the verified "City Hero" community badge.
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '0.85rem' }}>
          <button
            onClick={handleSaveToWallet}
            style={{
              backgroundColor: '#F1F5F9',
              color: '#334155',
              border: '1px solid #CBD5E1',
              padding: '6px 10px',
              borderRadius: '6px',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Download size={13} />
            Save to Wallet
          </button>

          <button
            onClick={handleShare}
            style={{
              backgroundColor: '#F1F5F9',
              color: '#334155',
              border: '1px solid #CBD5E1',
              padding: '6px 10px',
              borderRadius: '6px',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Share2 size={13} />
            Share Invite
          </button>
        </div>
      </div>

      {/* Recent Registrations Widget */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          padding: '1rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0F172A' }}>
            Recent Registrations
          </span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#FEE2E2', color: '#DC2626', fontSize: '9px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                DK
              </span>
              <strong style={{ color: '#0F172A' }}>David K.</strong>
            </div>
            <span style={{ color: '#64748B', fontSize: '0.7rem' }}>2m ago • West End</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#ECFDF5', color: '#059669', fontSize: '9px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                MR
              </span>
              <strong style={{ color: '#0F172A' }}>Marcus R.</strong>
            </div>
            <span style={{ color: '#64748B', fontSize: '0.7rem' }}>7m ago • Midtown</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#EFF6FF', color: '#2563EB', fontSize: '9px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ST
              </span>
              <strong style={{ color: '#0F172A' }}>Sarah T.</strong>
            </div>
            <span style={{ color: '#64748B', fontSize: '0.7rem' }}>14m ago • South Bay</span>
          </div>
        </div>
      </div>
    </div>
  );
};
