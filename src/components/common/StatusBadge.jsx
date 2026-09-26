import React from 'react';

export const StatusBadge = ({ status, type, size = 'default' }) => {
  let bg = '#F1F5F9';
  let text = '#475569';
  let border = '#E2E8F0';

  const s = String(status || '').toLowerCase();

  if (s.includes('healthy') || s.includes('optimal') || s.includes('active') || s.includes('validated') || s.includes('ready') || s.includes('in stock') || s.includes('approved')) {
    bg = '#ECFDF5';
    text = '#047857';
    border = '#A7F3D0';
  } else if (s.includes('moderate') || s.includes('pending') || s.includes('high priority') || s.includes('review')) {
    bg = '#FFFBEB';
    text = '#B45309';
    border = '#FDE68A';
  } else if (s.includes('critical') || s.includes('stat') || s.includes('deficit') || s.includes('low') || s.includes('missing') || s.includes('alert')) {
    bg = '#FEF2F2';
    text = '#B91C1C';
    border = '#FECACA';
  } else if (s.includes('routine') || s.includes('scheduled')) {
    bg = '#EFF6FF';
    text = '#1D4ED8';
    border = '#BFDBFE';
  }

  const isSmall = size === 'small';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: isSmall ? '2px 6px' : '3px 8px',
        borderRadius: '999px',
        fontSize: isSmall ? '0.68rem' : '0.74rem',
        fontWeight: 700,
        backgroundColor: bg,
        color: text,
        border: `1px solid ${border}`,
        whiteSpace: 'nowrap'
      }}
    >
      <span
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          backgroundColor: text
        }}
      />
      {status}
    </span>
  );
};
