import React from 'react';
import { OperationsHeader } from '../components/dashboard/OperationsHeader';
import { Sidebar } from '../components/dashboard/Sidebar';
import { StatCard } from '../components/common/StatCard';
import { FacilityQueueTable } from '../components/dashboard/FacilityQueueTable';
import { DistrictDensityChart } from '../components/dashboard/DistrictDensityChart';
import { AuditFeed } from '../components/dashboard/AuditFeed';
import { useApp } from '../context/AppContext';
import { cityStats } from '../data/mockStats';
import { 
  Building2, 
  Droplet, 
  Clock, 
  Users, 
  Radio, 
  FileDown, 
  Sliders, 
  Activity, 
  Zap, 
  ShieldCheck
} from 'lucide-react';

export const AdminPortalPage = () => {
  const { broadcastSos, addToast } = useApp();

  const handleExportMinistry = () => {
    addToast('Generating Ministry of Health Real-time Grid Audit (PDF/CSV)...', 'info');
  };

  const handleReserveThresholds = () => {
    addToast('Configured safety buffer: minimum 50 units for O- in all municipal sectors', 'success');
  };

  return (
    <div className="app-container">
      <OperationsHeader />

      <div className="dashboard-layout">
        <Sidebar activePage="admin" />

        <main className="dashboard-main">
          {/* Header Title & Top Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#059669',
                  textTransform: 'uppercase',
                  marginBottom: '2px'
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                CITYWIDE OPERATIONS AUTHORITY • REGION IV HEALTHCARE OVERSIGHT
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  Governance & Grid Analytics
                </h1>
                <span
                  style={{
                    backgroundColor: '#A7F3D0',
                    color: '#065F46',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '4px',
                    letterSpacing: '0.04em'
                  }}
                >
                  GRID SYNC: LIVE (99.98%)
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => broadcastSos('O-', 3400)}
                style={{
                  backgroundColor: '#DC2626',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '0.45rem 0.95rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(220, 38, 38, 0.2)'
                }}
              >
                <Radio size={14} />
                Broadcast Donor Alert
              </button>

              <button
                onClick={handleExportMinistry}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#334155',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <FileDown size={14} color="#475569" />
                Export Ministry Report
              </button>

              <button
                onClick={handleReserveThresholds}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#334155',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <Sliders size={14} color="#475569" />
                Reserve Thresholds
              </button>
            </div>
          </div>

          {/* 4 Stat Cards matching Admin Portal screenshot */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            {/* Card 1: Verified Facilities */}
            <StatCard
              title="VERIFIED FACILITIES"
              value={cityStats.verifiedFacilities.active}
              unit="Active"
              icon={Building2}
              iconBg="#FEF2F2"
              iconColor="#DC2626"
              footerLeft={
                <span
                  style={{
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '0.68rem',
                    fontWeight: 700
                  }}
                >
                  3 Pending Audit
                </span>
              }
              footerRight={<span style={{ color: '#059669', fontWeight: 700 }}>100% Compliant</span>}
            />

            {/* Card 2: Grid Volume */}
            <StatCard
              title="GRID VOLUME"
              value={cityStats.gridVolume.totalUnits.toLocaleString()}
              unit="Units"
              icon={Droplet}
              iconBg="#ECFDF5"
              iconColor="#059669"
              footerLeft={<span style={{ color: '#059669', fontSize: '0.74rem' }}>● Real-time Telemetry</span>}
              footerRight={<span style={{ color: '#059669' }}>{cityStats.gridVolume.changeVsYesterday}</span>}
            />

            {/* Card 3: Requests Today */}
            <StatCard
              title="REQUESTS TODAY"
              value={cityStats.requestsToday.total}
              unit="Total"
              icon={Clock}
              iconBg="#FFFBEB"
              iconColor="#D97706"
              footerLeft={<span style={{ color: '#059669', fontWeight: 700 }}>✓ 58 Fulfilled</span>}
              footerRight={<span style={{ color: '#DC2626', fontWeight: 700 }}>🔄 6 In Route</span>}
            />

            {/* Card 4: Active Donors */}
            <StatCard
              title="ACTIVE DONORS"
              value={cityStats.activeDonors.total.toLocaleString()}
              unit=""
              icon={Users}
              iconBg="#EFF6FF"
              iconColor="#2563EB"
              footerLeft={<span style={{ color: '#059669', fontWeight: 600 }}>{cityStats.activeDonors.newThisWeek}</span>}
              footerRight={<span>4.9 avg rating</span>}
            />
          </div>

          {/* Facility Authorization Queue Table */}
          <FacilityQueueTable />

          {/* Middle Two-Column Section: District Density + Audit Feed */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr)',
              gap: '1.25rem',
              alignItems: 'stretch',
              marginBottom: '1.5rem'
            }}
            className="admin-density-grid"
          >
            <DistrictDensityChart />
            <AuditFeed />
          </div>

          {/* Bottom 3 Stat Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1rem'
            }}
          >
            {/* Card 1: API & Telemetry */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                padding: '1.15rem 1.25rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', marginBottom: '6px' }}>
                <Activity size={14} color="#059669" />
                API & Telemetry Uptime
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1, marginBottom: '6px' }}>
                99.98%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: '1.4', marginBottom: '8px' }}>
                48/48 hospital vaults reporting ping within 30-second cycles.
              </div>
              {/* Pulse blocks */}
              <div style={{ display: 'flex', gap: '4px' }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: '6px',
                      flex: 1,
                      backgroundColor: '#10B981',
                      borderRadius: '2px'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Card 2: Urgent Broadcast Response */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                padding: '1.15rem 1.25rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', marginBottom: '6px' }}>
                <Zap size={14} color="#DC2626" />
                Urgent Broadcast Response
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1, marginBottom: '6px' }}>
                84.2%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: '1.4', marginBottom: '4px' }}>
                Average donor opt-in within 18 minutes of geo-targeted dispatch push.
              </div>
              <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 700 }}>
                Fastest: 4 min 12s in Metro Core
              </div>
            </div>

            {/* Card 3: Regulatory Compliance Rate */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                padding: '1.15rem 1.25rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', marginBottom: '6px' }}>
                <ShieldCheck size={14} color="#2563EB" />
                Regulatory Compliance Rate
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#059669', lineHeight: 1.1, marginBottom: '6px' }}>
                100%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: '1.4', marginBottom: '4px' }}>
                All cold storage facilities meeting WHO / FDA GxP storage constraints.
              </div>
              <div style={{ fontSize: '0.72rem', color: '#334155', fontWeight: 600 }}>
                Next Annual Audit: Oct 14, 2026
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .admin-density-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
