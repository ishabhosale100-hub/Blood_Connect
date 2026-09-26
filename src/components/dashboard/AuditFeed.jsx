import React from 'react';
import { mockAuditLogs } from '../../data/mockAuditLogs';
import { ShieldCheck, CheckCircle2, Truck, UserCheck, AlertTriangle, FileCheck, ArrowRight } from 'lucide-react';

export const AuditFeed = () => {
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <div>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={18} color="#DC2626" />
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Audit Feed
            </h3>
          </div>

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
            Encrypted Ledger
          </span>
        </div>

        <p style={{ fontSize: '0.74rem', color: '#64748B', marginBottom: '1rem' }}>
          Live compliance records across verified medical coordinators and clinical dispatch channels.
        </p>

        {/* Audit Log Entries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mockAuditLogs.map((log) => {
            let icon = <CheckCircle2 size={15} color="#10B981" />;
            let iconBg = '#ECFDF5';

            if (log.type === 'dispatch') {
              icon = <Truck size={14} color="#2563EB" />;
              iconBg = '#EFF6FF';
            } else if (log.type === 'verification') {
              icon = <UserCheck size={14} color="#7C3AED" />;
              iconBg = '#F5F3FF';
            } else if (log.type === 'alert') {
              icon = <AlertTriangle size={14} color="#DC2626" />;
              iconBg = '#FEF2F2';
            } else if (log.type === 'compliance') {
              icon = <FileCheck size={14} color="#059669" />;
              iconBg = '#ECFDF5';
            }

            return (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid #F1F5F9'
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}
                >
                  {icon}
                </div>

                <div style={{ flex: 1, fontSize: '0.78rem' }}>
                  <div style={{ color: '#0F172A', lineHeight: '1.4' }}>
                    <strong>{log.user}</strong> {log.action} {log.details}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '0.7rem' }}>
                    <span style={{ color: '#94A3B8' }}>{log.timestamp}</span>

                    {log.badge && (
                      <span
                        style={{
                          backgroundColor: '#F1F5F9',
                          color: '#475569',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          fontWeight: 600
                        }}
                      >
                        {log.badge}
                      </span>
                    )}

                    {log.coldChain && (
                      <span
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #CBD5E1',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          color: '#0369A1'
                        }}
                      >
                        COLD-CHAIN: {log.coldChain}
                      </span>
                    )}

                    {log.tag && (
                      <span style={{ color: '#64748B', fontStyle: 'italic' }}>
                        {log.tag}
                      </span>
                    )}

                    {log.resolved && (
                      <span style={{ color: '#059669', fontWeight: 600 }}>
                        {log.resolved}
                      </span>
                    )}

                    {log.cert && (
                      <span style={{ color: '#475569', fontWeight: 600 }}>
                        {log.cert}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Link */}
      <div style={{ paddingTop: '1rem', textAlign: 'center' }}>
        <button
          style={{
            color: '#DC2626',
            fontSize: '0.78rem',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          <span>View Full Immutable Audit Log</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
