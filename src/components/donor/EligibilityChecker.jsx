import React from 'react';
import { Check } from 'lucide-react';

export const EligibilityChecker = ({ checks, setChecks }) => {
  const toggleCheck = (key) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allEligible = Object.values(checks).every(Boolean);

  const criteria = [
    {
      id: 'age',
      title: 'Age 18 – 65',
      desc: 'Standard voluntary donor criteria'
    },
    {
      id: 'weight',
      title: 'Weight > 50 kg',
      desc: '(110 lbs minimum safe threshold)'
    },
    {
      id: 'health',
      title: 'Good Health Today',
      desc: 'No fever, flu, or recent surgery'
    },
    {
      id: 'donation',
      title: 'Last Donation > 90 Days',
      desc: 'Or first-time hero donor'
    }
  ];

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: '#FEF2F2',
              color: '#DC2626',
              fontSize: '0.75rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            01
          </span>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            30-Second Quick Eligibility Checker
          </h3>
        </div>

        <span
          style={{
            fontSize: '0.72rem',
            color: allEligible ? '#059669' : '#64748B',
            fontWeight: 700
          }}
        >
          {allEligible ? '✓ All 4 criteria met!' : 'Please complete the 4 checks below'}
        </span>
      </div>

      <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '1rem' }}>
        Tick all 4 conditions to instantly verify if you can donate today
      </p>

      {/* 4 Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '10px'
        }}
      >
        {criteria.map((item) => {
          const isChecked = checks[item.id];

          return (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              style={{
                border: isChecked ? '1px solid #DC2626' : '1px solid #E2E8F0',
                backgroundColor: isChecked ? '#FEF2F2' : '#F8FAFC',
                borderRadius: '8px',
                padding: '10px 12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                transition: 'all 0.15s ease'
              }}
            >
              <div
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '4px',
                  border: isChecked ? '1px solid #DC2626' : '1px solid #CBD5E1',
                  backgroundColor: isChecked ? '#DC2626' : '#FFFFFF',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: '2px',
                  flexShrink: 0
                }}
              >
                {isChecked && <Check size={12} strokeWidth={3} />}
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748B', marginTop: '1px' }}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
