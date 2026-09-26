import React, { useState } from 'react';
import { EmergencyBar } from '../components/common/EmergencyBar';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { EligibilityChecker } from '../components/donor/EligibilityChecker';
import { MetroPassCard } from '../components/donor/MetroPassCard';
import { FAQAccordion } from '../components/donor/FAQAccordion';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Clock, 
  ShieldCheck, 
  Lock, 
  AlertCircle, 
  Coffee, 
  Armchair, 
  FileCheck2, 
  Award
} from 'lucide-react';

export const DonorRegistrationPage = () => {
  const { addToast } = useApp();

  // Form states
  const [eligibilityChecks, setEligibilityChecks] = useState({
    age: true,
    weight: true,
    health: true,
    donation: true
  });

  const [selectedGroup, setSelectedGroup] = useState('O-');
  const [fullName, setFullName] = useState('Elena Vance');
  const [phone, setPhone] = useState('+1 (555) 382-9901');
  const [email, setEmail] = useState('elena.vance@metrohealth.org');
  const [dob, setDob] = useState('1996-08-14');
  const [gender, setGender] = useState('Female');

  const [neighborhood, setNeighborhood] = useState('Downtown Central District');
  const [preferredCenter, setPreferredCenter] = useState('Central Red Cross Transfusion Hub (Main)');
  const [maxDistance, setMaxDistance] = useState('10 km');
  const [alertEmergency, setAlertEmergency] = useState(true);
  const [alertCamps, setAlertCamps] = useState(true);

  const bloodGroupOptions = [
    { code: 'O+', role: 'Universal Red Cell' },
    { code: 'O-', role: 'Universal Emergency', urgent: true },
    { code: 'A+', role: 'Platelet Preferred' },
    { code: 'A-', role: 'High Demand' },
    { code: 'B+', role: 'Metropolitan Grid' },
    { code: 'B-', role: 'Rare Match' },
    { code: 'AB+', role: 'Universal Plasma' },
    { code: 'AB-', role: 'Ultra Rare' }
  ];

  const handleRegister = (e) => {
    e.preventDefault();
    addToast('🎉 Welcome to the City Lifeline! Your MetroPass ID has been activated.', 'success');
  };

  return (
    <div className="app-container">
      <EmergencyBar />
      <Navbar />

      <main className="main-content" style={{ padding: '2rem 1.5rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Top Hero Section matching Stitch screenshot */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
              gap: '2rem',
              alignItems: 'center',
              marginBottom: '2rem'
            }}
            className="hero-grid"
          >
            <div>
              <h1
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: '0.75rem'
                }}
              >
                Join the City Lifeline. <br />
                <span style={{ color: '#DC2626' }}>Register as a Blood Donor.</span>
              </h1>

              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: '1.6', marginBottom: '1.25rem', maxWidth: '640px' }}>
                Your single donation can save up to 3 lives. Receive instant alerts when a verified
                patient in your area needs your specific blood group.
              </p>

              {/* Stat badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>1,248</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Registered this Month</div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                  }}
                >
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#FEF2F2', color: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>12 Mins</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Average Donation Time</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#1E293B',
                boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80"
                alt="Blood donation phlebotomist"
                style={{
                  width: '100%',
                  height: '240px',
                  objectFit: 'cover',
                  display: 'block',
                  opacity: 0.85
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(15,23,42,0.85) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem'
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFFFFF',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    width: 'fit-content',
                    marginBottom: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <ShieldCheck size={12} />
                  100% Certified Safe Medical Procedure
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF' }}>
                  Every 2 seconds, someone in our metropolitan area needs life-saving blood.
                </div>
              </div>

              {/* Alert pill */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: '#DC2626',
                  color: '#FFFFFF',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              >
                <AlertCircle size={12} />
                Universal Need: O-Negative currently in critical priority
              </div>
            </div>
          </div>

          {/* Form and Right Sidebar Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 380px',
              gap: '1.5rem',
              alignItems: 'flex-start'
            }}
            className="donor-form-grid"
          >
            {/* Form Column */}
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* 01: Eligibility Checker */}
              <EligibilityChecker checks={eligibilityChecks} setChecks={setEligibilityChecks} />

              {/* 02: Blood Group Selection */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                  padding: '1.25rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: '#FEF2F2',
                        color: '#DC2626',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      02
                    </span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                      Select Your Blood Group
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Step 1 of 3</span>
                </div>

                <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '1rem' }}>
                  Tap your certified blood type. Don't worry if you don't know—we offer free grouping during check-in.
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '10px',
                    marginBottom: '1rem'
                  }}
                  className="blood-grid-tiles"
                >
                  {bloodGroupOptions.map((opt) => {
                    const isSelected = selectedGroup === opt.code;
                    return (
                      <div
                        key={opt.code}
                        onClick={() => setSelectedGroup(opt.code)}
                        style={{
                          border: isSelected ? '2px solid #DC2626' : '1px solid #E2E8F0',
                          backgroundColor: isSelected ? '#991B1B' : '#F8FAFC',
                          color: isSelected ? '#FFFFFF' : '#0F172A',
                          borderRadius: '8px',
                          padding: '12px 8px',
                          textAlign: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1 }}>
                          {opt.code}
                        </div>
                        <div
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            color: isSelected ? '#FECACA' : '#64748B',
                            marginTop: '4px'
                          }}
                        >
                          {opt.role}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ fontSize: '0.74rem', color: '#DC2626', fontWeight: 600, cursor: 'pointer' }}>
                  ℹ️ I don't know my blood group yet — Test me for free at the center
                </div>
              </div>

              {/* 03: Personal Information */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                  padding: '1.25rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: '#FEF2F2',
                        color: '#DC2626',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      03
                    </span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                      Personal Information
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Step 2 of 3</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                    marginTop: '1rem'
                  }}
                >
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Elena Vance"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '6px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Mobile Phone (Emergency SMS alerts) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '6px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena.vance@metrohealth.org"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '6px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 8px',
                          borderRadius: '6px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.82rem'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Gender Identity
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 8px',
                          borderRadius: '6px',
                          border: '1px solid #CBD5E1',
                          fontSize: '0.82rem'
                        }}
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Non-Binary">Non-Binary</option>
                        <option value="Prefer not to say">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* 04: Location & Alert Preferences */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                  padding: '1.25rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: '#FEF2F2',
                        color: '#DC2626',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      04
                    </span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                      Location & Alert Preferences
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>Step 3 of 3</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                    marginTop: '1rem',
                    marginBottom: '1rem'
                  }}
                >
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Home Neighborhood / Area *
                    </label>
                    <input
                      type="text"
                      required
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="e.g. Downtown Central District"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '6px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Preferred Donation Center
                    </label>
                    <select
                      value={preferredCenter}
                      onChange={(e) => setPreferredCenter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '6px',
                        border: '1px solid #CBD5E1',
                        fontSize: '0.82rem'
                      }}
                    >
                      <option value="Central Red Cross Transfusion Hub (Main)">Central Red Cross Transfusion Hub (Main)</option>
                      <option value="St. Jude University Hospital Blood Bank">St. Jude University Hospital Blood Bank</option>
                      <option value="City Memorial Rotary Blood Institute">City Memorial Rotary Blood Institute</option>
                      <option value="Apex Lifeline Blood Center">Apex Lifeline Blood Center</option>
                    </select>
                  </div>
                </div>

                {/* Distance Buttons */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
                      Maximum Distance You Can Travel for Emergencies
                    </label>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#DC2626' }}>
                      {maxDistance} Radius
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {[
                      { val: '5 km', label: '5 km (Immediate Local)' },
                      { val: '10 km', label: '10 km (Standard City)' },
                      { val: '20 km', label: '20 km (Regional Hero)' }
                    ].map((d) => (
                      <button
                        key={d.val}
                        type="button"
                        onClick={() => setMaxDistance(d.val)}
                        style={{
                          padding: '8px 6px',
                          borderRadius: '6px',
                          border: maxDistance === d.val ? '2px solid #DC2626' : '1px solid #CBD5E1',
                          backgroundColor: maxDistance === d.val ? '#FEF2F2' : '#FFFFFF',
                          color: maxDistance === d.val ? '#DC2626' : '#334155',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Emergency Response Permissions */}
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', marginBottom: '6px' }}>
                    EMERGENCY RESPONSE PERMISSIONS
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', fontSize: '0.78rem' }}>
                      <input
                        type="checkbox"
                        checked={alertEmergency}
                        onChange={(e) => setAlertEmergency(e.target.checked)}
                        style={{ accentColor: '#DC2626', marginTop: '2px', width: '16px', height: '16px' }}
                      />
                      <div>
                        <strong style={{ color: '#0F172A' }}>
                          Alert me for Emergency SOS Requests in my district{' '}
                          <span style={{ color: '#DC2626', fontSize: '0.65rem', backgroundColor: '#FEF2F2', padding: '1px 4px', borderRadius: '3px' }}>
                            CRITICAL
                          </span>
                        </strong>
                        <div style={{ color: '#64748B', fontSize: '0.72rem' }}>
                          We send priority SMS notifications only when hospitals have acute zero-inventory alerts.
                        </div>
                      </div>
                    </label>

                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', fontSize: '0.78rem' }}>
                      <input
                        type="checkbox"
                        checked={alertCamps}
                        onChange={(e) => setAlertCamps(e.target.checked)}
                        style={{ accentColor: '#DC2626', marginTop: '2px', width: '16px', height: '16px' }}
                      />
                      <div>
                        <strong style={{ color: '#0F172A' }}>
                          Notify me for regular scheduled camps & mobile blood drives
                        </strong>
                        <div style={{ color: '#64748B', fontSize: '0.72rem' }}>
                          Quarterly reminders aligning with your body's safe red blood cell replenishment cycle.
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Big Red Submit Button */}
              <button
                type="submit"
                style={{
                  backgroundColor: '#DC2626',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '1rem',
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
                <Award size={20} />
                Complete Registration & Get Donor Card
              </button>

              <div
                style={{
                  textAlign: 'center',
                  fontSize: '0.72rem',
                  color: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Lock size={12} color="#059669" />
                <span>Encrypted & HIPAA Compliant • Cancel or pause alerts anytime in 1 click</span>
              </div>
            </form>

            {/* Right Sidebar: MetroPass ID & Recent Registrations */}
            <div>
              <MetroPassCard
                donorName={fullName}
                bloodGroup={selectedGroup}
                district={neighborhood}
              />
            </div>
          </div>

          {/* Section: What Happens When You Donate? */}
          <div style={{ marginTop: '3.5rem', marginBottom: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#DC2626', textTransform: 'uppercase' }}>
                ZERO HASSLE • ABSOLUTE SAFETY
              </div>
              <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', marginTop: '2px' }}>
                What Happens When You Donate?
              </h2>
              <p style={{ fontSize: '0.82rem', color: '#64748B' }}>
                Donating blood is safe, sterile, and monitored by certified phlebotomists. The entire needle draw takes just 8 to 10 minutes.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1rem'
              }}
            >
              {[
                {
                  num: '1',
                  title: '1. Digital Check-In',
                  desc: 'Flash your MetroPass QR at the counter. Quick mini-physical check: pulse, blood pressure, and hemoglobin finger-prick test.',
                  icon: FileCheck2
                },
                {
                  num: '2',
                  title: '2. Comfortable Rest',
                  desc: 'Recline in automated donor chairs. Sterile single-use instruments ensure 100% zero risk of infection.',
                  icon: Armchair
                },
                {
                  num: '3',
                  title: '3. 10-Min Donation',
                  desc: 'Exactly 1 pint (450 ml) collected. Your body naturally replenishes the lost fluid volume within 24 to 48 hours.',
                  icon: Clock
                },
                {
                  num: '4',
                  title: '4. Snacks & Badge',
                  desc: 'Enjoy refreshments, juices, and snacks while your digital profile logs 3 lives saved and triggers courier routing.',
                  icon: Coffee
                }
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      padding: '1.25rem',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: '#FEF2F2',
                        color: '#DC2626',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '10px'
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: '1.5' }}>
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Testimonial Banner & FAQ Section */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
              gap: '1.5rem',
              alignItems: 'stretch',
              marginBottom: '2rem'
            }}
            className="faq-testimonial-grid"
          >
            {/* Testimonial Card */}
            <div
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                minHeight: '340px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
                alt="Hospital patient recovery"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.35
                }}
              />
              <div
                style={{
                  position: 'relative',
                  padding: '2rem',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                <div
                  style={{
                    backgroundColor: '#059669',
                    color: '#FFFFFF',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    width: 'fit-content'
                  }}
                >
                  EMERGENCY STAT TESTIMONIAL
                </div>

                <blockquote style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: '1.4', margin: 0 }}>
                  "A random donor 4 km away answered the midnight SOS call that saved my sister during emergency surgery."
                </blockquote>

                <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>
                  — Clara M. • Metro General Hospital
                </div>

                <div
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '0.75rem',
                    marginTop: '0.5rem'
                  }}
                >
                  <strong style={{ color: '#4ADE80', display: 'block', marginBottom: '2px' }}>
                    Peer-to-Peer Life Network
                  </strong>
                  Over 94% of our emergency SOS transfusion requests are fulfilled in under 45 minutes.
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <FAQAccordion />
          </div>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .hero-grid, .donor-form-grid, .faq-testimonial-grid {
              grid-template-columns: 1fr !important;
            }
            .blood-grid-tiles {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
        `}</style>
      </main>

      <Footer />
    </div>
  );
};
