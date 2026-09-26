import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export const BloodRequestPage = () => {
  const navigate = useNavigate();
  const { addRequisition } = useApp();

  const [priority, setPriority] = useState('CRITICAL - STAT');
  const [hospital, setHospital] = useState('City Trauma Center ICU');
  const [locationDetail, setLocationDetail] = useState('Attn: Dr. Vance (Bed 4 Trauma Bay)');
  const [group, setGroup] = useState('O-');
  const [component, setComponent] = useState('Packed Red Cells (PRBC)');
  const [qty, setQty] = useState(3);
  const [clinicalNotes, setClinicalNotes] = useState('Trauma code patient with active hemoperitoneum.');
  const [contactPhone, setContactPhone] = useState('+1 (555) 901-4422');
  const [courierRequired, setCourierRequired] = useState(true);

  const [submittedId, setSubmittedId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = addRequisition({
      hospital,
      locationDetail,
      group,
      component,
      qty: Number(qty),
      priority,
      defaultAction: priority.includes('STAT') ? 'Approve & Dispense' : 'Pack Courier'
    });
    setSubmittedId(newId);
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content" style={{ padding: '2.5rem 1.5rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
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
              <ShieldAlert size={13} />
              METROPOLITAN CLINICAL REQUISITION DISPATCH
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Post Blood Requisition
            </h1>
            <p style={{ fontSize: '0.88rem', color: '#64748B', marginTop: '4px' }}>
              Broadcast urgent or scheduled component requests directly to the centralized 142-bank medical grid.
            </p>
          </div>

          {submittedId ? (
            /* Confirmation State */
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #A7F3D0',
                padding: '3rem 2rem',
                textAlign: 'center',
                maxWidth: '650px',
                margin: '2rem auto',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: '#ECFDF5',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem auto'
                }}
              >
                <CheckCircle2 size={36} />
              </div>

              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                Requisition Broadcast Successfully!
              </h2>

              <div
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)',
                  color: '#DC2626',
                  backgroundColor: '#FEF2F2',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  display: 'inline-block',
                  margin: '0.5rem 0 1rem 0'
                }}
              >
                #{submittedId}
              </div>

              <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: '1.6', marginBottom: '1.75rem' }}>
                Your request for <strong>{qty} Units of {group} ({component})</strong> has been pushed to the
                Central Operations Requisition Queue. Emergency dispatch coordinators and ambulances have been alerted.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => navigate('/bank-inventory')}
                  style={{
                    backgroundColor: '#DC2626',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  View in Bank Inventory Queue <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => setSubmittedId(null)}
                  style={{
                    backgroundColor: '#F1F5F9',
                    color: '#334155',
                    border: '1px solid #CBD5E1',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            /* Form Layout */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) 360px',
                gap: '1.5rem',
                alignItems: 'flex-start'
              }}
              className="request-grid"
            >
              {/* Form */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #E2E8F0',
                  padding: '1.75rem',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                }}
              >
                <form onSubmit={handleSubmit}>
                  {/* Urgency Level Tabs */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '8px' }}>
                      PRIORITY LEVEL
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                      {[
                        {
                          id: 'CRITICAL - STAT',
                          label: 'CRITICAL - STAT',
                          desc: 'Life-threat immediate (<30m)',
                          color: '#DC2626',
                          bg: '#FEF2F2'
                        },
                        {
                          id: 'High Priority',
                          label: 'High Priority',
                          desc: 'Surgery required (<4h)',
                          color: '#D97706',
                          bg: '#FFFBEB'
                        },
                        {
                          id: 'Routine Surgery',
                          label: 'Routine Surgery',
                          desc: 'Scheduled elective (24-48h)',
                          color: '#2563EB',
                          bg: '#EFF6FF'
                        }
                      ].map((item) => {
                        const isSelected = priority === item.id;
                        return (
                          <div
                            key={item.id}
                            onClick={() => setPriority(item.id)}
                            style={{
                              border: isSelected ? `2px solid ${item.color}` : '1px solid #CBD5E1',
                              backgroundColor: isSelected ? item.bg : '#FFFFFF',
                              borderRadius: '8px',
                              padding: '10px 12px',
                              cursor: 'pointer',
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: isSelected ? item.color : '#0F172A' }}>
                              {item.label}
                            </div>
                            <div style={{ fontSize: '0.68rem', color: '#64748B', marginTop: '2px' }}>
                              {item.desc}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hospital & Location */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Requesting Hospital / Center
                      </label>
                      <input
                        type="text"
                        required
                        value={hospital}
                        onChange={(e) => setHospital(e.target.value)}
                        placeholder="e.g. City Trauma Center ICU"
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.85rem'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Ward / Bed / Physician Attention
                      </label>
                      <input
                        type="text"
                        required
                        value={locationDetail}
                        onChange={(e) => setLocationDetail(e.target.value)}
                        placeholder="e.g. Attn: Dr. Vance (Bed 4 Trauma Bay)"
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.85rem'
                        }}
                      />
                    </div>
                  </div>

                  {/* Blood Group & Component & Qty */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Blood Group
                      </label>
                      <select
                        value={group}
                        onChange={(e) => setGroup(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.9rem',
                          fontWeight: 800,
                          color: '#DC2626',
                          backgroundColor: '#FEF2F2'
                        }}
                      >
                        {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Component Type
                      </label>
                      <select
                        value={component}
                        onChange={(e) => setComponent(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.85rem',
                          fontWeight: 600
                        }}
                      >
                        <option value="Packed Red Cells (PRBC)">Packed Red Cells (PRBC)</option>
                        <option value="Whole Blood (WB)">Whole Blood (WB)</option>
                        <option value="Platelet Concentrates (PC)">Platelet Concentrates (PC)</option>
                        <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                        <option value="Cryoprecipitate">Cryoprecipitate</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Quantity
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.9rem',
                          fontWeight: 700
                        }}
                      />
                    </div>
                  </div>

                  {/* Clinical Reason & Contact */}
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Clinical Indication / Diagnosis
                      </label>
                      <input
                        type="text"
                        value={clinicalNotes}
                        onChange={(e) => setClinicalNotes(e.target.value)}
                        placeholder="e.g. Acute trauma bleeding, OR schedule"
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.85rem'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Dispatcher Contact Phone
                      </label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.85rem'
                        }}
                      />
                    </div>
                  </div>

                  {/* Checkbox for Ambulance routing */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#334155', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={courierRequired}
                        onChange={(e) => setCourierRequired(e.target.checked)}
                        style={{ accentColor: '#DC2626', width: '16px', height: '16px' }}
                      />
                      Request Priority Hospital Ambulance / Cold-Chain Van Courier to site
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      backgroundColor: '#DC2626',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.9rem',
                      fontSize: '1rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)'
                    }}
                  >
                    <Send size={18} />
                    Broadcast Requisition to Citywide Grid
                  </button>
                </form>
              </div>

              {/* Right Live Preview Card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1px solid #E2E8F0',
                    padding: '1.25rem',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', marginBottom: '8px' }}>
                    LIVE DISPATCH BOARD PREVIEW
                  </div>

                  <div
                    style={{
                      border: priority.includes('STAT') ? '1px solid #FCA5A5' : '1px solid #E2E8F0',
                      borderLeft: priority.includes('STAT') ? '4px solid #DC2626' : '3px solid #CBD5E1',
                      borderRadius: '8px',
                      padding: '12px',
                      backgroundColor: '#F8FAFC'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#DC2626' }}>
                        #REQ-PREVIEW
                      </span>
                      <span
                        style={{
                          backgroundColor: priority.includes('STAT') ? '#FEF2F2' : '#EFF6FF',
                          color: priority.includes('STAT') ? '#B91C1C' : '#1D4ED8',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: '4px'
                        }}
                      >
                        {priority}
                      </span>
                    </div>

                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0F172A' }}>
                      {hospital}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748B', marginBottom: '8px' }}>
                      {locationDetail}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', borderTop: '1px solid #E2E8F0', paddingTop: '6px' }}>
                      <div>
                        <span style={{ fontWeight: 800, color: '#DC2626' }}>{group}</span> • {component}
                      </div>
                      <div style={{ fontWeight: 800, color: '#0F172A' }}>
                        {qty} Units
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#FEF2F2',
                    borderRadius: '12px',
                    border: '1px solid #FECACA',
                    padding: '1rem',
                    fontSize: '0.76rem',
                    color: '#991B1B',
                    lineHeight: '1.45'
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: '4px' }}>🔒 Verified Hospital SLA</strong>
                  STAT orders trigger immediate geo-fenced ambulance dispatch with automatic cross-matching validation.
                </div>
              </div>
            </div>
          )}
        </div>

        <style>{`
          @media (max-width: 992px) {
            .request-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>

      <Footer />
    </div>
  );
};
