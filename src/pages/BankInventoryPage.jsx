import React from 'react';
import { OperationsHeader } from '../components/dashboard/OperationsHeader';
import { Sidebar } from '../components/dashboard/Sidebar';
import { StatCard } from '../components/common/StatCard';
import { TelemetryCard } from '../components/dashboard/TelemetryCard';
import { BloodAvailabilityCard } from '../components/blood/BloodAvailabilityCard';
import { RequisitionQueueTable } from '../components/dashboard/RequisitionQueueTable';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Droplet, 
  AlertTriangle, 
  ClipboardList, 
  PlusCircle, 
  Barcode, 
  ArrowLeftRight,
  TrendingUp
} from 'lucide-react';

export const BankInventoryPage = () => {
  const { inventory, requisitions, addToast } = useApp();

  const totalStorageUnits = inventory.reduce((acc, curr) => acc + curr.total, 0);
  const criticalGroups = inventory.filter((item) => item.isCritical || item.total <= 5);

  const handleScanBarcode = () => {
    addToast('Barcode Scanner initialized: Bag ID #BC-8932 scanned successfully!', 'info');
  };

  const handleAddCollection = () => {
    addToast('+1 Donor collection bag added to quarantined testing queue', 'success');
  };

  const handleInterBankTransfer = () => {
    addToast('Initiated inter-bank transfer request with Metro Region Central Hub #01', 'info');
  };

  return (
    <div className="app-container">
      <OperationsHeader />

      <div className="dashboard-layout">
        <Sidebar activePage="inventory" />

        <main className="dashboard-main">
          {/* Main Title & Action Bar */}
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
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  backgroundColor: '#FEF2F2',
                  color: '#DC2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 1px 3px rgba(220, 38, 38, 0.15)'
                }}
              >
                <Building2 size={24} />
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                    Central Blood Reserve & Inventory Ops
                  </h1>
                  <span
                    style={{
                      backgroundColor: '#D1FAE5',
                      color: '#065F46',
                      border: '1px solid #A7F3D0',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    Live Synced
                  </span>
                </div>

                <p style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '2px' }}>
                  Metro Region Bank #04 • Active Cold Chain Protocol ISO-15189 Verified
                </p>
              </div>
            </div>

            {/* Top Right Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={handleScanBarcode}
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
                <Barcode size={15} color="#475569" />
                Scan Barcode / Bag ID
              </button>

              <button
                onClick={handleAddCollection}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#047857',
                  border: '1px solid #A7F3D0',
                  borderRadius: '6px',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <PlusCircle size={15} color="#059669" />
                + Add Donor Collection
              </button>

              <button
                onClick={handleInterBankTransfer}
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
                <ArrowLeftRight size={15} />
                Broadcast Inter-Bank Transfer
              </button>
            </div>
          </div>

          {/* 4 Top Stat Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            {/* Card 1: Total Units */}
            <StatCard
              title="TOTAL UNITS IN STORAGE"
              value={totalStorageUnits}
              unit="Units"
              subtitle=""
              icon={Droplet}
              iconBg="#EFF6FF"
              iconColor="#2563EB"
              footerLeft={<span style={{ color: '#059669', fontSize: '0.74rem' }}>+12 units net storage change today</span>}
            />

            {/* Card 2: Critical Inventory Alert */}
            <StatCard
              title="CRITICAL INVENTORY ALERT"
              value={`${criticalGroups.length} Groups Low`}
              subtitle={
                <span>
                  Below 5 units buffer safety threshold ({criticalGroups.map((g) => `${g.type} (${g.total}u)`).join(', ')})
                </span>
              }
              isAlert={true}
              icon={AlertTriangle}
              iconBg="#FEE2E2"
              iconColor="#DC2626"
              actionLink={{
                label: 'Reorder',
                onClick: () => addToast('Automated emergency restock order dispatched!', 'urgent')
              }}
            />

            {/* Card 3: Pending Requisitions */}
            <StatCard
              title="PENDING REQUISITIONS"
              value={requisitions.length}
              unit="Orders Active"
              subtitle=""
              icon={ClipboardList}
              iconBg="#FFFBEB"
              iconColor="#D97706"
              footerLeft={<span style={{ color: '#DC2626', fontWeight: 700 }}>3 SOS STAT</span>}
              footerRight={<span>4 Routine surgeries</span>}
            />

            {/* Card 4: Collections Today */}
            <StatCard
              title="COLLECTIONS TODAY"
              value="24"
              unit="Pints Processed"
              subtitle=""
              icon={TrendingUp}
              iconBg="#ECFDF5"
              iconColor="#059669"
              footerLeft={<span>18 WB / 6 Apheresis</span>}
              footerRight={<span style={{ color: '#059669', fontWeight: 700 }}>+18% vs avg</span>}
            />
          </div>

          {/* Cold Chain Storage Telemetry Card */}
          <TelemetryCard />

          {/* Real-Time Blood Component Inventory Section */}
          <div style={{ marginTop: '1.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '1rem'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  Real-Time Blood Component Inventory
                </h3>
                <p style={{ fontSize: '0.74rem', color: '#64748B', margin: '2px 0 0 0' }}>
                  Categorized reserve counts across all eight operational ABO/Rh blood phenotyping groups
                </p>
              </div>

              {/* Status Legend */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.7rem', fontWeight: 700 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#047857' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                  Healthy (&gt;15u)
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#B45309' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  Moderate (5-15u)
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#B91C1C' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#DC2626' }} />
                  Critical (&lt;5u)
                </span>
              </div>
            </div>

            {/* 8 Blood Availability Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1rem'
              }}
            >
              {inventory.map((item) => (
                <BloodAvailabilityCard key={item.type} item={item} />
              ))}
            </div>
          </div>

          {/* Incoming Hospital Requisitions Queue */}
          <RequisitionQueueTable />
        </main>
      </div>
    </div>
  );
};
