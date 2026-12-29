/* ARYA ENTERPRISES — Clean Reconciled Data Store & Utility Helpers */
window.STORAGE_KEY = 'arya_enterprises_solar_v2';

window.DEFAULT_TERMS_AND_CONDITIONS = [
  'Interest @ 18% p.a. will be charged if payment is not made within the stipulated time. Advance/booking amount is non-refundable once procurement, portal registration, or dispatch has commenced.',
  'Payment Terms: 10% booking advance with order confirmation, 50% upon material dispatch / 1st Bank Disbursal, and balance 40% upon installation / 2nd Bank Disbursal prior to net-metering energization.',
  'All Warranty / Guaranty of Solar Panels, Inverter, and Battery shall be provided strictly by the respective Manufacturer Company (25-Year Solar Panel linear performance warranty; OEM warranty excludes surge, lightning, physical damage, theft, water ingress, or unauthorized tampering).',
  'PM Surya Ghar Subsidy Disclaimer: Central Govt. subsidy is credited directly by MNRE/DBT to the consumer’s bank account. Vendor assists with portal filing only and is not liable for Govt./DISCOM delays or policy changes; subsidy delay does not entitle withholding Vendor payment.',
  'Retention of Title: Ownership of all supplied material remains strictly with ARYA ENTERPRISES until 100% of the invoice/contract value is realized.',
  'Site Readiness & Taxes: Quotation valid for 15 days. Statutory GST/duty changes, raised civil structures, or extra cable length beyond standard kit are chargeable extra at actuals.',
  'All disputes are subject exclusively to Prayagraj (Uttar Pradesh) Jurisdiction only. E. & O.E.'
];

window.DEFAULT_BUSINESS = {
  name: 'ARYA ENTERPRISES',
  proprietor: 'Alok Kumar Pandey',
  phone: '9415819903',
  email: 'aloktikait@gmail.com',
  gstin: '09BBYPP1019C1ZI',
  address: '152, PANASA, KARCHANA, KHAIN PRAYAGRAJ',
  bankName: 'PUNJAB NATIONAL BANK',
  accountHolder: 'ARYA ENTERPRISES',
  accountNo: '1006002100110020',
  ifsc: 'PUNB0100600',
  branch: 'Karchana, Prayagraj',
  upiId: '9415819903m@pnb',
  defaultDiscom: 'PuVVNL (Purvanchal Vidyut Vitran Nigam)',
  defaultPhase: 'Single Phase (230V)',
  customSealDataUrl: '',
  customQrDataUrl: '',
  termsAndConditions: window.DEFAULT_TERMS_AND_CONDITIONS.join('\n')
};

window.STANDARD_CATALOGUE = [
  { id: 'PRD-01', category: 'Solar Panels', name: 'Waaree 540W Mono PERC Bifacial Panel', brand: 'Waaree', hsn: '8541', unit: 'Nos', price: 14500, gst: 12, stock: 42, reorder: 12 },
  { id: 'PRD-02', category: 'Solar Panels', name: 'Adani 545W TOPCon Solar Module', brand: 'Adani Solar', hsn: '8541', unit: 'Nos', price: 15800, gst: 12, stock: 18, reorder: 10 },
  { id: 'PRD-03', category: 'Solar Inverters', name: 'Growatt 3kW On-Grid String Inverter', brand: 'Growatt', hsn: '8504', unit: 'Nos', price: 24500, gst: 12, stock: 9, reorder: 4 },
  { id: 'PRD-04', category: 'Solar Inverters', name: 'Deye 5kW Hybrid Solar Inverter', brand: 'Deye', hsn: '8504', unit: 'Nos', price: 68000, gst: 12, stock: 4, reorder: 3 },
  { id: 'PRD-05', category: 'Batteries', name: 'Luminous 150Ah Tall Tubular Solar Battery', brand: 'Luminous', hsn: '8507', unit: 'Nos', price: 14200, gst: 28, stock: 6, reorder: 4 },
  { id: 'PRD-06', category: 'Mounting Structure', name: 'Hot-Dip GI 3kW Rooftop Structure Kit', brand: 'Arya Fab', hsn: '7308', unit: 'Set', price: 16500, gst: 18, stock: 11, reorder: 4 },
  { id: 'PRD-07', category: 'ACDB / DCDB', name: '3kW Combined ACDB + DCDB IP65 Box', brand: 'Elmex / Havells', hsn: '8537', unit: 'Set', price: 4800, gst: 18, stock: 14, reorder: 5 },
  { id: 'PRD-08', category: 'DC / AC Cables', name: '4 sq.mm UV Solar DC Cable (90m Coil)', brand: 'Polycab', hsn: '8544', unit: 'Coil', price: 4200, gst: 18, stock: 8, reorder: 5 },
  { id: 'PRD-09', category: 'Earthing & LA', name: 'Copper Bonded Chemical Earthing Kit (3 Rods)', brand: 'JMV', hsn: '8535', unit: 'Set', price: 6200, gst: 18, stock: 7, reorder: 3 },
  { id: 'PRD-10', category: 'Net Metering / BOS', name: 'Bi-Directional Smart Net Meter + MC4 Kit', brand: 'HPL / Secure', hsn: '9028', unit: 'Set', price: 3900, gst: 18, stock: 3, reorder: 5 }
];

window.createSampleState = function () {
  const customers = [
    {
      sr: 1, id: 'CUS-001', name: 'Smt. Kiran Pandey', phone: '9555379181', email: '',
      address: 'Karchana, Prayagraj, UP', appNo: 'PMSG-UP-2026-101', consumerNo: '9045123801',
      capacityKw: 2, systemType: 'ON-GRID', date: '2026-10-12', quoteAmount: 145000,
      discount: 5000, disb1Amount: 65000, disb1Date: '2026-10-20',
      disb2Amount: 55000, disb2Date: '2026-11-18', stage: 'Subsidy Stage', bank: 'SBI Karchana'
    },
    {
      sr: 2, id: 'CUS-002', name: 'Ram Naresh', phone: '9839000102', email: '',
      address: 'Panasa, Karchana, Prayagraj', appNo: 'PMSG-UP-2026-102', consumerNo: '9045123802',
      capacityKw: 3, systemType: 'ON-GRID', date: '2026-10-19', quoteAmount: 225000,
      discount: 10000, disb1Amount: 90000, disb1Date: '2026-10-28',
      disb2Amount: 95000, disb2Date: '2026-11-26', stage: 'Subsidy Stage', bank: 'PNB Naini'
    },
    {
      sr: 3, id: 'CUS-003', name: 'Mr. Kundan Kumar', phone: '9415000103', email: '',
      address: 'Naini, Prayagraj, UP', appNo: 'PMSG-UP-2026-103', consumerNo: '9045123803',
      capacityKw: 2, systemType: 'ON-GRID', date: '2026-10-22', quoteAmount: 148000,
      discount: 3000, disb1Amount: 70000, disb1Date: '2026-10-25',
      disb2Amount: 45000, disb2Date: '2026-11-15', stage: 'Agreement', bank: 'BOB Prayagraj'
    },
    {
      sr: 4, id: 'CUS-004', name: 'Annapurna Devi', phone: '9792000104', email: '',
      address: 'Khain, Karchana, Prayagraj', appNo: 'PMSG-UP-2026-104', consumerNo: '9045123804',
      capacityKw: 3, systemType: 'ON-GRID', date: '2026-11-02', quoteAmount: 215000,
      discount: 5000, disb1Amount: 85000, disb1Date: '2026-11-10',
      disb2Amount: 75000, disb2Date: '2026-12-03', stage: 'Installation', bank: 'SBI Meja'
    },
    {
      sr: 5, id: 'CUS-005', name: 'Shubham Mishra', phone: '9621000105', email: '',
      address: 'Jhunsi, Prayagraj, UP', appNo: 'PMSG-UP-2026-105', consumerNo: '9045123805',
      capacityKw: 3, systemType: 'ON-GRID', date: '2026-11-05', quoteAmount: 220000,
      discount: 0, disb1Amount: 65000, disb1Date: '2026-11-12',
      disb2Amount: 135000, disb2Date: '2026-12-10', stage: 'Subsidy Stage', bank: 'Canara Bank'
    },
    {
      sr: 6, id: 'CUS-006', name: 'Sri Pradip Kumar Sonkar', phone: '9919000106', email: '',
      address: 'Civil Lines, Prayagraj, UP', appNo: 'PMSG-UP-2026-106', consumerNo: '9045123806',
      capacityKw: 4, systemType: 'HYBRID', date: '2026-11-14', quoteAmount: 310000,
      discount: 10000, disb1Amount: 120000, disb1Date: '2026-11-20',
      disb2Amount: 100000, disb2Date: '2026-12-08', stage: 'Agreement', bank: 'Bank Loan (SBI)'
    },
    {
      sr: 7, id: 'CUS-007', name: 'Bhavna Mishra', phone: '9450000107', email: '',
      address: 'Phaphamau, Prayagraj, UP', appNo: 'PMSG-UP-2026-107', consumerNo: '9045123807',
      capacityKw: 5, systemType: 'HYBRID', date: '2026-11-21', quoteAmount: 365000,
      discount: 15000, disb1Amount: 150000, disb1Date: '2026-11-28',
      disb2Amount: 140000, disb2Date: '2026-12-15', stage: 'Subsidy Stage', bank: 'HDFC Bank'
    },
    {
      sr: 8, id: 'CUS-008', name: 'Sandhya Tiwari', phone: '9125000108', email: '',
      address: 'Bara, Prayagraj, UP', appNo: 'PMSG-UP-2026-108', consumerNo: '9045123808',
      capacityKw: 3, systemType: 'ON-GRID', date: '2026-12-01', quoteAmount: 210000,
      discount: 5000, disb1Amount: 140000, disb1Date: '2026-12-09',
      disb2Amount: 0, disb2Date: '', stage: 'Installation', bank: 'SBI Bara'
    },
    {
      sr: 9, id: 'CUS-009', name: 'Vansh Razi Devi', phone: '9838000109', email: '',
      address: 'Meja Road, Prayagraj, UP', appNo: 'PMSG-UP-2026-109', consumerNo: '9045123809',
      capacityKw: 5, systemType: 'ON-GRID', date: '2026-12-04', quoteAmount: 350000,
      discount: 10000, disb1Amount: 160000, disb1Date: '2026-12-11',
      disb2Amount: 0, disb2Date: '', stage: 'Agreement', bank: 'Union Bank'
    },
    {
      sr: 10, id: 'CUS-010', name: 'Prakash Kesarwani', phone: '9794000110', email: '',
      address: 'Handia, Prayagraj, UP', appNo: 'PMSG-UP-2026-110', consumerNo: '9045123810',
      capacityKw: 3, systemType: 'ON-GRID', date: '2026-12-13', quoteAmount: 218000,
      discount: 0, disb1Amount: 50000, disb1Date: '2026-12-16',
      disb2Amount: 0, disb2Date: '', stage: 'Installation', bank: 'Self / UPI'
    },
    {
      sr: 11, id: 'CUS-011', name: 'Rajesh Verma', phone: '9451000111', email: '',
      address: 'Soraon, Prayagraj, UP', appNo: 'PMSG-UP-2026-111', consumerNo: '9045123811',
      capacityKw: 2, systemType: 'ON-GRID', date: '2026-12-18', quoteAmount: 142000,
      discount: 2000, disb1Amount: 40000, disb1Date: '2026-12-20',
      disb2Amount: 0, disb2Date: '', stage: 'Installation', bank: 'Self / Bank Transfer'
    },
    {
      sr: 12, id: 'CUS-012', name: 'Dinesh Singh Patel', phone: '9889000112', email: '',
      address: 'Koraon, Prayagraj, UP', appNo: 'PMSG-UP-2026-112', consumerNo: '9045123812',
      capacityKw: 3, systemType: 'OFF-GRID', date: '2026-12-22', quoteAmount: 245000,
      discount: 5000, disb1Amount: 0, disb1Date: '',
      disb2Amount: 0, disb2Date: '', stage: 'Agreement', bank: 'Pending Loan'
    }
  ];

  const payments = [
    { id: 'RCP-001', customerId: 'CUS-001', date: '2026-10-20', amount: 65000, mode: 'BANK_TRANSFER', bankName: 'SBI Karchana', ref: 'UTR-SBI-1001', milestone: '1st Bank Disbursal' },
    { id: 'RCP-002', customerId: 'CUS-003', date: '2026-10-25', amount: 70000, mode: 'BANK_TRANSFER', bankName: 'Bank of Baroda', ref: 'UTR-BOB-1002', milestone: '1st Bank Disbursal' },
    { id: 'RCP-003', customerId: 'CUS-002', date: '2026-10-28', amount: 90000, mode: 'BANK_TRANSFER', bankName: 'PNB Naini', ref: 'UTR-PNB-1003', milestone: '1st Bank Disbursal' },
    { id: 'RCP-004', customerId: 'CUS-004', date: '2026-11-10', amount: 85000, mode: 'BANK_TRANSFER', bankName: 'SBI Meja', ref: 'UTR-SBI-1004', milestone: '1st Bank Disbursal' },
    { id: 'RCP-005', customerId: 'CUS-005', date: '2026-11-12', amount: 65000, mode: 'BANK_TRANSFER', bankName: 'Canara Bank', ref: 'UTR-CNB-1005', milestone: '1st Bank Disbursal' },
    { id: 'RCP-006', customerId: 'CUS-003', date: '2026-11-15', amount: 45000, mode: 'BANK_TRANSFER', bankName: 'Bank of Baroda', ref: 'UTR-BOB-1006', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-007', customerId: 'CUS-001', date: '2026-11-18', amount: 55000, mode: 'BANK_TRANSFER', bankName: 'SBI Karchana', ref: 'UTR-SBI-1007', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-008', customerId: 'CUS-006', date: '2026-11-20', amount: 120000, mode: 'BANK_LOAN', bankName: 'State Bank of India', ref: 'Bank Loan — SBI', milestone: '1st Bank Disbursal' },
    { id: 'RCP-009', customerId: 'CUS-002', date: '2026-11-26', amount: 95000, mode: 'BANK_TRANSFER', bankName: 'PNB Naini', ref: 'UTR-PNB-1009', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-010', customerId: 'CUS-007', date: '2026-11-28', amount: 150000, mode: 'BANK_LOAN', bankName: 'HDFC Bank', ref: 'Bank Loan — HDFC', milestone: '1st Bank Disbursal' },
    { id: 'RCP-011', customerId: 'CUS-004', date: '2026-12-03', amount: 75000, mode: 'BANK_TRANSFER', bankName: 'SBI Meja', ref: 'UTR-SBI-1011', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-012', customerId: 'CUS-006', date: '2026-12-08', amount: 100000, mode: 'BANK_LOAN', bankName: 'State Bank of India', ref: 'Bank Loan — SBI', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-013', customerId: 'CUS-008', date: '2026-12-09', amount: 140000, mode: 'UPI', bankName: 'SBI Bara (UPI)', ref: 'UPI-41209844', milestone: '1st Advance' },
    { id: 'RCP-014', customerId: 'CUS-005', date: '2026-12-10', amount: 135000, mode: 'BANK_TRANSFER', bankName: 'Canara Bank', ref: 'UTR-CNB-1014', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-015', customerId: 'CUS-009', date: '2026-12-11', amount: 160000, mode: 'BANK_TRANSFER', bankName: 'Union Bank', ref: 'UTR-UBI-1015', milestone: '1st Bank Disbursal' },
    { id: 'RCP-016', customerId: 'CUS-007', date: '2026-12-15', amount: 140000, mode: 'BANK_LOAN', bankName: 'HDFC Bank', ref: 'Bank Loan — HDFC', milestone: '2nd Bank Disbursal' },
    { id: 'RCP-017', customerId: 'CUS-010', date: '2026-12-16', amount: 50000, mode: 'UPI', bankName: 'UPI / Self', ref: 'UPI-41216991', milestone: 'Booking Advance' },
    { id: 'RCP-018', customerId: 'CUS-011', date: '2026-12-20', amount: 40000, mode: 'CASH', bankName: 'Cash Drawer', ref: 'CASH-MEMO-18', milestone: 'Booking Advance' }
  ];

  const quotations = [
    { id: 'QTN-001', customerId: 'CUS-001', date: '2026-10-12', systemType: 'ON-GRID', capacityKw: 2, panelWatt: 540, panelQty: 4, ratePerKw: 72500, includeBattery: false, batteryAh: 150, batteryVolt: 12, batteryCount: 0, batteryPrice: 0, gstRate: 12, discount: 5000, taxable: 129464, gstAmount: 15536, total: 145000 },
    { id: 'QTN-002', customerId: 'CUS-002', date: '2026-10-19', systemType: 'ON-GRID', capacityKw: 3, panelWatt: 540, panelQty: 6, ratePerKw: 75000, includeBattery: false, batteryAh: 150, batteryVolt: 12, batteryCount: 0, batteryPrice: 0, gstRate: 12, discount: 10000, taxable: 200893, gstAmount: 24107, total: 225000 },
    { id: 'QTN-003', customerId: 'CUS-004', date: '2026-11-02', systemType: 'ON-GRID', capacityKw: 3, panelWatt: 545, panelQty: 6, ratePerKw: 71667, includeBattery: false, batteryAh: 150, batteryVolt: 12, batteryCount: 0, batteryPrice: 0, gstRate: 12, discount: 5000, taxable: 191964, gstAmount: 23036, total: 215000 },
    { id: 'QTN-004', customerId: 'CUS-006', date: '2026-11-14', systemType: 'HYBRID', capacityKw: 4, panelWatt: 540, panelQty: 8, ratePerKw: 70400, includeBattery: true, batteryAh: 150, batteryVolt: 48, batteryCount: 2, batteryPrice: 14200, gstRate: 12, discount: 10000, taxable: 276786, gstAmount: 33214, total: 310000 },
    { id: 'QTN-005', customerId: 'CUS-007', date: '2026-11-21', systemType: 'HYBRID', capacityKw: 5, panelWatt: 545, panelQty: 10, ratePerKw: 67320, includeBattery: true, batteryAh: 150, batteryVolt: 48, batteryCount: 2, batteryPrice: 14200, gstRate: 12, discount: 15000, taxable: 325893, gstAmount: 39107, total: 365000 },
    { id: 'QTN-006', customerId: 'CUS-009', date: '2026-12-04', systemType: 'ON-GRID', capacityKw: 5, panelWatt: 540, panelQty: 10, ratePerKw: 70000, includeBattery: false, batteryAh: 150, batteryVolt: 12, batteryCount: 0, batteryPrice: 0, gstRate: 12, discount: 10000, taxable: 312500, gstAmount: 37500, total: 350000 },
    { id: 'QTN-007', customerId: 'CUS-010', date: '2026-12-13', systemType: 'ON-GRID', capacityKw: 3, panelWatt: 540, panelQty: 6, ratePerKw: 72667, includeBattery: false, batteryAh: 150, batteryVolt: 12, batteryCount: 0, batteryPrice: 0, gstRate: 12, discount: 0, taxable: 194643, gstAmount: 23357, total: 218000 }
  ];

  const invoices = [
    { id: 'INV-2026-001', customerId: 'CUS-001', date: '2026-11-18', hsn: '8541', taxMode: 'CGST_SGST', taxable: 125000, gstRate: 12, gstAmount: 15000, total: 140000, paid: 120000, status: 'Partial', notes: '2 kWp On-Grid RTS System Supply & Installation' },
    { id: 'INV-2026-002', customerId: 'CUS-002', date: '2026-11-26', hsn: '8541', taxMode: 'CGST_SGST', taxable: 191964, gstRate: 12, gstAmount: 23036, total: 215000, paid: 185000, status: 'Partial', notes: '3 kWp On-Grid RTS System' }
  ];

  const amountLedger = [
    { id: 'AMT-001', date: '2026-12-02', type: 'CREDIT', party: 'Head Office Cash Drawer', purpose: 'Opening Balance', amount: 85000, mode: 'CASH' },
    { id: 'AMT-002', date: '2026-12-06', type: 'DEBIT', party: 'Anurag Pandey (Site Team)', purpose: 'Transport & Mounting Advance', amount: 12500, mode: 'UPI' },
    { id: 'AMT-003', date: '2026-12-14', type: 'DEBIT', party: 'Karchana Hardware & GI Pipe', purpose: 'Fasteners & Earthing Material', amount: 18400, mode: 'BANK_TRANSFER' }
  ];

  const expenses = [
    { id: 'EXP-001', date: '2026-11-10', category: 'Transport & Logistics', vendor: 'Prayagraj Tempo Service', amount: 14500, notes: 'Panel & structure delivery' },
    { id: 'EXP-002', date: '2026-11-25', category: 'Installation Labour', vendor: 'Anurag Pandey Team', amount: 28000, notes: '3 site rooftop mounting' },
    { id: 'EXP-003', date: '2026-12-05', category: 'Office & Portal Fees', vendor: 'Net Metering Challan', amount: 9800, notes: 'DISCOM inspection & meter fees' }
  ];

  const installations = customers.map((c, idx) => ({
    id: 'INS-' + String(idx + 1).padStart(3, '0'),
    customerId: c.id,
    stage: c.stage,
    assignedTo: idx % 2 === 0 ? 'Anurag Pandey' : 'Vikas Kumar',
    targetDate: c.date,
    netMeterDone: c.stage === 'Subsidy Stage',
    subsidyClaimed: c.stage === 'Subsidy Stage',
    remarks: c.stage === 'Subsidy Stage' ? 'Commissioned & subsidy file submitted' : (c.stage === 'Agreement' ? 'Annexure 2 pending signature' : 'Material scheduling in progress')
  }));

  const serviceTickets = [
    { id: 'SRV-001', customerId: 'CUS-001', date: '2026-12-12', issue: 'Wi-Fi data logger reconnection', priority: 'Medium', assignedTo: 'Anurag Pandey', status: 'Open' }
  ];

  const staff = [
    { id: 'STF-01', name: 'Alok Kumar Pandey', role: 'ADMIN', phone: '9415819903', email: 'aloktikait@gmail.com', active: true },
    { id: 'STF-02', name: 'Anurag Pandey', role: 'INSTALLATION_STAFF', phone: '9452000201', email: '', active: true },
    { id: 'STF-03', name: 'Vikas Kumar', role: 'MANAGER', phone: '9453000202', email: '', active: true }
  ];

  if (Array.isArray(window.PORTAL_SEED_CUSTOMERS) && window.PORTAL_SEED_CUSTOMERS.length > 0) {
    const pCusts = JSON.parse(JSON.stringify(window.PORTAL_SEED_CUSTOMERS));
    const pPays = JSON.parse(JSON.stringify(window.PORTAL_SEED_PAYMENTS || []));
    const pInst = JSON.parse(JSON.stringify(window.PORTAL_SEED_INSTALLATIONS || []));
    return {
      isSampleData: false,
      portalSeedVersion: window.PORTAL_SEED_VERSION || '2026-12-29-48csv',
      business: JSON.parse(JSON.stringify(window.DEFAULT_BUSINESS)),
      role: 'ADMIN',
      lang: 'en',
      customers: pCusts,
      payments: pPays,
      quotations: [],
      invoices: [],
      amountLedger: [],
      products: JSON.parse(JSON.stringify(window.STANDARD_CATALOGUE)),
      expenses: [],
      installations: pInst,
      serviceTickets: [],
      staff,
      waQueue: pCusts.slice(0, 5).map(c => c.id),
      waQueueIndex: 0
    };
  }

  return {
    isSampleData: true,
    business: JSON.parse(JSON.stringify(window.DEFAULT_BUSINESS)),
    role: 'ADMIN',
    lang: 'en',
    customers,
    payments,
    quotations,
    invoices,
    amountLedger,
    products: JSON.parse(JSON.stringify(window.STANDARD_CATALOGUE)),
    expenses,
    installations,
    serviceTickets,
    staff,
    waQueue: customers.slice(0, 3).map(c => c.id),
    waQueueIndex: 0
  };
};

/* Utility Functions */
window.formatINR = function (num, decimals = 0) {
  const n = Number(num) || 0;
  return '₹ ' + n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

window.formatLakhs = function (num) {
  const l = (Number(num) || 0) / 100000;
  return '₹ ' + l.toFixed(2) + ' L';
};

window.cleanClientName = function (raw) {
  if (!raw) return '';
  let s = String(raw).trim();
  // Common imported concatenations from old AI sheet
  s = s.replace(/\bSMTKIARN\b/gi, 'Smt. Kiran');
  s = s.replace(/\bDEVISHYAM\b/gi, 'Devi (Shyam');
  s = s.replace(/\bDEVIW\/O\b/gi, 'Devi W/O');
  s = s.replace(/\s+/g, ' ');
  return s.toLowerCase().replace(/\b([a-z])/g, m => m.toUpperCase());
};

window.cleanPhoneDigits = function (raw) {
  const d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) return d.slice(2);
  if (d.length === 11 && d.startsWith('0')) return d.slice(1);
  return d;
};

window.isValidPhone = function (raw) {
  const d = window.cleanPhoneDigits(raw);
  return /^[6-9]\d{9}$/.test(d);
};

window.getPMSubsidy = function (capacityKw) {
  const kw = Number(capacityKw) || 0;
  if (kw <= 0) return 0;
  if (kw <= 2) return Math.round(kw * 30000);
  if (kw < 3) return Math.round(60000 + (kw - 2) * 18000);
  return 78000; // PM Surya Ghar residential cap
};

window.formatDisplayDate = function (iso) {
  if (!iso) return '—';
  const parts = String(iso).slice(0, 10).split('-');
  if (parts.length !== 3) return iso;
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const m = months[parseInt(parts[1], 10) - 1] || parts[1];
  return `${parts[2]}-${m}-${parts[0]}`;
};

window.esc = function (val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

window.nextReceiptId = function (payments) {
  let max = 0;
  (payments || []).forEach(p => {
    const m = String(p.id || '').match(/(\d+)$/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return 'RCP-' + String(max + 1).padStart(3, '0');
};

window.INDIAN_BANKS = [
  { name: 'State Bank of India (SBI)', keys: ['state bank', 'sbin', '\\bsbi\\b'] },
  { name: 'Punjab National Bank (PNB)', keys: ['punjab national', 'punb', '\\bpnb\\b'] },
  { name: 'Bank of Baroda (BOB)', keys: ['bank of baroda', 'barb', '\\bbob\\b'] },
  { name: 'HDFC Bank', keys: ['hdfc'] },
  { name: 'ICICI Bank', keys: ['icici', 'icic'] },
  { name: 'Canara Bank', keys: ['canara', 'cnrb', '\\bcnb\\b'] },
  { name: 'Union Bank of India', keys: ['union bank', 'ubin', '\\bubi\\b'] },
  { name: 'Axis Bank', keys: ['axis', 'utib'] },
  { name: 'Indian Bank', keys: ['indian bank', 'idib'] },
  { name: 'Central Bank of India', keys: ['central bank', 'cbin'] },
  { name: 'Bank of India (BOI)', keys: ['bank of india', 'bkid', '\\bboi\\b'] },
  { name: 'Kotak Mahindra Bank', keys: ['kotak', 'kkbk'] },
  { name: 'Yes Bank', keys: ['yes bank', 'yesb'] },
  { name: 'IDBI Bank', keys: ['idbi', 'ibkl'] },
  { name: 'UCO Bank', keys: ['uco bank', 'ucba'] },
  { name: 'Baroda UP Bank', keys: ['baroda up', 'bupb'] }
];

window.detectBankName = function (text) {
  const src = String(text || '').toLowerCase();
  if (!src) return '';
  for (const b of window.INDIAN_BANKS) {
    if (b.keys.some(k => new RegExp(k, 'i').test(src))) return b.name;
  }
  return '';
};

window.parseBankPaymentText = function (rawText) {
  const t = String(rawText || '').trim();
  if (!t) return null;
  // Extract amount (Rs./INR/₹)
  let amount = 0;
  const amtMatch = t.match(/(?:rs\.?|inr|₹)\s*([\d,]+(?:\.\d{1,2})?)/i) || t.match(/\b(\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?)\b/);
  if (amtMatch) amount = Math.round(parseFloat(amtMatch[1].replace(/,/g, '')) || 0);

  // Extract UTR / Ref
  let ref = '';
  const refMatch = t.match(/(?:utr|ref(?:\s*no)?|neft|rtgs|imps|txn)[:\s#-]*([A-Z0-9-]{6,26})/i);
  if (refMatch) ref = refMatch[1].toUpperCase();

  // Extract Date (DD-MM-YYYY / DD/MM/YY / YYYY-MM-DD)
  let date = new Date().toISOString().slice(0, 10);
  const dIso = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  const dInd = t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if (dIso) {
    date = dIso[0];
  } else if (dInd) {
    let yr = dInd[3]; if (yr.length === 2) yr = '20' + yr;
    date = `${yr}-${dInd[2].padStart(2, '0')}-${dInd[1].padStart(2, '0')}`;
  }

  const bankName = window.detectBankName(t) || 'Bank Transfer';
  const mode = /upi/i.test(t) ? 'UPI' : /loan|disburs/i.test(t) ? 'BANK_LOAN' : 'BANK_TRANSFER';
  return { amount, date, ref, bankName, mode };
};

window.calcQuoteItemReverseGst = function (item) {
  const qty = Math.max(1, Number(item.qty) || 1);
  const gstPct = Math.max(0, Number(item.gstPct) || 0);
  const total = Math.max(0, Math.round(Number(item.total) || 0));
  const taxableTotal = Math.round(total / (1 + gstPct / 100));
  const gstAmount = total - taxableTotal;
  const rateExGst = Math.round((total / (1 + gstPct / 100)) / qty);
  return { qty, gstPct, total, taxableTotal, gstAmount, rateExGst };
};

window.buildDefaultQuoteItems = function (kw = 2, sysType = 'HYBRID', panelWatt = 545, panelQty) {
  const cap = Math.max(1, Number(kw) || 2);
  const qty = panelQty || Math.max(1, Math.ceil((cap * 1000) / (Number(panelWatt) || 545)));
  const isHybrid = String(sysType || '').toUpperCase() === 'HYBRID';
  const isOffGrid = String(sysType || '').toUpperCase() === 'OFF-GRID';
  const invTitle = isHybrid
    ? `Hybrid Solar inverter ${cap <= 2 ? 3 : cap}kw/${cap <= 3 ? 24 : 48}v`
    : isOffGrid
      ? `Off-Grid Solar PCU ${cap}kw/${cap <= 3 ? 24 : 48}v`
      : `On-Grid Solar String Inverter ${cap}kW`;
  const invSpec = isHybrid
    ? `${cap <= 2 ? 3 : cap} kW / ${cap <= 3 ? 24 : 48}V MPPT Hybrid Solar Inverter with Smart Display & Wi-Fi Monitoring`
    : isOffGrid
      ? `${cap} kW / ${cap <= 3 ? 24 : 48}V MPPT Solar PCU with Heavy-Duty Transformer`
      : `${cap} kW Single/Three-Phase MPPT On-Grid String Inverter with Wi-Fi Monitoring`;
  const panelTotal = Math.round(118000 * (cap / 2));
  const invTotal = isHybrid ? Math.round(52000 * (cap <= 2 ? 1 : cap / 3)) : (isOffGrid ? 38000 : Math.round(28000 * (cap / 3)));
  const batQty = (isHybrid || isOffGrid) ? (cap <= 3 ? 2 : 4) : 0;
  const batTotal = batQty * 15000;
  const instTotal = Math.round(25000 + Math.max(0, cap - 2) * 4000);

  return [
    {
      sr: 1,
      key: 'panel',
      title: `${cap}KW DCR Bifacial Solar Panel set (with 25 Years Warranty)`,
      spec: `${qty} Nos. x ${panelWatt}Wp / 550Wp Mono PERC Half-Cut Bifacial DCR Solar Panels (ALMM Approved)`,
      dcrPrefix: '',
      dcrCode: 'DCR-ALMM-2026-WAA-545WP',
      make: 'Waaree / Adani Solar',
      hsn: '85414300',
      qty,
      unit: 'PCS',
      gstPct: 5,
      total: panelTotal
    },
    {
      sr: 2,
      key: 'inverter',
      title: invTitle,
      spec: invSpec,
      dcrPrefix: 'Serial No. / DCR: ',
      dcrCode: 'INV-HYB-3KW-984512',
      make: 'Luminous / Deye / UTL',
      hsn: '85044090',
      qty: 1,
      unit: 'PCS',
      gstPct: 5,
      total: invTotal
    },
    {
      sr: 3,
      key: 'battery',
      title: 'Solar Battery 150Ah',
      spec: '150Ah C10 Deep Cycle Solar Tall Tubular Battery (5 Years Warranty)',
      dcrPrefix: 'Serial No. / DCR: ',
      dcrCode: batQty > 0 ? 'BAT-EXD-150AH-774102' : '',
      make: 'Exide / Luminous Solar',
      hsn: '85072000',
      qty: Math.max(1, batQty || 2),
      unit: 'PCS',
      gstPct: 5,
      total: batQty > 0 ? batTotal : 0
    },
    {
      sr: 4,
      key: 'installation',
      title: 'Installation + Structure (With Netmetering)',
      spec: 'HDG Elevated Solar Structure + ACDB/DCDB + Earthing + 50m DC & Earthing Wire + Net-Metering',
      dcrPrefix: 'Ref / Structure Code: ',
      dcrCode: '',
      make: 'Arya Heavy Fab / Polycab',
      hsn: '73089090',
      qty: 1,
      unit: 'PCS',
      gstPct: 18,
      total: instTotal
    }
  ];
};

window.numberToWordsINR = function (amount) {
  const num = Math.max(0, Math.round(Number(amount) || 0));
  if (num === 0) return 'Rupees Zero Only';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = n => (n < 20 ? ones[n] : tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : ''));
  const three = n => (n >= 100 ? ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + two(n % 100) : '') : two(n));
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;
  const parts = [];
  if (crore) parts.push(three(crore) + ' Crore');
  if (lakh) parts.push(two(lakh) + ' Lakh');
  if (thousand) parts.push(two(thousand) + ' Thousand');
  if (rest) parts.push(three(rest));
  return 'Rupees ' + parts.join(' ') + ' Only';
};



