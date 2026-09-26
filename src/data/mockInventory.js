export const mockInventory = [
  {
    group: 'O',
    rh: '+',
    type: 'O+',
    status: 'Healthy',
    category: 'Universal Red Cell Recipient Compatible',
    wb: 34,
    prbc: 42,
    pc: 18,
    ffp: 26,
    total: 120,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'O',
    rh: '-',
    type: 'O-',
    status: 'Critical',
    category: 'Universal Donor Emergency STAT!',
    wb: 1,
    prbc: 1,
    pc: 0,
    ffp: 1,
    total: 3,
    action: 'Urgent Restock',
    isCritical: true
  },
  {
    group: 'A',
    rh: '+',
    type: 'A+',
    status: 'Healthy',
    category: 'General Population Stock',
    wb: 22,
    prbc: 28,
    pc: 14,
    ffp: 16,
    total: 80,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'A',
    rh: '-',
    type: 'A-',
    status: 'Moderate',
    category: 'Low Regional Donors',
    wb: 3,
    prbc: 4,
    pc: 2,
    ffp: 3,
    total: 12,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'B',
    rh: '+',
    type: 'B+',
    status: 'Healthy',
    category: 'Stable Reserves',
    wb: 19,
    prbc: 25,
    pc: 12,
    ffp: 14,
    total: 70,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'B',
    rh: '-',
    type: 'B-',
    status: 'Moderate',
    category: 'Moderate Usage',
    wb: 2,
    prbc: 4,
    pc: 2,
    ffp: 3,
    total: 11,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'AB',
    rh: '+',
    type: 'AB+',
    status: 'Healthy',
    category: 'Universal Plasma Recipient',
    wb: 10,
    prbc: 14,
    pc: 16,
    ffp: 10,
    total: 50,
    action: 'Quick Add',
    isCritical: false
  },
  {
    group: 'AB',
    rh: '-',
    type: 'AB-',
    status: 'Critical',
    category: 'Rarest Phenotype',
    wb: 0,
    prbc: 1,
    pc: 0,
    ffp: 1,
    total: 2,
    action: 'Urgent Restock',
    isCritical: true
  }
];

export const coldChainTelemetry = {
  refrigerator: {
    unit: 'Refrigerator (WB/PRBC)',
    temp: '+3.8°C',
    target: '2.0°C – 6.0°C',
    status: 'optimal'
  },
  plateletBay: {
    unit: 'Platelet Agitator Bay',
    temp: '+22.1°C',
    target: 'Continuous Shake Active',
    status: 'optimal'
  },
  deepFreeze: {
    unit: 'Plasma Deep Freeze (FFP)',
    temp: '-28.4°C',
    target: '< -25.0°C',
    status: 'optimal'
  }
};
