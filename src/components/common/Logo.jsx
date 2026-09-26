import React from 'react';
import { Link } from 'react-router-dom';

export const Logo = ({ subtitle = 'CITY BLOOD NETWORK', size = 'default' }) => {
  const isSmall = size === 'small';

  return (
    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      <div
        style={{
          width: isSmall ? '34px' : '42px',
          height: isSmall ? '34px' : '42px',
          backgroundColor: '#FEE2E2',
          borderRadius: isSmall ? '10px' : '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 1px 3px rgba(220, 38, 38, 0.12)'
        }}
      >
        <svg
          width={isSmall ? '24' : '30'}
          height={isSmall ? '24' : '30'}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connector dots */}
          <circle cx="5" cy="18" r="2.5" fill="#EF4444" />
          <line x1="6.5" y1="18" x2="10" y2="18" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="1.5 1.5" />
          <circle cx="31" cy="18" r="2.5" fill="#EF4444" />
          <line x1="26" y1="18" x2="29.5" y2="18" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="1.5 1.5" />
          
          {/* Blood Drop */}
          <path
            d="M18 5C18 5 9 15.5 9 22C9 26.9706 13.0294 31 18 31C22.9706 31 27 26.9706 27 22C27 15.5 18 5 18 5Z"
            fill="#DC2626"
          />
          
          {/* Central White Cross */}
          <rect x="16.5" y="17" width="3" height="8" rx="0.75" fill="white" />
          <rect x="14" y="19.5" width="8" height="3" rx="0.75" fill="white" />
        </svg>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: isSmall ? '1.15rem' : '1.35rem',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'baseline'
          }}
        >
          <span style={{ color: '#0F172A' }}>Blood</span>
          <span style={{ color: '#DC2626' }}>Connect</span>
        </div>
        {subtitle && (
          <span
            style={{
              fontSize: '0.625rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#64748B',
              textTransform: 'uppercase',
              marginTop: '1px'
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
};
