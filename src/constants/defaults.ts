import {
  CompanySettings,
  PurchaseOrderStatus,
  QuotationStatus,
  ServiceScopeStage,
  ServiceTemplate,
} from '../types/quotation';

export const DEFAULT_LOGO_PATH = '/assets/omega-logo-light.png';
export const DEFAULT_LOGO_DARK_TEXT_PATH = '/assets/omega-logo.png';
export const DEFAULT_SIGNATURE_PATH = '/assets/omega-stamp-sign.png';

export const QUOTATION_STATUSES: QuotationStatus[] = [
  'Draft',
  'Sent',
  'Under Discussion',
  'Accepted',
  'Rejected',
  'Expired',
];

export const PURCHASE_ORDER_STATUSES: PurchaseOrderStatus[] = [
  'Draft',
  'Issued',
  'Acknowledged',
  'Completed',
  'Cancelled',
];

export const DEFAULT_UNIT_TYPES = [
  'Per Day',
  'Per Job',
  'Per Machine',
  'Per Point',
  'Per Visit',
  'Per Sample',
  'Per Season',
  'Lump Sum',
];

export const DEFAULT_PO_UNIT_TYPES = [
  'Nos',
  'Set',
  'Pair',
  'Lot',
  'Kg',
  'Meter',
  'Liter',
  'Box',
  'Per Job',
  'Per Day',
  'Lump Sum',
];

export const DEFAULT_COMPANY_INTRO = `OMEGA CONSULTANTS are specialists in the field of vibration condition monitoring, fault diagnosis, and in-situ dynamic balancing of critical rotating machinery. We offer comprehensive Condition Monitoring Consultancy and NDT Services encompassing critical rotating equipment across sugar, cogeneration, power, and industrial plants.

Our proactive approach tracks the onset and progression of developing faults at the earliest stage, enabling effective predictive maintenance to reduce downtime and enhance equipment reliability. Machine condition assessments are conducted in accordance with VDI, ISO, and BS standards for vibration severity.

Our core technical services include Vibration Analysis, In-situ Dynamic Balancing, Laser Shaft Alignment, Ultrasonic Testing (UT), Magnetic Particle Inspection (MPT), Dye Penetrant Testing (DP), Stress Relieving Services, and Boiler & Boiling House Pressure Part Thickness Measurements.`;

export const DEFAULT_TERMS: string[] = [
  'The quotation is valid for 30 days from the date of issue unless otherwise specified.',
  'GST will be charged extra as applicable.',
  'Customer shall provide the required manpower, equipment accessibility, lifting / scaffolding, and necessary work permits.',
  'Required machine shutdown and LOTO isolation shall be arranged by the customer.',
  'Any additional work beyond the agreed scope shall be charged separately.',
  'Payment terms shall be as mutually agreed.',
  'Travel, lodging, and boarding expenses shall be charged extra at actuals unless explicitly included in the quotation.',
  'The customer shall ensure safe working conditions at the site.',
  'Any delay caused by site conditions or customer-side arrangements may affect the execution schedule.',
];

export const DEFAULT_PAYMENT_TERMS =
  '100% payment within 15 days from the date of invoice submission upon completion of job / report delivery.';

export const DEFAULT_PO_TERMS: string[] = [
  'Please quote this Purchase Order Number and Date on all invoices, delivery challans, packing lists, and correspondence.',
  'All materials / services supplied must strictly conform to the technical specifications, quality standards, and quantities mentioned in this order.',
  'Materials / deliverables are subject to inspection and approval at our premises / designated site. Defective or non-conforming items shall be rejected and replaced at supplier cost.',
  'Delivery must be completed on or before the stipulated schedule. Any anticipated delay must be intimated in writing prior to the delivery due date.',
  'Prices stated in this Purchase Order are firm and fixed until completion of the order; no price escalation shall be entertained unless amended in writing.',
  'GST tax invoice showing valid GSTIN, HSN/SAC codes, and tax breakup must accompany the supply for timely payment processing.',
  'Materials must be properly packed to prevent transit damage. Risk of loss or damage during transit remains with the supplier until safe delivery at destination.',
  'Supplier warrants the supplied items / services against manufacturing defects or poor workmanship for 12 months from the date of delivery or commissioning.',
  'Omega Consultants reserves the right to cancel or amend any unexecuted portion of this Purchase Order in the event of breach of delivery schedule or quality terms.',
];

export const DEFAULT_PO_PAYMENT_TERMS =
  '100% payment within 30 days from the date of receipt and acceptance of materials / services along with a valid GST tax invoice.';

export const DEFAULT_DELIVERABLES: string[] = [
  'Comprehensive technical inspection / analysis report with measured readings and VDI / ISO / BS severity ratings.',
  'FFT spectrum plots, baseline comparisons, or NDT observation logs for covered machinery.',
  'Prioritized corrective engineering recommendations for maintenance planning.',
];

export const DEFAULT_CUSTOMER_ARRANGEMENTS: string[] = [
  'Safe plant access, necessary work permits, and site safety induction.',
  'Availability of machines under representative operating load and speed (or LOTO shutdown where required).',
  'Site representative coordination, equipment list, and local fitter / welder assistance as applicable.',
];

export function createDefaultCompanySettings(ownerId: string): CompanySettings {
  return {
    ownerId,
    companyName: 'OMEGA CONSULTANTS',
    tagline: 'CONDITION MONITORING, VIBRATION & NDT SPECIALISTS',
    contactPerson: 'Sandiep Ramname',
    designation: 'Proprietor',
    phone: '+91 98235 58775 / +91 86687 84304',
    landline: '0231-2623333',
    email: 'omega.vibration@gmail.com',
    website: '',
    googleMapsUrl: '',
    address:
      "'SWAR', 836/18, Plot No. 6, Parijat Colony, Hanuman Nagar, Panchgaon Road, B Ward, Kolhapur - 416007, Maharashtra",
    gstin: '',
    udyamNumber: 'UDYAM-MH-15-0109966',
    panNumber: 'AHLPR7959M',
    logoUrl: DEFAULT_LOGO_PATH,
    signatureUrl: DEFAULT_SIGNATURE_PATH,
    defaultGstRate: 18,
    quotationPrefix: 'OC',
    financialYear: '2026-27',
    nextSerialNumber: 1,
    defaultValidityDays: 30,
    defaultCompanyIntro: DEFAULT_COMPANY_INTRO,
    defaultTerms: [...DEFAULT_TERMS],
    defaultPaymentTerms: DEFAULT_PAYMENT_TERMS,
    signatoryName: 'Sandiep Ramname',
    signatoryTitle: 'Proprietor',
    bankDetails: {
      bankName: 'IDBI Bank',
      accountName: 'OMEGA CONSULTANTS',
      accountNumber: '0116651100001502',
      ifscCode: 'IBKL0000116',
      branch: 'Kolhapur',
      upiId: '',
    },
    poPrefix: 'OC-PO',
    poFinancialYear: '2026-27',
    nextPoSerialNumber: 1,
    defaultPoGstRate: 18,
    defaultPoDeliveryDays: 15,
    defaultPoDeliveryAddress:
      "'SWAR', 836/18, Plot No. 6, Parijat Colony, Hanuman Nagar, Panchgaon Road, B Ward, Kolhapur - 416007, Maharashtra",
    defaultPoTerms: [...DEFAULT_PO_TERMS],
    defaultPoPaymentTerms: DEFAULT_PO_PAYMENT_TERMS,
  };
}

function makeStages(
  prefix: string,
  list: { title: string; description: string; scopePoints: string[] }[]
): ServiceScopeStage[] {
  return list.map((item, idx) => ({
    id: `${prefix}_st_${idx + 1}`,
    title: item.title,
    description: item.description,
    scopePoints: item.scopePoints,
  }));
}

export const INITIAL_SERVICE_LIBRARY: Omit<
  ServiceTemplate,
  'id' | 'ownerId' | 'createdAt' | 'updatedAt'
>[] = [
  {
    name: 'Vibration Analysis & Condition Monitoring',
    description:
      'Periodic vibration monitoring and fault diagnosis across critical rotating machinery in the powerhouse, mill house, fans, blowers, and planetary gearboxes in accordance with VDI, ISO, and BS severity standards.',
    stages: makeStages('vib', [
      {
        title: 'Machine Identification & Baseline Signatures',
        description:
          'Identify critical rotating assets and establish baseline vibration signatures under representative operating conditions.',
        scopePoints: [
          'Review critical equipment list including powerhouse turbines, mill turbines, ID/FD/SA fans, fiberizers, shredders, cane levelers, and planetary gearboxes.',
          'Assess existing machine conditions based on VDI, ISO, or BS vibration severity criteria.',
          'Establish baseline vibration signatures post-overhaul or during optimal running condition.',
          'Define Alarm and Maintenance Limits for early fault detection and maintenance planning.',
        ],
      },
      {
        title: 'Periodic Vibration & Spectrum Analysis',
        description:
          'Capture directional vibration data and perform frequency spectrum diagnostics to detect developing faults early.',
        scopePoints: [
          'Measure overall vibration velocity and acceleration in horizontal, vertical, and axial directions.',
          'Compare periodic readings against baseline signatures to track fault onset and progression.',
          'Perform FFT frequency spectrum analysis for imbalance, misalignment, looseness, rocking, natural frequency, and bearing faults.',
          'Diagnose general wear and localized defects (such as broken or chipped teeth) in gearboxes.',
        ],
      },
      {
        title: 'Condition Severity Report & Recommendations',
        description:
          'Deliver actionable condition monitoring reports supporting predictive maintenance scheduling.',
        scopePoints: [
          'Classify each critical asset by vibration severity and fault urgency.',
          'Highlight abnormal trends and root cause diagnostic observations.',
          'Provide corrective engineering recommendations including balancing, alignment, or overhaul actions.',
        ],
      },
    ]),
    deliverables: [
      'Condition monitoring report classified per VDI / ISO / BS standards.',
      'FFT spectrum plots, baseline trend comparisons, and gearbox fault observations.',
      'Prioritized predictive maintenance action plan.',
    ],
    customerArrangements: [
      'Safe access to powerhouse, mill house, and fan bearing housings.',
      'Equipment running under normal representative load during measurement.',
      'Work permits, safety induction, and plant engineer coordination.',
    ],
    scopePoints: [],
    defaultPrice: 15000,
    unitType: 'Per Visit',
  },
  {
    name: 'In-situ Dynamic Balancing',
    description:
      'On-site dynamic balancing of rotors, ID/FD/SA fans, blowers, and centrifugal baskets without rotor removal—reducing downtime, manpower, and transport risk.',
    stages: makeStages('bal', [
      {
        title: 'Pre-Balancing Vibration & Rotor Check',
        description:
          'Confirm mass imbalance dominance and verify mechanical readiness prior to adding correction weights.',
        scopePoints: [
          'Record initial 1X vibration amplitude and phase readings across bearing locations.',
          'Inspect impeller cleanliness, blade buildup, foundation tightness, and coupling condition.',
          'Verify natural frequency / rocking indications before balancing runs.',
        ],
      },
      {
        title: 'Trial Weight & Precision Trim Balancing',
        description:
          'Execute single- or dual-plane in-situ balancing directly on installed rotors without disassembly.',
        scopePoints: [
          'Install calibrated trial weight and measure amplitude/phase influence response.',
          'Calculate exact correction mass and angular placement.',
          'Apply permanent welded/bolted weights and execute trim runs until ISO vibration limits are achieved.',
        ],
      },
      {
        title: 'Post-Balancing Verification Report',
        description:
          'Submit before-and-after amplitude, phase, and smooth-running documentation.',
        scopePoints: [
          'Record final vibration levels at operating speed across all bearings.',
          'Document installed correction weights and angular positions.',
          'Eliminates off-site rotor transport and reassembly-induced misalignment.',
        ],
      },
    ]),
    deliverables: [
      'Before-and-after in-situ dynamic balancing report.',
      'Correction weight magnitude and angular location log.',
    ],
    customerArrangements: [
      'Impeller cleaning, welder/fitter manpower, and steel balancing weights.',
      'Controlled start-stop cycles and LOTO isolation support.',
    ],
    scopePoints: [],
    defaultPrice: 18000,
    unitType: 'Per Job',
  },
  {
    name: 'Laser Shaft Alignment',
    description:
      'Precision laser alignment of coupled machine shafts to reduce coupling wear, bearing stress, vibration, and energy losses.',
    stages: makeStages('lsa', [
      {
        title: 'Pre-Alignment & Soft Foot Check',
        description:
          'Verify safe isolation, coupling condition, and machine base seating prior to precision alignment.',
        scopePoints: [
          'Inspect baseplate, anchor bolts, coupling insert/bolts, and shaft runout.',
          'Perform soft foot measurement and shim correction on movable machine feet.',
        ],
      },
      {
        title: 'Dual-Laser Measurement & Live Move Correction',
        description:
          'Measure and correct angular and parallel offset misalignment in vertical and horizontal planes.',
        scopePoints: [
          'Record as-found vertical and horizontal angular & offset values.',
          'Apply pre-cut stainless-steel shims and horizontal positioning moves within ISO tolerances.',
          'Verify final bolted as-left alignment readings.',
        ],
      },
      {
        title: 'Alignment Documentation',
        description: 'Deliver traceable as-found / as-left laser alignment report.',
        scopePoints: [
          'Compile tolerance chart, shim record, and mechanical observations.',
        ],
      },
    ]),
    deliverables: [
      'As-found and as-left laser shaft alignment report.',
      'Soft foot and shim adjustment summary.',
    ],
    customerArrangements: [
      'Complete LOTO electrical isolation and mechanical fitter manpower.',
      'Jacking tools and calibrated SS shims (unless supplied separately).',
    ],
    scopePoints: [],
    defaultPrice: 12000,
    unitType: 'Per Job',
  },
  {
    name: 'Ultrasonic Testing (UT)',
    description:
      'Non-destructive ultrasonic flaw detection for welds, shafts, castings, and critical rotating components to identify internal discontinuities.',
    stages: makeStages('ut', [
      {
        title: 'Surface Preparation & Calibration',
        description: 'Prepare inspection zones and calibrate UT probes with reference blocks.',
        scopePoints: [
          'Verify component geometry, material specification, and test standard.',
          'Calibrate ultrasonic flaw detector with standard IIW/V1/V2 calibration blocks.',
        ],
      },
      {
        title: 'Ultrasonic Scanning & Defect Sizing',
        description: 'Scan critical sections using normal and angle beam transducers.',
        scopePoints: [
          'Evaluate internal inclusions, cracks, laminations, and weld fusion defects.',
          'Locate and record flaw depth, length, and echo amplitude.',
        ],
      },
      {
        title: 'NDT Inspection Report',
        description: 'Provide UT test report with acceptance evaluation and sketches.',
        scopePoints: [
          'Compile findings against applicable ASME / IS / client acceptance standards.',
        ],
      },
    ]),
    deliverables: [
      'Certified Ultrasonic Testing (UT) inspection report with defect sketches.',
      'Pass / repair evaluation per applicable standard.',
    ],
    customerArrangements: [
      'Surface grinding / cleaning of test areas and safe scaffolding / lighting.',
      'Power supply and work permit clearance.',
    ],
    scopePoints: [],
    defaultPrice: 10000,
    unitType: 'Per Day',
  },
  {
    name: 'Magnetic Particle Inspection (MPT)',
    description:
      'Magnetic particle non-destructive testing for rapid detection of surface and slightly sub-surface cracks in ferromagnetic shafts, gears, and welds.',
    stages: makeStages('mpt', [
      {
        title: 'Preparation & Magnetization',
        description: 'Clean test areas and establish adequate magnetic field strength.',
        scopePoints: [
          'Inspect test area cleanliness and verify field adequacy using pie/flux gauge.',
          'Apply visible or fluorescent magnetic particles during yoke magnetization.',
        ],
      },
      {
        title: 'Indication Interpretation & Reporting',
        description: 'Evaluate crack indications and document inspection results.',
        scopePoints: [
          'Mark linear or rounded indications directly on the inspected component.',
          'Submit detailed MPT inspection report with photographic evidence where applicable.',
        ],
      },
    ]),
    deliverables: [
      'Magnetic Particle Inspection (MPT) report detailing all indications.',
      'Clear markings on inspected components for maintenance action.',
    ],
    customerArrangements: [
      'Pre-cleaning of oil, grease, paint, and scale from inspection zones.',
      '230V AC power supply and safe work platform.',
    ],
    scopePoints: [],
    defaultPrice: 8500,
    unitType: 'Per Day',
  },
  {
    name: 'Dye Penetrant Testing (DP)',
    description:
      'Liquid penetrant inspection for locating surface-breaking cracks, porosity, and seam defects in ferrous and non-ferrous components.',
    stages: makeStages('dpt', [
      {
        title: 'Surface Cleaning & Penetrant Application',
        description: 'Prepare component surfaces and apply calibrated dwell-time penetrant.',
        scopePoints: [
          'Degrease and thoroughly dry test surfaces.',
          'Apply penetrant, maintain recommended dwell time, and carefully remove excess penetrant.',
        ],
      },
      {
        title: 'Developer Application & Evaluation',
        description: 'Reveal and evaluate surface discontinuities under proper lighting.',
        scopePoints: [
          'Apply developer coating and inspect for bleed-out indications.',
          'Record defect locations, dimensions, and acceptance verdict in DP report.',
        ],
      },
    ]),
    deliverables: [
      'Dye Penetrant Testing (DP) report with indication mapping.',
    ],
    customerArrangements: [
      'Accessible cleaned test area and adequate site illumination.',
    ],
    scopePoints: [],
    defaultPrice: 7500,
    unitType: 'Per Day',
  },
  {
    name: 'Stress Relieving Services',
    description:
      'Controlled thermal stress relieving (PWHT) services for welded joints, pressure parts, and heavy fabricated assemblies to minimize residual stresses.',
    stages: makeStages('sr', [
      {
        title: 'Heating Plan & Thermocouple Setup',
        description: 'Install heating elements, insulation blankets, and calibrated thermocouples.',
        scopePoints: [
          'Confirm target ramp rate, soak temperature, hold duration, and cooling curve.',
          'Mount calibrated thermocouples and ceramic pad heaters securely.',
        ],
      },
      {
        title: 'Controlled Thermal Cycle & Chart Recording',
        description: 'Execute stress relieving cycle with continuous temperature monitoring.',
        scopePoints: [
          'Monitor heating, soaking, and controlled cooling stages continuously.',
          'Generate traceable time-temperature chart report for quality records.',
        ],
      },
    ]),
    deliverables: [
      'Traceable time-temperature stress relieving chart and summary report.',
    ],
    customerArrangements: [
      'Dedicated power supply matching heater load, lifting assistance, and safe zone barricading.',
    ],
    scopePoints: [],
    defaultPrice: 22000,
    unitType: 'Per Job',
  },
  {
    name: 'Boiler & Pressure Part Thickness Measurement',
    description:
      'Systematic ultrasonic thickness gauging of boiler tubes, headers, drums, and boiling house pressure parts to monitor corrosion/erosion and ensure safe plant operation.',
    stages: makeStages('thk', [
      {
        title: 'Grid Marking & Thickness Survey',
        description: 'Execute structured ultrasonic thickness measurements across critical pressure zones.',
        scopePoints: [
          'Verify nominal wall thickness drawings and critical wear zones.',
          'Measure calibrated thickness readings across boiler tubes, bends, drums, headers, and boiling house vessels.',
        ],
      },
      {
        title: 'Thickness Mapping & Remaining Life Input',
        description: 'Tabulate minimum measured values and highlight thinning zones requiring repair or replacement.',
        scopePoints: [
          'Compare measured thickness against original nominal values to quantify thinning rates.',
          'Deliver structured Excel / PDF thickness survey report.',
        ],
      },
    ]),
    deliverables: [
      'Tabular ultrasonic thickness measurement report for boiler & boiling house pressure parts.',
      'Highlighted low-thickness zones for shutdown repair planning.',
    ],
    customerArrangements: [
      'Cool, cleaned, descaled internal/external access and scaffolding inside boiler / vessels.',
      'Lighting, ventilation, and confined-space work permits.',
    ],
    scopePoints: [],
    defaultPrice: 12000,
    unitType: 'Per Day',
  },
];

// Keep flattened scopePoints populated for backwards compatibility
INITIAL_SERVICE_LIBRARY.forEach((svc) => {
  svc.scopePoints = svc.stages.flatMap((st) => st.scopePoints);
});

export interface ClientSeedEntry {
  companyName: string;
  state: string;
  address?: string;
}

/**
 * Valuable customer list extracted from Omega Consultants' introduction letter
 * (available via explicit one-click import on the Customers page).
 */
export const OMEGA_CLIENT_SEED_LIST: ClientSeedEntry[] = [
  // Karnataka State
  { companyName: 'Indian Cane Power Ltd., Mudhol', state: 'Karnataka', address: 'Mudhol, Karnataka' },
  { companyName: 'Indian Cane Power Ltd., Alagwadi', state: 'Karnataka', address: 'Alagwadi, Karnataka' },
  { companyName: 'Indian Cane Power Ltd., Indi', state: 'Karnataka', address: 'Indi, Karnataka' },
  { companyName: 'Athani Sugars Ltd., Kempwad', state: 'Karnataka', address: 'Kempwad, Karnataka' },
  { companyName: 'Sangamnath Sugars Ltd., Sindgi', state: 'Karnataka', address: 'Sindgi, Karnataka' },
  { companyName: 'Shree Renuka Sugars Ltd. — Athani Unit', state: 'Karnataka', address: 'Athani, Karnataka' },
  { companyName: 'Shree Renuka Sugars Ltd. — Havalga Unit', state: 'Karnataka', address: 'Havalga, Karnataka' },
  { companyName: 'Shree Renuka Sugars Ltd. — Gokak Unit', state: 'Karnataka', address: 'Gokak, Karnataka' },
  { companyName: 'Shree Renuka Sugars Ltd. — Raibagh Unit', state: 'Karnataka', address: 'Raibagh, Karnataka' },
  { companyName: 'Vyankateshwara Power Project, Bedkihal', state: 'Karnataka', address: 'Bedkihal, Karnataka' },
  { companyName: 'Manali Sugars Ltd., Sindgi', state: 'Karnataka', address: 'Sindgi, Karnataka' },
  { companyName: 'G M Sugars Ltd., Sangur', state: 'Karnataka', address: 'Sangur, Karnataka' },
  { companyName: 'The Krishna Sa.Sa.Ka.Ltd., Sankonatti', state: 'Karnataka', address: 'Sankonatti, Karnataka' },
  // Maharashtra State
  { companyName: 'Ghatge - Patil Industries Ltd., Kagal', state: 'Maharashtra', address: 'Kagal, Kolhapur, Maharashtra' },
  { companyName: 'Sharayu Agro Ltd., Satara', state: 'Maharashtra', address: 'Satara, Maharashtra' },
  { companyName: 'The Sanjivani (Takli) Sa.Sa.Ka.Ltd., Kopergaon', state: 'Maharashtra', address: 'Kopergaon, Maharashtra' },
  { companyName: 'Shree Vighnahar SSK, Narayangaon', state: 'Maharashtra', address: 'Narayangaon, Maharashtra' },
  { companyName: 'Sarsenapati Santaji Ghorpade Sugar Factory, Belewadi-Kalamma', state: 'Maharashtra', address: 'Belewadi-Kalamma, Maharashtra' },
  { companyName: 'Kallappanna Awade Jawahar Shetkari Sa.Sa.Ltd., Hupari', state: 'Maharashtra', address: 'Hupari, Kolhapur, Maharashtra' },
  { companyName: 'Bhimashankar Sugars Ltd., Ambegaon', state: 'Maharashtra', address: 'Ambegaon, Maharashtra' },
  { companyName: 'Dalmia Bharat Sugar Factory, Asurle', state: 'Maharashtra', address: 'Asurle-Porle, Kolhapur, Maharashtra' },
  { companyName: 'Athani Sugars Ltd. (Rayat SSK), Karad', state: 'Maharashtra', address: 'Karad, Maharashtra' },
  { companyName: 'Athani Sugars Ltd. (Udaysingrao Patil SSK), Bambwade', state: 'Maharashtra', address: 'Bambwade, Kolhapur, Maharashtra' },
  { companyName: 'Athani Sugars Ltd. (Indira Mahila SSK), Tambale', state: 'Maharashtra', address: 'Tambale, Maharashtra' },
  { companyName: 'Jawahar Shetkari SSK, Phaltan', state: 'Maharashtra', address: 'Phaltan, Maharashtra' },
  { companyName: 'Sahakar Maharshi Shankarrao Mohite Patil SSK, Akluj', state: 'Maharashtra', address: 'Akluj, Maharashtra' },
  { companyName: 'Chhatrapati SSK, Majalgaon', state: 'Maharashtra', address: 'Majalgaon, Maharashtra' },
  { companyName: 'The Malegaon SSK, Malegaon', state: 'Maharashtra', address: 'Malegaon, Maharashtra' },
  { companyName: 'Shri Chhatrapati SSK, Bhavaninagar', state: 'Maharashtra', address: 'Bhavaninagar, Maharashtra' },
  { companyName: 'Shri Chhatrapati Shahu SSK, Kagal', state: 'Maharashtra', address: 'Kagal, Kolhapur, Maharashtra' },
  { companyName: 'Appasaheb Nalavde Gadhinglaj Ta.Sa.Sa.Ka.Ltd., Harli', state: 'Maharashtra', address: 'Harli, Gadhinglaj, Maharashtra' },
  { companyName: 'Parag Agro Foods & Allied Products Ltd., Ravadewadi', state: 'Maharashtra', address: 'Ravadewadi, Maharashtra' },
  { companyName: 'Dr. Patangrao Kadam Sonhira Sa.Sa.Ka.Ltd.', state: 'Maharashtra', address: 'Wanghi, Sangli, Maharashtra' },
  { companyName: 'Shree Bhogavati Sa.Sa.Ka.Ltd.', state: 'Maharashtra', address: 'Parite, Kolhapur, Maharashtra' },
  { companyName: 'Annapurna Sugars Ltd., Kenavade', state: 'Maharashtra', address: 'Kenavade, Kolhapur, Maharashtra' },
];

export const INDIAN_STATES: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
