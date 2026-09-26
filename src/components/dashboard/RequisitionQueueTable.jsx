import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, RefreshCw, AlertTriangle, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';

export const RequisitionQueueTable = () => {
  const { requisitions, updateRequisitionStatus } = useApp();
  const [filterText, setFilterText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = requisitions.filter((req) => {
    const q = filterText.toLowerCase();
    return (
      req.id.toLowerCase().includes(q) ||
      req.hospital.toLowerCase().includes(q) ||
      req.group.toLowerCase().includes(q) ||
      req.component.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
        marginTop: '1.5rem'
      }}
    >
      {/* Header and Filter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Incoming Hospital Requisitions Queue
          </h3>
          <span
            style={{
              backgroundColor: '#FEF2F2',
              color: '#DC2626',
              border: '1px solid #FECACA',
              fontSize: '0.72rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            {requisitions.length} Active
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Search
              size={14}
              color="#94A3B8"
              style={{ position: 'absolute', left: '10px' }}
            />
            <input
              type="text"
              placeholder="Filter hospital or ID..."
              value={filterText}
              onChange={(e) => {
                setFilterText(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                padding: '6px 12px 6px 30px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                fontSize: '0.8rem',
                width: '200px',
                outline: 'none',
                backgroundColor: '#F8FAFC'
              }}
            />
          </div>

          <button
            onClick={() => {
              setFilterText('');
              setCurrentPage(1);
            }}
            title="Refresh Queue"
            style={{
              padding: '6px',
              borderRadius: '6px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              color: '#475569',
              cursor: 'pointer',
              display: 'flex'
            }}
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Subtitle */}
      <p style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '1rem' }}>
        Validated clinical demands requiring cross-matching approval and dispatch authorization.
      </p>

      {/* Responsive Table Wrapper */}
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
              <th style={{ padding: '8px 12px' }}>REQ ID</th>
              <th style={{ padding: '8px 12px' }}>REQUESTING HOSPITAL</th>
              <th style={{ padding: '8px 12px' }}>GROUP</th>
              <th style={{ padding: '8px 12px' }}>COMPONENT</th>
              <th style={{ padding: '8px 12px' }}>QTY</th>
              <th style={{ padding: '8px 12px' }}>PRIORITY LEVEL</th>
              <th style={{ padding: '8px 12px' }}>ELAPSED</th>
              <th style={{ padding: '8px 12px', textAlign: 'right' }}>DISPATCHER ACTION</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  No requisitions matching your filter.
                </td>
              </tr>
            ) : (
              paginated.map((req) => {
                const isCritical = req.priorityType === 'critical';
                const isHigh = req.priorityType === 'high';
                const isDispensed = req.status === 'Dispensed & In Route';

                return (
                  <tr
                    key={req.id}
                    style={{
                      borderBottom: '1px solid #F1F5F9',
                      transition: 'background-color 0.15s ease'
                    }}
                  >
                    {/* REQ ID */}
                    <td style={{ padding: '12px', fontWeight: 800, color: isCritical ? '#DC2626' : '#0F172A' }}>
                      #{req.id}
                    </td>

                    {/* Hospital */}
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: 700, color: '#0F172A' }}>{req.hospital}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748B' }}>{req.locationDetail}</div>
                    </td>

                    {/* Blood Group */}
                    <td style={{ padding: '12px' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '32px',
                          height: '24px',
                          borderRadius: '12px',
                          backgroundColor: '#FEF2F2',
                          color: '#DC2626',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          border: '1px solid #FECACA'
                        }}
                      >
                        {req.group}
                      </span>
                    </td>

                    {/* Component */}
                    <td style={{ padding: '12px', color: '#334155', fontWeight: 500 }}>
                      {req.component}
                    </td>

                    {/* Qty */}
                    <td style={{ padding: '12px' }}>
                      <span style={{ fontWeight: 800, color: '#0F172A' }}>{req.qty}</span>{' '}
                      <span style={{ fontSize: '0.72rem', color: '#64748B' }}>Units</span>
                    </td>

                    {/* Priority */}
                    <td style={{ padding: '12px' }}>
                      {isCritical ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            backgroundColor: '#FEF2F2',
                            color: '#B91C1C',
                            border: '1px solid #FECACA',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.7rem',
                            fontWeight: 800
                          }}
                        >
                          <AlertTriangle size={11} />
                          CRITICAL - STAT
                        </span>
                      ) : isHigh ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            backgroundColor: '#FFFBEB',
                            color: '#B45309',
                            border: '1px solid #FDE68A',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.7rem',
                            fontWeight: 700
                          }}
                        >
                          <Clock size={11} />
                          High Priority
                        </span>
                      ) : (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            backgroundColor: '#EFF6FF',
                            color: '#1D4ED8',
                            border: '1px solid #BFDBFE',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.7rem',
                            fontWeight: 600
                          }}
                        >
                          <Clock size={11} />
                          Routine Surgery
                        </span>
                      )}
                    </td>

                    {/* Elapsed */}
                    <td style={{ padding: '12px', color: isCritical ? '#DC2626' : '#64748B', fontWeight: isCritical ? 700 : 500 }}>
                      {req.elapsed}
                    </td>

                    {/* Actions */}
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      {isDispensed ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            color: '#059669',
                            fontSize: '0.78rem',
                            fontWeight: 700
                          }}
                        >
                          <Check size={14} />
                          Dispensed & In Route
                        </span>
                      ) : isCritical ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <button
                            onClick={() => updateRequisitionStatus(req.id, 'Dispensed & In Route')}
                            style={{
                              backgroundColor: '#DC2626',
                              color: '#FFFFFF',
                              border: 'none',
                              padding: '5px 10px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Approve & Dispense
                          </button>
                          <button
                            onClick={() => updateRequisitionStatus(req.id, 'On Hold')}
                            style={{
                              backgroundColor: '#FFFFFF',
                              color: '#64748B',
                              border: '1px solid #CBD5E1',
                              padding: '5px 8px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            Hold
                          </button>
                        </div>
                      ) : isHigh ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <button
                            onClick={() => updateRequisitionStatus(req.id, 'Dispensed & In Route')}
                            style={{
                              backgroundColor: '#F1F5F9',
                              color: '#0F172A',
                              border: '1px solid #CBD5E1',
                              padding: '5px 10px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Release to Van #2
                          </button>
                          <button
                            onClick={() => updateRequisitionStatus(req.id, 'Reviewed')}
                            style={{
                              backgroundColor: '#FFFFFF',
                              color: '#64748B',
                              border: '1px solid #CBD5E1',
                              padding: '5px 8px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            Review
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => updateRequisitionStatus(req.id, 'Dispensed & In Route')}
                          style={{
                            backgroundColor: '#F8FAFC',
                            color: '#334155',
                            border: '1px solid #CBD5E1',
                            padding: '5px 10px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          Pack Courier
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid #F1F5F9',
          fontSize: '0.78rem',
          color: '#64748B'
        }}
      >
        <div>
          Showing {Math.min(filtered.length, (currentPage - 1) * itemsPerPage + 1)} to{' '}
          {Math.min(filtered.length, currentPage * itemsPerPage)} of {filtered.length} incoming requisitions
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            style={{
              padding: '4px 8px',
              borderRadius: '4px',
              border: '1px solid #E2E8F0',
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
                borderColor: currentPage === i + 1 ? '#DC2626' : '#E2E8F0',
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
              border: '1px solid #E2E8F0',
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
  );
};
