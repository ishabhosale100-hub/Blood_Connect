import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useApp();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '420px',
        pointerEvents: 'none'
      }}
    >
      {toasts.map((toast) => {
        let bg = '#0F172A';
        let border = '#334155';
        let icon = <Info size={20} color="#38BDF8" />;

        if (toast.type === 'success') {
          bg = '#064E3B';
          border = '#059669';
          icon = <CheckCircle2 size={20} color="#34D399" />;
        } else if (toast.type === 'urgent') {
          bg = '#7F1D1D';
          border = '#DC2626';
          icon = <AlertTriangle size={20} color="#FCA5A5" />;
        } else if (toast.type === 'info') {
          bg = '#1E293B';
          border = '#475569';
          icon = <Info size={20} color="#93C5FD" />;
        }

        return (
          <div
            key={toast.id}
            style={{
              pointerEvents: 'auto',
              backgroundColor: bg,
              color: '#ffffff',
              border: `1px solid ${border}`,
              padding: '12px 16px',
              borderRadius: '8px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.875rem',
              fontWeight: 500,
              animation: 'slideIn 0.2s ease-out'
            }}
          >
            <div style={{ flexShrink: 0 }}>{icon}</div>
            <div style={{ flex: 1 }}>{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex'
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
