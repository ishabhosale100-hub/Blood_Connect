import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { CompatibilityWidget } from '../components/blood/CompatibilityWidget';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Truck
} from 'lucide-react';

export const FindBloodPage = () => {
  const navigate = useNavigate();
  const { searchParams, setSearchParams } = useApp();

  const [bloodGroup, setBloodGroup] = useState(searchParams.bloodGroup || 'O+');
  const [component, setComponent] = useState(searchParams.component || 'Packed Red Blood Cells (PRBC)');
  const [district, setDistrict] = useState(searchParams.district || 'All Districts');
  const [radius, setRadius] = useState(searchParams.radius || '10 km');
  const [inStockOnly, setInStockOnly] = useState(true);
  const [open247Only, setOpen247Only] = useState(false);
  const [urgency, setUrgency] = useState('urgent');

  const bloodGroups = [
    { type: 'O+', desc: 'Universal Red Cell (+)' },
    { type: 'O-', desc: 'Universal Emergency STAT' },
    { type: 'A+', desc: 'Platelet Preferred' },
    { type: 'A-', desc: 'High Demand Specialist' },
    { type: 'B+', desc: 'Metropolitan Grid' },
    { type: 'B-', desc: 'Rare Match Priority' },
    { type: 'AB+', desc: 'Universal Recipient' },
    { type: 'AB-', desc: 'Ultra Rare Group' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({
      bloodGroup,
      component,
      district,
      radius,
      inStockOnly,
      open247Only,
      urgency
    });
    navigate('/search-results');
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content" style={{ padding: '2.5rem 1.5rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: '2rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#DC2626',
                backgroundColor: '#FEF2F2',
                padding: '3px 10px',
                borderRadius: '999px',
                marginBottom: '0.5rem'
              }}
            >
              <Search size={13} />
              METROPOLITAN INVENTORY LOCATOR
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Find Blood Components
            </h1>
            <p style={{ fontSize: '0.88rem', color: '#64748B', marginTop: '4px' }}>
              Locate verified blood banks with active cold-chain compliance and available reserves.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'flex-start'
            }}
          >
            {/* Left Form Column */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '1.75rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}
            >
              <form onSubmit={handleSearch}>
                {/* 1. Blood Group Selection */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '8px' }}>
                    1. Select Blood Group Required
                  </label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                      gap: '8px'
                    }}
                  >
                    {bloodGroups.map((bg) => {
                      const isSelected = bloodGroup === bg.type;
                      return (
                        <div
                          key={bg.type}
                          onClick={() => setBloodGroup(bg.type)}
                          style={{
                            border: isSelected ? '2px solid #DC2626' : '1px solid #E2E8F0',
                            backgroundColor: isSelected ? '#FEF2F2' : '#FFFFFF',
                            borderRadius: '8px',
                            padding: '10px 12px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: isSelected ? '#DC2626' : '#0F172A' }}>
                            {bg.type}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: isSelected ? '#991B1B' : '#64748B', marginTop: '2px' }}>
                            {bg.desc}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Blood Component & Urgency */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                      2. Component Type
                    </label>
                    <select
                      value={component}
                      onChange={(e) => setComponent(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#0F172A',
                        backgroundColor: '#F8FAFC'
                      }}
                    >
                      <option value="Packed Red Blood Cells (PRBC)">Packed Red Blood Cells (PRBC)</option>
                      <option value="Whole Blood (WB)">Whole Blood (WB)</option>
                      <option value="Platelet Concentrates (PC)">Platelet Concentrates (PC)</option>
                      <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                      <option value="Cryoprecipitate">Cryoprecipitate</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                      3. Clinical Urgency
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                      {[
                        { id: 'stat', label: 'STAT', sub: '<30m' },
                        { id: 'urgent', label: 'Urgent', sub: '<4h' },
                        { id: 'routine', label: 'Routine', sub: '24-48h' }
                      ].map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setUrgency(u.id)}
                          style={{
                            padding: '8px 4px',
                            borderRadius: '6px',
                            border: urgency === u.id ? '2px solid #DC2626' : '1px solid #CBD5E1',
                            backgroundColor: urgency === u.id ? '#DC2626' : '#FFFFFF',
                            color: urgency === u.id ? '#FFFFFF' : '#334155',
                            cursor: 'pointer',
                            textAlign: 'center'
                          }}
                        >
                          <div style={{ fontSize: '0.78rem', fontWeight: 800 }}>{u.label}</div>
                          <div style={{ fontSize: '0.65rem', opacity: 0.85 }}>{u.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. Location & Radius */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                      4. Metro District
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#0F172A',
                        backgroundColor: '#F8FAFC'
                      }}
                    >
                      <option value="All Districts">All Districts (Citywide)</option>
                      <option value="Central District">Central District (Downtown Hub)</option>
                      <option value="North Sector">North Sector</option>
                      <option value="South District">South District</option>
                      <option value="East Suburbs">East Suburbs</option>
                      <option value="West Suburb">West Suburb</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                      5. Search Radius
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                      {['5 km', '10 km', '20 km', '50 km'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRadius(r)}
                          style={{
                            padding: '9px 4px',
                            borderRadius: '6px',
                            border: radius === r ? '2px solid #DC2626' : '1px solid #CBD5E1',
                            backgroundColor: radius === r ? '#FEF2F2' : '#FFFFFF',
                            color: radius === r ? '#DC2626' : '#334155',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                          }}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.75rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#334155', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      style={{ accentColor: '#DC2626', width: '16px', height: '16px' }}
                    />
                    Only show banks with units currently In Stock (Ready)
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#334155', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={open247Only}
                      onChange={(e) => setOpen247Only(e.target.checked)}
                      style={{ accentColor: '#DC2626', width: '16px', height: '16px' }}
                    />
                    Only show facilities open 24 Hours / 7 Days
                  </label>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#DC2626',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.85rem',
                    fontSize: '1rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 10px rgba(220, 38, 38, 0.25)'
                  }}
                >
                  <Search size={18} />
                  Search Verified Blood Banks
                </button>
              </form>
            </div>

            {/* Right Information & Compatibility Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <CompatibilityWidget selectedGroup={bloodGroup} />

              {/* Emergency Hotline Assistance Card */}
              <div
                style={{
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: '#DC2626',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Truck size={15} color="#FFFFFF" />
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0 }}>
                    Emergency STAT Delivery
                  </h4>
                </div>

                <p style={{ fontSize: '0.78rem', color: '#94A3B8', lineHeight: '1.5', marginBottom: '1rem' }}>
                  For trauma code emergencies, hospital coordinators can initiate direct ambulance routing
                  with cross-matched packs dispatched under 15 minutes.
                </p>

                <div
                  style={{
                    backgroundColor: '#1E293B',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#FEF08A',
                    textAlign: 'center'
                  }}
                >
                  Priority Dispatch Desk: +1 800-BLOOD-CONNECT
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
