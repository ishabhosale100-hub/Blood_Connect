import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  ShieldCheck, 
  Activity, 
  Radio, 
  ArrowRight, 
  Zap
} from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();
  const { setSearchParams } = useApp();

  const [selectedGroup, setSelectedGroup] = useState('O+');
  const [selectedComponent, setSelectedComponent] = useState('Packed Red Blood Cells (PRBC)');
  const [selectedDistrict, setSelectedDistrict] = useState('Central District');

  const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const handleQuickSearch = (e) => {
    e.preventDefault();
    setSearchParams({
      bloodGroup: selectedGroup,
      component: selectedComponent,
      radius: '10 km',
      inStockOnly: true,
      district: selectedDistrict
    });
    navigate('/search-results');
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content">
        {/* Hero Section */}
        <section
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
            borderBottom: '1px solid #E2E8F0',
            padding: '3.5rem 1.5rem 3rem 1.5rem'
          }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FEF2F2',
                color: '#DC2626',
                border: '1px solid #FECACA',
                padding: '4px 14px',
                borderRadius: '999px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                marginBottom: '1.25rem'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#DC2626' }} />
              CITYWIDE BLOOD DISPATCH NETWORK • REAL-TIME GRID
            </div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem'
              }}
            >
              Connecting Hospitals, Donors & Verified Blood Banks Across the City
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                color: '#64748B',
                maxWidth: '750px',
                margin: '0 auto 2.5rem auto',
                lineHeight: 1.6
              }}
            >
              Find life-saving blood components in under 60 seconds. Real-time telemetry,
              cold-chain verification, and instant emergency dispatch for 142 hospital nodes.
            </p>

            {/* Quick Search Box */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #CBD5E1',
                boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)',
                padding: '1.5rem',
                maxWidth: '960px',
                margin: '0 auto',
                textAlign: 'left'
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#0F172A',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Search size={15} color="#DC2626" />
                Quick Search City Inventory
              </div>

              <form onSubmit={handleQuickSearch}>
                {/* Blood Group Selector Chips */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Select Required Blood Group:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '6px' }}>
                    {bloodGroups.map((grp) => {
                      const isSelected = selectedGroup === grp;
                      return (
                        <button
                          key={grp}
                          type="button"
                          onClick={() => setSelectedGroup(grp)}
                          style={{
                            padding: '10px 4px',
                            borderRadius: '8px',
                            border: isSelected ? '2px solid #DC2626' : '1px solid #CBD5E1',
                            backgroundColor: isSelected ? '#DC2626' : '#FFFFFF',
                            color: isSelected ? '#FFFFFF' : '#0F172A',
                            fontWeight: 800,
                            fontSize: '1rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {grp}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Inputs Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                    marginBottom: '1.25rem'
                  }}
                >
                  {/* Component */}
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Blood Component
                    </label>
                    <select
                      value={selectedComponent}
                      onChange={(e) => setSelectedComponent(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#0F172A',
                        backgroundColor: '#F8FAFC',
                        outline: 'none'
                      }}
                    >
                      <option value="Packed Red Blood Cells (PRBC)">Packed Red Blood Cells (PRBC)</option>
                      <option value="Whole Blood (WB)">Whole Blood (WB)</option>
                      <option value="Platelet Concentrates (PC)">Platelet Concentrates (PC)</option>
                      <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                      <option value="Cryoprecipitate">Cryoprecipitate</option>
                    </select>
                  </div>

                  {/* District */}
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Metro District / Sector
                    </label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: '#0F172A',
                        backgroundColor: '#F8FAFC',
                        outline: 'none'
                      }}
                    >
                      <option value="Central District">Central District (Downtown Hub)</option>
                      <option value="North Sector">North Sector</option>
                      <option value="South District">South District</option>
                      <option value="East Suburbs">East Suburbs</option>
                      <option value="West Suburb">West Suburb</option>
                    </select>
                  </div>

                  {/* Search Button */}
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        backgroundColor: '#DC2626',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '11px 16px',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 2px 4px rgba(220, 38, 38, 0.25)'
                      }}
                    >
                      <Search size={16} />
                      Search 142 Banks
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', fontSize: '0.75rem', color: '#64748B' }}>
                  <span>✓ 100% Cold-Chain Monitored • Real-Time Lab Sync</span>
                  <Link to="/find-blood" style={{ color: '#DC2626', fontWeight: 700, textDecoration: 'none' }}>
                    Open Advanced Search Filters & Urgency Modes →
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 4 Key Statistics Strip */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #E2E8F0',
            padding: '1.75rem 1.5rem'
          }}
        >
          <div
            style={{
              maxWidth: '1240px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem'
            }}
          >
            <div style={{ borderLeft: '3px solid #10B981', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                142
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                Linked Blood Centers
              </div>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
                ● 100% Active Telemetry
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #DC2626', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                1,842
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                Units In Stock
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                Real-time cold storage
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #2563EB', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                12 Mins
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                Avg Dispatch Time
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                Emergency STAT courier
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #9333EA', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                18,520
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                Active Donors
              </div>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
                +312 joined this week
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards: The BloodConnect Grid Architecture */}
        <section style={{ padding: '3.5rem 1.5rem', maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', color: '#DC2626', textTransform: 'uppercase' }}>
              SYSTEM ARCHITECTURE
            </span>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0F172A', marginTop: '4px' }}>
              Four Pillars of Metropolitan Blood Logistics
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#64748B', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
              Engineered to eliminate dangerous stockouts and minimize time-to-transfusion for trauma care.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {/* Card 1 */}
            <div className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#FEF2F2',
                  color: '#DC2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Activity size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                1. Real-Time Telemetry
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: '1.5', flex: 1 }}>
                Automated 24/7 RFID and temperature telemetry directly from blood bank storage vaults to ensure zero expired or degraded units.
              </p>
              <Link to="/bank-inventory" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#DC2626', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View Inventory Telemetry <ArrowRight size={13} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#ECFDF5',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Radio size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                2. Geo-Matched Donor Alerts
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: '1.5', flex: 1 }}>
                Instant SOS geofence pings alert nearby registered heroes matching the exact phenotype when emergency stocks fall below safety buffers.
              </p>
              <Link to="/donor-registration" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#DC2626', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Join Donor Registry <ArrowRight size={13} />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#EFF6FF',
                  color: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ShieldCheck size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                3. Cold-Chain Compliance
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: '1.5', flex: 1 }}>
                FDA CFR 21, AABB and ISO-15189 compliance logs immutable records of transit temperatures and chain-of-custody handovers.
              </p>
              <Link to="/admin-portal" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#DC2626', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View Audit Ledger <ArrowRight size={13} />
              </Link>
            </div>

            {/* Card 4 */}
            <div className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#FAF5FF',
                  color: '#9333EA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Zap size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                4. Priority STAT Dispatch
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: '1.5', flex: 1 }}>
                Direct integration with ambulance and hospital courier routing units for urgent cross-matched deliveries in 12 minutes.
              </p>
              <Link to="/blood-request" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#DC2626', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Post Emergency Requisition <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* User Role Quick Paths */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
            borderBottom: '1px solid #E2E8F0',
            padding: '3rem 1.5rem'
          }}
        >
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                Choose Your Pathway
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B' }}>
                Select an operational portal tailored to your role in the healthcare network.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1rem'
              }}
            >
              {/* Path 1: Patients & Public */}
              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#DC2626', textTransform: 'uppercase' }}>
                    FOR PATIENTS & PUBLIC
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '4px 0 6px 0' }}>
                    Find Blood Fast
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.45', marginBottom: '1rem' }}>
                    Look up live inventory in nearest verified centers, check donor compatibility, and reserve required blood units.
                  </p>
                </div>
                <Link
                  to="/find-blood"
                  className="btn btn-outline-red btn-sm"
                  style={{ width: 'fit-content' }}
                >
                  Locate Blood Units
                </Link>
              </div>

              {/* Path 2: Donors */}
              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>
                    FOR BLOOD DONORS
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '4px 0 6px 0' }}>
                    Become a Life-Saver
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.45', marginBottom: '1rem' }}>
                    Complete the 30-second eligibility check, get your digital MetroPass ID, and receive emergency geofence pings.
                  </p>
                </div>
                <Link
                  to="/donor-registration"
                  className="btn btn-primary btn-sm"
                  style={{ width: 'fit-content' }}
                >
                  Register as Donor
                </Link>
              </div>

              {/* Path 3: Blood Banks */}
              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase' }}>
                    FOR BLOOD BANKS
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '4px 0 6px 0' }}>
                    Inventory Ops Hub
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.45', marginBottom: '1rem' }}>
                    Track Cold Chain storage telemetry, manage component reserves, and fulfill incoming hospital STAT requisitions.
                  </p>
                </div>
                <Link
                  to="/bank-inventory"
                  className="btn btn-secondary btn-sm"
                  style={{ width: 'fit-content' }}
                >
                  Open Bank Ops
                </Link>
              </div>

              {/* Path 4: Health Authority & Admins */}
              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#7C3AED', textTransform: 'uppercase' }}>
                    HEALTH AUTHORITY
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '4px 0 6px 0' }}>
                    Governance & Analytics
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.45', marginBottom: '1rem' }}>
                    Oversee city-wide density, authorize new medical facilities, review immutable audit logs, and trigger donor broadcasts.
                  </p>
                </div>
                <Link
                  to="/admin-portal"
                  className="btn btn-dark btn-sm"
                  style={{ width: 'fit-content' }}
                >
                  Enter Admin Portal
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
