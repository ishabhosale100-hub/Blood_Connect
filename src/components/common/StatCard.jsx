import React from 'react';

export const StatCard = ({
  title,
  value,
  unit = '',
  subtitle,
  icon: Icon,
  iconBg = '#FEF2F2',
  iconColor = '#DC2626',
  badge,
  badgeType = 'green',
  footerLeft,
  footerRight,
  isAlert = false,
  actionLink
}) => {
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '10px',
        border: isAlert ? '1px solid #FECACA' : '1px solid #E2E8F0',
        padding: '1.1rem 1.25rem',
        boxShadow: isAlert ? '0 2px 8px rgba(220, 38, 38, 0.08)' : '0 1px 3px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative'
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.05em',
              color: isAlert ? '#DC2626' : '#64748B',
              textTransform: 'uppercase'
            }}
          >
            {title}
          </span>
          {Icon && (
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: iconBg,
                color: iconColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Icon size={16} />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '0.4rem' }}>
          <span
            style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              color: isAlert ? '#B91C1C' : '#0F172A',
              letterSpacing: '-0.02em',
              lineHeight: 1.1
            }}
          >
            {value}
          </span>
          {unit && (
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>
              {unit}
            </span>
          )}
        </div>

        {subtitle && (
          <p style={{ fontSize: '0.78rem', color: isAlert ? '#991B1B' : '#475569', marginBottom: '0.65rem', lineHeight: '1.4' }}>
            {subtitle}
          </p>
        )}
      </div>

      {(footerLeft || footerRight || actionLink) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.65rem',
            borderTop: '1px solid #F1F5F9',
            fontSize: '0.74rem',
            fontWeight: 600
          }}
        >
          {footerLeft && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#059669' }}>
              {footerLeft}
            </div>
          )}
          {footerRight && (
            <div style={{ color: '#64748B' }}>
              {footerRight}
            </div>
          )}
          {actionLink && (
            <button
              onClick={actionLink.onClick}
              style={{
                color: '#DC2626',
                fontWeight: 700,
                fontSize: '0.75rem',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {actionLink.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
