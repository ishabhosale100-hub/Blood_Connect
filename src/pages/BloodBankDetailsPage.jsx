import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  MapPin, 
  Clock, 
  Phone, 
  ShieldCheck, 
  ArrowLeft, 
  Calendar, 
  CheckCircle2
} from 'lucide-react';

export const BloodBankDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bloodBanks, addToast } = useApp();

  // Find center or default to first one
  const bank = bloodBanks.find((b) => b.id === id) || bloodBanks[0];
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM');

  const handleReserve = (group) => {
    addToast(`Reserved 1 unit of ${group} at ${bank.name}`, 'success');
  };

  const handleBookSlot = (e) => {
    e.preventDefault();
    addToast(`Donor appointment confirmed for ${selectedSlot} at ${bank.name}!`, 'success');
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content" style={{ padding: '2rem 1.5rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          {/* Back button */}
          <Link
            to="/search-results"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#64748B',
              marginBottom: '1rem',
              textDecoration: 'none'
            }}
          >
            <ArrowLeft size={16} />
            Back to Search Results
          </Link>

          {/* Facility Header Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              padding: '1.75rem',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              marginBottom: '1.5rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    backgroundColor: '#FEF2F2',
                    color: '#DC2626',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Building2 size={32} />
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                      {bank.name}
                    </h1>
                    <span
                      style={{
                        backgroundColor: '#ECFDF5',
                        color: '#065F46',
                        border: '1px solid #A7F3D0',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: '999px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <ShieldCheck size={12} />
                      {bank.badge}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.82rem', color: '#64748B', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={14} color="#94A3B8" />
                      {bank.address}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontWeight: 600 }}>
                      <Clock size={14} />
                      {bank.hours}
                    </span>
                    <span>•</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600 }}>
                      License: {bank.license}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => navigate('/blood-request')}
                  style={{
                    backgroundColor: '#DC2626',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '0.65rem 1.25rem',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(220, 38, 38, 0.2)'
                  }}
                >
                  Post STAT Requisition
                </button>
                <a
                  href={`tel:${bank.phone}`}
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#334155',
                    border: '1px solid #CBD5E1',
                    padding: '0.65rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    textDecoration: 'none'
                  }}
                >
                  <Phone size={14} />
                  {bank.phone}
                </a>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid #F1F5F9'
              }}
            >
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                  TOTAL INVENTORY
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                  {bank.currentStock || 348} Units
                </div>
                <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
                  Storage Capacity: {bank.capacity || 450} Units
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                  COLD STORAGE TEMP
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                  {bank.coldChainTemp || '+3.8°C'}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>
                  Safe Target (2.0°C - 6.0°C)
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                  DISTANCE & COURIER
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                  {bank.distanceKm} km
                </div>
                <div style={{ fontSize: '0.72rem', color: '#2563EB', fontWeight: 600 }}>
                  ~{bank.courierTime}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                  LAB DIRECTOR
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', marginTop: '2px' }}>
                  {bank.director}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                  Clinical Pathology Division
                </div>
              </div>
            </div>
          </div>

          {/* Two-Column Grid: Inventory Breakdown & Walk-In Scheduler */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 360px',
              gap: '1.5rem',
              alignItems: 'flex-start'
            }}
            className="details-grid"
          >
            {/* Left: Component Inventory Matrix */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '1.5rem',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  Live Component Stock Breakdown
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                  Updated 8 mins ago via RFID
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '10px'
                }}
              >
                {Object.entries(bank.groupBreakdown || {
                  'O+': 18, 'O-': 3, 'A+': 28, 'A-': 4, 'B+': 25, 'B-': 4, 'AB+': 14, 'AB-': 1
                }).map(([group, qty]) => {
                  const isLow = qty <= 3;
                  return (
                    <div
                      key={group}
                      style={{
                        backgroundColor: isLow ? '#FEF2F2' : '#F8FAFC',
                        border: isLow ? '1px solid #FECACA' : '1px solid #E2E8F0',
                        borderRadius: '8px',
                        padding: '12px',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: isLow ? '#DC2626' : '#0F172A' }}>
                        {group}
                      </div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: isLow ? '#B91C1C' : '#059669', margin: '4px 0' }}>
                        {qty} <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>Units</span>
                      </div>
                      <button
                        onClick={() => handleReserve(group)}
                        style={{
                          backgroundColor: isLow ? '#DC2626' : '#FFFFFF',
                          color: isLow ? '#FFFFFF' : '#334155',
                          border: isLow ? 'none' : '1px solid #CBD5E1',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          width: '100%',
                          marginTop: '4px'
                        }}
                      >
                        Reserve
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Quality & Safety Assurance */}
              <div
                style={{
                  marginTop: '1.75rem',
                  padding: '1.25rem',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0'
                }}
              >
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>
                  Safety & Validation Protocols
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px', fontSize: '0.78rem', color: '#475569' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={15} color="#10B981" />
                    <span>NAT (Nucleic Acid Testing) Cleared</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={15} color="#10B981" />
                    <span>Continuous Temperature Logging</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={15} color="#10B981" />
                    <span>Pathogen Reduction Treated (PRT)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={15} color="#10B981" />
                    <span>Hospital STAT Courier Bay</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Donor Walk-In Slot Booking */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '1.5rem',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Calendar size={18} color="#DC2626" />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  Book Donor Walk-In
                </h3>
              </div>

              <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.45', marginBottom: '1.25rem' }}>
                Schedule a zero-wait donation slot at this center. Instant registration and digital badge upon completion.
              </p>

              <form onSubmit={handleBookSlot}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Select Donation Time Slot (Today)
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        style={{
                          padding: '8px',
                          borderRadius: '6px',
                          border: selectedSlot === slot ? '2px solid #DC2626' : '1px solid #CBD5E1',
                          backgroundColor: selectedSlot === slot ? '#FEF2F2' : '#FFFFFF',
                          color: selectedSlot === slot ? '#DC2626' : '#334155',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          cursor: 'pointer'
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Donor Contact Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    defaultValue="+1 (555) 382-9901"
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: '1px solid #CBD5E1',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#DC2626',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Confirm Donation Slot
                </button>
              </form>

              <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.72rem', color: '#64748B' }}>
                Walk-ins are also welcome 24/7 with valid photo ID.
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .details-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>

      <Footer />
    </div>
  );
};
