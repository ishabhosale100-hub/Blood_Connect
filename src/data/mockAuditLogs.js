export const mockAuditLogs = [
  {
    id: 'AUD-01',
    user: 'Dr. Chen',
    action: 'approved allocation',
    details: '#REQ-8821 for City ICU',
    timestamp: '2 mins ago',
    badge: 'TX-4981',
    type: 'approval'
  },
  {
    id: 'AUD-02',
    user: 'Red Cross Metro',
    action: 'dispatched 4 units of B+ to Metro Ambulance #12',
    details: 'Cold-Chain: 3.4°C',
    timestamp: '14 mins ago',
    coldChain: '3.4°C',
    type: 'dispatch'
  },
  {
    id: 'AUD-03',
    user: 'Donor verification batch #229',
    action: 'approved',
    details: '14 voluntary donors onboarded',
    timestamp: '42 mins ago',
    tag: 'Automated screening',
    type: 'verification'
  },
  {
    id: 'AUD-04',
    user: 'Temperature Spike Alert',
    action: 'acknowledged by Vault Supervisor at Mercy Hospital',
    details: 'Resolved in 4m',
    timestamp: '1 hr ago',
    resolved: 'Resolved in 4m',
    type: 'alert'
  },
  {
    id: 'AUD-05',
    user: 'State Blood Council',
    action: 'periodic chain-of-custody audit signed by Chief Officer Evans',
    details: 'Cert #982-Gov',
    timestamp: '3 hrs ago',
    cert: 'Cert #982-Gov',
    type: 'compliance'
  }
];
