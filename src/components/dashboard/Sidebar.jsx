import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Building2, 
  ShieldCheck, 
  ClipboardList, 
  Home, 
  Search, 
  ListFilter, 
  HeartHandshake
} from 'lucide-react';

export const Sidebar = () => {
  return (
    <aside className="dashboard-sidebar">
      {/* Red SOS Banner */}
      <div
        style={{
          margin: '0 0.75rem 1.25rem 0.75rem',
          backgroundColor: '#B91C1C',
          color: '#FFFFFF',
          padding: '0.6rem 0.85rem',
          borderRadius: '6px',
          fontSize: '0.78rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 2px 4px rgba(185, 28, 28, 0.25)'
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
            animation: 'pulse 1.5s infinite'
          }}
        />
        <span>🚨 SOS: +1 800-BLOOD-CONNECT</span>
      </div>

      {/* Operations Section */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div
          style={{
            padding: '0 1rem 0.4rem 1rem',
            fontSize: '0.68rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: '#64748B',
            textTransform: 'uppercase'
          }}
        >
          OPERATIONS
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <NavLink
            to="/bank-inventory"
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: isActive ? '#DC2626' : '#334155',
              backgroundColor: isActive ? '#FEF2F2' : 'transparent',
              borderLeft: isActive ? '3px solid #DC2626' : '3px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.15s ease'
            })}
          >
            <Building2 size={16} />
            <span>Bank Inventory</span>
          </NavLink>

          <NavLink
            to="/admin-portal"
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: isActive ? '#DC2626' : '#334155',
              backgroundColor: isActive ? '#FEF2F2' : 'transparent',
              borderLeft: isActive ? '3px solid #DC2626' : '3px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.15s ease'
            })}
          >
            <ShieldCheck size={16} />
            <span>Admin Portal</span>
          </NavLink>

          <NavLink
            to="/blood-request"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: '#334155',
              borderLeft: '3px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.15s ease'
            }}
          >
            <ClipboardList size={16} />
            <span>Requests Queue</span>
          </NavLink>
        </nav>
      </div>

      {/* Public Views Section */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            padding: '0 1rem 0.4rem 1rem',
            fontSize: '0.68rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            color: '#64748B',
            textTransform: 'uppercase'
          }}
        >
          PUBLIC VIEWS
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <NavLink
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 500,
              color: '#475569',
              textDecoration: 'none'
            }}
          >
            <Home size={16} />
            <span>Home Portal</span>
          </NavLink>

          <NavLink
            to="/find-blood"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 500,
              color: '#475569',
              textDecoration: 'none'
            }}
          >
            <Search size={16} />
            <span>Find Blood</span>
          </NavLink>

          <NavLink
            to="/search-results"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 500,
              color: '#475569',
              textDecoration: 'none'
            }}
          >
            <ListFilter size={16} />
            <span>Search Results</span>
          </NavLink>

          <NavLink
            to="/donor-registration"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.55rem 1rem',
              fontSize: '0.84rem',
              fontWeight: 500,
              color: '#475569',
              textDecoration: 'none'
            }}
          >
            <HeartHandshake size={16} />
            <span>Become a Donor</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Grid Status Box */}
      <div
        style={{
          margin: '0.75rem',
          padding: '0.85rem',
          backgroundColor: '#F8FAFC',
          borderRadius: '8px',
          border: '1px solid #E2E8F0'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#334155' }}>Grid Network</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669' }}>99.98%</span>
        </div>
        <div
          style={{
            height: '5px',
            backgroundColor: '#E2E8F0',
            borderRadius: '999px',
            overflow: 'hidden',
            marginBottom: '6px'
          }}
        >
          <div
            style={{
              width: '99.98%',
              height: '100%',
              backgroundColor: '#10B981',
              borderRadius: '999px'
            }}
          />
        </div>
        <div style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 500 }}>
          142 Linked Blood Centers
        </div>
      </div>
    </aside>
  );
};
