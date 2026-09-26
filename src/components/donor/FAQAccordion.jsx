import React, { useState } from 'react';
import { donorFaqs } from '../../data/mockStats';
import { ChevronDown } from 'lucide-react';

export const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #E2E8F0',
        padding: '1.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
      }}
    >
      <div
        style={{
          fontSize: '0.68rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          color: '#DC2626',
          textTransform: 'uppercase',
          marginBottom: '2px'
        }}
      >
        GOT QUESTIONS?
      </div>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>
        Frequently Asked Questions
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {donorFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              style={{
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'all 0.15s ease'
              }}
            >
              <button
                onClick={() => toggle(idx)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: isOpen ? '#F8FAFC' : '#FFFFFF',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0F172A' }}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={16}
                  color="#64748B"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                    flexShrink: 0
                  }}
                />
              </button>

              {isOpen && (
                <div
                  style={{
                    padding: '0 14px 14px 14px',
                    fontSize: '0.8rem',
                    color: '#475569',
                    lineHeight: '1.55',
                    backgroundColor: '#F8FAFC'
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
