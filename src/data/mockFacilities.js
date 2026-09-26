export const initialFacilities = [
  {
    id: 'FAC-9041',
    name: 'Apex Trauma Care & Surgical Center',
    location: 'Downtown Sector 4',
    license: 'FDA-BL-99381A',
    licenseStatus: 'Registry Validated',
    category: 'Hospital Blood Bank',
    documents: [
      { name: 'Govt_License_2025.pdf', verified: true },
      { name: 'ColdChain_Audit_Pass.pdf', verified: true }
    ],
    status: 'Pending Authorization',
    canActivate: true
  },
  {
    id: 'FAC-8812',
    name: 'Green Valley Pathology & Storage Vault',
    location: 'East Suburbs Industrial',
    license: 'FDA-BS-44126C',
    licenseStatus: 'Pending Secondary Review',
    category: 'Regional Cryo Vault',
    documents: [
      { name: 'CryoAudit_Telemetry.pdf', verified: true },
      { name: 'Missing HazMat Endorsement', verified: false, isWarning: true }
    ],
    status: 'Inspection Required',
    canActivate: false
  },
  {
    id: 'FAC-9109',
    name: 'St. Jude Community Donor Clinic',
    location: 'South District Sector 8',
    license: 'FDA-BL-11099X',
    licenseStatus: 'Registry Validated',
    category: 'Charitable Blood Bank',
    documents: [
      { name: 'NGO_Charter_Govt.pdf', verified: true },
      { name: 'LogTag_TempProof.pdf', verified: true }
    ],
    status: 'Pending Authorization',
    canActivate: true
  }
];
