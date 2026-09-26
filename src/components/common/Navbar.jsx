import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Logo } from './Logo';
import { PlusCircle, User, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Blood', path: '/find-blood' },
    { name: 'Search Results', path: '/search-results' },
    { name: 'Bank Inventory', path: '/bank-inventory' },
    { name: 'Request Blood', path: '/blood-request' },
    { name: 'Become a Donor', path: '/donor-registration' },
    { name: 'Admin Portal', path: '/admin-portal' }
  ];

  return (
    <nav
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        position: 'sticky',
        top: 0,
        zIndex: 900,
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0.75rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}
      >
        {/* Brand Logo */}
        <Logo subtitle="Citywide Medical Grid" />

        {/* Desktop Nav Links */}
        <div
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-item active' : 'nav-item'
              }
              style={({ isActive }) => ({
                padding: '0.45rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: isActive ? '#DC2626' : '#475569',
                backgroundColor: isActive ? '#FEF2F2' : 'transparent',
                transition: 'all 0.15s ease',
                textDecoration: 'none',
                whiteSpace: 'nowrap'
              })}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Action Buttons */}
        <div
          className="desktop-actions"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <Link
            to="/blood-request"
            style={{
              backgroundColor: '#DC2626',
              color: '#FFFFFF',
              padding: '0.5rem 1.1rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textDecoration: 'none',
              boxShadow: '0 1px 2px rgba(220, 38, 38, 0.2)',
              transition: 'background-color 0.15s ease'
            }}
          >
            <PlusCircle size={16} />
            Post Request
          </Link>

          <Link
            to="/admin-portal"
            style={{
              backgroundColor: '#F8FAFC',
              color: '#334155',
              border: '1px solid #CBD5E1',
              padding: '0.45rem 0.85rem',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textDecoration: 'none',
              transition: 'all 0.15s ease'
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
            Hospital Staff
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            padding: '6px',
            borderRadius: '6px',
            color: '#334155'
          }}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            borderTop: '1px solid #E2E8F0',
            backgroundColor: '#FFFFFF',
            padding: '1rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '0.6rem 0.8rem',
                borderRadius: '6px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: isActive ? '#DC2626' : '#334155',
                backgroundColor: isActive ? '#FEF2F2' : 'transparent',
                textDecoration: 'none'
              })}
            >
              {link.name}
            </NavLink>
          ))}
          <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Link
              to="/blood-request"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                padding: '0.75rem',
                borderRadius: '6px',
                textAlign: 'center',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              Post Emergency Request
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .desktop-nav, .desktop-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
};
