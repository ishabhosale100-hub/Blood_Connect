import React, { useState } from 'react';
import { MapPin, Navigation, Radio, Maximize2, Shield } from 'lucide-react';

export const GISMapPreview = () => {
  const [activePin, setActivePin] = useState('metro');
  const [isExpanded, setIsExpanded] = useState(false);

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
        gap: '0.85rem'
      }}
    >
      {/* Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#FEF2F2',
                color: '#DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Navigation size={12} />
            </div>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              GIS Grid Overview
            </h4>
          </div>

          <span
            style={{
              backgroundColor: '#F1F5F9',
              color: '#475569',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            10 km active scope
          </span>
        </div>

        <p style={{ fontSize: '0.74rem', color: '#64748B', lineHeight: '1.4' }}>
          Live route travel times with current central metro traffic parameters.
        </p>
      </div>

      {/* Interactive Map Visual */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: isExpanded ? '320px' : '200px',
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#E5E7EB',
          transition: 'height 0.25s ease'
        }}
      >
        {/* SVG Styled Cartography */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 400 240"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          {/* Base terrain */}
          <rect width="400" height="240" fill="#F1F5F9" />
          
          {/* Parks & zones */}
          <path d="M40 20 Q120 40 100 110 T60 180 Z" fill="#E2E8F0" opacity="0.6" />
          <path d="M280 80 Q340 60 380 120 T300 200 Z" fill="#DCFCE7" opacity="0.4" />
          
          {/* River */}
          <path
            d="M-20 180 C80 170 120 110 200 90 C280 70 320 20 420 10"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="18"
            strokeLinecap="round"
          />

          {/* Grid lines / streets */}
          <line x1="0" y1="60" x2="400" y2="60" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="0" y1="120" x2="400" y2="120" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="0" y1="180" x2="400" y2="180" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="80" y1="0" x2="80" y2="240" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="160" y1="0" x2="160" y2="240" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="260" y1="0" x2="260" y2="240" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="340" y1="0" x2="340" y2="240" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Transit route highlight (dotted crimson line to Metro Red Cross) */}
          <path
            d="M160 120 L210 120 L210 75"
            fill="none"
            stroke="#DC2626"
            strokeWidth="3.5"
            strokeDasharray="4 2"
          />

          {/* Radar Circles around central node */}
          <circle cx="210" cy="75" r="50" fill="none" stroke="#DC2626" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
          <circle cx="210" cy="75" r="90" fill="none" stroke="#DC2626" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.25" />

          {/* Pin 1: Metro Red Cross (Active Center) */}
          <g transform="translate(210, 75)" style={{ cursor: 'pointer' }} onClick={() => setActivePin('metro')}>
            <circle cx="0" cy="0" r="14" fill="#DC2626" opacity="0.25">
              <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          {/* Pin 2: St. Jude (160, 150) */}
          <g transform="translate(140, 140)" style={{ cursor: 'pointer' }} onClick={() => setActivePin('stjude')}>
            <circle cx="0" cy="0" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Pin 3: City Rotary (80, 90) */}
          <g transform="translate(90, 85)" style={{ cursor: 'pointer' }} onClick={() => setActivePin('rotary')}>
            <circle cx="0" cy="0" r="6" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Pin 4: Apex (290, 160) */}
          <g transform="translate(300, 150)" style={{ cursor: 'pointer' }} onClick={() => setActivePin('apex')}>
            <circle cx="0" cy="0" r="6" fill="#64748B" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Map Top Badges */}
        <div
          style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #E2E8F0',
            padding: '3px 8px',
            borderRadius: '4px',
            fontSize: '0.68rem',
            fontWeight: 700,
            color: '#DC2626',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#DC2626' }} />
          4 Nodes in Range
        </div>

        <div
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #E2E8F0',
            padding: '3px 8px',
            borderRadius: '4px',
            fontSize: '0.68rem',
            fontWeight: 600,
            color: '#475569',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}
        >
          Zoom: 1:25,000
        </div>

        {/* Bottom floating travel times overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            right: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.96)',
            borderRadius: '6px',
            padding: '6px 10px',
            border: '1px solid #E2E8F0',
            fontSize: '0.72rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.06)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
            <span style={{ fontWeight: 700, color: '#0F172A' }}>Metro Red Cross Central</span>
            <span style={{ fontWeight: 800, color: '#DC2626' }}>1.8 km (8m)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#64748B' }}>St. Jude University Hosp.</span>
            <span style={{ fontWeight: 600, color: '#334155' }}>3.4 km (14m)</span>
          </div>
        </div>
      </div>

      {/* Footer Details */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#64748B' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Radio size={12} color="#059669" />
          Ambulance GPS Synchronized
        </span>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '3px',
            color: '#2563EB',
            fontWeight: 700,
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          <Maximize2 size={11} />
          {isExpanded ? 'Collapse Map' : 'Expand Full Map'}
        </button>
      </div>
    </div>
  );
};
