import React from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';

export const FacilityQueueTable = () => {
  const { facilities, activateFacility, requestInspection } = useApp();

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
        marginBottom: '1.5rem'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '0.4rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D97706' }} />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Facility Authorization Queue
          </h3>
          <span
            style={{
              backgroundColor: '#FEF3C7',
              color: '#92400E',
              border: '1px solid #FDE68A',
              fontSize: '0.72rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            3 Action Required
          </span>
        </div>

        <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
          Batch SLA: <strong style={{ color: '#059669' }}>Under 2 hours</strong>
        </div>
      </div>

      <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '1.25rem' }}>
        Review institutional credentials, Cold Chain compliance, and licensing before enabling API and inventory sharing.
      </p>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left',
            fontSize: '0.82rem'
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: '1px solid #E2E8F0',
                color: '#64748B',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              <th style={{ padding: '8px 12px' }}>FACILITY & INSTITUTION</th>
              <th style={{ padding: '8px 12px' }}>LICENSE / FDA REG</th>
              <th style={{ padding: '8px 12px' }}>FACILITY CATEGORY</th>
              <th style={{ padding: '8px 12px' }}>COMPLIANCE DOCUMENTS</th>
              <th style={{ padding: '8px 12px', textAlign: 'right' }}>AUTHORIZATION ACTION</th>
            </tr>
          </thead>
          <tbody>
            {facilities.map((fac) => {
              const isActive = fac.status === 'Active & Authorized';

              return (
                <tr
                  key={fac.id}
                  style={{
                    borderBottom: '1px solid #F1F5F9',
                    transition: 'background-color 0.15s ease'
                  }}
                >
                  {/* Facility Name & Location */}
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.88rem' }}>
                      {fac.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748B', display: 'flex', gap: '6px' }}>
                      <span>{fac.location}</span>
                      <span>•</span>
                      <span className="mono">ID: {fac.id}</span>
                    </div>
                  </td>

                  {/* License */}
                  <td style={{ padding: '12px' }}>
                    <div
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        display: 'inline-block',
                        marginBottom: '4px'
                      }}
                    >
                      {fac.license}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: fac.licenseStatus.includes('Valid') ? '#059669' : '#D97706'
                      }}
                    >
                      {fac.licenseStatus.includes('Valid') ? (
                        <CheckCircle2 size={12} />
                      ) : (
                        <AlertTriangle size={12} />
                      )}
                      {fac.licenseStatus}
                    </div>
                  </td>

                  {/* Category */}
                  <td style={{ padding: '12px' }}>
                    <span
                      style={{
                        backgroundColor: '#EFF6FF',
                        color: '#1D4ED8',
                        border: '1px solid #DBEAFE',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {fac.category}
                    </span>
                  </td>

                  {/* Documents */}
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {fac.documents.map((doc, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.72rem',
                            color: doc.isWarning ? '#B91C1C' : '#DC2626'
                          }}
                        >
                          {doc.isWarning ? (
                            <AlertTriangle size={12} color="#DC2626" />
                          ) : (
                            <FileText size={12} color="#DC2626" />
                          )}
                          <span style={{ textDecoration: doc.isWarning ? 'none' : 'underline', fontWeight: 600 }}>
                            {doc.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Action */}
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    {isActive ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#059669',
                          fontWeight: 700,
                          fontSize: '0.78rem'
                        }}
                      >
                        <CheckCircle2 size={14} />
                        Active & Authorized
                      </span>
                    ) : (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <button
                          onClick={() => activateFacility(fac.id)}
                          style={{
                            backgroundColor: '#047857',
                            color: '#FFFFFF',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Verify & Activate
                        </button>

                        {fac.canActivate ? (
                          <button
                            onClick={() => requestInspection(fac.id)}
                            style={{
                              backgroundColor: '#FFFFFF',
                              color: '#334155',
                              border: '1px solid #CBD5E1',
                              padding: '6px 10px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            Audit Inspection
                          </button>
                        ) : (
                          <button
                            onClick={() => requestInspection(fac.id)}
                            style={{
                              backgroundColor: '#78350F',
                              color: '#FFFFFF',
                              border: 'none',
                              padding: '6px 10px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Request Audit Inspection
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
