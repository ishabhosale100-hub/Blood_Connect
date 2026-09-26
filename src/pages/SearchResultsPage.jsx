import React, { useState } from 'react';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { BloodBankCard } from '../components/blood/BloodBankCard';
import { GISMapPreview } from '../components/blood/GISMapPreview';
import { UrgentBroadcastCard } from '../components/blood/UrgentBroadcastCard';
import { CompatibilityWidget } from '../components/blood/CompatibilityWidget';
import { useApp } from '../context/AppContext';
import { 
  List, 
  Map as MapIcon, 
  X
} from 'lucide-react';

export const SearchResultsPage = () => {
  const { bloodBanks, searchParams, setSearchParams } = useApp();
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'
  const [sortBy, setSortBy] = useState('nearest');
  const [currentPage, setCurrentPage] = useState(1);

  const selectedGroup = searchParams.bloodGroup || 'O+';
  const selectedComponent = searchParams.component || 'Packed Red Blood Cells (PRBC)';
  const radius = searchParams.radius || '10 km';

  // Sort centers
  const sortedBanks = [...bloodBanks].sort((a, b) => {
    if (sortBy === 'nearest') return a.distanceKm - b.distanceKm;
    if (sortBy === 'units') return b.availableUnits - a.availableUnits;
    if (sortBy === 'sync') return a.verificationSync.localeCompare(b.verificationSync);
    return 0;
  });

  const itemsPerPage = 4;
  const paginatedBanks = sortedBanks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(sortedBanks.length / itemsPerPage) || 1;

  const handleResetFilters = () => {
    setSearchParams({
      bloodGroup: 'O+',
      component: 'Packed Red Blood Cells (PRBC)',
      radius: '10 km',
      inStockOnly: true,
      district: 'All Districts'
    });
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content" style={{ padding: '1.75rem 1.5rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1rem'
            }}
          >
            <div>
              <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0, lineHeight: 1.2 }}>
                Found 18 Verified Centers <span style={{ color: '#DC2626', fontWeight: 700 }}>(64 PRBC Units Ready)</span>
              </h1>
              <p style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '4px' }}>
                Central District Grid radius: {radius} | Cold-chain compliant stock
              </p>
            </div>

            {/* Right Controls: Sort & View Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {/* Sort Dropdown */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#334155'
                }}
              >
                <span style={{ color: '#64748B', marginRight: '6px' }}>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    border: 'none',
                    background: 'none',
                    fontWeight: 700,
                    color: '#0F172A',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="nearest">Nearest Distance</option>
                  <option value="units">Most Available Units</option>
                  <option value="sync">Recent Verification Sync</option>
                </select>
              </div>

              {/* View Toggle */}
              <div
                style={{
                  display: 'flex',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  overflow: 'hidden'
                }}
              >
                <button
                  onClick={() => setViewMode('list')}
                  style={{
                    padding: '6px 10px',
                    border: 'none',
                    backgroundColor: viewMode === 'list' ? '#F1F5F9' : '#FFFFFF',
                    color: viewMode === 'list' ? '#0F172A' : '#64748B',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <List size={14} />
                  List View
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  style={{
                    padding: '6px 10px',
                    border: 'none',
                    backgroundColor: viewMode === 'map' ? '#F1F5F9' : '#FFFFFF',
                    color: viewMode === 'map' ? '#0F172A' : '#64748B',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    borderLeft: '1px solid #E2E8F0'
                  }}
                >
                  <MapIcon size={14} />
                  Map & List
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              padding: '8px 12px',
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              marginBottom: '1.5rem',
              fontSize: '0.75rem'
            }}
          >
            <span style={{ fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              FILTERS:
            </span>

            {/* Chip: Blood Group */}
            <span
              style={{
                backgroundColor: '#FEF2F2',
                color: '#B91C1C',
                border: '1px solid #FECACA',
                padding: '3px 8px',
                borderRadius: '6px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              Blood Group: {selectedGroup}
              <X size={12} style={{ cursor: 'pointer' }} onClick={handleResetFilters} />
            </span>

            {/* Chip: Component */}
            <span
              style={{
                backgroundColor: '#F8FAFC',
                color: '#334155',
                border: '1px solid #CBD5E1',
                padding: '3px 8px',
                borderRadius: '6px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              Component: {selectedComponent}
              <X size={12} style={{ cursor: 'pointer' }} onClick={handleResetFilters} />
            </span>

            {/* Chip: Radius */}
            <span
              style={{
                backgroundColor: '#F8FAFC',
                color: '#334155',
                border: '1px solid #CBD5E1',
                padding: '3px 8px',
                borderRadius: '6px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              Radius: Within {radius}
              <X size={12} style={{ cursor: 'pointer' }} onClick={handleResetFilters} />
            </span>

            {/* Chip: Status */}
            <span
              style={{
                backgroundColor: '#ECFDF5',
                color: '#065F46',
                border: '1px solid #A7F3D0',
                padding: '3px 8px',
                borderRadius: '6px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              Status: In Stock Only
              <X size={12} style={{ cursor: 'pointer' }} onClick={handleResetFilters} />
            </span>

            {/* Reset All */}
            <button
              onClick={handleResetFilters}
              style={{
                color: '#DC2626',
                fontWeight: 700,
                fontSize: '0.74rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                marginLeft: 'auto'
              }}
            >
              Reset All
            </button>
          </div>

          {/* Two-Column Grid matching Stitch Layout */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 380px',
              gap: '1.5rem',
              alignItems: 'flex-start'
            }}
            className="results-grid"
          >
            {/* Left Column: Blood Bank Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {paginatedBanks.map((bank) => (
                <BloodBankCard
                  key={bank.id}
                  bank={bank}
                  selectedGroup={selectedGroup}
                />
              ))}

              {/* Pagination */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  fontSize: '0.78rem',
                  color: '#64748B'
                }}
              >
                <div>
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(sortedBanks.length, currentPage * itemsPerPage)} of {sortedBanks.length} licensed centers
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: currentPage === 1 ? '#CBD5E1' : '#334155',
                      cursor: currentPage === 1 ? 'default' : 'pointer'
                    }}
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '4px',
                        border: '1px solid',
                        borderColor: currentPage === i + 1 ? '#DC2626' : '#CBD5E1',
                        backgroundColor: currentPage === i + 1 ? '#DC2626' : '#FFFFFF',
                        color: currentPage === i + 1 ? '#FFFFFF' : '#334155',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        cursor: 'pointer'
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: currentPage === totalPages ? '#CBD5E1' : '#334155',
                      cursor: currentPage === totalPages ? 'default' : 'pointer'
                    }}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: GIS Map, Urgent Broadcast, Compatibility */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <GISMapPreview />
              <UrgentBroadcastCard bloodGroup={selectedGroup} />
              <CompatibilityWidget selectedGroup={selectedGroup} />
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .results-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>

      <Footer />
    </div>
  );
};
