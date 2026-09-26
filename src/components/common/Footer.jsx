import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E2E8F0',
        padding: '3rem 1.5rem 1.5rem 1.5rem',
        marginTop: 'auto'
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}
      >
        {/* Brand & Overview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Logo subtitle="Metropolitan Healthcare Grid" />
          <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.6' }}>
            Connecting city hospitals, certified blood banks, and donors in real time to prevent
            critical supply shortages and accelerate trauma care delivery.
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#059669',
              backgroundColor: '#ECFDF5',
              padding: '4px 10px',
              borderRadius: '20px',
              width: 'fit-content'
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
            Network Synchronized: 99.98% Uptime
          </div>
        </div>

        {/* Emergency Dispatch */}
        <div>
          <h4
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#0F172A',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}
          >
            EMERGENCY DISPATCH
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <li>
              <Link to="/blood-request" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Critical STAT Transfusion Request
              </Link>
            </li>
            <li>
              <Link to="/find-blood" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Real-Time City Inventory Lookup
              </Link>
            </li>
            <li>
              <Link to="/bank-inventory" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Hospital Courier Routing Portal
              </Link>
            </li>
            <li style={{ marginTop: '0.25rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#DC2626' }}>
                SOS Hotline: +1 800-BLOOD-CONNECT
              </span>
            </li>
          </ul>
        </div>

        {/* Partnership & Banking */}
        <div>
          <h4
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#0F172A',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}
          >
            PARTNERSHIP & BANKING
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <li>
              <Link to="/admin-portal" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Register Blood Bank Node
              </Link>
            </li>
            <li>
              <Link to="/bank-inventory" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Cold Chain & Logistics Verification
              </Link>
            </li>
            <li>
              <Link to="/donor-registration" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                Mobile Drive Organization
              </Link>
            </li>
            <li>
              <Link to="/admin-portal" style={{ fontSize: '0.85rem', color: '#475569', textDecoration: 'none' }}>
                City Center API Access
              </Link>
            </li>
          </ul>
        </div>

        {/* Regulatory Compliance */}
        <div>
          <h4
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#0F172A',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}
          >
            REGULATORY COMPLIANCE
          </h4>
          <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: '1.5', marginBottom: '0.85rem' }}>
            Adheres to national guidelines for blood transfusion safety, chain of custody protocols, and storage validation standards.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: '#334155',
                backgroundColor: '#F1F5F9',
                border: '1px solid #CBD5E1',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              FDA CFR 21
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: '#334155',
                backgroundColor: '#F1F5F9',
                border: '1px solid #CBD5E1',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              AABB Standards
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: '#334155',
                backgroundColor: '#F1F5F9',
                border: '1px solid #CBD5E1',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              NBC Protocol
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          paddingTop: '1.5rem',
          borderTop: '1px solid #F1F5F9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.78rem',
          color: '#64748B'
        }}
      >
        <div>
          © 2026 BloodConnect Metropolitan Healthcare Grid. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          <span>142 Linked Centers</span>
          <span>•</span>
          <span>HIPAA & ISO 15189 Certified</span>
        </div>
      </div>
    </footer>
  );
};
