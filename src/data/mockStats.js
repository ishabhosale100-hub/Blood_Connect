export const cityStats = {
  verifiedFacilities: {
    active: 48,
    pendingAudit: 3,
    compliantPercent: 100
  },
  gridVolume: {
    totalUnits: 1842,
    changeVsYesterday: '+64 vs yesterday',
    telemetry: 'Real-time Telemetry'
  },
  requestsToday: {
    total: 64,
    fulfilled: 58,
    inRoute: 6
  },
  activeDonors: {
    total: 18520,
    newThisWeek: '+312 Joined This Week',
    rating: 4.9
  },
  telemetryUptime: {
    percentage: 99.98,
    activeNodes: '48/48 hospital vaults reporting ping within 30-second cycles'
  },
  broadcastResponse: {
    rate: '84.2%',
    avgMinutes: '18 minutes',
    fastest: '4 min 12s in Metro Core'
  },
  regulatoryCompliance: {
    rate: '100%',
    standard: 'WHO / FDA GxP storage constraints',
    nextAudit: 'Oct 14, 2026'
  }
};

export const districtDensityData = [
  {
    name: 'Downtown Hub',
    units: 640,
    banks: 18,
    status: 'optimal'
  },
  {
    name: 'North Sector',
    units: 512,
    banks: 12,
    status: 'optimal'
  },
  {
    name: 'South District',
    units: 482,
    banks: 11,
    status: 'optimal'
  },
  {
    name: 'East Suburbs',
    units: 208,
    banks: '7 Banks (Deficit)',
    status: 'critical',
    isDeficit: true
  }
];

export const bloodCompatibility = {
  'O+': {
    giveTo: ['O+', 'A+', 'B+', 'AB+'],
    receiveFrom: ['O+', 'O-'],
    role: 'Universal Red Cell for Positive Recipients'
  },
  'O-': {
    giveTo: ['All Blood Types (Universal Red Cell)'],
    receiveFrom: ['O-'],
    role: 'Universal Emergency Red Cell'
  },
  'A+': {
    giveTo: ['A+', 'AB+'],
    receiveFrom: ['A+', 'A-', 'O+', 'O-'],
    role: 'Platelet Preferred'
  },
  'A-': {
    giveTo: ['A+', 'A-', 'AB+', 'AB-'],
    receiveFrom: ['A-', 'O-'],
    role: 'High Demand Specialist'
  },
  'B+': {
    giveTo: ['B+', 'AB+'],
    receiveFrom: ['B+', 'B-', 'O+', 'O-'],
    role: 'Metropolitan Grid Mainstay'
  },
  'B-': {
    giveTo: ['B+', 'B-', 'AB+', 'AB-'],
    receiveFrom: ['B-', 'O-'],
    role: 'Rare Match Priority'
  },
  'AB+': {
    giveTo: ['AB+'],
    receiveFrom: ['All Blood Types (Universal Recipient)'],
    role: 'Universal Plasma Donor'
  },
  'AB-': {
    giveTo: ['AB+', 'AB-'],
    receiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    role: 'Ultra Rare Universal Plasma'
  }
};

export const donorFaqs = [
  {
    question: 'Is donating blood safe? Can I contract infections?',
    answer: 'Donating is 100% sterile and safe. Every single needle, tube, and blood bag used is factory sealed, used only once, and immediately incinerated in bio-waste containment according to FDA and NBC protocols.'
  },
  {
    question: 'How often will you send me emergency SMS alerts?',
    answer: 'Emergency alerts are only dispatched when a hospital in your immediate geofence has an active critical deficit (STAT code) matching your exact blood phenotype. You can configure alert thresholds in your profile.'
  },
  {
    question: 'Can I donate if I recently got a tattoo or piercing?',
    answer: 'If your tattoo or piercing was performed in a licensed, regulated facility using sterile single-use equipment, the deferral period is only 3 months in most regional jurisdictions.'
  },
  {
    question: 'What should I eat or drink before arriving?',
    answer: 'Drink at least 500ml of water or fruit juice 30 minutes before your appointment, and have a light healthy meal rich in iron. Avoid fatty foods right before donating.'
  }
];
