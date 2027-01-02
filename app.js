/* ARYA ENTERPRISES — Complete Solar Management System Application */
(function () {
  'use strict';

  const LOGO_SVG = `
    <svg class="brand-logo-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Arya Enterprises Logo">
      <defs>
        <linearGradient id="aeGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#0b5d1e"/>
        </linearGradient>
        <linearGradient id="aeBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1d6ef5"/>
          <stop offset="100%" stop-color="#0a2d6e"/>
        </linearGradient>
      </defs>
      <!-- Sun rays -->
      <circle cx="52" cy="27" r="11" fill="#facc15"/>
      <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
        <line x1="52" y1="7" x2="52" y2="12"/>
        <line x1="34" y1="14" x2="38" y2="18"/>
        <line x1="70" y1="14" x2="66" y2="18"/>
        <line x1="27" y1="27" x2="33" y2="27"/>
        <line x1="77" y1="27" x2="71" y2="27"/>
      </g>
      <!-- Curved green leaf swoosh -->
      <path d="M12 68 C8 38, 30 22, 56 26 C34 32, 20 50, 26 76 C32 96, 62 104, 102 88 C74 114, 24 114, 12 68 Z" fill="url(#aeGreen)"/>
      <!-- Stylized A -->
      <path d="M22 92 L48 34 L63 34 L46 76 L58 76 L53 88 L40 88 L38 92 Z" fill="#0b5d1e"/>
      <!-- Stylized E / Solar bars -->
      <path d="M62 34 L98 34 L94 46 L74 46 L71 54 L90 54 L86 65 L67 65 L64 74 L92 74 L88 86 L51 86 Z" fill="url(#aeBlue)"/>
      <!-- Mini solar grid accent -->
      <path d="M64 60 L108 60 L102 90 L58 90 Z" fill="#1d4ed8" opacity="0.92" stroke="#ffffff" stroke-width="2"/>
      <line x1="79" y1="60" x2="73" y2="90" stroke="#93c5fd" stroke-width="1.6"/>
      <line x1="94" y1="60" x2="88" y2="90" stroke="#93c5fd" stroke-width="1.6"/>
      <line x1="62" y1="70" x2="106" y2="70" stroke="#93c5fd" stroke-width="1.6"/>
      <line x1="60" y1="80" x2="104" y2="80" stroke="#93c5fd" stroke-width="1.6"/>
    </svg>`;

  function defaultSealSvg(businessName, proprietor) {
    const safeName = window.esc(businessName || 'ARYA ENTERPRISES');
    const safeProp = window.esc(proprietor || 'Alok K. Pandey');
    return `<img class="vendor-seal-img" src="assets/vendor_sign_stamp.png" alt="For ${safeName} — ${safeProp} Proprietor" style="max-height:92px;display:block;margin:0 auto;"/>`;
  }

  // Crisp inline stroke icons for sidebar
  const NAV_ICONS = {
    dashboard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/></svg>',
    customer: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    quotation: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    billing: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13h4a3 3 0 0 0 0-6"/><path d="M6 13l8 8"/></svg>',
    advance: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    amount: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10h6M9 14h6M12 7v10"/></svg>',
    receipt: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    products: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    inventory: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    installation: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    expenses: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
    reports: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    service: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>',
    settings: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    excel: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13l4 6M12 13l-4 6M14 16h3"/></svg>',
    whatsapp: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    agreement: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    logout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
  };

  // App State
  let state = loadState();
  let currentTab = 'dashboard';
  let sidebarDesktopCollapsed = false; // starts visible on desktop (matching screenshot model); hamburger toggles!
  let sidebarMobileOpen = false;
  let quoteFormOpen = true;
  let editingQuoteId = null;
  let quoteDraftCustomerId = state.customers[0]?.id || '';
  let quoteDraftType = 'ON-GRID';
  let quoteDraftKw = 2;
  let quoteDraftPanelWatt = 545;
  let quoteDraftDate = new Date().toISOString().slice(0, 10);
  let quoteDraftDiscount = 0;
  let quoteDraftItems = window.buildDefaultQuoteItems(2, 'HYBRID', 545, 4);
  let chartFilter = 'ALL'; // ALL | MONTH | YEAR
  let chartShowTotal = true;
  let customerSearch = '';
  let customerFilter = 'ALL';
  let masterSearch = '';
  let masterFilter = 'ALL';
  let customerColGroup = 'ALL'; // ALL | G1 | G2 | G3 | G4 | G5
  let customerViewMode = 'LIST'; // LIST (10-col profile list) | SHEET (full 66-col editable Excel)
  let customerLastSaved = '';
  let selectedProfileCustomerId = null;
  let profileActiveTab = 'overview';
  let profileEditMode = false;
  let profileDraft = null;
  let customerDistFilter = 'ALL';
  let customerAppStatusFilter = 'ALL';
  let customerLoanFilter = 'ALL';
  let customerInspFilter = 'ALL';
  let customerSubFilter = 'ALL';
  let importMode = 'EXACT_SYNC'; // EXACT_SYNC | ADD_ONLY | FILL_BLANK | OVERWRITE_NON_MANUAL
  let importConfirmOverwrite = false;
  let importOverwriteManual = false;
  let importFailedRows = [];
  let importLastSummary = null;
  let importFileName = '';
  let selectedReport = 'monthly_sales';
  let agreementClientId = state.customers[0]?.id || '';
  let waTemplateKey = 'quotation';
  let importPreviewRows = null;

  function getCustomerPortalKeys(c) {
    if (!c) return [];
    const p = c.portal || {};
    const keys = [];
    const appNo = String(c.appNo || p['Application Number'] || '').trim().toLowerCase();
    const regNo = String(c.regNo || p['Consumer Registration Number'] || '').trim().toLowerCase();
    const consNo = String(c.consumerNo || p['Consumer Number'] || '').trim().replace(/^'/, '').toLowerCase();
    if (appNo) keys.push('app:' + appNo);
    if (regNo) keys.push('reg:' + regNo);
    if (consNo) keys.push('ca:' + consNo);
    return keys;
  }

  function recordDeletedCustomerKeys(target, c) {
    if (!target || !c) return;
    if (!Array.isArray(target.deletedPortalKeys)) target.deletedPortalKeys = [];
    const set = new Set(target.deletedPortalKeys);
    getCustomerPortalKeys(c).forEach(k => set.add(k));
    target.deletedPortalKeys = Array.from(set);
  }

  function removeDeletedCustomerKeys(target, c) {
    if (!target || !Array.isArray(target.deletedPortalKeys) || !target.deletedPortalKeys.length || !c) return;
    const drop = new Set(getCustomerPortalKeys(c));
    if (!drop.size) return;
    target.deletedPortalKeys = target.deletedPortalKeys.filter(k => !drop.has(k));
  }

  function getCustomerRegSortMeta(c) {
    const p = (c && c.portal) || {};
    const dateIso =
      parsePortalDateIso(p['Application Submitted Date']) ||
      parsePortalDateIso(c && c.date) ||
      parsePortalDateIso(p['Vendor Selection Date By Consumer']) ||
      '9999-99-99';
    const regRaw = String(p['Consumer Registration Number'] || (c && c.regNo) || p['Application Number'] || (c && c.appNo) || '').trim();
    const numMatch = regRaw.match(/(\d+)\s*$/);
    const regNum = numMatch ? Number(numMatch[1]) : Number.MAX_SAFE_INTEGER;
    const nameKey = String(p['Consumer Name'] || (c && c.name) || '').trim().toLowerCase();
    return { dateIso, regNum, nameKey };
  }

  function renumberCustomerSerials(target) {
    if (!target || !Array.isArray(target.customers)) return false;
    const beforeIds = target.customers.map(c => c && c.id).join('|');
    let changed = false;
    target.customers.sort((a, b) => {
      const ma = getCustomerRegSortMeta(a);
      const mb = getCustomerRegSortMeta(b);
      if (ma.dateIso !== mb.dateIso) return ma.dateIso.localeCompare(mb.dateIso);
      if (ma.regNum !== mb.regNum) return ma.regNum - mb.regNum;
      return ma.nameKey.localeCompare(mb.nameKey);
    });
    const afterIds = target.customers.map(c => c && c.id).join('|');
    if (beforeIds !== afterIds) changed = true;
    target.customers.forEach((c, idx) => {
      const nextSr = idx + 1;
      if (Number(c.sr) !== nextSr) {
        c.sr = nextSr;
        changed = true;
      }
      if (!c.portal) c.portal = {};
      if (String(c.portal['Serial Number'] ?? '') !== String(nextSr)) {
        c.portal['Serial Number'] = String(nextSr);
        changed = true;
      }
    });
    return changed;
  }

  function mergePortalSeedIntoState(target) {
    if (!target || !Array.isArray(window.PORTAL_SEED_CUSTOMERS) || !window.PORTAL_SEED_CUSTOMERS.length) return target;
    const seedVer = window.PORTAL_SEED_VERSION || '2026-12-29-48csv';
    const hasPortalData = Array.isArray(target.customers) && target.customers.some(c => c && c.portal && Object.keys(c.portal).length >= 20);
    const hasDeletedKeys = Array.isArray(target.deletedPortalKeys) && target.deletedPortalKeys.length > 0;
    const isLegacySample = !target.hasExactCsvSync && !hasDeletedKeys && target.portalSeedVersion !== seedVer && (target.isSampleData === true || (!hasPortalData && (target.customers || []).length <= 15));

    if (isLegacySample) {
      // Upgrade legacy 12-client dummy sample data cleanly to real 48-row CSV data while preserving business/settings/products/staff
      const fresh = window.createSampleState();
      fresh.business = Object.assign({}, window.DEFAULT_BUSINESS, target.business || {});
      fresh.lang = target.lang || fresh.lang;
      fresh.role = target.role || fresh.role;
      if (Array.isArray(target.products) && target.products.length) fresh.products = target.products;
      if (Array.isArray(target.staff) && target.staff.length) fresh.staff = target.staff;
      // Preserve any real user-created quotations/invoices/expenses if they weren't sample IDs
      const isSampleQuoteIds = Array.isArray(target.quotations) && target.quotations.every(q => /^QTN-00[1-7]$/.test(q.id));
      if (!isSampleQuoteIds && Array.isArray(target.quotations) && target.quotations.length) fresh.quotations = target.quotations;
      const isSampleInvIds = Array.isArray(target.invoices) && target.invoices.every(i => /^INV-2026-00[1-2]$/.test(i.id));
      if (!isSampleInvIds && Array.isArray(target.invoices) && target.invoices.length) fresh.invoices = target.invoices;
      fresh.portalSeedVersion = seedVer;
      fresh.isSampleData = false;
      try { localStorage.setItem(window.STORAGE_KEY, JSON.stringify(fresh)); } catch (_) {}
      return fresh;
    }

    // Non-destructive merge: add missing CSV records and fill only blank fields on existing ones
    // NEVER re-adds customers permanently deleted/archived via deleteCustomer or EXACT_SYNC
    if (!Array.isArray(target.customers)) target.customers = [];
    if (!Array.isArray(target.payments)) target.payments = [];
    if (!Array.isArray(target.installations)) target.installations = [];
    const deletedSet = new Set(Array.isArray(target.deletedPortalKeys) ? target.deletedPortalKeys : []);

    let changed = false;
    const findMatch = (seedC) => {
      const a = String(seedC.appNo || '').trim().toLowerCase();
      const rg = String(seedC.regNo || '').trim().toLowerCase();
      const ca = String(seedC.consumerNo || '').trim().replace(/^'/, '').toLowerCase();
      return target.customers.find(c => {
        if (a && String(c.appNo || (c.portal && c.portal['Application Number']) || '').trim().toLowerCase() === a) return true;
        if (rg && String(c.regNo || (c.portal && c.portal['Consumer Registration Number']) || '').trim().toLowerCase() === rg) return true;
        if (ca && String(c.consumerNo || (c.portal && c.portal['Consumer Number']) || '').trim().replace(/^'/, '').toLowerCase() === ca) return true;
        return false;
      });
    };

    window.PORTAL_SEED_CUSTOMERS.forEach(seedC => {
      if (getCustomerPortalKeys(seedC).some(k => deletedSet.has(k))) return;
      const existing = findMatch(seedC);
      if (!existing) {
        const clone = JSON.parse(JSON.stringify(seedC));
        // Avoid ID collision
        if (target.customers.some(c => c.id === clone.id)) {
          clone.id = clone.id + '-' + String(Math.floor(Math.random() * 900 + 100));
        }
        target.customers.push(clone);
        changed = true;
        // Add corresponding installation if missing
        if (!target.installations.some(i => i.customerId === clone.id)) {
          const seedInst = (window.PORTAL_SEED_INSTALLATIONS || []).find(i => i.customerId === seedC.id);
          if (seedInst) {
            target.installations.push(Object.assign({}, JSON.parse(JSON.stringify(seedInst)), { customerId: clone.id }));
          }
        }
        // Add corresponding 1st/2nd bank disbursal payments if missing
        (window.PORTAL_SEED_PAYMENTS || []).filter(p => p.customerId === seedC.id).forEach(sp => {
          const dupPay = target.payments.some(p => p.customerId === clone.id && p.milestone === sp.milestone && Number(p.amount) === Number(sp.amount));
          if (!dupPay) {
            target.payments.push(Object.assign({}, JSON.parse(JSON.stringify(sp)), {
              id: 'RCP-' + String(target.payments.length + 1).padStart(3, '0'),
              customerId: clone.id
            }));
          }
        });
      } else {
        // Fill ONLY blank fields — never overwrite user/manual edits!
        if (!existing.portal) existing.portal = {};
        const manualSet = new Set(existing.manualFields || []);
        Object.keys(seedC.portal || {}).forEach(col => {
          if (manualSet.has(col)) return;
          const cur = String(existing.portal[col] ?? '').trim();
          const inc = String(seedC.portal[col] ?? '').trim();
          if (!cur && inc) {
            existing.portal[col] = inc;
            changed = true;
          }
        });
        ['regNo', 'district', 'state', 'subsidyAmount', 'portalStatus', 'loanTaken', 'loanStatus',
         'disb1Amount', 'disb1Date', 'disb1Utr', 'disb2Amount', 'disb2Date', 'disb2Utr',
         'installDate', 'moduleMake', 'moduleSerial', 'inverterMake', 'inverterCapKw',
         'inspectionStatus', 'inspectionDate'].forEach(k => {
          if ((existing[k] === undefined || existing[k] === '' || existing[k] === 0) && seedC[k]) {
            existing[k] = seedC[k];
            changed = true;
          }
        });
        if (!target.installations.some(i => i.customerId === existing.id)) {
          const seedInst = (window.PORTAL_SEED_INSTALLATIONS || []).find(i => i.customerId === seedC.id);
          if (seedInst) {
            target.installations.push(Object.assign({}, JSON.parse(JSON.stringify(seedInst)), { customerId: existing.id }));
            changed = true;
          }
        }
        (window.PORTAL_SEED_PAYMENTS || []).filter(p => p.customerId === seedC.id).forEach(sp => {
          const dupPay = target.payments.some(p => p.customerId === existing.id && p.milestone === sp.milestone && Number(p.amount) === Number(sp.amount));
          if (!dupPay) {
            target.payments.push(Object.assign({}, JSON.parse(JSON.stringify(sp)), {
              id: 'RCP-' + String(target.payments.length + 1).padStart(3, '0'),
              customerId: existing.id
            }));
            changed = true;
          }
        });
      }
    });

    if (renumberCustomerSerials(target)) changed = true;

    if (changed || target.portalSeedVersion !== seedVer) {
      target.portalSeedVersion = seedVer;
      target.isSampleData = false;
      try { localStorage.setItem(window.STORAGE_KEY, JSON.stringify(target)); } catch (_) {}
    }
    return target;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(window.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.customers)) {
          const mergedBiz = Object.assign({}, window.DEFAULT_BUSINESS, parsed.business || {});
          // Auto-migrate old placeholder bank details to official PNB letterhead details
          if (!mergedBiz.accountNo || /X{3,}/i.test(mergedBiz.accountNo)) {
            mergedBiz.bankName = window.DEFAULT_BUSINESS.bankName;
            mergedBiz.accountHolder = window.DEFAULT_BUSINESS.accountHolder;
            mergedBiz.accountNo = window.DEFAULT_BUSINESS.accountNo;
            mergedBiz.ifsc = window.DEFAULT_BUSINESS.ifsc;
          }
          if (!mergedBiz.upiId) mergedBiz.upiId = window.DEFAULT_BUSINESS.upiId;
          if (!mergedBiz.accountHolder) mergedBiz.accountHolder = window.DEFAULT_BUSINESS.accountHolder;
          const combined = Object.assign(window.createSampleState(), parsed, { business: mergedBiz });
          return mergePortalSeedIntoState(combined);
        }
      }
    } catch (e) { /* fallback to sample */ }
    return window.createSampleState();
  }

  let cloudSyncTimer = null;
  function saveState() {
    try {
      localStorage.setItem(window.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Storage limit reached — please download a JSON backup.', 'warn');
    }
    if (window.__AE_CLOUD && window.__AE_CLOUD.getStatus().user) {
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(() => {
        window.__AE_CLOUD.saveToCloud(state).catch(err => console.warn('Auto cloud sync skipped:', err));
      }, 1500);
    }
  }

  function t(path) {
    const lang = state.lang === 'hi' ? 'hi' : 'en';
    const parts = path.split('.');
    let cur = window.I18N[lang];
    for (const p of parts) {
      cur = cur && cur[p];
    }
    return cur || path;
  }

  // ==================== RECONCILED FINANCIAL ENGINE ====================
  function getCustomerReceived(customerId) {
    return state.payments
      .filter(p => p.customerId === customerId)
      .reduce((s, p) => s + (Number(p.amount) || 0), 0);
  }

  function getCustomerQuote(customerId) {
    const cust = state.customers.find(c => c.id === customerId);
    const qs = state.quotations.filter(q => q.customerId === customerId);
    if (qs.length > 0) return Number(qs[qs.length - 1].total) || 0;
    return Number(cust?.quoteAmount) || 0;
  }

  function computeMetrics() {
    const totalCustomers = state.customers.length;
    const totalQuotations = state.quotations.length;
    const quotedCustomerIds = new Set(state.quotations.map(q => q.customerId));

    // Contract Value across customers (quote amount from customer record or latest quotation)
    let totalQuotedValue = 0;
    let totalDiscount = 0;
    let totalContract = 0;
    let pendingAmount = 0;
    let paidClientsCount = 0;

    state.customers.forEach(c => {
      const cv = getCustomerQuote(c.id);
      const disc = Number(c.discount) || 0;
      const rec = getCustomerReceived(c.id);
      if (rec > 0) paidClientsCount++;
      if (quotedCustomerIds.has(c.id) || cv > 0) totalQuotedValue += cv;
      totalDiscount += disc;
      totalContract += cv;
      pendingAmount += Math.max(0, cv - rec - disc);
    });

    // Actual collections strictly from payments table (NO discounts ever logged as bank transfer)
    const totalReceived = state.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
    const invoicedTotal = state.invoices.reduce((s, inv) => s + (Number(inv.total) || 0), 0);
    const totalExpenses = state.expenses.reduce((s, ex) => s + (Number(ex.amount) || 0), 0);

    const collectionPct = totalContract > 0 ? Math.min(999, Math.round((totalReceived / totalContract) * 100)) : 0;

    // System capacity buckets (counted across ALL customers & values!)
    const buckets = {
      '2k': { label: '2 kWp', clients: 0, value: 0, color: '#16a34a' },
      '3k': { label: '3 kWp', clients: 0, value: 0, color: '#2563eb' },
      '45k': { label: '4–5 kWp', clients: 0, value: 0, color: '#f59e0b' }
    };
    state.customers.forEach(c => {
      const kw = Number(c.capacityKw) || 0;
      const cv = getCustomerQuote(c.id);
      const key = kw <= 2.4 ? '2k' : (kw <= 3.5 ? '3k' : '45k');
      buckets[key].clients++;
      buckets[key].value += cv;
    });

    // Installation status synced 1:1 with installations array
    const stageCounts = { Installation: 0, Agreement: 0, 'Subsidy Stage': 0 };
    state.customers.forEach(c => {
      const inst = state.installations.find(i => i.customerId === c.id);
      const st = inst ? inst.stage : (c.stage || 'Installation');
      if (st === 'Agreement') stageCounts.Agreement++;
      else if (st === 'Subsidy Stage') stageCounts['Subsidy Stage']++;
      else stageCounts.Installation++;
    });

    // Date range
    const allDates = [
      ...state.customers.map(c => c.date),
      ...state.payments.map(p => p.date)
    ].filter(Boolean).sort();
    const minDate = allDates[0] || '';
    const maxDate = allDates[allDates.length - 1] || '';

    // Monthly Sales vs Received buckets (exact sums — zero rounding drift!)
    const monthMap = {};
    const ensureM = ym => {
      if (!monthMap[ym]) monthMap[ym] = { ym, sales: 0, received: 0 };
    };
    state.customers.forEach(c => {
      if (!c.date) return;
      const ym = c.date.slice(0, 7);
      ensureM(ym);
      monthMap[ym].sales += getCustomerQuote(c.id);
    });
    state.payments.forEach(p => {
      if (!p.date) return;
      const ym = p.date.slice(0, 7);
      ensureM(ym);
      monthMap[ym].received += Number(p.amount) || 0;
    });
    let monthly = Object.values(monthMap).sort((a, b) => a.ym.localeCompare(b.ym));
    if (chartFilter === 'MONTH' && monthly.length > 0) {
      monthly = monthly.slice(-1);
    } else if (chartFilter === 'YEAR') {
      monthly = monthly.slice(-12);
    } else {
      monthly = monthly.slice(-4);
    }

    // Low stock products
    const lowStock = state.products.filter(p => Number(p.stock) <= Number(p.reorder || 0));

    return {
      totalCustomers, totalQuotations, unquotedCount: Math.max(0, totalCustomers - quotedCustomerIds.size),
      quotedClientsCount: quotedCustomerIds.size, totalQuotedValue, totalContract,
      totalReceived, paidClientsCount, collectionPct, pendingAmount, totalDiscount,
      invoicedTotal, totalExpenses, buckets, stageCounts, minDate, maxDate, monthly, lowStock
    };
  }

  function safeWaLink(phoneRaw, message) {
    if (!window.isValidPhone(phoneRaw)) return null;
    const digits = window.cleanPhoneDigits(phoneRaw);
    return `https://wa.me/91${digits}?text=${encodeURIComponent(message || '')}`;
  }

  // ==================== TOAST & MODAL ====================
  function toast(msg, kind = 'ok') {
    const c = document.getElementById('toastContainer');
    if (!c) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind === 'error' ? ' error' : kind === 'warn' ? ' warn' : '');
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.remove(); }, 3400);
  }

  function openModal(title, bodyHtml, footerHtml, wideClass = '') {
    const ov = document.getElementById('modalOverlay');
    const box = document.getElementById('modalBox');
    const body = document.getElementById('modalBody');
    box.className = 'modal-box' + (wideClass ? ' ' + wideClass : '');
    document.getElementById('modalTitle').textContent = title;
    body.innerHTML = bodyHtml;
    body.scrollTop = 0;
    document.getElementById('modalFooter').innerHTML = footerHtml || '';
    ov.classList.add('open');
    document.body.classList.add('modal-print-open');
    requestAnimationFrame(() => { body.scrollTop = 0; });
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.classList.remove('modal-print-open');
  }

  // ==================== SIDEBAR TOGGLE (THREE LINES ☰) ====================
  function toggleSidebar() {
    if (window.innerWidth <= 900) {
      sidebarMobileOpen = !sidebarMobileOpen;
    } else {
      sidebarDesktopCollapsed = !sidebarDesktopCollapsed;
    }
    applySidebarClasses();
  }

  function closeMobileSidebar() {
    if (sidebarMobileOpen) {
      sidebarMobileOpen = false;
      applySidebarClasses();
    }
  }

  function applySidebarClasses() {
    const body = document.getElementById('appBody');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!body || !backdrop) return;
    body.classList.toggle('sidebar-collapsed', sidebarDesktopCollapsed);
    body.classList.toggle('sidebar-mobile-open', sidebarMobileOpen);
    backdrop.classList.toggle('show', sidebarMobileOpen);
  }

  function navigate(tab) {
    if (tab === 'logout') {
      openModal(
        state.lang === 'hi' ? 'स्क्रीन लॉक' : 'Screen Locked',
        `<div style="text-align:center;padding:12px 0;">
          <div style="font-size:38px;margin-bottom:8px;">🔒</div>
          <p style="margin:0;font-weight:700;">${state.lang === 'hi' ? 'ARYA ENTERPRISES सत्र सुरक्षित रूप से लॉक है।' : 'ARYA ENTERPRISES session is locked.'}</p>
          <p style="margin:6px 0 0;color:var(--text-muted);font-size:12.5px;">${state.lang === 'hi' ? 'जारी रखने के लिए अनलॉक पर क्लिक करें।' : 'Click Unlock to return to your workspace.'}</p>
        </div>`,
        `<button class="btn btn-primary" onclick="window.__AE.closeModal()">${state.lang === 'hi' ? 'अनलॉक करें' : 'Unlock Workspace'}</button>`,
        'narrow'
      );
      return;
    }
    currentTab = tab;
    selectedProfileCustomerId = null;
    profileEditMode = false;
    profileDraft = null;
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== HEADER & SIDEBAR RENDER ====================
  const PROPRIETOR_AVATAR_SVG = `
    <svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#f3f8f4"/>
      <path d="M12 64 C13 48, 22 43, 32 43 C42 43, 51 48, 52 64 Z" fill="#1e3a8a"/>
      <path d="M27 43 L32 54 L37 43 Z" fill="#ffffff"/>
      <path d="M30.5 46 L32 56 L33.5 46 Z" fill="#dc2626"/>
      <rect x="27.5" y="36" width="9" height="9" rx="3" fill="#eab68a"/>
      <circle cx="32" cy="25" r="12" fill="#f1c29b"/>
      <path d="M20 24 C20 14, 26 10, 33 10 C40 10, 44 15, 44 24 C42 19, 38 17, 32 17 C26 17, 22 19, 20 24 Z" fill="#2c1d14"/>
      <circle cx="27.5" cy="25.5" r="1.4" fill="#1f2937"/>
      <circle cx="36.5" cy="25.5" r="1.4" fill="#1f2937"/>
      <path d="M28 31.5 Q32 34.5 36 31.5" stroke="#8b5436" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    </svg>`;

  function renderChrome() {
    const b = state.business;
    const banner = document.getElementById('brandBanner');
    banner.innerHTML = `
      <div class="brand-banner-inner" onclick="window.__AE.navigate('dashboard')" title="${window.esc(b.name)}">
        <div class="brand-logo-wrap">
          <img class="brand-logo-img" src="assets/ae_logo.png" alt="AE Logo" />
          <div class="brand-wordmark">
            <span class="arya">ARYA</span>
            <span class="enterprises">ENTERPRISES</span>
            <span class="tagline">${t('brandTagline')}</span>
          </div>
        </div>
        <div class="brand-divider"></div>
        <div class="brand-center-title">
          <span class="co-name">${window.esc(b.name)}</span>
          <span class="sys-name">${t('brandSub')}</span>
        </div>
        <div class="brand-contact-stack">
          <div class="brand-contact-item"><span class="brand-contact-icon">☎</span><span>${window.esc(b.phone)}</span></div>
          <div class="brand-contact-item"><span class="brand-contact-icon">✉</span><span>${window.esc(b.email)}</span></div>
          <div class="brand-contact-item"><span class="brand-contact-icon">GST</span><span>${window.esc(b.gstin)}</span></div>
          <div class="brand-contact-item"><span class="brand-contact-icon">⌖</span><span class="brand-addr-txt">${window.esc(b.address)}</span></div>
        </div>
      </div>
      <svg class="brand-wave-svg" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,10 C190,36 420,4 690,18 C960,32 1210,4 1440,20 L1440,36 L0,36 Z" fill="#8fd31d"/>
        <path d="M0,16 C210,38 430,10 700,22 C980,35 1230,10 1440,24 L1440,36 L0,36 Z" fill="#066c27"/>
      </svg>`;

    const metrics = computeMetrics();
    const alertCount = metrics.unquotedCount + metrics.lowStock.length + state.serviceTickets.filter(x => x.status !== 'Resolved').length;

    const utilBar = document.getElementById('utilityBar');
    if (utilBar) {
      utilBar.innerHTML = `
        <div class="global-search-wrap">
          <span class="gs-icon" aria-hidden="true">🔍</span>
          <input id="globalSearchInput" type="search" autocomplete="off"
            placeholder="${state.lang === 'hi' ? 'ग्लोबल सर्च (Ctrl+K)...' : 'Global search (Ctrl+K)...'}"
            oninput="window.__AE.handleGlobalSearch(this.value)"
            onfocus="window.__AE.handleGlobalSearch(this.value)" />
          <div class="global-search-pop" id="globalSearchPop"></div>
        </div>
        <div class="utility-actions">
          <button class="ai-assist-btn" onclick="window.__AE.openAiAssistantModal()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/></svg>
            <span>${state.lang === 'hi' ? 'AI असिस्टेंट' : 'AI Assistant'}</span>
          </button>
          <button class="util-icon-btn" onclick="window.__AE.openNotificationsModal()" title="${state.lang === 'hi' ? 'अलर्ट व नोटिफिकेशन' : 'Notifications'}" aria-label="Notifications">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            ${alertCount > 0 ? `<span class="util-badge">${alertCount}</span>` : ''}
          </button>
          <button class="util-icon-btn" onclick="window.__AE.refreshView()" title="${state.lang === 'hi' ? 'रिफ्रेश' : 'Refresh'}" aria-label="Refresh">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          </button>
          <button class="util-lang-btn" onclick="window.__AE.toggleLang()" title="Switch Language">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>${state.lang === 'hi' ? 'EN' : 'हिंदी'}</span>
          </button>
        </div>`;
    }

    const appFooter = document.getElementById('appFooter');
    if (appFooter) {
      appFooter.innerHTML = `
        <div class="afb-photo-wrap">
          <img src="assets/footer_solar_panel.jpg" alt="Solar EPC Panels" />
        </div>
        <div class="afb-features">
          <div class="afb-feat">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b6b29" stroke-width="1.9"><rect x="3" y="5" width="18" height="11" rx="1.5" fill="#e6f5ea"/><path d="M3 10.5h18M9 5v11M15 5v11M12 16v4M8 20h8"/></svg>
            <span>Solar EPC</span>
          </div>
          <div class="afb-feat">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#16a34a" stroke="#0b6b29" stroke-width="1.4"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>
            <span>Solar Power<br>Solutions</span>
          </div>
          <div class="afb-feat">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="#dcfce7"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
            <span>Clean Energy</span>
          </div>
          <div class="afb-feat">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b6b29" stroke-width="1.9"><circle cx="12" cy="12" r="9" fill="#e6f5ea"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>
            <span>Green India</span>
          </div>
        </div>
        <div class="afb-cta">
          <div class="afb-cta-text">
            <span class="afb-top">Powering a</span>
            <span class="afb-main">Sustainable Future</span>
          </div>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#84e22b" aria-hidden="true"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/></svg>
        </div>`;
    }

    const navOrder = [
      { id: 'dashboard' },
      { id: 'customer', badge: metrics.totalCustomers },
      { id: 'quotation', badge: metrics.totalQuotations },
      { id: 'billing', badge: state.invoices.length || '' },
      { id: 'advance' },
      { id: 'amount' },
      { id: 'receipt', badge: state.payments.length },
      { id: 'products' },
      { id: 'inventory', badge: metrics.lowStock.length ? `!${metrics.lowStock.length}` : '' },
      { id: 'installation' },
      { id: 'expenses' },
      { id: 'reports' },
      { id: 'service', badge: state.serviceTickets.filter(x => x.status !== 'Resolved').length || '' },
      { id: 'settings' },
      { divider: true },
      { id: 'excel' },
      { id: 'whatsapp' },
      { id: 'agreement' },
      { divider: true },
      { id: 'logout' }
    ];

    const sb = document.getElementById('sidebar');
    sb.innerHTML = `
      <div class="sidebar-profile">
        <button class="sidebar-close-btn" onclick="window.__AE.closeMobileSidebar()" aria-label="Close Menu">×</button>
        <div class="sidebar-avatar sidebar-avatar-img">${PROPRIETOR_AVATAR_SVG}</div>
        <div class="sidebar-name">${window.esc(b.proprietor)}</div>
        <div class="sidebar-role-line">(${t('proprietor')})</div>
        <div class="sidebar-status"><span class="status-dot"></span>${t('online')}</div>
      </div>
      <nav class="sidebar-nav" aria-label="Main Navigation">
        ${navOrder.map(item => {
          if (item.divider) return '<div class="nav-divider"></div>';
          const active = currentTab === item.id ? ' active' : '';
          const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
          return `<button class="nav-item${active}" onclick="window.__AE.navigate('${item.id}')">
            <span class="nav-icon">${NAV_ICONS[item.id] || ''}</span>
            <span>${t('nav.' + item.id)}</span>
            ${badge}
          </button>`;
        }).join('')}
      </nav>`;

    applySidebarClasses();
  }

  function renderTopbar(titleText, iconKey, extraRightHtml = '') {
    const m = computeMetrics();
    const roleOptions = ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'INSTALLATION_STAFF'].map(r =>
      `<option value="${r}" ${state.role === r ? 'selected' : ''}>${t('roles.' + r)}</option>`
    ).join('');

    const cloudSt = window.__AE_CLOUD ? window.__AE_CLOUD.getStatus() : { ready: false, user: null };
    const cloudBtn = cloudSt.user
      ? `<button class="cloud-pill synced" onclick="window.__AE.openCloudModal()" title="Cloud Synced">☁ ${window.esc((cloudSt.user.email || 'Synced').split('@')[0])}</button>`
      : `<button class="cloud-pill" onclick="window.__AE.cloudSignIn()" title="Save & access from any mobile/laptop">☁ ${state.lang === 'hi' ? 'क्लाउड सेव' : 'Cloud Sync'}</button>`;

    return `
      <header class="topbar">
        <div class="topbar-left">
          <button class="hamburger-btn" id="hamburgerMenuBtn" onclick="window.__AE.toggleSidebar()" title="${t('menuToggle')}" aria-label="${t('menuToggle')}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div class="page-title-group">
            <span class="page-title-icon">${NAV_ICONS[iconKey] || ''}</span>
            <h1 class="page-title">${window.esc(titleText)}</h1>
            <span class="live-pill"><span class="status-dot"></span>${t('liveDb')} (${m.totalCustomers} ${t('clients')})</span>
            ${state.isSampleData ? `<span class="sample-pill" onclick="window.__AE.navigate('excel')">★ ${t('sampleBadge')}</span>` : ''}
          </div>
        </div>
        <div class="topbar-right">
          ${extraRightHtml}
          ${cloudBtn}
          <select class="role-select" aria-label="Role Switcher" onchange="window.__AE.setRole(this.value)">${roleOptions}</select>
          <button class="lang-toggle" onclick="window.__AE.toggleLang()">🌐 ${t('langSwitch')}</button>
        </div>
      </header>`;
  }

  // ==================== CHARTS (EXACT MATHEMATICAL SCALING) ====================
  function buildBarChartSvg(metrics) {
    const data = metrics.monthly.map(m => ({
      label: formatMonthShort(m.ym),
      sales: m.sales / 100000,
      received: m.received / 100000
    }));
    if (chartShowTotal && data.length > 0) {
      data.push({
        label: t('total'),
        sales: data.reduce((s, d) => s + d.sales, 0),
        received: data.reduce((s, d) => s + d.received, 0),
        isTotal: true
      });
    }
    if (data.length === 0) {
      return `<div class="empty-state"><p>No sales data in selected period.</p></div>`;
    }

    const rawMax = Math.max(5, ...data.flatMap(d => [d.sales, d.received]));
    const step = rawMax <= 10 ? 2 : rawMax <= 25 ? 5 : rawMax <= 50 ? 10 : rawMax <= 100 ? 20 : 25;
    const maxTick = Math.ceil((rawMax * 1.15) / step) * step;

    const W = 430, H = 204;
    const padL = 42, padR = 14, padT = 22, padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const baseY = padT + plotH;

    const yFor = val => baseY - (Math.max(0, val) / maxTick) * plotH;

    let grid = '';
    for (let v = 0; v <= maxTick; v += step) {
      const y = yFor(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${v === 0 ? '#b7c8bd' : '#e6eee8'}" stroke-width="1" ${v > 0 ? 'stroke-dasharray="3 3"' : ''}/>`;
      grid += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#55685d">${v}L</text>`;
    }

    const slotW = plotW / data.length;
    const barW = Math.min(26, Math.max(12, slotW * 0.28));
    const gap = 5;

    let bars = '';
    data.forEach((d, i) => {
      const cx = padL + slotW * i + slotW / 2;
      const sx = cx - barW - gap / 2;
      const rx = cx + gap / 2;

      const sH = Math.max(0, baseY - yFor(d.sales));
      const rH = Math.max(0, baseY - yFor(d.received));
      const sY = baseY - sH;
      const rY = baseY - rH;

      if (d.isTotal) {
        bars += `<line x1="${padL + slotW * i}" y1="${padT}" x2="${padL + slotW * i}" y2="${baseY}" stroke="#cbd8cf" stroke-dasharray="4 3"/>`;
      }

      bars += `
        <rect x="${sx}" y="${sY}" width="${barW}" height="${sH}" rx="4" fill="#16a34a">
          <title>${d.label} Sales: ${d.sales.toFixed(2)}L</title>
        </rect>
        <text x="${sx + barW / 2}" y="${sY - 5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0b5d1e">${d.sales.toFixed(1)}L</text>

        <rect x="${rx}" y="${rY}" width="${barW}" height="${rH}" rx="4" fill="#2563eb">
          <title>${d.label} Received: ${d.received.toFixed(2)}L</title>
        </rect>
        <text x="${rx + barW / 2}" y="${rY - 5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">${d.received.toFixed(1)}L</text>

        <text x="${cx}" y="${baseY + 18}" text-anchor="middle" font-size="11" font-weight="${d.isTotal ? '900' : '700'}" fill="${d.isTotal ? '#0b5d1e' : '#253b2e'}">${window.esc(d.label)}</text>`;
    });

    return `
      <svg class="bar-chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sales Overview Bar Chart">
        ${grid}
        ${bars}
      </svg>`;
  }

  function buildDonutSvg(segments, centerTop, centerBottom) {
    const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
    const R = 54, C = 2 * Math.PI * R;
    let offset = 0;
    let circles = `<circle cx="73" cy="73" r="${R}" fill="none" stroke="#ebf2ee" stroke-width="20"/>`;
    if (total > 0) {
      segments.forEach(seg => {
        if (seg.value <= 0) return;
        const frac = seg.value / total;
        const dash = frac * C;
        circles += `<circle cx="73" cy="73" r="${R}" fill="none" stroke="${seg.color}" stroke-width="20"
          stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 73 73)"/>`;
        offset += dash;
      });
    }
    return `
      <div class="donut-svg-box">
        <svg viewBox="0 0 146 146" width="146" height="146">
          ${circles}
        </svg>
        <div class="donut-center">
          <div class="dc-val">${window.esc(centerTop)}</div>
          <div class="dc-lbl">${window.esc(centerBottom)}</div>
        </div>
      </div>`;
  }

  function formatMonthShort(ym) {
    const [y, m] = String(ym).split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(m, 10) - 1] || m} ${String(y).slice(2)}`;
  }

  // ==================== VIEW 1: DASHBOARD (EXACT MODEL STYLE) ====================
  function renderDashboard() {
    const m = computeMetrics();
    const dateChip = m.minDate
      ? `<span class="date-chip">📅 ${window.formatDisplayDate(m.minDate)} → ${window.formatDisplayDate(m.maxDate)}</span>`
      : '';

    const quickNavBar = `
      <button class="btn btn-sm btn-primary" onclick="window.__AE.navigate('amount')">${t('dash.amountMgmt')}</button>
      <button class="btn btn-sm btn-soft-green" onclick="window.__AE.openQrPayModal()">💳 ${state.lang === 'hi' ? 'ऑनलाइन QR' : 'QR Pay'}</button>
      <button class="btn btn-sm btn-soft-green" onclick="window.__AE.navigate('excel')">📊 ${t('dash.masterExcel')} (${m.totalCustomers})</button>
      <button class="btn btn-sm btn-soft-purple" onclick="window.__AE.navigate('agreement')">📄 ${t('dash.agreement')}</button>
      <button class="btn btn-sm btn-soft-blue" onclick="window.__AE.navigate('whatsapp')">💬 ${t('dash.whatsapp')}</button>
      ${dateChip}`;

    // System wise donut segments
    const sysArr = Object.values(m.buckets);
    const sysTotalVal = sysArr.reduce((s, b) => s + b.value, 0);

    // Installation status donut
    const instTotal = m.totalCustomers || 1;
    const instSegs = [
      { label: t('dash.stageSurvey'), value: m.stageCounts.Installation, color: '#16a34a' },
      { label: t('dash.stageAgreement'), value: m.stageCounts.Agreement, color: '#f59e0b' },
      { label: t('dash.stageSubsidy'), value: m.stageCounts['Subsidy Stage'], color: '#2563eb' }
    ];
    const quotePct = Math.round((m.quotedClientsCount / instTotal) * 100);

    // Recent activities (strictly sorted by date desc, clean Title Case)
    const acts = [];
    state.customers.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 2).forEach(c => {
      acts.push({ icon: '👤', cls: 'blue', title: state.lang === 'hi' ? 'ग्राहक जुड़ा' : 'Customer Added', date: window.formatDisplayDate(c.date), desc: `${c.name} (${c.capacityKw} kWp)`, tab: 'customer' });
    });
    state.payments.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 2).forEach(p => {
      const cust = state.customers.find(c => c.id === p.customerId);
      acts.push({ icon: '₹', cls: 'green', title: state.lang === 'hi' ? 'भुगतान प्राप्त' : 'Payment Received', date: window.formatDisplayDate(p.date), desc: `${window.formatINR(p.amount)} · ${cust ? cust.name : p.customerId}`, tab: 'receipt' });
    });
    state.quotations.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 1).forEach(q => {
      const cust = state.customers.find(c => c.id === q.customerId);
      acts.push({ icon: '📄', cls: 'teal', title: state.lang === 'hi' ? 'कोटेशन जारी' : 'Quotation Value', date: window.formatDisplayDate(q.date), desc: `${cust ? cust.name : q.customerId} · ${window.formatINR(q.total)}`, tab: 'quotation' });
    });

    // Sparkline points for mobile preview
    const sparkVals = m.monthly.map(x => x.received);
    const sMax = Math.max(1, ...sparkVals);
    const sPts = sparkVals.length > 1
      ? sparkVals.map((v, i) => `${(i / (sparkVals.length - 1)) * 180 + 10},${52 - (v / sMax) * 40}`).join(' ')
      : '10,40 190,18';

    return `
      ${renderTopbar(t('nav.dashboard'), 'dashboard', quickNavBar)}

      <!-- 5 KPI Summary Cards (Exact Original Model, Reconciled Math) -->
      <section class="kpi-grid">
        <div class="kpi-card" onclick="window.__AE.navigate('customer')">
          <div class="kpi-icon-tile green">${NAV_ICONS.customer}</div>
          <div class="kpi-body">
            <div class="kpi-label">${t('dash.totalCustomers')}</div>
            <div class="kpi-value">${m.totalCustomers}</div>
            <div class="kpi-sub green">↑ ${t('dash.liveFeed')}</div>
          </div>
        </div>
        <div class="kpi-card" onclick="window.__AE.navigate('quotation')">
          <div class="kpi-icon-tile blue">${NAV_ICONS.quotation}</div>
          <div class="kpi-body">
            <div class="kpi-label">${t('dash.totalQuotations')}</div>
            <div class="kpi-value">${m.totalQuotations}</div>
            <div class="kpi-sub blue">${m.unquotedCount} ${t('dash.pendingSuffix')}</div>
          </div>
        </div>
        <div class="kpi-card" onclick="window.__AE.navigate('quotation')">
          <div class="kpi-icon-tile emerald">${NAV_ICONS.billing}</div>
          <div class="kpi-body">
            <div class="kpi-label">${t('dash.totalSales')}</div>
            <div class="kpi-value">${window.formatINR(m.totalContract)}</div>
            <div class="kpi-sub green">↑ ${m.totalCustomers} ${t('clients')} (${m.quotedClientsCount} ${t('dash.quoted')})</div>
          </div>
        </div>
        <div class="kpi-card" onclick="window.__AE.navigate('advance')">
          <div class="kpi-icon-tile amber">${NAV_ICONS.advance}</div>
          <div class="kpi-body">
            <div class="kpi-label">${t('dash.advanceReceived')}</div>
            <div class="kpi-value">${window.formatINR(m.totalReceived)}</div>
            <div class="kpi-sub amber">↑ ${m.paidClientsCount} ${t('dash.paidSuffix')} (${m.collectionPct}%)</div>
          </div>
        </div>
        <div class="kpi-card" onclick="window.__AE.navigate('customer')">
          <div class="kpi-icon-tile purple">${NAV_ICONS.service}</div>
          <div class="kpi-body">
            <div class="kpi-label">${t('dash.pendingAmount')}</div>
            <div class="kpi-value">${window.formatINR(m.pendingAmount)}</div>
            <div class="kpi-sub purple">${t('dash.discountPrefix')}: ${window.formatINR(m.totalDiscount)}</div>
          </div>
        </div>
      </section>

      <!-- Main Model Grid: Left Analytics + Right Mobile Preview Phone Frame -->
      <section class="dash-main-grid">
        <div class="dash-left-stack">
          <div class="dash-row-top">
            <!-- Sales Overview -->
            <div class="card">
              <div class="card-head-green">
                <h3>📊 ${t('dash.salesOverview')}</h3>
                <div style="display:flex;gap:6px;align-items:center;">
                  <button class="view-all-link" onclick="window.__AE.toggleChartTotal()">${chartShowTotal ? t('dash.monthlyOnly') : t('dash.showTotal')}</button>
                  <select class="chart-filter-select" onchange="window.__AE.setChartFilter(this.value)">
                    <option value="ALL" ${chartFilter === 'ALL' ? 'selected' : ''}>${t('allData')}</option>
                    <option value="MONTH" ${chartFilter === 'MONTH' ? 'selected' : ''}>${t('thisMonth')}</option>
                    <option value="YEAR" ${chartFilter === 'YEAR' ? 'selected' : ''}>${t('thisYear')}</option>
                  </select>
                </div>
              </div>
              <div class="card-body">
                <div class="chart-legend">
                  <span><span class="legend-dot" style="background:#16a34a;"></span>${t('dash.salesQuoteLegend')}</span>
                  <span><span class="legend-dot" style="background:#2563eb;"></span>${t('dash.receivedLegend')}</span>
                </div>
                ${buildBarChartSvg(m)}
                <div class="bar-note">✓ ${state.lang === 'hi' ? 'सटीक अनुपात स्केल (बिना विकृति)' : 'Exact proportional Y-axis scale · Reconciled totals'}</div>
              </div>
            </div>

            <!-- Solar System Wise Sales (Fixed Unclipped Legend!) -->
            <div class="card">
              <div class="card-head-green">
                <h3>☀ ${t('dash.systemWiseSales')}</h3>
              </div>
              <div class="card-body">
                <div class="donut-wrap">
                  ${(() => {
                    const useCount = sysTotalVal <= 0;
                    const donutSegs = sysArr.map(b => ({ label: b.label, color: b.color, value: useCount ? b.clients : b.value }));
                    const denom = useCount ? m.totalCustomers : sysTotalVal;
                    const centerVal = useCount ? String(m.totalCustomers) : window.formatLakhs(sysTotalVal);
                    const centerSub = useCount ? t('clients') : t('total');
                    return `${buildDonutSvg(donutSegs, centerVal, centerSub)}
                  <div class="donut-legend-list">
                    ${sysArr.map(b => {
                      const num = useCount ? b.clients : b.value;
                      const pct = denom > 0 ? Math.round((num / denom) * 100) : 0;
                      return `<div class="donut-legend-row">
                        <div class="donut-legend-left">
                          <span class="legend-dot" style="background:${b.color};margin:0;flex-shrink:0;"></span>
                          <span class="donut-legend-name">${b.label}</span>
                          <span class="donut-legend-count">(${b.clients} ${t('clients')})</span>
                        </div>
                        <span class="donut-legend-val">${pct}%</span>
                      </div>`;
                    }).join('')}
                  </div>`;
                  })()}
                </div>
              </div>
            </div>

            <!-- Recent Activities (Fixed Header Gap & Spacing!) -->
            <div class="card">
              <div class="card-head-green">
                <h3>🔔 ${t('dash.recentActivities')}</h3>
                <button class="view-all-link" onclick="window.__AE.navigate('customer')">${t('viewAll')}</button>
              </div>
              <div class="card-body">
                <div class="activity-list">
                  ${acts.map(a => `
                    <div class="activity-item" onclick="window.__AE.navigate('${a.tab}')">
                      <div class="activity-icon ${a.cls}">${a.icon}</div>
                      <div class="activity-content">
                        <div class="activity-top">
                          <span class="activity-title">${window.esc(a.title)}</span>
                          <span class="activity-date">${a.date}</span>
                        </div>
                        <div class="activity-desc">${window.esc(a.desc)}</div>
                      </div>
                    </div>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="dash-row-bottom">
            <!-- Quick Actions -->
            <div class="card">
              <div class="card-head-white">
                <h3>⚡ ${t('dash.quickActions')}</h3>
              </div>
              <div class="card-body">
                <div class="quick-grid">
                  <button class="quick-btn" onclick="window.__AE.navigate('quotation')">
                    <span class="qb-icon" style="background:#e5f7ea;color:#0b5d1e;">📄</span>
                    <span class="qb-label">${t('dash.qaNewQuote')}</span>
                  </button>
                  <button class="quick-btn" onclick="window.__AE.navigate('billing')">
                    <span class="qb-icon" style="background:#e6f0ff;color:#1d4ed8;">🧾</span>
                    <span class="qb-label">${t('dash.qaBill')}</span>
                  </button>
                  <button class="quick-btn" onclick="window.__AE.navigate('advance')">
                    <span class="qb-icon" style="background:#fff3dc;color:#b45309;">₹</span>
                    <span class="qb-label">${t('dash.qaPayment')}</span>
                  </button>
                  <button class="quick-btn" onclick="window.__AE.openCustomerModal()">
                    <span class="qb-icon" style="background:#e0f7f5;color:#0f766e;">👤</span>
                    <span class="qb-label">${t('dash.qaCustomer')}</span>
                  </button>
                  <button class="quick-btn" onclick="window.__AE.navigate('inventory')">
                    <span class="qb-icon" style="background:#f1e9ff;color:#6d28d9;">📦</span>
                    <span class="qb-label">${t('dash.qaInventory')}</span>
                  </button>
                  <button class="quick-btn" onclick="window.__AE.navigate('installation')">
                    <span class="qb-icon" style="background:#fee8e8;color:#be123c;">🔧</span>
                    <span class="qb-label">${t('dash.qaInstall')}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Installation Status (Synced 1:1 with Installations tab!) -->
            <div class="card">
              <div class="card-head-white">
                <h3>✅ ${t('dash.installationStatus')}</h3>
                <button class="view-all-link" onclick="window.__AE.navigate('installation')">${t('viewAll')}</button>
              </div>
              <div class="card-body">
                <div class="donut-wrap">
                  ${buildDonutSvg(instSegs, `${quotePct}%`, `${t('dash.quoted')} (${m.quotedClientsCount}/${m.totalCustomers})`)}
                  <div class="donut-legend-list">
                    ${instSegs.map(s => `
                      <div class="donut-legend-row">
                        <div class="donut-legend-left">
                          <span class="legend-dot" style="background:${s.color};margin:0;flex-shrink:0;"></span>
                          <span class="donut-legend-name">${s.label}</span>
                        </div>
                        <span class="donut-legend-val">${s.value}</span>
                      </div>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <!-- Product Inventory -->
            <div class="card">
              <div class="card-head-white">
                <h3>📦 ${t('dash.productInventory')}</h3>
                <button class="view-all-link" onclick="window.__AE.navigate('inventory')">${t('viewAll')}</button>
              </div>
              <div class="card-body">
                ${state.products.length === 0 ? `
                  <div class="empty-state">
                    <div class="es-icon">📦</div>
                    <p>${t('dash.noProducts')}</p>
                    <button class="btn btn-sm btn-primary" onclick="window.__AE.loadStandardCatalogue()">${t('dash.addFirstProduct')}</button>
                  </div>` : `
                  <div style="display:flex;flex-direction:column;gap:7px;">
                    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:2px;">
                      <span style="font-weight:700;color:var(--text-muted);">${state.products.length} SKUs</span>
                      <span class="badge ${m.lowStock.length ? 'badge-amber' : 'badge-green'}">${m.lowStock.length ? m.lowStock.length + ' ' + t('dash.lowStock') : 'Healthy Stock'}</span>
                    </div>
                    ${state.products.slice(0, 4).map(p => `
                      <div class="inv-mini-row">
                        <span class="inv-mini-name">${window.esc(p.name)}</span>
                        <span class="badge ${p.stock <= p.reorder ? 'badge-red' : 'badge-green'}">${p.stock} ${p.unit}</span>
                      </div>`).join('')}
                  </div>`}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Interactive Mobile Preview Phone Frame (Matches Original Model!) -->
        <aside class="phone-preview-frame" aria-label="Mobile App Preview">
          <div class="phone-screen">
            <div class="phone-statusbar">
              <span>9:41</span>
              <div class="phone-notch"></div>
              <span>5G ▮</span>
            </div>
            <div class="phone-app-header">
              <div class="phone-ae-badge">AE</div>
              <div class="phone-app-title">
                <strong>${window.esc(state.business.name)}</strong>
                <span>${t('brandSub')}</span>
              </div>
              <span style="font-size:14px;">🔔</span>
            </div>
            <div class="phone-body">
              <div class="phone-sales-card">
                <div>
                  <div class="ps-lbl">${t('dash.totalSales')} (${m.quotedClientsCount} ${t('dash.quoted')})</div>
                  <div class="ps-val">${window.formatINR(m.totalContract)}</div>
                </div>
                <div style="font-size:24px;opacity:0.9;">📊</div>
              </div>

              <div class="phone-mini-grid">
                <button class="phone-mini-tile blue" onclick="window.__AE.navigate('customer')">
                  <span class="phone-mini-icon">👥</span><span>${t('nav.customer')}</span>
                </button>
                <button class="phone-mini-tile green" onclick="window.__AE.navigate('quotation')">
                  <span class="phone-mini-icon">📄</span><span>${t('nav.quotation')}</span>
                </button>
                <button class="phone-mini-tile amber" onclick="window.__AE.navigate('billing')">
                  <span class="phone-mini-icon">₹</span><span>${t('nav.billing')}</span>
                </button>
                <button class="phone-mini-tile emerald" onclick="window.__AE.navigate('advance')">
                  <span class="phone-mini-icon">💳</span><span>${t('nav.receipt')}</span>
                </button>
                <button class="phone-mini-tile purple" onclick="window.__AE.navigate('inventory')">
                  <span class="phone-mini-icon">📦</span><span>${t('nav.inventory')}</span>
                </button>
                <button class="phone-mini-tile teal" onclick="window.__AE.navigate('installation')">
                  <span class="phone-mini-icon">🔧</span><span>${t('nav.installation')}</span>
                </button>
              </div>

              <div class="phone-spark-card">
                <div class="phone-spark-head">
                  <strong>${t('dash.salesGraph')}</strong>
                  <span>Rec: ${window.formatLakhs(m.totalReceived)}</span>
                </div>
                <svg viewBox="0 0 200 62" width="100%" height="58">
                  <polyline points="${sPts}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  ${sparkVals.map((v, i) => {
                    const cx = sparkVals.length > 1 ? (i / (sparkVals.length - 1)) * 180 + 10 : 100;
                    const cy = 52 - (v / sMax) * 40;
                    return `<circle cx="${cx}" cy="${cy}" r="3" fill="#0b5d1e"/>`;
                  }).join('')}
                </svg>
              </div>
              <div class="phone-green-footer">
                <div class="pgf-text">
                  <span>Green Energy</span>
                  <strong>Better Tomorrow</strong>
                </div>
                <svg width="34" height="22" viewBox="0 0 38 24" aria-hidden="true">
                  <polygon points="6,2 35,2 31,21 2,21" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.4"/>
                  <line x1="16" y1="2" x2="12" y2="21" stroke="#93c5fd" stroke-width="1"/>
                  <line x1="25" y1="2" x2="21" y2="21" stroke="#93c5fd" stroke-width="1"/>
                  <line x1="4" y1="11.5" x2="33" y2="11.5" stroke="#93c5fd" stroke-width="1"/>
                </svg>
              </div>
              <div class="phone-home-bar"></div>
            </div>
          </div>
        </aside>
      </section>

      <!-- Live Operations & Finance Snapshot (Matches Reference Dashboard Layout, 100% Live Data) -->
      ${(() => {
        const invValue = state.products.reduce((s, p) => s + (Number(p.stock) || 0) * (Number(p.price) || 0), 0);
        const grossProfit = Math.max(0, m.totalContract - m.totalExpenses);
        const netProfit = m.totalReceived - m.totalExpenses;
        const pendingAgreements = m.stageCounts.Agreement;
        const pendingSubsidies = m.stageCounts['Subsidy Stage'];
        const pendingBankLoans = state.customers.filter(c => Math.max(0, getCustomerQuote(c.id) - getCustomerReceived(c.id) - (Number(c.discount) || 0)) > 0).length;
        const openTickets = state.serviceTickets.filter(x => x.status !== 'Resolved').length;
        return `
          <section class="ops-snapshot-card">
            <div class="ops-snapshot-head">
              <h3>${state.lang === 'hi' ? 'लाइव ऑपरेशन व फाइनेंस स्नैपशॉट' : 'Live Operations & Finance Snapshot'}</h3>
              <div class="ops-snapshot-actions">
                <button class="btn btn-sm btn-outline" onclick="window.__AE.navigate('expenses')">${state.lang === 'hi' ? 'अकाउंटिंग' : 'Accounting'}</button>
                <button class="btn btn-sm btn-outline" onclick="window.__AE.navigate('agreement')">${state.lang === 'hi' ? 'दस्तावेज़' : 'Documents'}</button>
                <button class="btn btn-sm btn-primary" onclick="window.__AE.openAiAssistantModal()">${state.lang === 'hi' ? 'AI असिस्टेंट' : 'AI Assistant'}</button>
              </div>
            </div>
            <div class="ops-snapshot-grid">
              <div class="ops-stat-box" onclick="window.__AE.navigate('inventory')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'इन्वेंटरी वैल्यू' : 'Inventory Value'}</div>
                <div class="ops-stat-val">${window.formatINR(invValue, 2)}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('reports')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'ग्रॉस वैल्यू (कम खर्च)' : 'Gross Profit'}</div>
                <div class="ops-stat-val">${window.formatINR(grossProfit, 2)}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('expenses')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'नेट कैश प्रॉफिट' : 'Net Profit'}</div>
                <div class="ops-stat-val" style="color:${netProfit >= 0 ? 'var(--green-800)' : 'var(--rose-600)'};">${window.formatINR(netProfit, 2)}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('agreement')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'पेंडिंग एग्रीमेंट' : 'Pending Agreements'}</div>
                <div class="ops-stat-val">${pendingAgreements}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('installation')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'पेंडिंग सब्सिडी' : 'Pending Subsidies'}</div>
                <div class="ops-stat-val">${pendingSubsidies}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('advance')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'पेंडिंग बैंक लोन / बकाया' : 'Pending Bank Loans'}</div>
                <div class="ops-stat-val">${pendingBankLoans}</div>
              </div>
              <div class="ops-stat-box" onclick="window.__AE.navigate('service')">
                <div class="ops-stat-lbl">${state.lang === 'hi' ? 'ओपन सर्विस टिकट' : 'Open Service Tickets'}</div>
                <div class="ops-stat-val">${openTickets}</div>
              </div>
            </div>
          </section>`;
      })()}`;
  }

  // ==================== VIEW 2: CUSTOMER MASTER REGISTRY ====================
  function getPortalColumns() {
    if (Array.isArray(window.PORTAL_CSV_COLUMNS) && window.PORTAL_CSV_COLUMNS.length === 66) {
      return window.PORTAL_CSV_COLUMNS;
    }
    const keys = new Set();
    state.customers.forEach(c => { if (c.portal) Object.keys(c.portal).forEach(k => keys.add(k)); });
    return Array.from(keys);
  }

  function getExcelColWidth(col) {
    if (col === 'Serial Number') return 62;
    if (col === 'Consumer Name') return 188;
    if (col === 'Mobile No. of Consumer') return 138;
    if (col === 'Email of Consumer') return 172;
    if (col === 'Consumer Address') return 260;
    if (col === 'PV Module Serial No') return 280;
    if (col === 'PV Module Make') return 230;
    if (col === 'Discom Name' || col.startsWith('Scheme (')) return 215;
    if (/Comment|Remarks|Branch Address/i.test(col)) return 195;
    if (/Registration Number|Application Number/i.test(col)) return 172;
    if (/Yes\/No|Y\/N|RWA\)|Quantity/i.test(col)) return 96;
    if (/Bank|Status/i.test(col)) return 160;
    return 142;
  }

  function getExcelColListId(col) {
    if (col === 'Loan Applied at Bank') return 'excelBanksList';
    if (col === 'Current Status of Application') return 'excelStatusList';
    if (col === 'Loan Status : Pending/ Sanctioned/Rejected') return 'excelLoanStatusList';
    if (col === 'Inspection Status (Approved/Return)') return 'excelInspList';
    if (/Uploaded \(Yes\/No\)|Loan Taken \(Yes\/No\)/.test(col)) return 'excelYesNoList';
    if (/Has Existing Capacity/.test(col)) return 'excelYNList';
    return '';
  }

  function upsertTranchePayment(c, tranche) {
    const isT1 = tranche === 1;
    const amt = Number(isT1 ? c.disb1Amount : c.disb2Amount) || 0;
    const dateIso = (isT1 ? c.disb1Date : c.disb2Date) || c.date || new Date().toISOString().slice(0, 10);
    const utr = (isT1 ? c.disb1Utr : c.disb2Utr) || '';
    const mile = isT1 ? '1st Bank Disbursal' : '2nd Bank Disbursal';
    const bankName = (c.bank || '').trim() || 'Bank Disbursal (Update Bank)';
    const mode = (c.bank || '').trim() ? 'BANK_LOAN' : 'BANK_TRANSFER';
    const ref = utr ? `UTR-${utr}` : `${isT1 ? 'TR1' : 'TR2'}-${String(c.appNo || c.id).slice(-6)}`;
    const existingIdx = state.payments.findIndex(p => p.customerId === c.id && p.milestone === mile);
    if (amt > 0) {
      if (existingIdx >= 0) {
        Object.assign(state.payments[existingIdx], { amount: amt, date: dateIso, bankName, mode, ref });
      } else {
        state.payments.push({ id: window.nextReceiptId(state.payments), customerId: c.id, date: dateIso, amount: amt, mode, bankName, ref, milestone: mile });
      }
    } else if (existingIdx >= 0) {
      state.payments.splice(existingIdx, 1);
    }
  }

  function syncCustomerFromPortal(c, col, rawVal) {
    if (!c) return;
    if (!c.portal) c.portal = {};
    let val = String(rawVal ?? '');
    if (col === 'Consumer Number') val = val.replace(/^'/, '');
    c.portal[col] = val;

    const toNum = s => { const n = parseFloat(String(s || '').replace(/[^\d.\-]/g, '')); return Number.isFinite(n) ? n : 0; };
    const inst = state.installations.find(i => i.customerId === c.id);

    if (col === 'Serial Number') c.sr = parseInt(val, 10) || c.sr;
    else if (col === 'Consumer Name') c.name = val.trim();
    else if (col === 'Mobile No. of Consumer') c.phone = val.trim();
    else if (col === 'Email of Consumer') c.email = val.trim();
    else if (col === 'Consumer Address') c.address = val.trim();
    else if (col === 'District Name') c.district = val.trim();
    else if (col === 'State Name') c.state = val.trim();
    else if (col === 'Application Number') c.appNo = val.trim();
    else if (col === 'Consumer Registration Number') c.regNo = val.trim();
    else if (col === 'Consumer Number') c.consumerNo = val.trim();
    else if (col === 'Application Submitted Date') { const d = parsePortalDateIso(val); if (d) c.date = d; }
    else if (col === 'Proposed PV Capacity (kWp)') c.capacityKw = Math.round(toNum(val) * 1000) / 1000;
    else if (col === 'Sanction Load (kWp)') c.sanctionLoadKw = toNum(val);
    else if (col === 'Current Status of Application') {
      c.portalStatus = val.trim();
      c.stage = /agreement/i.test(val) ? 'Agreement' : (/subsidy/i.test(val) ? 'Subsidy Stage' : 'Installation');
      if (inst) { inst.stage = c.stage; inst.remarks = `Portal: ${c.portalStatus}`; }
    }
    else if (col === 'Loan Taken (Yes/No)') c.loanTaken = val.trim();
    else if (col === 'Loan Applied at Bank') {
      c.bank = val.trim();
      state.payments.forEach(p => {
        if (p.customerId === c.id && /bank disbursal/i.test(p.milestone || '')) {
          p.bankName = c.bank || 'Bank Disbursal (Update Bank)';
          p.mode = c.bank ? 'BANK_LOAN' : 'BANK_TRANSFER';
        }
      });
    }
    else if (col === 'Loan Status : Pending/ Sanctioned/Rejected') c.loanStatus = val.trim();
    else if (col === 'Loan Disbursed Amount (First Tranche)') { c.disb1Amount = Math.round(toNum(val)); upsertTranchePayment(c, 1); }
    else if (col === 'Loan Disbursed Date (First Tranche)') { c.disb1Date = parsePortalDateIso(val); if (c.disb1Amount > 0) upsertTranchePayment(c, 1); }
    else if (col === 'Loan First Tranche Disbursal UTR') { c.disb1Utr = val.trim(); if (c.disb1Amount > 0) upsertTranchePayment(c, 1); }
    else if (col === 'Loan Disbursed Amount (Second Tranche)') { c.disb2Amount = Math.round(toNum(val)); upsertTranchePayment(c, 2); }
    else if (col === 'Loan Disbursed Date (Second Tranche)') { c.disb2Date = parsePortalDateIso(val); if (c.disb2Amount > 0) upsertTranchePayment(c, 2); }
    else if (col === 'Loan Second Tranche Disbursal UTR') { c.disb2Utr = val.trim(); if (c.disb2Amount > 0) upsertTranchePayment(c, 2); }
    else if (col === 'Solar Plant Installation Date') { c.installDate = parsePortalDateIso(val); if (inst && c.installDate) inst.targetDate = c.installDate; }
    else if (col === 'PV Module Make') c.moduleMake = val.trim();
    else if (col === 'PV Module Serial No') c.moduleSerial = val.trim();
    else if (col === 'Inverter Make') c.inverterMake = val.trim();
    else if (col === 'Inverter Capacity (kW)') c.inverterCapKw = val.trim();
    else if (col === 'Inspection Status (Approved/Return)') { c.inspectionStatus = val.trim(); if (inst) inst.netMeterDone = /approved/i.test(val) || c.stage === 'Subsidy Stage'; }
    else if (col === 'Inspection Date') c.inspectionDate = parsePortalDateIso(val);
    else if (col === 'Subsidy Amount (Rs.)') c.subsidyAmount = Math.round(toNum(val));
    else if (col === 'Subsidy Redeem Date') { if (inst) inst.subsidyClaimed = Boolean(val.trim()) || c.stage === 'Subsidy Stage'; }
  }

  // ==================== EXACT 9 SECTIONS (A-I) COVERING ALL 66 CSV COLUMNS ====================
  const PROFILE_SECTIONS = [
    {
      id: 'consumer', code: 'A', tabLabel: 'Consumer Details', tabHi: 'उपभोक्ता विवरण',
      title: 'A. Basic Customer Details',
      keys: [
        'Serial Number', 'Application Submitted Date', 'Consumer Registration Number',
        'Application Number', 'Scheme (PM Surya Ghar/ Scheme 4/Scheme 5)',
        'Current Status of Application', 'Consumer Name', 'Mobile No. of Consumer',
        'Email of Consumer', 'Consumer Address', 'District Name', 'State Name', 'Consumer Number'
      ]
    },
    {
      id: 'vendor', code: 'B', tabLabel: 'Vendor & Agreement', tabHi: 'वेंडर व एग्रीमेंट',
      title: 'B. Vendor Details',
      keys: [
        'Vendor Selection Date By Consumer', 'Vendor Consent Date',
        'Vendor Consumer Agreement Uploaded (Yes/No)', 'Vendor Consumer Agreement Uploading Date'
      ]
    },
    {
      id: 'electricity', code: 'C', tabLabel: 'Electricity Details', tabHi: 'बिजली कनेक्शन',
      title: 'C. Electricity Connection Details',
      keys: [
        'Connection Category Name (RWA/Domestic)', 'Sanction Load (kWp)', 'Proposed PV Capacity (kWp)',
        'Discom Name', 'Circle Name', 'Division Name', 'Sub Division Name',
        'Has Existing Capacity (Y/N)', 'Existing Capacity (kWp)'
      ]
    },
    {
      id: 'loan', code: 'D', tabLabel: 'Bank Loan', tabHi: 'बैंक लोन',
      title: 'D. Bank Loan Details',
      keys: [
        'Loan Taken (Yes/No)', 'Loan Application Date', 'Loan Applied at Bank', 'Bank Branch Address',
        'Loan Status : Pending/ Sanctioned/Rejected', 'Loan Sanctioned date', 'Loan rejection Date',
        'Loan Disbursed Date (First Tranche)', 'Loan Disbursed Amount (First Tranche)', 'Loan First Tranche Disbursal UTR',
        'Loan Disbursed Date (Second Tranche)', 'Loan Disbursed Amount (Second Tranche)', 'Loan Second Tranche Disbursal UTR'
      ]
    },
    {
      id: 'feasibility', code: 'E', tabLabel: 'Feasibility', tabHi: 'फ़िज़िबिलिटी',
      title: 'E. Feasibility Details',
      keys: [
        'Feasibility Applied (kW)', 'Feasibility Approved Date',
        'Feasibility Returned Date', 'Feasibility Return (Remarks)'
      ]
    },
    {
      id: 'installation', code: 'F', tabLabel: 'Solar Installation', tabHi: 'सोलर इंस्टॉलेशन',
      title: 'F. Solar Installation Details',
      keys: [
        'Solar Plant Installation Date', 'Installed PV Module Capacity (kWp)', 'PV Module Make',
        'Module Capacity (WP)', 'Module Quantity', 'PV Module Serial No',
        'Inverter Capacity (kW)', 'Inverter Make', 'Inverter Quantity'
      ]
    },
    {
      id: 'inspection', code: 'G', tabLabel: 'Inspection', tabHi: 'इंस्पेक्शन',
      title: 'G. Inspection Details',
      keys: [
        'Inspection Status (Approved/Return)', 'Inspection Date',
        'Inspection Return Date', 'Inspection Return Comment'
      ]
    },
    {
      id: 'subsidy', code: 'H', tabLabel: 'Subsidy', tabHi: 'सब्सिडी',
      title: 'H. Subsidy Details',
      keys: [
        'Subsidy Redeem Date', 'Subsidy Amount (Rs.)', 'Subsidy Return Date',
        'Subsidy Return To (Installation / Inspection)', 'Subsidy Return Comment',
        'Subsidy Verified Date', 'Subsidy Disbursed Date'
      ]
    },
    {
      id: 'remarks', code: 'I', tabLabel: 'Remarks & History', tabHi: 'टिप्पणी व इतिहास',
      title: 'I. Remarks and Additional Details',
      keys: ['Last Comment', 'Last Comment Date', 'No. of House (RWA)']
    }
  ];

  const PROFILE_DROPDOWNS = {
    'Current Status of Application': ['Upload Agreement', 'Feasibility Pending', 'Feasibility Approved', 'Installation', 'Inspection Pending', 'Subsidy Request', 'Subsidy Verified', 'Subsidy Disbursed', 'Completed', 'Returned'],
    'Vendor Consumer Agreement Uploaded (Yes/No)': ['Yes', 'No'],
    'Has Existing Capacity (Y/N)': ['Yes', 'No', 'Y', 'N'],
    'Loan Taken (Yes/No)': ['Yes', 'No'],
    'Loan Status : Pending/ Sanctioned/Rejected': ['Pending', 'Sanctioned', 'Rejected', 'Partial Disburse', 'Disbursed'],
    'Inspection Status (Approved/Return)': ['Pending', 'Approved', 'Return'],
    'Subsidy Return To (Installation / Inspection)': ['Installation', 'Inspection']
  };

  function getActiveEditorLabel() {
    const u = window.__AE_CLOUD ? window.__AE_CLOUD.getStatus().user : null;
    if (u && u.email) return u.email;
    return `${state.business.proprietor || 'Admin'} (${state.role || 'ADMIN'})`;
  }

  function recordAuditEntry(c, field, oldVal, newVal) {
    if (!c) return;
    const f = String(oldVal ?? '').trim();
    const tVal = String(newVal ?? '').trim();
    if (f === tVal) return;
    if (!Array.isArray(c.history)) c.history = [];
    const user = getActiveEditorLabel();
    const at = new Date().toISOString();
    c.history.unshift({ at, user, field, from: f.slice(0, 140), to: tVal.slice(0, 140) });
    if (c.history.length > 25) c.history.length = 25;
    c.updatedAt = at;
    c.updatedBy = user;
    if (!Array.isArray(c.manualFields)) c.manualFields = [];
    if (!c.manualFields.includes(field)) c.manualFields.push(field);
  }

  function deriveCustomerStatuses(c) {
    const p = (c && c.portal) || {};
    const appStatus = (p['Current Status of Application'] || c.portalStatus || c.stage || 'Pending').trim();

    // Strict Installation Status (never mark Installed without actual date!)
    let installStatus = 'Pending';
    if ((p['Solar Plant Installation Date'] || '').trim()) installStatus = 'Completed';
    else if ((p['Feasibility Returned Date'] || '').trim()) installStatus = 'Returned';

    // Strict Inspection Status (actual CSV value or Pending)
    const rawInsp = (p['Inspection Status (Approved/Return)'] || c.inspectionStatus || '').trim();
    let inspectionStatus = 'Pending';
    if (/approved/i.test(rawInsp)) inspectionStatus = 'Approved';
    else if (/return/i.test(rawInsp)) inspectionStatus = 'Returned';
    else if (rawInsp) inspectionStatus = rawInsp;

    // Strict Subsidy Status (never mark Verified/Disbursed without actual date!)
    let subsidyStatus = 'Pending';
    if ((p['Subsidy Disbursed Date'] || '').trim()) subsidyStatus = 'Disbursed';
    else if ((p['Subsidy Verified Date'] || '').trim()) subsidyStatus = 'Verified';
    else if ((p['Subsidy Return Date'] || '').trim()) subsidyStatus = 'Returned';
    else if ((p['Subsidy Redeem Date'] || '').trim()) subsidyStatus = 'Redeemed';
    else if (/subsidy/i.test(appStatus)) subsidyStatus = 'Requested';

    // Strict Loan Status
    const rawLoan = (p['Loan Status : Pending/ Sanctioned/Rejected'] || c.loanStatus || '').trim();
    const loanTaken = (p['Loan Taken (Yes/No)'] || c.loanTaken || '').trim();
    const loanStatus = rawLoan || (/^yes$/i.test(loanTaken) ? 'Pending' : 'No Loan');

    return { appStatus, installStatus, inspectionStatus, subsidyStatus, loanStatus };
  }

  function statusBadgeClass(st) {
    const s = String(st || '').toLowerCase();
    if (['completed', 'approved', 'disbursed', 'verified'].some(k => s.includes(k))) return 'badge-green';
    if (['return', 'reject'].some(k => s.includes(k))) return 'badge-red';
    if (['partial', 'requested', 'redeemed', 'subsidy'].some(k => s.includes(k))) return 'badge-blue';
    if (['pending', 'agreement', 'sanction'].some(k => s.includes(k))) return 'badge-amber';
    return 'badge-gray';
  }

  function renderProfileField(col, val, isEdit, isImmutable, allCols) {
    const idx = allCols.indexOf(col);
    const numTag = idx >= 0 ? `<span class="col-num">#${idx + 1}</span> ` : '';
    const isLong = /Address|Serial No|Module Make|Comment|Remarks|Discom|Scheme/i.test(col) || String(val || '').length > 52;
    const isMasked = !isEdit && ((col === 'Mobile No. of Consumer' && /\*/.test(val)) || (col === 'Email of Consumer' && /\*/.test(val)));
    if (!isEdit || isImmutable) {
      const lockBadge = isImmutable && isEdit ? ` <span class="badge badge-gray" style="font-size:9px;padding:1px 5px;">Locked ID</span>` : '';
      return `<div class="pf-field${isLong ? ' wide' : ''}${isMasked ? ' pf-masked' : ''}">
        <div class="pf-lbl">${numTag}${window.esc(col)}${lockBadge}</div>
        <div class="pf-val${val ? '' : ' empty'}">${val ? window.esc(val) : '—'}${isMasked ? ' <span class="badge badge-amber" style="font-size:9.5px;margin-left:4px;">Masked</span>' : ''}</div>
      </div>`;
    }
    const dropdownOpts = PROFILE_DROPDOWNS[col];
    if (dropdownOpts) {
      const opts = Array.from(new Set(['', ...dropdownOpts, val].filter((x, i, a) => a.indexOf(x) === i)));
      return `<div class="pf-field${isLong ? ' wide' : ''}">
        <label class="pf-lbl">${numTag}${window.esc(col)}</label>
        <select class="form-control pf-input" data-pfcol="${window.esc(col)}" onchange="window.__AE.updateProfileDraftField(${JSON.stringify(col).replace(/"/g, '&quot;')},this.value)">
          ${opts.map(o => `<option value="${window.esc(o)}" ${o === val ? 'selected' : ''}>${o || '— Select —'}</option>`).join('')}
        </select>
      </div>`;
    }
    const listAttr = getExcelColListId(col);
    const inputEl = /Address|Serial No|Comment|Remarks/i.test(col)
      ? `<textarea class="form-control pf-input" rows="2" data-pfcol="${window.esc(col)}" oninput="window.__AE.updateProfileDraftField(${JSON.stringify(col).replace(/"/g, '&quot;')},this.value)">${window.esc(val)}</textarea>`
      : `<input class="form-control pf-input" ${listAttr ? `list="${listAttr}"` : ''} data-pfcol="${window.esc(col)}" value="${window.esc(val)}" placeholder="Enter ${window.esc(col)}" oninput="window.__AE.updateProfileDraftField(${JSON.stringify(col).replace(/"/g, '&quot;')},this.value)"/>`;
    return `<div class="pf-field${isLong ? ' wide' : ''}">
      <label class="pf-lbl">${numTag}${window.esc(col)}</label>
      ${inputEl}
    </div>`;
  }

  function renderCustomerProfile(c) {
    const allCols = getPortalColumns();
    const p = profileEditMode && profileDraft ? profileDraft : (c.portal || {});
    const st = deriveCustomerStatuses(profileEditMode && profileDraft ? Object.assign({}, c, { portal: profileDraft }) : c);
    const subAmt = Number(p['Subsidy Amount (Rs.)'] || c.subsidyAmount) || 0;
    const t1Amt = Number(p['Loan Disbursed Amount (First Tranche)'] || c.disb1Amount) || 0;
    const t2Amt = Number(p['Loan Disbursed Amount (Second Tranche)'] || c.disb2Amount) || 0;
    const isHi = state.lang === 'hi';

    const tabs = [
      { id: 'overview', label: isHi ? 'ओवरव्यू' : 'Overview' },
      ...PROFILE_SECTIONS.map(s => ({ id: s.id, label: isHi ? s.tabHi : s.tabLabel }))
    ];

    const datalistsHtml = `
      <datalist id="excelBanksList">${(window.INDIAN_BANKS || []).map(b => `<option value="${window.esc(b.name)}"></option>`).join('')}</datalist>
      <datalist id="excelStatusList"><option value="Upload Agreement"></option><option value="Installation"></option><option value="Subsidy Request"></option><option value="Subsidy Disbursed"></option><option value="Completed"></option></datalist>
      <datalist id="excelLoanStatusList"><option value="Pending"></option><option value="Sanctioned"></option><option value="Partial Disburse"></option><option value="Disbursed"></option><option value="Rejected"></option></datalist>
      <datalist id="excelInspList"><option value="Approved"></option><option value="Return"></option><option value="Pending"></option></datalist>`;

    let tabContentHtml = '';
    if (profileActiveTab === 'overview') {
      tabContentHtml = `
        <div class="pf-overview-grid">
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('consumer')">
            <div class="psc-head">A. Basic Consumer</div>
            <div class="psc-main">${window.esc(p['Consumer Name'] || c.name)}</div>
            <div class="psc-sub">Mob: ${window.esc(p['Mobile No. of Consumer'] || '—')} · ${window.esc(p['District Name'] || '—')}</div>
            <div class="psc-sub">CA: <b>${window.esc(p['Consumer Number'] || '—')}</b></div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('vendor')">
            <div class="psc-head">B. Vendor &amp; Agreement</div>
            <div class="psc-main"><span class="badge ${/yes/i.test(p['Vendor Consumer Agreement Uploaded (Yes/No)'] || '') ? 'badge-green' : 'badge-amber'}">Agreement: ${window.esc(p['Vendor Consumer Agreement Uploaded (Yes/No)'] || 'Pending')}</span></div>
            <div class="psc-sub">Consent: ${window.esc(p['Vendor Consent Date'] || '—')}</div>
            <div class="psc-sub">Uploaded: ${window.esc(p['Vendor Consumer Agreement Uploading Date'] || '—')}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('electricity')">
            <div class="psc-head">C. Electricity Connection</div>
            <div class="psc-main">${window.esc(p['Proposed PV Capacity (kWp)'] || c.capacityKw)} kWp <span style="font-size:11px;color:var(--text-muted);">(${window.esc(p['Connection Category Name (RWA/Domestic)'] || 'Residential')})</span></div>
            <div class="psc-sub">Sanction Load: <b>${window.esc(p['Sanction Load (kWp)'] || '—')} kW</b></div>
            <div class="psc-sub">${window.esc(p['Division Name'] || '—')} / ${window.esc(p['Sub Division Name'] || '—')}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('loan')">
            <div class="psc-head">D. Bank Loan &amp; Disbursal</div>
            <div class="psc-main">${window.esc(p['Loan Applied at Bank'] || (t1Amt > 0 ? 'Bank (Blank in CSV)' : 'No Loan'))} <span class="badge ${statusBadgeClass(st.loanStatus)}">${window.esc(st.loanStatus)}</span></div>
            <div class="psc-sub">1st Tranche: <b style="color:#0b5d1e;">${t1Amt > 0 ? window.formatINR(t1Amt) : '—'}</b> ${window.esc(p['Loan Disbursed Date (First Tranche)'] || '')}</div>
            <div class="psc-sub">2nd Tranche: <b style="color:#1d4ed8;">${t2Amt > 0 ? window.formatINR(t2Amt) : '—'}</b> ${window.esc(p['Loan Disbursed Date (Second Tranche)'] || '')}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('feasibility')">
            <div class="psc-head">E. Feasibility</div>
            <div class="psc-main"><span class="badge ${p['Feasibility Returned Date'] ? 'badge-red' : (p['Feasibility Approved Date'] ? 'badge-green' : 'badge-amber')}">${p['Feasibility Returned Date'] ? 'Returned' : (p['Feasibility Approved Date'] ? 'Approved' : 'Pending')}</span></div>
            <div class="psc-sub">Applied: <b>${window.esc(p['Feasibility Applied (kW)'] || '—')} kW</b></div>
            <div class="psc-sub">Approved: ${window.esc(p['Feasibility Approved Date'] || '—')}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('installation')">
            <div class="psc-head">F. Solar Installation</div>
            <div class="psc-main"><span class="badge ${statusBadgeClass(st.installStatus)}">${window.esc(st.installStatus)}</span></div>
            <div class="psc-sub">Date: <b>${window.esc(p['Solar Plant Installation Date'] || 'Not Installed')}</b></div>
            <div class="psc-sub">Module: ${window.esc((p['PV Module Make'] || '—').slice(0, 32))}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('inspection')">
            <div class="psc-head">G. Inspection</div>
            <div class="psc-main"><span class="badge ${statusBadgeClass(st.inspectionStatus)}">${window.esc(st.inspectionStatus)}</span></div>
            <div class="psc-sub">Inspection Date: <b>${window.esc(p['Inspection Date'] || '—')}</b></div>
            <div class="psc-sub">Return Date: ${window.esc(p['Inspection Return Date'] || '—')}</div>
          </div>
          <div class="pf-sum-card" onclick="window.__AE.setProfileTab('subsidy')">
            <div class="psc-head">H. Subsidy Details</div>
            <div class="psc-main">${window.formatINR(subAmt)} <span class="badge ${statusBadgeClass(st.subsidyStatus)}">${window.esc(st.subsidyStatus)}</span></div>
            <div class="psc-sub">Redeem: ${window.esc(p['Subsidy Redeem Date'] || '—')}</div>
            <div class="psc-sub">Disbursed: ${window.esc(p['Subsidy Disbursed Date'] || '—')}</div>
          </div>
        </div>
        <div class="pf-meta-strip">
          <span><strong>Serial #:</strong> ${window.esc(p['Serial Number'] || c.sr)}</span>
          <span><strong>Last Modified:</strong> ${c.updatedAt ? new Date(c.updatedAt).toLocaleString('en-IN') : 'Original CSV Import'}</span>
          <span><strong>Modified By:</strong> ${window.esc(c.updatedBy || 'PM Surya Ghar CSV')}</span>
          <span><strong>Manual Edits Protected:</strong> ${(c.manualFields || []).length} field(s)</span>
          <button class="btn btn-xs btn-soft-green" onclick="window.__AE.startQuoteForCustomer('${c.id}')">+ Create Quotation</button>
        </div>`;
    } else if (profileActiveTab === 'remarks') {
      const sec = PROFILE_SECTIONS.find(s => s.id === 'remarks');
      const hist = Array.isArray(c.history) ? c.history : [];
      tabContentHtml = `
        <div class="pf-sec-card">
          <div class="pf-sec-head">${sec.title}</div>
          <div class="pf-fields-grid">
            ${sec.keys.map(k => renderProfileField(k, p[k] !== undefined ? p[k] : '', profileEditMode, false, allCols)).join('')}
          </div>
        </div>
        <div class="pf-sec-card" style="margin-top:14px;">
          <div class="pf-sec-head">Activity &amp; Modification History (${hist.length})</div>
          <div style="padding:12px;">
            ${hist.length === 0
              ? `<p style="margin:0;color:var(--text-muted);font-size:12.5px;">No manual edits recorded yet. Original CSV values are preserved intact. Every edit saved will be logged here with timestamp, user, old value and new value.</p>`
              : `<div class="table-wrap"><table class="data-table">
                  <thead><tr><th>Date &amp; Time</th><th>Modified By</th><th>Field</th><th>Previous Value</th><th>New Value</th></tr></thead>
                  <tbody>${hist.map(h => `<tr>
                    <td style="white-space:nowrap;font-size:11.5px;">${new Date(h.at).toLocaleString('en-IN')}</td>
                    <td style="font-size:11.5px;font-weight:700;">${window.esc(h.user || '')}</td>
                    <td style="font-size:11.5px;font-weight:700;color:var(--green-800);">${window.esc(h.field)}</td>
                    <td style="font-size:11.5px;color:#64748b;">${window.esc(h.from || '—')}</td>
                    <td style="font-size:11.5px;font-weight:700;color:#0f2417;">${window.esc(h.to || '—')}</td>
                  </tr>`).join('')}</tbody>
                </table></div>`}
          </div>
        </div>`;
    } else {
      const sec = PROFILE_SECTIONS.find(s => s.id === profileActiveTab) || PROFILE_SECTIONS[0];
      tabContentHtml = `
        <div class="pf-sec-card">
          <div class="pf-sec-head">${sec.title}${profileEditMode ? ' <span class="badge badge-amber" style="margin-left:8px;">Editing Mode</span>' : ''}</div>
          <div class="pf-fields-grid">
            ${sec.keys.map(k => renderProfileField(k, p[k] !== undefined ? p[k] : '', profileEditMode, k === 'Application Number' && Boolean(c.appNo), allCols)).join('')}
          </div>
        </div>`;
    }

    return `
      ${datalistsHtml}
      <div class="pf-header-card">
        <div class="pf-top-bar">
          <button class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" onclick="window.__AE.closeCustomerProfile()">← ${isHi ? 'कस्टमर लिस्ट' : 'Back'}</button>
          <div class="pf-top-actions">
            ${profileEditMode ? `
              <button class="btn btn-sm btn-outline" style="background:#fff;" onclick="window.__AE.cancelProfileEdit()">${isHi ? 'रद्द करें' : 'Cancel'}</button>
              <button class="btn btn-sm btn-primary" style="background:#84e22b;color:#052e16;border:none;" onclick="window.__AE.saveProfileEdit()">💾 ${isHi ? 'सेव करें' : 'Save'}</button>
            ` : `
              <button class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" onclick="window.__AE.printCustomerProfile('${c.id}')">🖨 ${isHi ? 'प्रिंट' : 'Print'}</button>
              <button class="btn btn-sm btn-primary" style="background:#ffffff;color:#0b5d1e;" onclick="window.__AE.enterProfileEdit()">✎ ${isHi ? 'एडिट करें' : 'Edit'}</button>
              <button class="btn btn-sm btn-outline" style="background:rgba(220,38,38,0.28);color:#fee2e2;border-color:rgba(252,165,165,0.65);" onclick="window.__AE.deleteCustomer('${c.id}')">🗑 ${isHi ? 'हटाएँ' : 'Delete'}</button>
            `}
          </div>
        </div>
        <div class="pf-hero-info">
          <div>
            <div class="pf-hero-name">${window.esc(p['Consumer Name'] || c.name)}</div>
            <div class="pf-hero-sub">
              <span><strong>App No.:</strong> ${window.esc(p['Application Number'] || c.appNo || '—')}</span>
              <span><strong>Mobile:</strong> ${window.esc(p['Mobile No. of Consumer'] || c.phone || '—')}</span>
              <span><strong>Consumer No.:</strong> ${window.esc(p['Consumer Number'] || c.consumerNo || '—')}</span>
            </div>
          </div>
          <div class="pf-hero-badges">
            <span class="pf-cap-pill">${window.esc(p['Proposed PV Capacity (kWp)'] || c.capacityKw)} kWp</span>
            <span class="badge ${statusBadgeClass(st.appStatus)}" style="font-size:12px;padding:5px 11px;">${window.esc(st.appStatus)}</span>
          </div>
        </div>
      </div>

      <div class="pf-tabs-bar" role="tablist">
        ${tabs.map(tb => `<button role="tab" class="pf-tab-btn${profileActiveTab === tb.id ? ' active' : ''}" onclick="window.__AE.setProfileTab('${tb.id}')">${tb.label}</button>`).join('')}
      </div>

      ${tabContentHtml}`;
  }

  function renderCustomer() {
    if (selectedProfileCustomerId) {
      const cust = state.customers.find(x => x.id === selectedProfileCustomerId);
      if (cust) return renderCustomerProfile(cust);
      selectedProfileCustomerId = null;
    }

    const m = computeMetrics();
    const allCols = getPortalColumns();
    const totalSubsidy = state.customers.reduce((s, c) => s + (Number(c.subsidyAmount) || 0), 0);
    const districts = Array.from(new Set(state.customers.map(c => ((c.portal && c.portal['District Name']) || c.district || '').trim()).filter(Boolean))).sort();
    const appStatuses = Array.from(new Set(state.customers.map(c => deriveCustomerStatuses(c).appStatus))).sort();

    const list = state.customers.filter(c => {
      const st = deriveCustomerStatuses(c);
      const p = c.portal || {};
      const dist = (p['District Name'] || c.district || '').trim();
      const q = customerSearch.trim().toLowerCase();
      const matchSearch = !q || [
        c.sr, c.name, c.phone, c.email, c.appNo, c.regNo, c.consumerNo, c.address,
        dist, c.state, c.bank, st.loanStatus, st.appStatus, st.inspectionStatus, st.subsidyStatus,
        c.disb1Utr, c.disb2Utr, c.moduleMake, c.moduleSerial, c.inverterMake, ...Object.values(p)
      ].some(v => String(v || '').toLowerCase().includes(q));
      if (!matchSearch) return false;
      if (customerDistFilter !== 'ALL' && dist !== customerDistFilter) return false;
      if (customerAppStatusFilter !== 'ALL' && st.appStatus !== customerAppStatusFilter) return false;
      if (customerLoanFilter !== 'ALL' && st.loanStatus !== customerLoanFilter) return false;
      if (customerInspFilter !== 'ALL' && st.inspectionStatus !== customerInspFilter) return false;
      if (customerSubFilter !== 'ALL' && st.subsidyStatus !== customerSubFilter) return false;
      if (customerFilter === 'INSTALLATION') return st.appStatus === 'Installation';
      if (customerFilter === 'SUBSIDY') return /subsidy/i.test(st.appStatus);
      if (customerFilter === 'AGREEMENT') return /agreement/i.test(st.appStatus);
      if (customerFilter === 'DISBURSED') return (Number(c.disb1Amount) || 0) > 0 || (Number(c.disb2Amount) || 0) > 0;
      if (customerFilter === 'INSTALLED') return st.installStatus === 'Completed';
      return true;
    });

    const cntDone = state.customers.filter(c => deriveCustomerStatuses(c).installStatus === 'Completed').length;
    const cntInspOk = state.customers.filter(c => deriveCustomerStatuses(c).inspectionStatus === 'Approved').length;
    const cntSubReq = state.customers.filter(c => deriveCustomerStatuses(c).subsidyStatus !== 'Pending').length;
    const hasFilters = customerSearch || customerDistFilter !== 'ALL' || customerAppStatusFilter !== 'ALL' || customerLoanFilter !== 'ALL' || customerInspFilter !== 'ALL' || customerSubFilter !== 'ALL' || customerFilter !== 'ALL';

    const groupRanges = { ALL: [0, allCols.length], G1: [0, 13], G2: [13, 26], G3: [26, 39], G4: [39, 52], G5: [52, allCols.length] };
    const [gStart, gEnd] = groupRanges[customerColGroup] || [0, allCols.length];
    const scrollCols = allCols.slice(gStart, gEnd).filter(col => col !== 'Serial Number' && col !== 'Consumer Name');

    const datalistsHtml = `
      <datalist id="excelBanksList">${(window.INDIAN_BANKS || []).map(b => `<option value="${window.esc(b.name)}"></option>`).join('')}</datalist>
      <datalist id="excelStatusList"><option value="Upload Agreement"></option><option value="Installation"></option><option value="Subsidy Request"></option><option value="Subsidy Disbursed"></option><option value="Completed"></option></datalist>
      <datalist id="excelLoanStatusList"><option value="Pending"></option><option value="Sanctioned"></option><option value="Partial Disburse"></option><option value="Disbursed"></option><option value="Rejected"></option></datalist>
      <datalist id="excelInspList"><option value="Approved"></option><option value="Return"></option><option value="Pending"></option></datalist>
      <datalist id="excelYesNoList"><option value="Yes"></option><option value="No"></option></datalist>
      <datalist id="excelYNList"><option value="Y"></option><option value="N"></option></datalist>`;

    return `
      ${renderTopbar(t('customer.title'), 'customer', `
        <button class="btn btn-sm btn-soft-green" onclick="window.__AE.navigate('excel')">⬆ ${state.lang === 'hi' ? 'CSV इम्पोर्ट' : 'Import CSV'}</button>
        <button class="btn btn-sm btn-soft-green" onclick="window.__AE.addBlankExcelRow()">+ ${state.lang === 'hi' ? 'नई रो जोड़ें' : 'Add Row'}</button>
        <button class="btn btn-sm btn-outline" onclick="window.__AE.exportCustomersCsv()">⬇ ${state.lang === 'hi' ? '66-कॉलम CSV' : 'Export 66-Col CSV'}</button>
      `)}
      ${datalistsHtml}

      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.customer}</div><div class="kpi-body"><div class="kpi-label">${state.lang === 'hi' ? 'कुल ग्राहक × कॉलम' : 'Customers × CSV Cols'}</div><div class="kpi-value" id="cx_kpi_rows">${m.totalCustomers} × ${allCols.length}</div><div class="kpi-sub green">PM Surya Ghar Verified</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile amber">${NAV_ICONS.advance}</div><div class="kpi-body"><div class="kpi-label">${state.lang === 'hi' ? 'बैंक डिस्बर्सल (T1+T2)' : 'Bank Disbursed (T1+T2)'}</div><div class="kpi-value" style="font-size:17px;" id="cx_kpi_rec">${window.formatINR(m.totalReceived)}</div><div class="kpi-sub amber">${cntDone} Installed · ${cntInspOk} Inspected</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.quotation}</div><div class="kpi-body"><div class="kpi-label">${state.lang === 'hi' ? 'कुल सब्सिडी राशि' : 'Total Subsidy Amount'}</div><div class="kpi-value" style="font-size:17px;" id="cx_kpi_sub">${window.formatINR(totalSubsidy)}</div><div class="kpi-sub blue">${cntSubReq} Requested / Active</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile purple">${NAV_ICONS.installation}</div><div class="kpi-body"><div class="kpi-label">${state.lang === 'hi' ? 'इंस्टॉल / सेव स्थिति' : 'Installed / Save Status'}</div><div class="kpi-value" style="font-size:17px;">${cntDone} / ${m.totalCustomers}</div><div class="kpi-sub green" id="cx_save_status">${customerLastSaved ? '✓ Saved ' + customerLastSaved : '✓ Auto-Save ON'}</div></div></div>
      </section>

      <div class="section-toolbar" style="flex-direction:column;align-items:stretch;gap:9px;">
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <div class="search-box">
            <span class="search-ic">🔍</span>
            <input class="cx-search-input" type="text" placeholder="${state.lang === 'hi' ? 'Application No, नाम, मोबाइल, Consumer No, जिला, बैंक, UTR खोजें...' : 'Search App No., Name, Mobile, Consumer No., District, Bank, UTR...'}" value="${window.esc(customerSearch)}" oninput="window.__AE.setCustomerSearch(this.value)"/>
          </div>
          <div class="pill-tabs">
            <button class="pill-tab ${customerViewMode === 'LIST' ? 'active' : ''}" onclick="window.__AE.setCustomerViewMode('LIST')">📋 Customer List (${list.length})</button>
            <button class="pill-tab ${customerViewMode === 'SHEET' ? 'active' : ''}" onclick="window.__AE.setCustomerViewMode('SHEET')">📊 66-Col Excel Sheet</button>
          </div>
        </div>
        <div class="cx-filter-bar">
          <select class="form-control cx-filter-sel" onchange="window.__AE.setCustomerFilterField('dist',this.value)" title="Filter by District">
            <option value="ALL">All Districts</option>
            ${districts.map(d => `<option value="${window.esc(d)}" ${customerDistFilter === d ? 'selected' : ''}>${window.esc(d)}</option>`).join('')}
          </select>
          <select class="form-control cx-filter-sel" onchange="window.__AE.setCustomerFilterField('appStatus',this.value)" title="Filter by Application Status">
            <option value="ALL">All App Statuses</option>
            ${appStatuses.map(s => `<option value="${window.esc(s)}" ${customerAppStatusFilter === s ? 'selected' : ''}>${window.esc(s)}</option>`).join('')}
          </select>
          <select class="form-control cx-filter-sel" onchange="window.__AE.setCustomerFilterField('loan',this.value)" title="Filter by Loan Status">
            <option value="ALL">All Loan Statuses</option>
            ${['No Loan', 'Pending', 'Sanctioned', 'Partial Disburse', 'Disbursed', 'Rejected'].map(s => `<option value="${s}" ${customerLoanFilter === s ? 'selected' : ''}>Loan: ${s}</option>`).join('')}
          </select>
          <select class="form-control cx-filter-sel" onchange="window.__AE.setCustomerFilterField('insp',this.value)" title="Filter by Inspection Status">
            <option value="ALL">All Inspection</option>
            ${['Pending', 'Approved', 'Returned'].map(s => `<option value="${s}" ${customerInspFilter === s ? 'selected' : ''}>Insp: ${s}</option>`).join('')}
          </select>
          <select class="form-control cx-filter-sel" onchange="window.__AE.setCustomerFilterField('sub',this.value)" title="Filter by Subsidy Status">
            <option value="ALL">All Subsidy</option>
            ${['Pending', 'Requested', 'Redeemed', 'Verified', 'Disbursed', 'Returned'].map(s => `<option value="${s}" ${customerSubFilter === s ? 'selected' : ''}>Sub: ${s}</option>`).join('')}
          </select>
          ${hasFilters ? `<button class="btn btn-xs btn-outline" onclick="window.__AE.clearCustomerFilters()">↺ Clear Filters</button>` : ''}
        </div>
        ${customerViewMode === 'SHEET' ? `
        <div class="pill-tabs">
          ${[['ALL', 'All 66 Cols'], ['G1', '1–13: Consumer'], ['G2', '14–26: DISCOM'], ['G3', '27–39: Bank & Loan'], ['G4', '40–52: Plant/DCR'], ['G5', '53–66: Subsidy']]
            .map(([k, lbl]) => `<button class="pill-tab ${customerColGroup === k ? 'active' : ''}" onclick="window.__AE.setCustomerColGroup('${k}')">${lbl}</button>`).join('')}
        </div>` : ''}
      </div>

      ${customerViewMode === 'LIST' ? `
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table cx-profile-list-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Customer Name</th>
                <th>Application Number</th>
                <th>Mobile Number</th>
                <th>Consumer Number</th>
                <th>District</th>
                <th>Proposed Capacity</th>
                <th>Installation Status</th>
                <th>Inspection Status</th>
                <th>Subsidy Status</th>
                <th>${t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(c => {
                const p = c.portal || {};
                const st = deriveCustomerStatuses(c);
                const mob = p['Mobile No. of Consumer'] || c.phone || '';
                const maskedMob = /\*/.test(mob);
                return `<tr>
                  <td><strong>${window.esc(p['Serial Number'] || c.sr)}</strong></td>
                  <td style="min-width:170px;">
                    <button type="button" class="cx-name-link" onclick="window.__AE.openCustomerProfile('${c.id}')">${window.esc(p['Consumer Name'] || c.name)}</button>
                    <div style="font-size:10.5px;color:var(--text-muted);">${window.esc(st.appStatus)}${p['Loan Applied at Bank'] ? ' · 🏦 ' + window.esc(p['Loan Applied at Bank']) : ''}</div>
                  </td>
                  <td style="font-weight:700;color:var(--green-800);white-space:nowrap;">${window.esc(p['Application Number'] || c.appNo || '—')}</td>
                  <td style="white-space:nowrap;">
                    <span class="${maskedMob ? 'badge badge-amber' : ''}">${window.esc(mob || '—')}</span>
                  </td>
                  <td style="white-space:nowrap;font-family:ui-monospace,monospace;font-size:11.5px;">${window.esc(p['Consumer Number'] || c.consumerNo || '—')}</td>
                  <td>${window.esc(p['District Name'] || c.district || '—')}</td>
                  <td style="white-space:nowrap;"><span class="badge badge-green">${window.esc(p['Proposed PV Capacity (kWp)'] || c.capacityKw)} kWp</span></td>
                  <td style="white-space:nowrap;">
                    <span class="badge ${statusBadgeClass(st.installStatus)}">${window.esc(st.installStatus)}</span>
                    ${p['Solar Plant Installation Date'] ? `<div style="font-size:10px;color:var(--text-muted);margin-top:2px;">${window.esc(p['Solar Plant Installation Date'])}</div>` : ''}
                  </td>
                  <td style="white-space:nowrap;">
                    <span class="badge ${statusBadgeClass(st.inspectionStatus)}">${window.esc(st.inspectionStatus)}</span>
                    ${p['Inspection Date'] ? `<div style="font-size:10px;color:var(--text-muted);margin-top:2px;">${window.esc(p['Inspection Date'])}</div>` : ''}
                  </td>
                  <td style="white-space:nowrap;">
                    <span class="badge ${statusBadgeClass(st.subsidyStatus)}">${window.esc(st.subsidyStatus)}</span>
                    <div style="font-size:10.5px;font-weight:700;color:#1d4ed8;margin-top:2px;">${window.formatINR(Number(p['Subsidy Amount (Rs.)'] || c.subsidyAmount) || 0)}</div>
                  </td>
                  <td style="white-space:nowrap;">
                    <div style="display:flex;gap:4px;">
                      <button class="btn btn-xs btn-primary" onclick="window.__AE.openCustomerProfile('${c.id}')">Profile</button>
                      <button class="btn btn-xs btn-soft-blue" onclick="window.__AE.openCustomerProfile('${c.id}', true)">Edit</button>
                      <button class="btn btn-xs btn-outline" onclick="window.__AE.printCustomerProfile('${c.id}')" title="Print Profile">🖨</button>
                      <button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteCustomer('${c.id}')" title="Delete Customer">🗑</button>
                    </div>
                  </td>
                </tr>`;
              }).join('')}
              ${list.length === 0 ? `<tr><td colspan="11" style="text-align:center;padding:24px;color:var(--text-muted);">No matching customers found. Click <b>Clear Filters</b> to show all ${state.customers.length} records.</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>` : `
      <div class="excel-sheet-hint">
        <span>← → ${state.lang === 'hi' ? 'सभी 66 कॉलम देखने के लिए दाएँ-बाएँ स्क्रॉल करें · किसी भी सेल पर क्लिक करके एडिट करें (ऑटो-सेव व ऑडिट लॉग सहित)' : 'Scroll horizontally for all 66 columns · Click any cell to edit inline (auto-saves with audit history!)'}</span>
        <span><strong>${list.length}</strong> rows · <strong>${scrollCols.length + 2}</strong> cols</span>
      </div>
      <div class="table-card excel-sheet-card">
        <div class="excel-sheet-scroll">
          <table class="excel-sheet-table">
            <thead>
              <tr>
                <th class="sticky-col sticky-act">Row</th>
                <th class="sticky-col sticky-sr"><span class="col-num">#1</span>Serial Number</th>
                <th class="sticky-col sticky-name"><span class="col-num">#7</span>Consumer Name</th>
                ${scrollCols.map(col => {
                  const colNum = allCols.indexOf(col) + 1;
                  const w = getExcelColWidth(col);
                  return `<th style="min-width:${w}px;width:${w}px;" title="#${colNum} ${window.esc(col)}"><span class="col-num">#${colNum}</span>${window.esc(col)}</th>`;
                }).join('')}
              </tr>
            </thead>
            <tbody>
              ${list.map(c => {
                const p = c.portal || {};
                const srVal = p['Serial Number'] !== undefined ? p['Serial Number'] : String(c.sr || '');
                const nameVal = p['Consumer Name'] !== undefined ? p['Consumer Name'] : (c.name || '');
                return `<tr data-cid="${window.esc(c.id)}">
                  <td class="sticky-col sticky-act">
                    <div class="row-act-box">
                      <button type="button" class="btn-row-ic green" title="Open 10-Tab Profile" onclick="window.__AE.openCustomerProfile('${c.id}')">👤</button>
                      <button type="button" class="btn-row-ic red" title="Delete Row" onclick="window.__AE.deleteCustomer('${c.id}')">×</button>
                    </div>
                  </td>
                  <td class="sticky-col sticky-sr">
                    <input class="xl-in xl-sr" value="${window.esc(srVal)}" onchange="window.__AE.updateExcelCell('${c.id}','Serial Number',this.value,this)"/>
                  </td>
                  <td class="sticky-col sticky-name">
                    <input class="xl-in xl-bold" value="${window.esc(nameVal)}" onchange="window.__AE.updateExcelCell('${c.id}','Consumer Name',this.value,this)"/>
                  </td>
                  ${scrollCols.map(col => {
                    const val = p[col] !== undefined ? p[col] : '';
                    const isMasked = (col === 'Mobile No. of Consumer' && /\*/.test(val)) || (col === 'Email of Consumer' && /\*/.test(val));
                    const isBlankBank = col === 'Loan Applied at Bank' && !val && ((Number(c.disb1Amount) || 0) > 0 || (Number(c.disb2Amount) || 0) > 0);
                    const isLockedApp = col === 'Application Number' && Boolean(c.appNo);
                    const listAttr = getExcelColListId(col);
                    return `<td class="${isMasked || isBlankBank ? 'xl-warn-cell' : ''}">
                      <input class="xl-in" ${isLockedApp ? 'readonly title="Original Application Number is locked for data safety"' : ''} ${listAttr ? `list="${listAttr}"` : ''} value="${window.esc(val)}" placeholder="${isBlankBank ? 'Enter bank...' : ''}" onchange="window.__AE.updateExcelCell('${c.id}',${JSON.stringify(col).replace(/"/g, '&quot;')},this.value,this)"/>
                    </td>`;
                  }).join('')}
                </tr>`;
              }).join('')}
              ${list.length === 0 ? `<tr><td colspan="${scrollCols.length + 3}" style="text-align:center;padding:24px;color:var(--text-muted);">No matching consumer rows.</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>`}`;
  }

  function viewCustomerDetail(id) {
    currentTab = 'customer';
    selectedProfileCustomerId = id;
    profileActiveTab = 'overview';
    profileEditMode = false;
    profileDraft = null;
    closeModal();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function printCustomerProfile(id) {
    const c = state.customers.find(x => x.id === id);
    if (!c) return;
    const p = c.portal || {};
    const st = deriveCustomerStatuses(c);
    const html = `
      <div class="a4-paper pf-print-sheet">
        <div class="pf-print-head">
          <div>
            <h2 style="margin:0;color:#0b5d1e;">${window.esc(state.business.name)} — Customer Profile</h2>
            <div style="font-size:11px;color:#475569;">${window.esc(state.business.address)} · Mob: ${window.esc(state.business.phone)} · GSTIN: ${window.esc(state.business.gstin)}</div>
          </div>
          <div style="text-align:right;font-size:11px;">
            <strong>${window.esc(p['Application Number'] || c.appNo || '')}</strong><br>
            Printed: ${new Date().toLocaleDateString('en-IN')}<br>
            Status: <b>${window.esc(st.appStatus)}</b>
          </div>
        </div>
        ${PROFILE_SECTIONS.map(sec => `
          <div style="margin-top:8px;border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;page-break-inside:avoid;">
            <div style="background:#eef7f1;color:#0b5d1e;font-weight:800;font-size:11px;padding:4px 8px;border-bottom:1px solid #cbd5e1;">${sec.title}</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px 8px;font-size:10px;">
              ${sec.keys.map(k => `<div style="border-bottom:1px dotted #e2e8f0;padding-bottom:2px;">
                <span style="color:#64748b;display:block;font-size:8.5px;">${window.esc(k)}</span>
                <strong style="color:#0f172a;word-break:break-word;">${window.esc(p[k] || '—')}</strong>
              </div>`).join('')}
            </div>
          </div>`).join('')}
      </div>`;
    openModal(
      `Print Customer Profile — ${c.name}`,
      html,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">Close</button>
       <button class="btn btn-primary" onclick="window.print()">🖨 Print A4 Profile</button>`,
      'wide'
    );
  }

  // ==================== HELPER: NORMALIZE QUOTATION TO 4 ROWS ====================
  function ensureFourRowItems(q) {
    if (q && Array.isArray(q.items) && q.items.length === 4) {
      return q.items.map((it, idx) => Object.assign({
        sr: idx + 1, unit: 'PCS', gstPct: idx === 3 ? 18 : 5, qty: 1,
        dcrPrefix: idx === 0 ? '' : 'Serial No. / DCR: ', dcrCode: ''
      }, it));
    }
    const kw = Number(q?.capacityKw) || 2;
    const sysType = q?.systemType || 'ON-GRID';
    const pwatt = Number(q?.panelWatt) || 545;
    const pqty = Number(q?.panelQty) || Math.max(1, Math.ceil((kw * 1000) / pwatt));
    const base = window.buildDefaultQuoteItems(kw, sysType, pwatt, pqty);
    // If legacy quotation has a total, scale rows proportionally to match exact total
    const legacyTotal = Number(q?.total) || 0;
    const baseSum = base.reduce((s, r) => s + Number(r.total || 0), 0);
    if (legacyTotal > 0 && baseSum > 0) {
      let running = 0;
      base.forEach((r, i) => {
        if (i < base.length - 1) {
          r.total = Math.round((r.total / baseSum) * legacyTotal);
          running += r.total;
        } else {
          r.total = Math.max(0, legacyTotal - running);
        }
      });
    }
    return base;
  }

  function renderFourRowStaticTable(items, discount = 0) {
    let sumTaxable = 0, sumGst = 0, sumTotal = 0;
    const rowsHtml = items.map((it, idx) => {
      const c = window.calcQuoteItemReverseGst(it);
      sumTaxable += c.taxableTotal;
      sumGst += c.gstAmount;
      sumTotal += c.total;
      const dcrText = (it.dcrCode || '').trim();
      return `<tr>
        <td class="ctr"><strong>${idx + 1}</strong></td>
        <td>
          <div class="q4-title">${window.esc(it.title)}</div>
          ${it.spec ? `<div class="q4-spec">${window.esc(it.spec)}</div>` : ''}
          ${dcrText ? `<div class="q4-dcr">${window.esc(it.dcrPrefix || '')}${window.esc(dcrText)}</div>` : ''}
        </td>
        <td>${window.esc(it.make || '—')}</td>
        <td class="ctr" style="font-family:ui-monospace,monospace;font-weight:700;">${window.esc(it.hsn || '—')}</td>
        <td class="ctr"><strong>${c.qty} ${window.esc(it.unit || 'PCS')}</strong></td>
        <td class="num">${c.rateExGst.toLocaleString('en-IN')}</td>
        <td class="ctr">${c.gstPct}%</td>
        <td class="num q4-total-val">${c.total.toLocaleString('en-IN')}</td>
      </tr>`;
    }).join('');
    const disc = Math.max(0, Math.round(Number(discount) || 0));
    const grand = Math.max(0, sumTotal - disc);
    const halfGst = Math.round(sumGst / 2);

    return `
      <div class="q4-wrap">
        <table class="q4-table">
          <thead>
            <tr>
              <th class="ctr" style="width:36px;">#</th>
              <th>Item Description &amp; Technical Specification</th>
              <th style="width:128px;">Make / Brand</th>
              <th class="ctr" style="width:86px;">HSN/SAC</th>
              <th class="ctr" style="width:68px;">Qty</th>
              <th class="num" style="width:86px;">Rate (₹)</th>
              <th class="ctr" style="width:54px;">GST%</th>
              <th class="num" style="width:98px;">Total (₹)</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
          <tfoot>
            <tr>
              <td colspan="5" style="font-weight:700;font-size:11px;color:#374151;">
                Taxable Value: ${window.formatINR(sumTaxable)} &nbsp;|&nbsp; CGST: ${window.formatINR(halfGst)} &nbsp;|&nbsp; SGST: ${window.formatINR(sumGst - halfGst)} &nbsp;|&nbsp; Total GST: ${window.formatINR(sumGst)}
                ${disc > 0 ? ` &nbsp;|&nbsp; Discount: − ${window.formatINR(disc)}` : ''}
              </td>
              <td colspan="2" class="num" style="font-size:12px;">Grand Total (Incl. GST)</td>
              <td class="num" style="font-size:14px;color:#0b5d1e;">${window.formatINR(grand)}</td>
            </tr>
          </tfoot>
        </table>
      </div>`;
  }

  // ==================== VIEW 3: QUOTATION GENERATOR (EXACT 4-ROW REFERENCE FORMAT) ====================
  function getConsumerBankLabel(c) {
    if (!c) return '';
    const cp = state.payments.filter(p => p.customerId === c.id && p.bankName && !/update bank/i.test(p.bankName));
    const bank = (c.bank || '').trim() || (cp.length ? cp[cp.length - 1].bankName : '');
    return bank;
  }

  function renderMasterExcelConsumerTable(ctx) {
    const list = state.customers.filter(c => {
      const q = masterSearch.trim().toLowerCase();
      const pVals = c.portal ? Object.values(c.portal) : [];
      const matchQ = !q || [
        c.sr, c.name, c.phone, c.appNo, c.consumerNo, c.district, c.bank,
        c.systemType, c.portalStatus, c.loanStatus, c.disb1Utr, c.disb2Utr,
        c.moduleMake, c.moduleSerial, c.inverterMake, ...pVals
      ].some(v => String(v || '').toLowerCase().includes(q));
      if (!matchQ) return false;
      if (masterFilter === 'DISBURSED') return (Number(c.disb1Amount) || 0) > 0 || (Number(c.disb2Amount) || 0) > 0 || getCustomerReceived(c.id) > 0;
      if (masterFilter === 'INSTALLED') return Boolean(c.installDate || c.moduleSerial);
      if (masterFilter === 'SUBSIDY') return /subsidy/i.test(c.portalStatus || '') || c.stage === 'Subsidy Stage';
      if (masterFilter === 'AGREEMENT') return /agreement/i.test(c.portalStatus || '') || c.stage === 'Agreement';
      return true;
    });
    const cntDisb = state.customers.filter(c => (Number(c.disb1Amount) || 0) > 0 || (Number(c.disb2Amount) || 0) > 0 || getCustomerReceived(c.id) > 0).length;
    const cntInst = state.customers.filter(c => Boolean(c.installDate || c.moduleSerial)).length;
    const cntSub = state.customers.filter(c => /subsidy/i.test(c.portalStatus || '') || c.stage === 'Subsidy Stage').length;
    const cntAgr = state.customers.filter(c => /agreement/i.test(c.portalStatus || '') || c.stage === 'Agreement').length;
    const totSub = list.reduce((s, c) => s + (Number(c.subsidyAmount) || 0), 0);
    const totT1 = list.reduce((s, c) => s + (Number(c.disb1Amount) || 0), 0);
    const totT2 = list.reduce((s, c) => s + (Number(c.disb2Amount) || 0), 0);

    return `
      <div class="card" style="margin-top:16px;">
        <div class="card-head-green">
          <h3>📊 ${state.lang === 'hi'
            ? `मास्टर कंज्यूमर लिस्ट (Excel के अनुसार — ${list.length}/${state.customers.length} ग्राहक)`
            : `Master Consumer List (As per Uploaded Excel — ${list.length}/${state.customers.length} Consumers)`}</h3>
          <button type="button" class="view-all-link" onclick="window.__AE.exportCustomersCsv()">⬇ Export 66-Col CSV</button>
        </div>
        <div class="card-body" style="padding-bottom:8px;">
          <div class="alert-banner info" style="margin-bottom:10px;padding:8px 12px;font-size:11.5px;">
            <div>
              ℹ ${state.lang === 'hi'
                ? `<strong>सिस्टम टाइप नोट:</strong> अपलोड किए गए PM Surya Ghar Excel/CSV में ऑन-ग्रिड / ऑफ-ग्रिड का अलग कॉलम नहीं है (यह आवासीय योजना नेट-मीटरिंग <strong>ON-GRID</strong> होती है) — इसलिए सभी 48 <strong>ON-GRID</strong> पर सेट हैं; नीचे किसी भी ग्राहक को 1 क्लिक में <strong>OFF-GRID / HYBRID</strong> बदल सकते हैं। जिन 12 डिस्बर्सल में बैंक नाम खाली है, वहाँ <strong>Set Bank</strong> दबाकर बैंक नाम भरें।`
                : `<strong>System Type Note:</strong> The uploaded PM Surya Ghar CSV has no On-Grid / Off-Grid column (all 48 rows are residential net-metered PM Surya Ghar, defaulted to <strong>ON-GRID</strong>) — switch any row to <strong>OFF-GRID / HYBRID</strong> in 1 click below. Rows where Bank Name is blank in Excel are marked <strong>Blank in Excel</strong> so you can set them accurately.`}
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <div class="search-box" style="max-width:340px;">
              <span class="search-ic">🔍</span>
              <input class="master-search-input" type="text" placeholder="${state.lang === 'hi' ? 'नाम, बैंक, UTR, App No, सीरियल...' : 'Search name, bank, UTR, App No, serial...'}" value="${window.esc(masterSearch)}" oninput="window.__AE.setMasterSearch(this.value)"/>
            </div>
            <div class="pill-tabs">
              ${[
                ['ALL', `All (${state.customers.length})`],
                ['DISBURSED', `1st/2nd Disbursed (${cntDisb})`],
                ['INSTALLED', `Installed (${cntInst})`],
                ['SUBSIDY', `Subsidy Req (${cntSub})`],
                ['AGREEMENT', `Agreement (${cntAgr})`]
              ].map(([k, lbl]) => `<button type="button" class="pill-tab ${masterFilter === k ? 'active' : ''}" onclick="window.__AE.setMasterFilter('${k}')">${lbl}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;margin-bottom:8px;color:var(--text-muted);">
            <span>1st Amount Total: <strong style="color:#0b5d1e;">${window.formatINR(totT1)}</strong></span>
            <span>2nd Amount Total: <strong style="color:#1d4ed8;">${window.formatINR(totT2)}</strong></span>
            <span>Combined Disbursed: <strong style="color:var(--green-800);">${window.formatINR(totT1 + totT2)}</strong></span>
            <span>Total Subsidy: <strong style="color:#1d4ed8;">${window.formatINR(totSub)}</strong></span>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table customer-table-wide">
            <thead>
              <tr>
                <th>Sr</th>
                <th>Consumer &amp; App / CA No.</th>
                <th>System Type<br><span style="font-weight:500;font-size:9.5px;">On-Grid / Off-Grid</span></th>
                <th>Bank Name &amp; Loan Status</th>
                <th class="num">1st Amount<br><span style="font-weight:500;font-size:9.5px;">Date &amp; UTR</span></th>
                <th class="num">2nd Amount<br><span style="font-weight:500;font-size:9.5px;">Date &amp; UTR</span></th>
                <th>Installation Status<br><span style="font-weight:500;font-size:9.5px;">Date / Inspection / DCR</span></th>
                <th class="num">Subsidy (₹)</th>
                <th>${t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(c => {
                const p = c.portal || {};
                const bankName = getConsumerBankLabel(c);
                const t1 = Number(c.disb1Amount) || 0;
                const t2 = Number(c.disb2Amount) || 0;
                const sub = Number(c.subsidyAmount) || 0;
                const serials = c.moduleSerial ? c.moduleSerial.split(',').filter(s => s.trim()).length : 0;
                const statusCls = /subsidy/i.test(c.portalStatus || '') ? 'badge-blue' : (/agreement/i.test(c.portalStatus || '') ? 'badge-amber' : 'badge-green');
                return `<tr>
                  <td><strong>${c.sr}</strong></td>
                  <td style="min-width:190px;">
                    <div style="font-weight:800;color:#0f2417;">${window.esc(c.name)}</div>
                    <div style="font-size:10.5px;color:var(--green-800);font-weight:700;">${window.esc(c.appNo || '')}</div>
                    <div style="font-size:10.5px;color:var(--text-muted);">CA: <b>${window.esc(c.consumerNo || '—')}</b> · ${window.esc(c.phone || '')}</div>
                    ${c.district ? `<div style="font-size:10px;color:#526b5c;">📍 ${window.esc(c.district)}</div>` : ''}
                  </td>
                  <td style="min-width:120px;">
                    <span class="badge badge-green" style="margin-bottom:4px;display:inline-flex;">${c.capacityKw} kWp</span><br>
                    <select class="form-control" style="padding:3px 5px;font-size:11px;min-width:100px;font-weight:700;" onchange="window.__AE.updateCustomerSystemType('${c.id}', this.value)">
                      ${['ON-GRID', 'OFF-GRID', 'HYBRID'].map(tp => `<option value="${tp}" ${(c.systemType || 'ON-GRID') === tp ? 'selected' : ''}>${tp}</option>`).join('')}
                    </select>
                  </td>
                  <td style="min-width:155px;">
                    ${bankName
                      ? `<span class="bank-badge">🏦 ${window.esc(bankName)}</span>`
                      : ((t1 > 0 || t2 > 0)
                        ? `<button type="button" class="btn btn-xs btn-soft-amber" onclick="window.__AE.openCustomerModal('${c.id}')">⚠ Blank in Excel — Set Bank</button>`
                        : `<span style="font-size:11px;color:var(--text-soft);">Loan: ${window.esc(c.loanTaken || 'No')}</span>`)}
                    ${c.loanStatus ? `<div style="font-size:10.5px;font-weight:700;color:#334155;margin-top:3px;">${window.esc(c.loanStatus)}</div>` : ''}
                    ${p['Loan Sanctioned date'] ? `<div style="font-size:10px;color:#64748b;">Sanc: ${window.esc(p['Loan Sanctioned date'])}</div>` : ''}
                  </td>
                  <td class="num" style="min-width:130px;">
                    ${t1 > 0
                      ? `<div style="font-weight:800;color:#0b5d1e;">${window.formatINR(t1)}</div>
                         <div style="font-size:10px;color:#475569;">${window.esc(p['Loan Disbursed Date (First Tranche)'] || c.disb1Date || '')}</div>
                         ${c.disb1Utr ? `<div style="font-size:9.5px;color:#64748b;font-family:ui-monospace,monospace;">UTR: ${window.esc(c.disb1Utr)}</div>` : ''}`
                      : `<span style="color:#94a3b8;">—</span>`}
                  </td>
                  <td class="num" style="min-width:130px;">
                    ${t2 > 0
                      ? `<div style="font-weight:800;color:#1d4ed8;">${window.formatINR(t2)}</div>
                         <div style="font-size:10px;color:#475569;">${window.esc(p['Loan Disbursed Date (Second Tranche)'] || c.disb2Date || '')}</div>
                         ${c.disb2Utr ? `<div style="font-size:9.5px;color:#64748b;font-family:ui-monospace,monospace;">UTR: ${window.esc(c.disb2Utr)}</div>` : ''}`
                      : `<span style="color:#94a3b8;">—</span>`}
                  </td>
                  <td style="min-width:165px;">
                    <span class="badge ${statusCls}">${window.esc(c.portalStatus || c.stage)}</span>
                    ${c.installDate ? `<div style="font-size:10.5px;font-weight:700;color:var(--green-800);margin-top:2px;">✓ ${window.esc(p['Solar Plant Installation Date'] || c.installDate)}</div>` : `<div style="font-size:10px;color:#94a3b8;margin-top:2px;">Not Installed Yet</div>`}
                    ${c.inspectionStatus ? `<div style="font-size:10px;font-weight:700;color:#0f5132;margin-top:1px;">Insp: ${window.esc(c.inspectionStatus)}${p['Inspection Date'] ? ' (' + window.esc(p['Inspection Date']) + ')' : ''}</div>` : ''}
                    ${serials > 0 ? `<div style="font-size:10px;color:#1e40af;margin-top:1px;">DCR/SN: ${serials} Panels${c.inverterMake ? ' · ' + window.esc(c.inverterMake) : ''}</div>` : ''}
                  </td>
                  <td class="num" style="min-width:105px;">
                    <div style="font-weight:800;color:#1d4ed8;">${window.formatINR(sub)}</div>
                    ${p['Subsidy Redeem Date'] ? `<div style="font-size:9.5px;color:var(--green-700);">Redeem: ${window.esc(p['Subsidy Redeem Date'])}</div>` : `<div style="font-size:9.5px;color:#64748b;">Expected</div>`}
                  </td>
                  <td style="white-space:nowrap;">
                    <div style="display:flex;flex-direction:column;gap:4px;">
                      <button type="button" class="btn btn-xs btn-primary" onclick="window.__AE.startQuoteForCustomer('${c.id}')">+ Quotation</button>
                      <div style="display:flex;gap:4px;">
                        <button type="button" class="btn btn-xs btn-soft-green" onclick="window.__AE.viewCustomerDetail('${c.id}')">👁 66</button>
                        <button type="button" class="btn btn-xs btn-soft-blue" onclick="window.__AE.openCustomerModal('${c.id}')">${t('edit')}</button>
                      </div>
                    </div>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderQuotation() {
    if (!quoteDraftCustomerId && state.customers[0]) quoteDraftCustomerId = state.customers[0].id;
    const selCust = state.customers.find(c => c.id === quoteDraftCustomerId) || null;
    const selBank = getConsumerBankLabel(selCust);
    const selP = (selCust && selCust.portal) || {};
    const sumInit = quoteDraftItems.reduce((s, it) => s + window.calcQuoteItemReverseGst(it).total, 0);
    const grandInit = Math.max(0, sumInit - Number(quoteDraftDiscount || 0));

    return `
      ${renderTopbar(t('quote.title'), 'quotation', `
        <button class="btn btn-sm btn-soft-green" onclick="window.__AE.openQrPayModal()">💳 ${state.lang === 'hi' ? 'ऑनलाइन QR' : 'QR Pay'}</button>
        <button class="btn btn-sm ${quoteFormOpen ? 'btn-outline' : 'btn-primary'}" onclick="window.__AE.toggleQuoteForm()">
          ${quoteFormOpen ? t('quote.hideConfig') : t('quote.showConfig')}
        </button>
      `)}

      ${quoteFormOpen ? `
      <div class="card">
        <div class="card-head-green">
          <h3>☀ ${editingQuoteId ? `Edit Quotation — ${editingQuoteId}` : '4-Row Solar Quotation Builder (Reverse GST Calculator)'}</h3>
          <div style="display:flex;gap:6px;align-items:center;">
            ${editingQuoteId ? `<button type="button" class="view-all-link" onclick="window.__AE.resetQuoteDraft()">+ New Blank</button>` : ''}
            <button type="button" class="view-all-link" onclick="window.__AE.loadRefSampleQuote()">Load Sample (₹2,25,000)</button>
          </div>
        </div>
        <div class="card-body">
          <form id="quoteForm" onsubmit="window.__AE.saveQuotation(event)">
            <div class="form-grid cols-4" style="margin-bottom:12px;">
              <div class="form-group span-2">
                <label>${t('quote.selectCustomer')} (Master Excel List — ${state.customers.length})</label>
                <select class="form-control" id="qf_customer" onchange="window.__AE.autofillQuoteCustomer(this.value)" required>
                  ${state.customers.map(c => {
                    const bk = getConsumerBankLabel(c);
                    const t1 = Number(c.disb1Amount) || 0;
                    const t2 = Number(c.disb2Amount) || 0;
                    const sub = Number(c.subsidyAmount) || window.getPMSubsidy(c.capacityKw);
                    return `<option value="${c.id}" ${c.id === quoteDraftCustomerId ? 'selected' : ''}>#${c.sr} ${window.esc(c.name)} — ${c.capacityKw}kWp ${c.systemType || 'ON-GRID'} | Sub: ₹${sub.toLocaleString('en-IN')}${bk ? ' | ' + bk : ''}${t1 ? ' | T1: ₹' + t1.toLocaleString('en-IN') : ''}${t2 ? ' | T2: ₹' + t2.toLocaleString('en-IN') : ''} | ${c.portalStatus || c.stage}</option>`;
                  }).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>${t('quote.systemType')}</label>
                <select class="form-control" id="qf_type" onchange="window.__AE.applyQuotePreset()">
                  ${['ON-GRID', 'HYBRID', 'OFF-GRID'].map(tp => `<option value="${tp}" ${quoteDraftType === tp ? 'selected' : ''}>${tp}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>${t('quote.capacityKw')}</label>
                <input class="form-control" id="qf_kw" type="number" step="0.5" min="1" max="50" value="${quoteDraftKw}" onchange="window.__AE.applyQuotePreset()"/>
              </div>
              <div class="form-group">
                <label>${t('quote.panelWatt')}</label>
                <select class="form-control" id="qf_pwatt" onchange="window.__AE.applyQuotePreset()">
                  ${[540, 545, 550, 580].map(w => `<option value="${w}" ${Number(quoteDraftPanelWatt) === w ? 'selected' : ''}>${w}Wp Mono / Bifacial</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>${t('date')}</label>
                <input class="form-control" id="qf_date" type="date" value="${quoteDraftDate}" onchange="window.__AE.setQuoteMeta('date', this.value)"/>
              </div>
              <div class="form-group">
                <label>${t('quote.discountRs')}</label>
                <input class="form-control" id="qf_disc" type="number" min="0" value="${quoteDraftDiscount}" oninput="window.__AE.setQuoteMeta('discount', this.value)"/>
              </div>
              <div class="form-group span-2">
                <label>${state.lang === 'hi' ? 'सीधे फाइनल कुल राशि (GST सहित ₹) सेट करें (4 रो ऑटो-सेट)' : 'Quick Set Final Grand Total (Incl. GST ₹) — Auto-distributes across 4 rows'}</label>
                <div style="display:flex;gap:6px;">
                  <input class="form-control" id="qf_target_total" type="number" min="0" value="${grandInit}" placeholder="e.g. 225000"/>
                  <button type="button" class="btn btn-sm btn-soft-green" onclick="window.__AE.scaleQuoteToTargetTotal()">⚡ Apply Total</button>
                </div>
              </div>
            </div>

            ${selCust ? `
            <div style="background:#f0faf3;border:1px solid #b7dec2;border-radius:10px;padding:9px 12px;margin-bottom:10px;font-size:11.5px;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;">
              <span><strong>#${selCust.sr} ${window.esc(selCust.name)}</strong> · <span class="badge badge-green">${selCust.capacityKw} kWp ${selCust.systemType || 'ON-GRID'}</span></span>
              <span>App: <b>${window.esc(selCust.appNo || '—')}</b> · CA: <b>${window.esc(selCust.consumerNo || '—')}</b></span>
              <span>Bank: <b>${window.esc(selBank || (selCust.disb1Amount ? 'Blank in Excel' : 'No Loan'))}</b>${selCust.loanStatus ? ` (${window.esc(selCust.loanStatus)})` : ''}</span>
              <span>1st Amt: <b style="color:#0b5d1e;">${selCust.disb1Amount ? window.formatINR(selCust.disb1Amount) + (selP['Loan Disbursed Date (First Tranche)'] ? ' (' + window.esc(selP['Loan Disbursed Date (First Tranche)']) + ')' : '') : '—'}</b></span>
              <span>2nd Amt: <b style="color:#1d4ed8;">${selCust.disb2Amount ? window.formatINR(selCust.disb2Amount) + (selP['Loan Disbursed Date (Second Tranche)'] ? ' (' + window.esc(selP['Loan Disbursed Date (Second Tranche)']) + ')' : '') : '—'}</b></span>
              <span>Status: <b>${window.esc(selCust.portalStatus || selCust.stage)}</b>${selCust.inspectionStatus ? ` · Insp: <b style="color:#0f5132;">${window.esc(selCust.inspectionStatus)}</b>` : ''}</span>
              <span>Subsidy: <b style="color:#1d4ed8;">${window.formatINR(selCust.subsidyAmount || window.getPMSubsidy(selCust.capacityKw))}</b></span>
              <button type="button" class="btn btn-xs btn-outline" onclick="window.__AE.viewCustomerDetail('${selCust.id}')">👁 Full 66-Col Excel</button>
            </div>` : ''}

            <div class="alert-banner info" style="margin-bottom:10px;padding:8px 12px;font-size:12px;">
              <div>💡 <strong>Reverse GST Mode:</strong> ${state.lang === 'hi'
                ? 'हर रो में अपना <strong>Final Total (₹)</strong> (GST के बाद) टाइप करें — <strong>Rate (₹)</strong> और <strong>GST राशि</strong> अपने आप कट कर निकल आएगी। हरे बॉक्स में <strong>DCR कोड / Serial No.</strong> और <strong>HSN/SAC</strong> लिखें—प्रिंट पर बिल्कुल यही 4 रो छपेंगी!'
                : 'Type your final <strong>Total (₹)</strong> (incl. GST) on each row — unit <strong>Rate (₹)</strong> (ex-GST) &amp; <strong>GST split</strong> calculate automatically. Enter <strong>DCR Code / Serial No.</strong> &amp; <strong>HSN/SAC</strong> below — printed exactly in this 4-row format!'}</div>
            </div>

            <div class="q4-wrap">
              <table class="q4-table q4-editor-table">
                <thead>
                  <tr>
                    <th class="ctr" style="width:34px;">#</th>
                    <th style="min-width:260px;">Item Description &amp; Technical Specification (with DCR / Serial No.)</th>
                    <th style="width:136px;">Make / Brand</th>
                    <th class="ctr" style="width:100px;">HSN/SAC</th>
                    <th class="ctr" style="width:94px;">Qty</th>
                    <th class="num" style="width:90px;">Rate (₹)<br/><span style="font-weight:500;font-size:9.5px;opacity:.85;">Ex-GST Auto</span></th>
                    <th class="ctr" style="width:72px;">GST%</th>
                    <th class="num" style="width:124px;">Total (₹)<br/><span style="font-weight:500;font-size:9.5px;opacity:.85;">Final Incl. GST</span></th>
                  </tr>
                </thead>
                <tbody>
                  ${quoteDraftItems.map((it, idx) => {
                    const calc = window.calcQuoteItemReverseGst(it);
                    const dcrPlaceholder = idx === 0
                      ? 'DCR Code e.g. DCR-ALMM-2026-WAA-545WP'
                      : idx === 1
                        ? 'Inverter Serial / DCR No.'
                        : idx === 2
                          ? 'Battery Serial / DCR No.'
                          : 'Structure / Ref Code (optional)';
                    return `<tr>
                      <td class="ctr"><strong>${idx + 1}</strong></td>
                      <td>
                        <input class="q4-input title-in" value="${window.esc(it.title)}" oninput="window.__AE.updateQuoteRow(${idx}, 'title', this.value)" placeholder="Item Title"/>
                        <input class="q4-input spec-in" value="${window.esc(it.spec || '')}" oninput="window.__AE.updateQuoteRow(${idx}, 'spec', this.value)" placeholder="Technical specification"/>
                        <input class="q4-input dcr-in" value="${window.esc(it.dcrCode || '')}" oninput="window.__AE.updateQuoteRow(${idx}, 'dcrCode', this.value)" placeholder="${dcrPlaceholder}"/>
                      </td>
                      <td>
                        <input class="q4-input" value="${window.esc(it.make || '')}" oninput="window.__AE.updateQuoteRow(${idx}, 'make', this.value)" placeholder="Brand"/>
                      </td>
                      <td>
                        <input class="q4-input" style="text-align:center;font-family:ui-monospace,monospace;font-weight:700;padding:6px 4px;" value="${window.esc(it.hsn || '')}" oninput="window.__AE.updateQuoteRow(${idx}, 'hsn', this.value)" placeholder="HSN/SAC"/>
                      </td>
                      <td class="q4-qty-cell">
                        <input class="q4-input q4-qty-in" type="number" inputmode="numeric" min="1" step="1" aria-label="Quantity row ${idx + 1}" value="${calc.qty}" oninput="window.__AE.updateQuoteRow(${idx}, 'qty', this.value)"/>
                        <input class="q4-input q4-unit-in" aria-label="Unit row ${idx + 1}" value="${window.esc(it.unit || 'PCS')}" oninput="window.__AE.updateQuoteRow(${idx}, 'unit', this.value)" placeholder="PCS"/>
                      </td>
                      <td class="num">
                        <span class="q4-rate-auto" id="q4_rate_${idx}">${calc.rateExGst.toLocaleString('en-IN')}</span>
                        <span class="q4-gst-split" id="q4_tax_${idx}">Tax: ${calc.gstAmount.toLocaleString('en-IN')}</span>
                      </td>
                      <td>
                        <select class="q4-input" style="padding:5px 3px;font-weight:700;text-align:center;" onchange="window.__AE.updateQuoteRow(${idx}, 'gstPct', this.value)">
                          ${[0, 5, 12, 18, 28].map(g => `<option value="${g}" ${Number(calc.gstPct) === g ? 'selected' : ''}>${g}%</option>`).join('')}
                        </select>
                      </td>
                      <td class="num">
                        <input class="q4-input num-in" type="number" min="0" value="${calc.total}" oninput="window.__AE.updateQuoteRow(${idx}, 'total', this.value)" placeholder="0"/>
                        <span class="q4-gst-split" id="q4_base_${idx}">Base: ${calc.taxableTotal.toLocaleString('en-IN')}</span>
                      </td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>

            <div class="config-summary-bar" style="margin-top:14px;">
              <div class="csb-item"><span>${t('quote.taxableVal')}</span><strong id="qs_taxable">₹ 0</strong></div>
              <div class="csb-item"><span>${t('quote.gstVal')} (CGST+SGST)</span><strong id="qs_gst">₹ 0</strong></div>
              <div class="csb-item"><span>${t('quote.grossTotal')}</span><strong id="qs_total">₹ 0</strong></div>
              <div class="csb-item"><span>${t('quote.subsidyEst')}</span><strong id="qs_subsidy" style="color:var(--green-700);">− ₹ 0</strong></div>
              <div class="csb-item"><span>${t('quote.netPayable')}</span><strong id="qs_net" style="color:var(--blue-600);">₹ 0</strong></div>
            </div>

            <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--text-muted);">Row 3 Battery को On-Grid में न देना हो तो उसका Total <strong>0</strong> कर दें।</span>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-outline" onclick="window.__AE.previewDraftQuotation()">👁 Preview A4 Print</button>
                <button type="submit" class="btn btn-primary">💾 ${editingQuoteId ? `Update ${editingQuoteId}` : t('quote.saveQuote')}</button>
              </div>
            </div>
          </form>
        </div>
      </div>` : ''}

      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Quote ID</th>
                <th>${t('customer.colName')}</th>
                <th>${t('date')}</th>
                <th>System &amp; DCR / Serial</th>
                <th class="num">Total (₹)</th>
                <th class="num">Subsidy (₹)</th>
                <th>${t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${state.quotations.map(q => {
                const c = state.customers.find(x => x.id === q.customerId) || { name: q.customerId, phone: '' };
                const items = ensureFourRowItems(q);
                const panelDcr = items[0]?.dcrCode ? `DCR: ${items[0].dcrCode}` : '';
                const waMsg = `Namaste ${c.name}, Arya Enterprises Solar Quotation ${q.id} for ${q.capacityKw} kWp ${q.systemType} system: Total ${window.formatINR(q.total)}, Est. PM Surya Ghar Subsidy ${window.formatINR(window.getPMSubsidy(q.capacityKw))}. ${panelDcr ? panelDcr + '. ' : ''}Contact: ${state.business.phone}`;
                const waUrl = safeWaLink(c.phone, waMsg);
                return `<tr>
                  <td><strong>${q.id}</strong></td>
                  <td><div style="font-weight:800;">${window.esc(c.name)}</div><div style="font-size:11px;color:var(--text-muted);">${window.isValidPhone(c.phone) ? c.phone : '⚠ Invalid phone'}</div></td>
                  <td>${window.formatDisplayDate(q.date)}</td>
                  <td>
                    <span class="badge badge-green">${q.capacityKw} kWp ${q.systemType}</span>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">4-Row Format (${items[0]?.qty || q.panelQty} PCS Panel)</div>
                    ${panelDcr ? `<div style="font-family:ui-monospace,monospace;font-size:10.5px;font-weight:700;color:#0b5d1e;">${window.esc(panelDcr)}</div>` : ''}
                  </td>
                  <td class="num"><strong>${window.formatINR(q.total)}</strong></td>
                  <td class="num" style="color:var(--green-700);font-weight:700;">${window.formatINR(window.getPMSubsidy(q.capacityKw))}</td>
                  <td style="white-space:nowrap;">
                    <button class="btn btn-xs btn-outline" onclick="window.__AE.printQuotation('${q.id}')">🖨 A4 PDF</button>
                    <button class="btn btn-xs btn-soft-amber" onclick="window.__AE.editQuotation('${q.id}')">Edit</button>
                    <button class="btn btn-xs btn-soft-blue" onclick="window.__AE.convertQuoteToInvoice('${q.id}')">→ Invoice</button>
                    ${waUrl
                      ? `<a class="btn btn-xs btn-soft-green" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>`
                      : `<button class="btn btn-xs btn-soft-amber" onclick="window.__AE.openCustomerModal('${q.customerId}')">Fix Phone</button>`}
                    <button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteQuotation('${q.id}')">×</button>
                  </td>
                </tr>`;
              }).join('')}
              ${state.quotations.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:16px;">${state.lang === 'hi' ? 'अभी कोई कोटेशन सेव नहीं है। नीचे दी गई मास्टर कंज्यूमर लिस्ट में किसी भी ग्राहक के सामने <b>+ Quotation</b> दबाएँ।' : 'No saved quotations yet. Click <b>+ Quotation</b> on any consumer in the Master Excel List below to create one.'}</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      </div>
      ${renderMasterExcelConsumerTable('quotation')}`;
  }

  // ==================== VIEW 4: GST BILLING ====================
  function renderBilling() {
    const totalInv = state.invoices.reduce((s, i) => s + Number(i.total || 0), 0);
    const totalGst = state.invoices.reduce((s, i) => s + Number(i.total || 0) - Number(i.taxable || 0), 0);
    return `
      ${renderTopbar(t('billing.title'), 'billing', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openInvoiceModal()">${t('billing.newBtn')}</button>`)}
      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.billing}</div><div class="kpi-body"><div class="kpi-label">Invoices</div><div class="kpi-value">${state.invoices.length}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.amount}</div><div class="kpi-body"><div class="kpi-label">Invoiced Total</div><div class="kpi-value">${window.formatINR(totalInv)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile amber">${NAV_ICONS.reports}</div><div class="kpi-body"><div class="kpi-label">Total GST</div><div class="kpi-value">${window.formatINR(totalGst)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile purple">${NAV_ICONS.receipt}</div><div class="kpi-body"><div class="kpi-label">Paid Invoices</div><div class="kpi-value">${state.invoices.filter(i => i.status === 'Paid').length}</div></div></div>
      </section>
      <div class="table-card">
        ${state.invoices.length === 0 ? `<div class="empty-state"><div class="es-icon">🧾</div><p>${t('billing.empty')}</p></div>` : `
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>${t('billing.invoiceNo')}</th><th>Customer</th><th>${t('date')}</th><th>HSN / Mode</th><th class="num">Taxable</th><th class="num">GST</th><th class="num">Total</th><th>${t('status')}</th><th>${t('actions')}</th></tr></thead>
          <tbody>${state.invoices.map(inv => {
            const c = state.customers.find(x => x.id === inv.customerId) || { name: inv.customerId };
            return `<tr>
              <td><strong>${inv.id}</strong></td>
              <td><strong>${window.esc(c.name)}</strong></td>
              <td>${window.formatDisplayDate(inv.date)}</td>
              <td>${inv.hsn} · <span class="badge badge-blue">${inv.taxMode === 'IGST' ? 'IGST' : 'CGST+SGST'}</span></td>
              <td class="num">${window.formatINR(inv.taxable)}</td>
              <td class="num">${window.formatINR(inv.gstAmount)} (${inv.gstRate}%)</td>
              <td class="num"><strong>${window.formatINR(inv.total)}</strong></td>
              <td><span class="badge ${inv.status === 'Paid' ? 'badge-green' : inv.status === 'Partial' ? 'badge-amber' : 'badge-red'}">${inv.status}</span></td>
              <td style="white-space:nowrap;">
                <button class="btn btn-xs btn-outline" onclick="window.__AE.printInvoice('${inv.id}')">🖨 A4 Tax Invoice</button>
                <button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteInvoice('${inv.id}')">×</button>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table></div>`}
      </div>`;
  }

  // ==================== VIEW 5: ADVANCE PAYMENT (BANK DISBURSAL TRACKER & SMART SMS PARSER) ====================
  function renderAdvance() {
    const m = computeMetrics();
    return `
      ${renderTopbar(t('advance.title'), 'advance', `
        <button class="btn btn-sm btn-soft-green" onclick="window.__AE.openQrPayModal()">💳 ${state.lang === 'hi' ? 'ऑनलाइन QR लें' : 'Online QR Pay'}</button>
        <button class="btn btn-sm btn-primary" onclick="window.__AE.openPaymentModal()">${t('advance.addBtn')}</button>
      `)}
      <div class="alert-banner info">
        <div>
          <strong>${state.lang === 'hi' ? 'PM सूर्य घर व बैंक डिस्बर्सल नोट:' : 'PM Surya Ghar & Bank Disbursal Note:'}</strong>
          ${state.lang === 'hi'
            ? 'सरकारी PM सूर्य घर पोर्टल या बैंक अपने आप थर्ड-पार्टी ऐप में लाइव पेमेंट नहीं भेजते। इसलिए नीचे <strong>बैंक SMS / NEFT / UTR अलर्ट पेस्ट करें</strong> — राशि, तारीख़, UTR और <strong>बैंक का नाम</strong> अपने आप भर जाएगा और 1st / 2nd डिस्बर्सल में जुड़ जाएगा।'
            : 'Official PM Surya Ghar & Indian banks do not expose public auto-pull APIs. Paste any <strong>Bank Credit SMS / NEFT / UTR alert</strong> below to auto-detect Amount, Date, UTR, and <strong>Bank Name</strong>, and log it straight into 1st or 2nd Bank Disbursal.'}
        </div>
      </div>

      <div class="card">
        <div class="card-head-green">
          <h3>🏦 ${state.lang === 'hi' ? 'स्मार्ट बैंक SMS / UTR ऑटो-रीडर (1st / 2nd डिस्बर्सल)' : 'Smart Bank SMS / UTR Auto-Parser (1st / 2nd Disbursal)'}</h3>
          <a class="view-all-link" href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener">↗ pmsuryaghar.gov.in</a>
        </div>
        <div class="card-body">
          <div class="form-grid cols-4">
            <div class="form-group">
              <label>${state.lang === 'hi' ? 'ग्राहक चुनें' : 'Select Consumer'}</label>
              <select class="form-control" id="sms_cust">
                ${state.customers.map(c => `<option value="${c.id}">${c.sr}. ${window.esc(c.name)} (${c.capacityKw} kWp)</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>${state.lang === 'hi' ? 'किस्त चरण' : 'Disbursal Stage'}</label>
              <select class="form-control" id="sms_mile">
                <option value="1st Bank Disbursal">1st Bank Disbursal</option>
                <option value="2nd Bank Disbursal">2nd Bank Disbursal</option>
                <option value="Booking Advance">Booking Advance</option>
                <option value="Final Settlement">Final Settlement</option>
              </select>
            </div>
            <div class="form-group span-2">
              <label>${state.lang === 'hi' ? 'बैंक SMS / NEFT / UTR टेक्स्ट यहाँ पेस्ट करें' : 'Paste Bank Credit SMS / NEFT / UTR text here'}</label>
              <input class="form-control" id="sms_raw" placeholder="e.g. INR 65,000 credited via NEFT from SBI Ref SBIN004129 on 28-12-2026"/>
            </div>
          </div>
          <div style="margin-top:10px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('sms_raw').value='INR 75,000.00 credited to A/c via NEFT from Bank of Baroda Ref BARB261228991 on 28-12-2026';">Try Sample SMS</button>
            <button class="btn btn-sm btn-primary" onclick="window.__AE.parseAndOpenPaymentFromSms()">⚡ Auto-Detect &amp; Add Payment</button>
          </div>
        </div>
      </div>

      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.advance}</div><div class="kpi-body"><div class="kpi-label">Actual Collections</div><div class="kpi-value">${window.formatINR(m.totalReceived)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.receipt}</div><div class="kpi-body"><div class="kpi-label">Unique Receipts</div><div class="kpi-value">${state.payments.length}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile amber">${NAV_ICONS.amount}</div><div class="kpi-body"><div class="kpi-label">Discounts (Separate)</div><div class="kpi-value">${window.formatINR(m.totalDiscount)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile purple">${NAV_ICONS.service}</div><div class="kpi-body"><div class="kpi-label">Total Pending</div><div class="kpi-value">${window.formatINR(m.pendingAmount)}</div></div></div>
      </section>
      <div class="table-card"><div class="table-wrap"><table class="data-table customer-table-wide">
        <thead><tr><th>${t('customer.colSr')}</th><th>Consumer &amp; System</th><th>Bank Name &amp; Loan Status</th><th class="num">1st Amount (Date / UTR)</th><th class="num">2nd Amount (Date / UTR)</th><th class="num">Subsidy (₹)</th><th>Installation Status</th><th class="num">Total / Bal</th><th>${t('actions')}</th></tr></thead>
        <tbody>${state.customers.map(c => {
          const p = c.portal || {};
          const cv = getCustomerQuote(c.id);
          const cp = state.payments.filter(x => x.customerId === c.id);
          const rec = getCustomerReceived(c.id);
          const d1 = cp.filter(x => /1st|booking/i.test(x.milestone || '')).reduce((s, x) => s + Number(x.amount || 0), 0) || Number(c.disb1Amount || 0);
          const d2 = cp.filter(x => /2nd|final/i.test(x.milestone || '')).reduce((s, x) => s + Number(x.amount || 0), 0) || Number(c.disb2Amount || 0);
          const disc = Number(c.discount) || 0;
          const bal = Math.max(0, cv - rec - disc);
          const bankLabel = getConsumerBankLabel(c);
          const sub = Number(c.subsidyAmount) || window.getPMSubsidy(c.capacityKw);
          const statusCls = /subsidy/i.test(c.portalStatus || '') ? 'badge-blue' : (/agreement/i.test(c.portalStatus || '') ? 'badge-amber' : 'badge-green');
          return `<tr>
            <td><strong>${c.sr}</strong></td>
            <td style="min-width:170px;">
              <div style="font-weight:800;">${window.esc(c.name)}</div>
              <div style="font-size:10.5px;color:var(--text-muted);">${window.esc(c.appNo || '')}</div>
              <span class="badge badge-green" style="margin-top:2px;">${c.capacityKw} kWp ${c.systemType || 'ON-GRID'}</span>
            </td>
            <td style="min-width:150px;">
              ${bankLabel
                ? `<span class="bank-badge">🏦 ${window.esc(bankLabel)}</span>`
                : ((d1 > 0 || d2 > 0)
                  ? `<button class="btn btn-xs btn-soft-amber" onclick="window.__AE.openCustomerModal('${c.id}')">⚠ Blank in Excel</button>`
                  : `<span style="color:var(--text-soft);font-size:11px;">No Loan</span>`)}
              ${c.loanStatus ? `<div style="font-size:10px;font-weight:700;color:#475569;margin-top:2px;">${window.esc(c.loanStatus)}</div>` : ''}
            </td>
            <td class="num" style="min-width:130px;">
              ${d1 > 0 ? `<div style="font-weight:800;color:#0b5d1e;">${window.formatINR(d1)}</div><div style="font-size:10px;color:#475569;">${window.esc(p['Loan Disbursed Date (First Tranche)'] || c.disb1Date || '')}</div>${c.disb1Utr ? `<div style="font-size:9.5px;color:#64748b;font-family:ui-monospace,monospace;">UTR: ${window.esc(c.disb1Utr)}</div>` : ''}` : '—'}
            </td>
            <td class="num" style="min-width:130px;">
              ${d2 > 0 ? `<div style="font-weight:800;color:#1d4ed8;">${window.formatINR(d2)}</div><div style="font-size:10px;color:#475569;">${window.esc(p['Loan Disbursed Date (Second Tranche)'] || c.disb2Date || '')}</div>${c.disb2Utr ? `<div style="font-size:9.5px;color:#64748b;font-family:ui-monospace,monospace;">UTR: ${window.esc(c.disb2Utr)}</div>` : ''}` : '—'}
            </td>
            <td class="num" style="font-weight:800;color:#1d4ed8;">${window.formatINR(sub)}</td>
            <td style="min-width:140px;">
              <span class="badge ${statusCls}">${window.esc(c.portalStatus || c.stage)}</span>
              ${c.installDate ? `<div style="font-size:10px;font-weight:700;color:var(--green-800);margin-top:2px;">✓ ${window.esc(p['Solar Plant Installation Date'] || c.installDate)}</div>` : ''}
              ${c.inspectionStatus ? `<div style="font-size:10px;color:#0f5132;">Insp: ${window.esc(c.inspectionStatus)}</div>` : ''}
            </td>
            <td class="num" style="min-width:105px;">
              <div style="color:var(--green-800);font-weight:800;">${window.formatINR(rec)}</div>
              <div style="font-size:10.5px;color:${bal > 0 ? '#b45309' : 'var(--text-soft)'};font-weight:700;">${cv > 0 ? 'Bal: ' + window.formatINR(bal) : 'No Quote'}</div>
            </td>
            <td style="white-space:nowrap;">
              <div style="display:flex;flex-direction:column;gap:4px;">
                <button class="btn btn-xs btn-soft-green" onclick="window.__AE.openPaymentModal('${c.id}')">+ Pay</button>
                <div style="display:flex;gap:4px;">
                  <button class="btn btn-xs btn-outline" onclick="window.__AE.openQrPayModal(${bal || 0}, '${window.esc(c.name)} - Solar')">QR</button>
                  <button class="btn btn-xs btn-soft-blue" onclick="window.__AE.viewCustomerDetail('${c.id}')">👁</button>
                </div>
              </div>
            </td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 6: AMOUNT MANAGEMENT (CLEAN EN/HI LABELS!) ====================
  function renderAmount() {
    const tIn = state.amountLedger.filter(x => x.type === 'CREDIT').reduce((s, x) => s + Number(x.amount || 0), 0);
    const tOut = state.amountLedger.filter(x => x.type === 'DEBIT').reduce((s, x) => s + Number(x.amount || 0), 0);
    return `
      ${renderTopbar(t('amount.title'), 'amount', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openAmountModal()">${t('amount.addBtn')}</button>`)}
      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.amount}</div><div class="kpi-body"><div class="kpi-label">${t('amount.totalIn')}</div><div class="kpi-value">${window.formatINR(tIn)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile rose">${NAV_ICONS.expenses}</div><div class="kpi-body"><div class="kpi-label">${t('amount.totalOut')}</div><div class="kpi-value">${window.formatINR(tOut)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.billing}</div><div class="kpi-body"><div class="kpi-label">${t('amount.netCash')}</div><div class="kpi-value">${window.formatINR(tIn - tOut)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile teal">${NAV_ICONS.receipt}</div><div class="kpi-body"><div class="kpi-label">Entries</div><div class="kpi-value">${state.amountLedger.length}</div></div></div>
      </section>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>ID</th><th>${t('date')}</th><th>${t('amount.entryType')}</th><th>${t('amount.party').replace(' *','')}</th><th>${t('amount.purpose').replace(' *','')}</th><th>Mode</th><th class="num">${t('amountText')}</th><th>${t('actions')}</th></tr></thead>
        <tbody>${state.amountLedger.map(x => `<tr>
          <td><strong>${x.id}</strong></td>
          <td>${window.formatDisplayDate(x.date)}</td>
          <td><span class="badge ${x.type === 'CREDIT' ? 'badge-green' : 'badge-red'}">${x.type === 'CREDIT' ? t('amount.credit') : t('amount.debit')}</span></td>
          <td><strong>${window.esc(x.party)}</strong></td>
          <td>${window.esc(x.purpose)}</td>
          <td>${x.mode}</td>
          <td class="num" style="font-weight:800;color:${x.type === 'CREDIT' ? 'var(--green-800)' : 'var(--rose-600)'};">${x.type === 'CREDIT' ? '+' : '−'} ${window.formatINR(x.amount)}</td>
          <td><button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteAmount('${x.id}')">×</button></td>
        </tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 7: RECEIPT ARCHIVE (UNIQUE SEQUENTIAL IDs + BANK NAME!) ====================
  function renderReceipt() {
    return `
      ${renderTopbar(t('receipt.title'), 'receipt', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openPaymentModal()">${t('advance.addBtn')}</button>`)}
      <div class="table-card">
        ${state.payments.length === 0 ? `<div class="empty-state"><div class="es-icon">🧾</div><p>${t('receipt.empty')}</p></div>` : `
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>${t('receipt.receiptNo')}</th><th>${t('date')}</th><th>Customer</th><th>Bank Name</th><th>Milestone</th><th>Mode / Ref</th><th class="num">${t('amountText')}</th><th>${t('actions')}</th></tr></thead>
          <tbody>${state.payments.slice().reverse().map(p => {
            const c = state.customers.find(x => x.id === p.customerId) || { name: p.customerId, phone: '' };
            const waUrl = safeWaLink(c.phone, `Namaste ${c.name}, Payment Receipt ${p.id} from ${state.business.name}: Received ${window.formatINR(p.amount)} on ${window.formatDisplayDate(p.date)} via ${p.bankName || p.mode} (${p.milestone}). Thank you!`);
            return `<tr>
              <td><span class="badge badge-green">${p.id}</span></td>
              <td>${window.formatDisplayDate(p.date)}</td>
              <td><strong>${window.esc(c.name)}</strong></td>
              <td><span class="bank-badge">🏦 ${window.esc(p.bankName || p.mode)}</span></td>
              <td>${window.esc(p.milestone || 'Payment')}</td>
              <td><span class="badge badge-blue">${p.mode}</span> <span style="font-size:11.5px;color:var(--text-muted);">${window.esc(p.ref || '')}</span></td>
              <td class="num" style="font-weight:900;color:var(--green-800);">${window.formatINR(p.amount)}</td>
              <td style="white-space:nowrap;">
                <button class="btn btn-xs btn-outline" onclick="window.__AE.printReceipt('${p.id}')">🖨 A4 Receipt</button>
                ${waUrl ? `<a class="btn btn-xs btn-soft-green" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>` : `<button class="btn btn-xs btn-soft-amber" onclick="window.__AE.openCustomerModal('${p.customerId}')">Fix Phone</button>`}
                <button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deletePayment('${p.id}')">×</button>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table></div>`}
      </div>`;
  }

  // ==================== VIEW 8: SOLAR PRODUCTS CATALOGUE ====================
  function renderProducts() {
    return `
      ${renderTopbar(t('products.title'), 'products', `
        <button class="btn btn-sm btn-soft-green" onclick="window.__AE.loadStandardCatalogue()">${t('products.loadStd')}</button>
        <button class="btn btn-sm btn-primary" onclick="window.__AE.openProductModal()">${t('products.addBtn')}</button>
      `)}
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>SKU</th><th>Category</th><th>Product Name & Brand</th><th>HSN</th><th>Unit</th><th class="num">Unit Price</th><th class="num">GST %</th><th>${t('actions')}</th></tr></thead>
        <tbody>${state.products.map(p => `<tr>
          <td><strong>${p.id}</strong></td>
          <td><span class="badge badge-teal">${window.esc(p.category)}</span></td>
          <td><strong>${window.esc(p.name)}</strong><div style="font-size:11px;color:var(--text-muted);">${window.esc(p.brand)}</div></td>
          <td>${p.hsn}</td>
          <td>${p.unit}</td>
          <td class="num"><strong>${window.formatINR(p.price)}</strong></td>
          <td class="num">${p.gst}%</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-xs btn-soft-blue" onclick="window.__AE.openProductModal('${p.id}')">${t('edit')}</button>
            <button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteProduct('${p.id}')">×</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 9: WAREHOUSE INVENTORY (SEPARATE FROM CATALOGUE!) ====================
  function renderInventory() {
    const val = state.products.reduce((s, p) => s + (Number(p.stock) || 0) * (Number(p.price) || 0), 0);
    const low = state.products.filter(p => Number(p.stock) <= Number(p.reorder || 0)).length;
    return `
      ${renderTopbar(t('inventory.title'), 'inventory', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openStockModal()">${t('inventory.stockIn')} / Out</button>`)}
      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.inventory}</div><div class="kpi-body"><div class="kpi-label">Total SKUs</div><div class="kpi-value">${state.products.length}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.amount}</div><div class="kpi-body"><div class="kpi-label">Stock Valuation</div><div class="kpi-value" style="font-size:17px;">${window.formatINR(val)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile amber">${NAV_ICONS.service}</div><div class="kpi-body"><div class="kpi-label">Low Stock Alerts</div><div class="kpi-value">${low}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile teal">${NAV_ICONS.products}</div><div class="kpi-body"><div class="kpi-label">Total Units</div><div class="kpi-value">${state.products.reduce((s, p) => s + Number(p.stock || 0), 0)}</div></div></div>
      </section>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>SKU</th><th>Product</th><th class="num">In Stock</th><th class="num">Reorder Level</th><th class="num">Stock Value</th><th>${t('status')}</th><th>Adjust</th></tr></thead>
        <tbody>${state.products.map(p => {
          const isLow = Number(p.stock) <= Number(p.reorder || 0);
          return `<tr>
            <td><strong>${p.id}</strong></td>
            <td><strong>${window.esc(p.name)}</strong><div style="font-size:11px;color:var(--text-muted);">${p.category}</div></td>
            <td class="num"><strong>${p.stock}</strong> ${p.unit}</td>
            <td class="num">${p.reorder}</td>
            <td class="num">${window.formatINR(p.stock * p.price)}</td>
            <td><span class="badge ${isLow ? 'badge-red' : 'badge-green'}">${isLow ? '⚠ Low Stock' : 'In Stock'}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-xs btn-soft-green" onclick="window.__AE.adjustStock('${p.id}', 1)">+1</button>
              <button class="btn btn-xs btn-soft-amber" onclick="window.__AE.adjustStock('${p.id}', -1)">−1</button>
            </td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 10: INSTALLATION TRACKER (SYNCED 1:1 WITH DASHBOARD!) ====================
  function renderInstallation() {
    const m = computeMetrics();
    return `
      ${renderTopbar(t('install.title'), 'installation')}
      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.installation}</div><div class="kpi-body"><div class="kpi-label">${t('dash.stageSurvey')}</div><div class="kpi-value">${m.stageCounts.Installation}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile amber">${NAV_ICONS.agreement}</div><div class="kpi-body"><div class="kpi-label">${t('dash.stageAgreement')}</div><div class="kpi-value">${m.stageCounts.Agreement}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.products}</div><div class="kpi-body"><div class="kpi-label">${t('dash.stageSubsidy')}</div><div class="kpi-value">${m.stageCounts['Subsidy Stage']}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile teal">${NAV_ICONS.customer}</div><div class="kpi-body"><div class="kpi-label">Total Sites</div><div class="kpi-value">${state.customers.length}</div></div></div>
      </section>
      <div class="table-card"><div class="table-wrap"><table class="data-table customer-table-wide">
        <thead><tr><th>Site ID</th><th>Consumer &amp; App No.</th><th>System Type</th><th>Portal / Install Date</th><th>Module / DCR / Inverter</th><th>Inspection &amp; Net Meter</th><th>Bank &amp; 1st/2nd Amt</th><th class="num">Subsidy (₹)</th><th>Stage</th></tr></thead>
        <tbody>${state.customers.map(c => {
          const p = c.portal || {};
          const inst = state.installations.find(i => i.customerId === c.id) || { id: 'INS-' + c.sr, stage: c.stage, assignedTo: 'Anurag Pandey', netMeterDone: false, remarks: '' };
          const bankLbl = getConsumerBankLabel(c);
          const serials = c.moduleSerial ? c.moduleSerial.split(',').filter(s => s.trim()).length : 0;
          const statusCls = /subsidy/i.test(c.portalStatus || '') ? 'badge-blue' : (/agreement/i.test(c.portalStatus || '') ? 'badge-amber' : 'badge-green');
          return `<tr>
            <td><strong>${inst.id}</strong></td>
            <td style="min-width:170px;"><strong>${window.esc(c.name)}</strong><div style="font-size:10.5px;color:var(--green-800);font-weight:700;">${window.esc(c.appNo || '')}</div><div style="font-size:10.5px;color:var(--text-muted);">${window.esc(c.district || c.address)}</div></td>
            <td style="min-width:115px;">
              <span class="badge badge-green" style="margin-bottom:3px;display:inline-flex;">${c.capacityKw} kWp</span><br>
              <select class="form-control" style="padding:3px 5px;font-size:11px;font-weight:700;" onchange="window.__AE.updateCustomerSystemType('${c.id}', this.value)">
                ${['ON-GRID', 'OFF-GRID', 'HYBRID'].map(tp => `<option value="${tp}" ${(c.systemType || 'ON-GRID') === tp ? 'selected' : ''}>${tp}</option>`).join('')}
              </select>
            </td>
            <td style="min-width:140px;">
              <span class="badge ${statusCls}">${window.esc(c.portalStatus || c.stage)}</span>
              ${c.installDate ? `<div style="font-size:10.5px;font-weight:700;color:var(--green-800);margin-top:2px;">✓ ${window.esc(p['Solar Plant Installation Date'] || c.installDate)}</div>` : `<div style="font-size:10px;color:#94a3b8;margin-top:2px;">Pending Install</div>`}
            </td>
            <td style="min-width:170px;">
              ${c.moduleMake ? `<div style="font-size:10.5px;font-weight:700;">${window.esc(c.moduleMake.slice(0, 34))}${c.moduleMake.length > 34 ? '…' : ''}</div>` : `<div style="font-size:10px;color:#94a3b8;">Module Pending</div>`}
              ${serials > 0 ? `<div style="font-size:10px;color:#1e40af;">DCR/SN: <b>${serials} Panels</b></div>` : ''}
              ${c.inverterMake ? `<div style="font-size:10px;color:#475569;">Inv: ${window.esc(c.inverterMake)} (${window.esc(c.inverterCapKw || '')}kW)</div>` : ''}
            </td>
            <td style="min-width:125px;">
              ${c.inspectionStatus ? `<span class="badge badge-green">Insp: ${window.esc(c.inspectionStatus)}</span><div style="font-size:10px;color:#475569;margin-top:2px;">${window.esc(p['Inspection Date'] || c.inspectionDate || '')}</div>` : `<span class="badge badge-gray">${inst.netMeterDone ? '✓ Done' : 'Pending'}</span>`}
            </td>
            <td style="min-width:145px;">
              ${bankLbl ? `<div style="font-size:10.5px;font-weight:700;">🏦 ${window.esc(bankLbl)}</div>` : ''}
              ${c.disb1Amount ? `<div style="font-size:10.5px;color:#0b5d1e;">T1: <b>${window.formatINR(c.disb1Amount)}</b></div>` : ''}
              ${c.disb2Amount ? `<div style="font-size:10.5px;color:#1d4ed8;">T2: <b>${window.formatINR(c.disb2Amount)}</b></div>` : ''}
              ${!bankLbl && !c.disb1Amount && !c.disb2Amount ? '<span style="color:#94a3b8;">—</span>' : ''}
            </td>
            <td class="num" style="font-weight:800;color:#1d4ed8;">${window.formatINR(c.subsidyAmount || window.getPMSubsidy(c.capacityKw))}</td>
            <td>
              <select class="form-control" style="padding:3px 5px;font-size:11px;min-width:110px;" onchange="window.__AE.updateCustomerStage('${c.id}', this.value)">
                ${['Installation', 'Agreement', 'Subsidy Stage'].map(st => `<option value="${st}" ${c.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 11: EXPENSES & RECONCILED P&L ====================
  function renderExpenses() {
    const m = computeMetrics();
    const netCash = m.totalReceived - m.totalExpenses;
    return `
      ${renderTopbar(t('expenses.title'), 'expenses', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openExpenseModal()">${t('expenses.addBtn')}</button>`)}
      <section class="kpi-grid cols-4">
        <div class="kpi-card"><div class="kpi-icon-tile green">${NAV_ICONS.billing}</div><div class="kpi-body"><div class="kpi-label">Contract Sales</div><div class="kpi-value" style="font-size:17px;">${window.formatINR(m.totalContract)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile blue">${NAV_ICONS.advance}</div><div class="kpi-body"><div class="kpi-label">Collections (Excl. Disc.)</div><div class="kpi-value" style="font-size:17px;">${window.formatINR(m.totalReceived)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile rose">${NAV_ICONS.expenses}</div><div class="kpi-body"><div class="kpi-label">Operating Expenses</div><div class="kpi-value" style="font-size:17px;">${window.formatINR(m.totalExpenses)}</div></div></div>
        <div class="kpi-card"><div class="kpi-icon-tile teal">${NAV_ICONS.amount}</div><div class="kpi-body"><div class="kpi-label">Net Cashflow</div><div class="kpi-value" style="font-size:17px;color:${netCash >= 0 ? 'var(--green-800)' : 'var(--rose-600)'};">${window.formatINR(netCash)}</div></div></div>
      </section>
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>ID</th><th>${t('date')}</th><th>Category</th><th>Vendor</th><th>${t('notes')}</th><th class="num">${t('amountText')}</th><th>${t('actions')}</th></tr></thead>
        <tbody>${state.expenses.map(ex => `<tr>
          <td><strong>${ex.id}</strong></td>
          <td>${window.formatDisplayDate(ex.date)}</td>
          <td><span class="badge badge-amber">${window.esc(ex.category)}</span></td>
          <td><strong>${window.esc(ex.vendor)}</strong></td>
          <td>${window.esc(ex.notes)}</td>
          <td class="num" style="font-weight:800;color:var(--rose-600);">${window.formatINR(ex.amount)}</td>
          <td><button class="btn btn-xs btn-soft-danger" onclick="window.__AE.deleteExpense('${ex.id}')">×</button></td>
        </tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 12: REPORTS ====================
  function renderReports() {
    const reportDefs = [
      ['monthly_sales', 'Monthly Sales & Collections'],
      ['pending_dues', 'Outstanding Pending Dues'],
      ['system_wise', 'System Capacity Breakdown'],
      ['client_registry', 'Full Customer Registry'],
      ['receipts_log', 'Payment Receipts Register'],
      ['subsidy_stage', 'PM Surya Ghar Subsidy Stage'],
      ['gst_summary', 'GST Invoices Summary'],
      ['expenses_pl', 'Expenses & Net Cashflow'],
      ['stock_val', 'Inventory Valuation'],
      ['install_status', 'Installation Progress'],
      ['service_log', 'Service & Warranty Tickets']
    ];
    const m = computeMetrics();
    let tableHtml = '';
    if (selectedReport === 'pending_dues') {
      tableHtml = `<table class="data-table"><thead><tr><th>Customer</th><th>Phone</th><th class="num">Contract</th><th class="num">Received</th><th class="num">Discount</th><th class="num">Pending</th></tr></thead><tbody>
        ${state.customers.map(c => { const cv = getCustomerQuote(c.id), r = getCustomerReceived(c.id), d = Number(c.discount||0); return `<tr><td><strong>${window.esc(c.name)}</strong></td><td>${window.esc(c.phone)}</td><td class="num">${window.formatINR(cv)}</td><td class="num">${window.formatINR(r)}</td><td class="num">${window.formatINR(d)}</td><td class="num"><strong>${window.formatINR(Math.max(0, cv-r-d))}</strong></td></tr>`; }).join('')}
      </tbody></table>`;
    } else if (selectedReport === 'system_wise') {
      tableHtml = `<table class="data-table"><thead><tr><th>Capacity</th><th class="num">Clients</th><th class="num">Total Value</th><th class="num">Share %</th></tr></thead><tbody>
        ${Object.values(m.buckets).map(b => `<tr><td><strong>${b.label}</strong></td><td class="num">${b.clients}</td><td class="num">${window.formatINR(b.value)}</td><td class="num">${m.totalContract ? Math.round((b.value / m.totalContract) * 100) : 0}%</td></tr>`).join('')}
      </tbody></table>`;
    } else if (selectedReport === 'receipts_log') {
      tableHtml = `<table class="data-table"><thead><tr><th>Receipt</th><th>Date</th><th>Customer</th><th>Mode</th><th class="num">Amount</th></tr></thead><tbody>
        ${state.payments.map(p => { const c = state.customers.find(x => x.id === p.customerId); return `<tr><td>${p.id}</td><td>${window.formatDisplayDate(p.date)}</td><td>${window.esc(c ? c.name : p.customerId)}</td><td>${p.mode}</td><td class="num">${window.formatINR(p.amount)}</td></tr>`; }).join('')}
      </tbody></table>`;
    } else {
      tableHtml = `<table class="data-table"><thead><tr><th>Month</th><th class="num">Quoted Sales</th><th class="num">Received</th><th class="num">Gap</th></tr></thead><tbody>
        ${m.monthly.map(x => `<tr><td><strong>${formatMonthShort(x.ym)}</strong></td><td class="num">${window.formatINR(x.sales)}</td><td class="num">${window.formatINR(x.received)}</td><td class="num">${window.formatINR(x.sales - x.received)}</td></tr>`).join('')}
      </tbody></table>`;
    }
    return `
      ${renderTopbar(t('reports.title'), 'reports', `
        <button class="btn btn-sm btn-outline" onclick="window.__AE.exportCustomersCsv()">⬇ ${t('exportCsv')}</button>
        <button class="btn btn-sm btn-primary" onclick="window.print()">🖨 ${t('print')}</button>
      `)}
      <div class="grid-3 no-print">
        ${reportDefs.map(([k, lbl]) => `
          <div class="report-tile ${selectedReport === k ? 'active' : ''}" style="cursor:pointer;" onclick="window.__AE.selectReport('${k}')">
            <strong style="font-size:13px;color:var(--green-900);">📊 ${lbl}</strong>
            <span style="font-size:11px;color:var(--text-muted);">Click to preview & print A4 PDF</span>
          </div>`).join('')}
      </div>
      <div class="table-card">
        <div class="card-head-green"><h3>${(reportDefs.find(x => x[0] === selectedReport) || ['', 'Report'])[1]}</h3></div>
        <div class="table-wrap">${tableHtml}</div>
      </div>`;
  }

  // ==================== VIEW 13: SERVICE & WARRANTY ====================
  function renderService() {
    return `
      ${renderTopbar(t('service.title'), 'service', `<button class="btn btn-sm btn-primary" onclick="window.__AE.openServiceModal()">${t('service.addBtn')}</button>`)}
      <div class="table-card">
        ${state.serviceTickets.length === 0 ? `<div class="empty-state"><div class="es-icon">🛠</div><p>${t('service.empty')}</p></div>` : `
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Ticket ID</th><th>Customer</th><th>${t('date')}</th><th>Issue</th><th>Priority</th><th>Assigned</th><th>${t('status')}</th></tr></thead>
          <tbody>${state.serviceTickets.map(s => {
            const c = state.customers.find(x => x.id === s.customerId) || { name: s.customerId };
            return `<tr>
              <td><strong>${s.id}</strong></td>
              <td><strong>${window.esc(c.name)}</strong></td>
              <td>${window.formatDisplayDate(s.date)}</td>
              <td>${window.esc(s.issue)}</td>
              <td><span class="badge ${s.priority === 'High' ? 'badge-red' : 'badge-amber'}">${s.priority}</span></td>
              <td>${window.esc(s.assignedTo)}</td>
              <td>
                <select class="form-control" style="padding:3px 6px;font-size:11.5px;" onchange="window.__AE.updateTicketStatus('${s.id}', this.value)">
                  ${['Open', 'In Progress', 'Resolved'].map(st => `<option ${s.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table></div>`}
      </div>`;
  }

  // ==================== VIEW 14: SETTINGS (SAFE RESET, SEAL, UPI QR & VENDOR T&C!) ====================
  function renderSettings() {
    const b = state.business;
    const sealPreview = b.customSealDataUrl
      ? `<img class="vendor-seal-img" src="${b.customSealDataUrl}" alt="Vendor Seal"/>`
      : defaultSealSvg(b.name, b.proprietor);
    const qrPreview = buildQrHtml(0, 'Payment to ' + b.name, true);
    const tcVal = b.termsAndConditions || (window.DEFAULT_TERMS_AND_CONDITIONS || []).join('\n');

    return `
      ${renderTopbar(t('settings.title'), 'settings')}
      <div class="grid-2">
        <div class="card">
          <div class="card-head-green"><h3>🏢 ${t('settings.businessProfile')} &amp; Bank / UPI</h3></div>
          <div class="card-body">
            <form onsubmit="window.__AE.saveBusinessProfile(event)" class="form-grid cols-2">
              <div class="form-group"><label>Company Name</label><input class="form-control" id="bp_name" value="${window.esc(b.name)}"/></div>
              <div class="form-group"><label>Proprietor</label><input class="form-control" id="bp_prop" value="${window.esc(b.proprietor)}"/></div>
              <div class="form-group"><label>Mobile</label><input class="form-control" id="bp_phone" value="${window.esc(b.phone)}"/></div>
              <div class="form-group"><label>Email</label><input class="form-control" id="bp_email" value="${window.esc(b.email)}"/></div>
              <div class="form-group"><label>GSTIN</label><input class="form-control" id="bp_gst" value="${window.esc(b.gstin)}"/></div>
              <div class="form-group"><label>Branch</label><input class="form-control" id="bp_branch" value="${window.esc(b.branch)}"/></div>
              <div class="form-group"><label>Bank Name</label><input class="form-control" id="bp_bank" value="${window.esc(b.bankName || '')}"/></div>
              <div class="form-group"><label>A/c No. &amp; IFSC</label><input class="form-control" id="bp_acct" value="${window.esc(b.accountNo || '')}" placeholder="Account No."/></div>
              <div class="form-group"><label>IFSC Code</label><input class="form-control" id="bp_ifsc" value="${window.esc(b.ifsc || '')}" placeholder="SBIN000XXXX"/></div>
              <div class="form-group"><label>UPI ID (for Live QR Pay)</label><input class="form-control" id="bp_upi" value="${window.esc(b.upiId || '')}" placeholder="e.g. 9415819903@ybl"/></div>
              <div class="form-group span-2"><label>Address</label><input class="form-control" id="bp_addr" value="${window.esc(b.address)}"/></div>
              <div class="form-group span-2" style="flex-direction:row;justify-content:flex-end;">
                <button class="btn btn-primary" type="submit">💾 ${t('save')}</button>
              </div>
            </form>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="card">
            <div class="card-head-green"><h3>🖋 ${t('settings.sealTitle')}</h3></div>
            <div class="card-body" style="text-align:center;">
              <div style="padding:12px;border:1px dashed var(--border-strong);border-radius:10px;background:#fafdfb;margin-bottom:10px;">
                ${sealPreview}
              </div>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                <label class="btn btn-sm btn-soft-green" style="cursor:pointer;">
                  📤 ${t('settings.uploadSeal')}
                  <input type="file" accept="image/*" style="display:none;" onchange="window.__AE.uploadSealImage(this)"/>
                </label>
                <button class="btn btn-sm btn-outline" onclick="window.__AE.resetSealImage()">${t('settings.resetSeal')}</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-head-green"><h3>💳 Online Payment QR (PhonePe / GPay / Paytm)</h3></div>
            <div class="card-body" style="text-align:center;">
              <div style="display:inline-flex;padding:8px;border:1px dashed var(--border-strong);border-radius:10px;background:#fff;margin-bottom:10px;">
                ${qrPreview}
              </div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:8px;">
                ${b.upiId ? `Live Dynamic UPI QR: <strong>${window.esc(b.upiId)}</strong>` : (b.customQrDataUrl ? 'Showing your uploaded QR image.' : 'Enter your real <strong>UPI ID</strong> on the left OR upload your Bank/PhonePe QR image below.')}
              </div>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                <label class="btn btn-sm btn-soft-blue" style="cursor:pointer;">
                  📤 Upload Real QR Photo
                  <input type="file" accept="image/*" style="display:none;" onchange="window.__AE.uploadQrImage(this)"/>
                </label>
                ${b.customQrDataUrl ? `<button class="btn btn-sm btn-outline" onclick="window.__AE.resetQrImage()">Remove Photo</button>` : ''}
                <button class="btn btn-sm btn-soft-green" onclick="window.__AE.openQrPayModal()">Preview Full QR</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head-green">
          <h3>📜 Vendor Terms &amp; Conditions (Auto-printed on Quotations &amp; GST Invoices)</h3>
          <button class="view-all-link" onclick="window.__AE.resetDefaultTerms()">↻ Reset Default Vendor T&amp;C</button>
        </div>
        <div class="card-body">
          <textarea class="form-control" id="bp_tc" rows="7" style="font-size:12px;line-height:1.5;">${window.esc(tcVal)}</textarea>
          <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11.5px;color:var(--text-muted);">One clause per line. Protects payment milestones, subsidy disclaimer, title retention, warranties &amp; Prayagraj jurisdiction.</span>
            <button class="btn btn-sm btn-primary" onclick="window.__AE.saveTermsOnly()">💾 Save Terms &amp; Conditions</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head-white"><h3>💾 Cloud Sync, Backup, Restore &amp; Danger Zone</h3></div>
        <div class="card-body" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <button class="btn btn-primary" onclick="window.__AE.cloudSaveNow()">☁ Save to Cloud Now</button>
          <button class="btn btn-soft-green" onclick="window.__AE.downloadBackupJson()">⬇ ${t('settings.backupJson')}</button>
          <label class="btn btn-soft-blue" style="cursor:pointer;">
            ⬆ ${t('settings.restoreJson')}
            <input type="file" accept=".json" style="display:none;" onchange="window.__AE.restoreBackupJson(this)"/>
          </label>
          <button class="btn btn-outline" onclick="window.__AE.reloadSampleData()">↻ ${t('settings.loadSample')}</button>
          <button class="btn btn-soft-danger" style="margin-left:auto;" onclick="window.__AE.confirmResetAll()">🗑 ${t('settings.resetAll')}</button>
        </div>
      </div>`;
  }

  // ==================== VIEW 15: MASTER EXCEL / CSV SYNC & PM SURYA GHAR HUB ====================
  function renderExcel() {
    return `
      ${renderTopbar(t('excel.title'), 'excel')}
      <div class="card">
        <div class="card-head-green"><h3>☀ PM Surya Ghar: Muft Bijli Yojana — Official Portal Links</h3></div>
        <div class="card-body">
          <div class="portal-links-grid">
            <a class="report-tile" style="text-decoration:none;" href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener">
              <strong style="color:var(--green-800);">🌐 PM Surya Ghar Portal</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">Official registration &amp; subsidy status</span>
            </a>
            <a class="report-tile" style="text-decoration:none;" href="https://vendor.pmsuryaghar.gov.in/" target="_blank" rel="noopener">
              <strong style="color:var(--blue-600);">🔑 Vendor Portal Login</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">Export consumer &amp; loan applications CSV</span>
            </a>
            <a class="report-tile" style="text-decoration:none;" href="https://www.jansamarth.in/" target="_blank" rel="noopener">
              <strong style="color:#b45309;">🏦 JanSamarth Loan Portal</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">Check bank solar loan 1st/2nd disbursal</span>
            </a>
            <a class="report-tile" style="text-decoration:none;" href="https://www.uppclonline.com/" target="_blank" rel="noopener">
              <strong style="color:var(--purple-600);">⚡ UPPCL / Net Metering</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">Check consumer account &amp; bill status</span>
            </a>
          </div>
          <div style="margin-top:10px;font-size:12px;color:var(--text-muted);">
            ℹ Note: Govt. portals (PM Surya Ghar / JanSamarth) &amp; Indian banks require official OTP login and do not allow automatic live syncing into external apps. Export CSV from the portal or paste Bank Credit SMS in <strong>Advance Payment</strong> to update records cleanly with Bank Name.
          </div>
        </div>
      </div>

      <div class="alert-banner success">
        <div>
          <strong>✓ ${state.customers.length} PM Surya Ghar Consumers Loaded (All 66 Excel Columns Preserved):</strong><br/>
          First/Second Disbursal Amount, Bank Name, UTR, Installation Status, Module Serials (DCR), Inverter, Inspection &amp; Subsidy Amount are live below. Upload a newer Vendor Portal CSV anytime to refresh all records.
        </div>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="card-head-green"><h3>⬇ Export Data</h3></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-primary" onclick="window.__AE.exportCustomersCsv()">📊 Export Full 66-Col Excel CSV</button>
            <button class="btn btn-soft-green" onclick="window.__AE.syncEmbeddedCsvNow()">📥 ${state.lang === 'hi' ? '48 CSV डेटा भरें / सिंक करें (Safe)' : 'Fill / Sync All 48 CSV Records (Safe)'}</button>
            <button class="btn btn-soft-green" onclick="window.__AE.downloadBackupJson()">💾 ${t('settings.backupJson')}</button>
          </div>
        </div>
        <div class="card">
          <div class="card-head-green"><h3>⬆ Import Excel (.xlsx/.xls) / CSV Sheet</h3></div>
          <div class="card-body">
            <label class="btn btn-soft-blue" style="cursor:pointer;width:100%;padding:20px;border:2px dashed #93c5fd;">
              📂 ${state.lang === 'hi' ? 'Excel (.xlsx/.xls) या CSV फ़ाइल चुनें' : 'Upload Excel (.xlsx/.xls) or CSV File'}
              <input type="file" accept=".csv,.tsv,.txt,.xlsx,.xls" style="display:none;" onchange="window.__AE.handleCsvUpload(this)"/>
            </label>
          </div>
        </div>
      </div>
      ${importLastSummary ? `
        <div class="alert-banner success" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div>
            <strong>✓ Last Import Complete:</strong>
            Total Shown: <b>${state.customers.length}</b> · Added: <b>${importLastSummary.added}</b> · Updated: <b>${importLastSummary.updated}</b>${importLastSummary.removed ? ` · Removed (Archived): <b style="color:#b91c1c;">${importLastSummary.removed}</b>` : ''} · Duplicates Skipped: <b>${importLastSummary.skipped}</b> · Failed: <b>${importLastSummary.failed}</b>
            <span style="opacity:0.8;margin-left:6px;">(${window.esc(importLastSummary.modeLabel)})</span>
          </div>
          <button class="btn btn-xs btn-outline" onclick="window.__AE.navigate('customer')">View Customer List →</button>
        </div>` : ''}
      ${importPreviewRows ? (() => {
        const newCnt = importPreviewRows.filter(r => !r.dupMatch).length;
        const dupCnt = importPreviewRows.filter(r => r.dupMatch && r.dupMatch !== 'IN_FILE').length;
        const inFileDupCnt = importPreviewRows.filter(r => r.dupMatch === 'IN_FILE').length;
        const validUniqueCnt = importPreviewRows.length - inFileDupCnt;
        const failCnt = importFailedRows.length;
        const matchedIds = new Set(importPreviewRows.filter(r => r.dupMatch && r.dupMatch !== 'IN_FILE').map(r => r.dupMatch));
        const missingCustomers = state.customers.filter(c => !matchedIds.has(c.id));
        const missingCnt = missingCustomers.length;
        const needsConfirm = ((importMode === 'OVERWRITE_NON_MANUAL' && dupCnt > 0) || (importMode === 'EXACT_SYNC' && (missingCnt > 0 || dupCnt > 0))) && !importConfirmOverwrite;
        return `
        <div class="card" style="border:2px solid #16a34a;">
          <div class="card-head-green">
            <h3>🔍 Import Preview${importFileName ? ` — ${window.esc(importFileName)}` : ''} (${validUniqueCnt} Customers · ${importPreviewRows[0]?.mappedColCount || 0} Cols Mapped)</h3>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm btn-outline" style="background:#fff;color:#111;" onclick="window.__AE.cancelCsvPreview()">Cancel</button>
              <button class="btn btn-sm btn-primary" style="background:#84e22b;color:#052e16;border:none;" ${needsConfirm ? 'disabled' : ''} onclick="window.__AE.commitCsvImport()">${importMode === 'EXACT_SYNC' ? `✓ Apply Exact List (${validUniqueCnt})` : '✓ Confirm Safe Import'}</button>
            </div>
          </div>
          <div class="card-body">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="badge badge-green" style="font-size:12px;padding:5px 10px;">In File (Exact Total): ${validUniqueCnt}</span>
              <span class="badge badge-green" style="font-size:12px;padding:5px 10px;">New: ${newCnt}</span>
              <span class="badge badge-amber" style="font-size:12px;padding:5px 10px;">Matched / Update: ${dupCnt}</span>
              ${missingCnt > 0 ? `<span class="badge badge-red" style="font-size:12px;padding:5px 10px;">Not in File (Archived): ${missingCnt}</span>` : ''}
              ${inFileDupCnt > 0 ? `<span class="badge badge-amber" style="font-size:12px;padding:5px 10px;">Duplicate in File: ${inFileDupCnt}</span>` : ''}
              <span class="badge ${failCnt ? 'badge-red' : 'badge-gray'}" style="font-size:12px;padding:5px 10px;">Failed / Invalid: ${failCnt}</span>
            </div>
            <div style="background:#f4fbf6;border:1px solid #cce7d4;border-radius:9px;padding:10px 12px;margin-bottom:12px;font-size:12px;">
              <strong style="display:block;margin-bottom:6px;color:var(--green-800);">${state.lang === 'hi' ? 'अपलोड मोड चुनें:' : 'Choose Import Mode:'}</strong>
              <label style="display:flex;align-items:flex-start;gap:7px;margin-bottom:7px;cursor:pointer;background:#e8f8ed;border:1px solid #86efac;padding:7px 9px;border-radius:7px;">
                <input type="radio" name="impMode" value="EXACT_SYNC" ${importMode === 'EXACT_SYNC' ? 'checked' : ''} onchange="window.__AE.setImportMode('EXACT_SYNC')" style="margin-top:2px;"/>
                <span><strong>${state.lang === 'hi' ? 'केवल इस फ़ाइल वाले ग्राहक रखें (Exact Sync — Recommended):' : 'Exact Sync — Keep ONLY This File’s Customers (Recommended):'}</strong> ${state.lang === 'hi' ? `अपलोड की गई फ़ाइल के सभी <b>${validUniqueCnt}</b> ग्राहक पूरी 66-कॉलम डिटेल के साथ दिखेंगे (नए जुड़ेंगे, पुराने अपडेट होंगे)${missingCnt ? ` और जो <b>${missingCnt}</b> ग्राहक इस फ़ाइल में नहीं हैं (जैसे PM Surya Ghar से आर्काइव हो चुके हैं) वे लिस्ट व इंस्टॉलेशन से स्थायी रूप से हट जाएँगे।` : '।'}` : `Show exactly the <b>${validUniqueCnt}</b> customers from this file with full 66-column details${missingCnt ? `, and permanently remove the <b>${missingCnt}</b> archived customer(s) not present in this file.` : '.'}`}</span>
              </label>
              <label style="display:flex;align-items:center;gap:7px;margin-bottom:5px;cursor:pointer;">
                <input type="radio" name="impMode" value="ADD_ONLY" ${importMode === 'ADD_ONLY' ? 'checked' : ''} onchange="window.__AE.setImportMode('ADD_ONLY')"/>
                <span><strong>Safe Add Only:</strong> Add ${newCnt} new records, skip all ${dupCnt} existing records untouched (removes nothing).</span>
              </label>
              <label style="display:flex;align-items:center;gap:7px;margin-bottom:5px;cursor:pointer;">
                <input type="radio" name="impMode" value="FILL_BLANK" ${importMode === 'FILL_BLANK' ? 'checked' : ''} onchange="window.__AE.setImportMode('FILL_BLANK')"/>
                <span><strong>Update Blank Fields Only:</strong> Add new records + fill only empty cells on matched records (removes nothing).</span>
              </label>
              <label style="display:flex;align-items:center;gap:7px;margin-bottom:5px;cursor:pointer;">
                <input type="radio" name="impMode" value="OVERWRITE_NON_MANUAL" ${importMode === 'OVERWRITE_NON_MANUAL' ? 'checked' : ''} onchange="window.__AE.setImportMode('OVERWRITE_NON_MANUAL')"/>
                <span><strong>Update Matched Records (Preserve Manual Edits):</strong> Update CSV values on matched records (removes nothing).</span>
              </label>
              ${importMode === 'EXACT_SYNC' && missingCnt > 0 ? `
                <div style="margin-top:8px;padding:8px 10px;background:#fef2f2;border:1px solid #fecaca;border-radius:7px;color:#991b1b;font-size:11.5px;">
                  <strong>⚠ ${state.lang === 'hi' ? `ये ${missingCnt} ग्राहक इस फ़ाइल में नहीं हैं और हटाए जाएँगे (पुराने पेमेंट रसीद/इनवॉइस सुरक्षित रहेंगे):` : `${missingCnt} customer(s) missing from this file will be removed (existing payment receipts/invoices stay safe):`}</strong>
                  <div style="margin-top:4px;max-height:92px;overflow-y:auto;">
                    ${missingCustomers.slice(0, 20).map(mc => `<div>• <b>${window.esc(mc.name)}</b> ${mc.appNo ? `(${window.esc(mc.appNo)})` : ''}</div>`).join('')}
                    ${missingCnt > 20 ? `<div style="opacity:0.85;">...and ${missingCnt - 20} more</div>` : ''}
                  </div>
                </div>` : ''}
              ${(importMode === 'OVERWRITE_NON_MANUAL' && dupCnt > 0) || (importMode === 'EXACT_SYNC' && (missingCnt > 0 || dupCnt > 0)) ? `
                <div style="margin-top:8px;padding:8px 10px;background:#fffbeb;border:1px solid #fcd34d;border-radius:7px;">
                  <label style="display:flex;align-items:center;gap:7px;cursor:pointer;margin-bottom:5px;font-weight:700;color:#92400e;">
                    <input type="checkbox" ${importConfirmOverwrite ? 'checked' : ''} onchange="window.__AE.setImportConfirm('overwrite', this.checked)"/>
                    <span>${importMode === 'EXACT_SYNC'
                      ? (state.lang === 'hi' ? `मैं पुष्टि करता हूँ कि केवल इस फ़ाइल के ${validUniqueCnt} ग्राहक रखें (बाकी ${missingCnt} हटा दें)।` : `I confirm replacing the Customer List with exactly ${validUniqueCnt} customer(s) from this file${missingCnt ? ` (removing ${missingCnt})` : ''}.`)
                      : `I confirm updating ${dupCnt} matched existing customer record(s) (logged to activity history).`}</span>
                  </label>
                  <label style="display:flex;align-items:center;gap:7px;cursor:pointer;font-size:11.5px;color:#78350f;">
                    <input type="checkbox" ${importOverwriteManual ? 'checked' : ''} onchange="window.__AE.setImportConfirm('manual', this.checked)"/>
                    <span>${state.lang === 'hi' ? 'हाथ से एडिट किए गए कॉलम भी इस फ़ाइल से बदल दें (अनटिक = मैनुअल एडिट सुरक्षित रहें)' : 'Also overwrite fields that were manually edited earlier (unchecked = keep manual edits safe).'}</span>
                  </label>
                </div>` : ''}
            </div>
            ${failCnt > 0 ? `<div class="alert-banner" style="margin-bottom:10px;background:#fef2f2;border-color:#fecaca;color:#991b1b;">
              <div><strong>Failed Rows (${failCnt}):</strong> ${importFailedRows.slice(0, 6).map(f => `Row ${f.rowNum}: ${window.esc(f.reason)}`).join(' · ')}</div>
            </div>` : ''}
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>Row</th><th>Status</th><th>Application No.</th><th>Consumer Name</th><th>Mobile</th><th>Consumer No.</th><th>kWp</th><th>District</th></tr></thead>
              <tbody>${importPreviewRows.slice(0, 20).map(r => `<tr>
                <td>#${r.rowNum}</td>
                <td>${r.dupMatch === 'IN_FILE' ? `<span class="badge badge-amber">Duplicate in File</span>` : (r.dupMatch ? `<span class="badge badge-amber">Matched (${window.esc(r.dupReason)})</span>` : `<span class="badge badge-green">New</span>`)}</td>
                <td style="font-weight:700;color:var(--green-800);">${window.esc(r.appNo || '—')}</td>
                <td><strong>${window.esc(r.name)}</strong></td>
                <td>${window.esc(r.phone || '—')}</td>
                <td>${window.esc(r.consumerNo || '—')}</td>
                <td>${r.capacityKw} kWp</td>
                <td>${window.esc(r.portal['District Name'] || '—')}</td>
              </tr>`).join('')}</tbody>
            </table></div>
            ${importPreviewRows.length > 20 ? `<div style="margin-top:8px;font-size:11.5px;color:var(--text-muted);text-align:center;">Showing first 20 of ${importPreviewRows.length} valid rows in preview.</div>` : ''}
          </div>
        </div>`;
      })() : ''}
      ${renderMasterExcelConsumerTable('excel')}`;
  }

  // ==================== VIEW 16: WHATSAPP & CALLING HUB ====================
  function renderWhatsapp() {
    const templates = {
      quotation: c => `Namaste ${c.name}, Arya Enterprises (${state.business.phone}) ki taraf se ${c.capacityKw} kWp solar system ka estimate: ${window.formatINR(getCustomerQuote(c.id))}, PM Surya Ghar Subsidy approx ${window.formatINR(window.getPMSubsidy(c.capacityKw))}.`,
      payment: c => `Namaste ${c.name}, aapke solar account mein ${window.formatINR(getCustomerReceived(c.id))} prapt hua hai. Baki rashi: ${window.formatINR(Math.max(0, getCustomerQuote(c.id) - getCustomerReceived(c.id) - Number(c.discount||0)))}. — ${state.business.name}`,
      survey: c => `Namaste ${c.name}, aapke ${c.capacityKw} kWp solar plant ka site survey / installation schedule confirm karne ke liye call karein: ${state.business.phone}. — ${state.business.name}`
    };
    const nextCust = state.customers.find(c => c.id === state.waQueue[state.waQueueIndex % Math.max(1, state.waQueue.length)]);
    const nextValid = nextCust && window.isValidPhone(nextCust.phone);

    return `
      ${renderTopbar(t('wa.title'), 'whatsapp', `
        <select class="role-select" onchange="window.__AE.setWaTemplate(this.value)">
          <option value="quotation" ${waTemplateKey === 'quotation' ? 'selected' : ''}>Quotation Template</option>
          <option value="payment" ${waTemplateKey === 'payment' ? 'selected' : ''}>Payment Reminder</option>
          <option value="survey" ${waTemplateKey === 'survey' ? 'selected' : ''}>Installation / Survey</option>
        </select>
        ${nextCust ? `<button class="btn btn-sm btn-primary" onclick="window.__AE.advanceWaQueue()">${t('wa.nextQueue')}: ${window.esc(nextCust.name.slice(0, 18))}</button>` : ''}
      `)}
      ${nextCust && !nextValid ? `<div class="alert-banner">⚠ <strong>${window.esc(nextCust.name)}</strong> has an incomplete phone number. Safe validator blocked broken <code>wa.me</code> link — click <strong>Fix Phone</strong> below.</div>` : ''}
      <div class="table-card"><div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('customer.colSr')}</th><th>Customer</th><th>Phone</th><th>Message Preview</th><th>${t('actions')}</th></tr></thead>
        <tbody>${state.customers.map(c => {
          const msg = templates[waTemplateKey](c);
          const waUrl = safeWaLink(c.phone, msg);
          const ph = window.cleanPhoneDigits(c.phone);
          return `<tr>
            <td><strong>${c.sr}</strong></td>
            <td><strong>${window.esc(c.name)}</strong><div style="font-size:11px;color:var(--text-muted);">${c.capacityKw} kWp · ${c.stage}</div></td>
            <td>${waUrl ? `<span class="badge badge-green">✓ +91 ${ph}</span>` : `<span class="badge badge-red">⚠ ${t('wa.invalidNum')}</span>`}</td>
            <td style="font-size:11.5px;color:var(--text-muted);max-width:300px;">${window.esc(msg)}</td>
            <td style="white-space:nowrap;">
              ${waUrl ? `
                <a class="btn btn-xs btn-soft-green" href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>
                <a class="btn btn-xs btn-soft-blue" href="tel:+91${ph}">Call</a>
                <a class="btn btn-xs btn-outline" href="sms:+91${ph}?body=${encodeURIComponent(msg)}">SMS</a>` : `
                <button class="btn btn-xs btn-soft-amber" onclick="window.__AE.openCustomerModal('${c.id}')">Fix Phone</button>`}
            </td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>`;
  }

  // ==================== VIEW 17: PM SURYA GHAR 4-PAGE AGREEMENT (ZERO 404 / ZERO TYPOS!) ====================
  function renderAgreement() {
    const c = state.customers.find(x => x.id === agreementClientId) || state.customers[0];
    const b = state.business;
    const cost = c ? getCustomerQuote(c.id) : 0;
    const sub = c ? window.getPMSubsidy(c.capacityKw) : 0;
    const sealHtml = b.customSealDataUrl
      ? `<img class="vendor-seal-img" src="${b.customSealDataUrl}" alt="Authorized Vendor Seal"/>`
      : defaultSealSvg(b.name, b.proprietor);

    return `
      ${renderTopbar(t('agreement.title'), 'agreement', `
        <select class="role-select" onchange="window.__AE.setAgreementClient(this.value)">
          ${state.customers.map(x => `<option value="${x.id}" ${c && x.id === c.id ? 'selected' : ''}>${x.sr}. ${window.esc(x.name)} (${x.capacityKw} kWp)</option>`).join('')}
        </select>
        <button class="btn btn-sm btn-primary" onclick="window.print()">🖨 ${t('agreement.printAgreement')}</button>
      `)}
      ${!c ? `<div class="empty-state"><p>Add a customer first.</p></div>` : `
      <div class="a4-paper">
        <div class="a4-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:46px;height:46px;">${LOGO_SVG.replace('brand-logo-svg','')}</div>
            <div>
              <div style="font-size:17px;font-weight:900;color:var(--green-800);">${window.esc(b.name)}</div>
              <div style="font-size:11px;color:#374151;">GSTIN: ${window.esc(b.gstin)} · Mob: ${window.esc(b.phone)}</div>
            </div>
          </div>
          <div style="text-align:right;font-size:11px;color:#374151;">
            <strong>ANNEXURE 2 (RTS AGREEMENT)</strong><br/>
            PM Surya Ghar: Muft Bijli Yojana
          </div>
        </div>
        <div class="a4-title">Model Agreement for Rooftop Solar Installation</div>
        <div class="a4-subtitle">Between Consumer (First Party) and Registered Vendor (Second Party) — Page 1 of 4</div>

        <p>This Agreement is executed on <strong>${window.formatDisplayDate(c.date)}</strong> at Prayagraj, Uttar Pradesh, between:</p>
        <p><strong>First Party (Consumer / Purchaser / Owner of System):</strong><br/>
        ${/^(shri|smt\.?|mr\.?|mrs\.?|ms\.?|sri)\b/i.test(c.name.trim()) ? '' : 'Shri/Smt. '}<strong>${window.esc(c.name)}</strong>, residing at <strong>${window.esc(c.address || 'Prayagraj, UP')}</strong>, Mobile: <strong>${window.esc(c.phone || '—')}</strong>, Electricity Consumer Account No.: <strong>${window.esc(c.consumerNo || '—')}</strong>, Application No.: <strong>${window.esc(c.appNo || '—')}</strong> (hereinafter referred to as the <em>"First Party"</em> or <em>"Consumer"</em>).</p>
        <p><strong>Second Party (Empanelled Solar Vendor):</strong><br/>
        <strong>${window.esc(b.name)}</strong>, represented by Proprietor <strong>${window.esc(b.proprietor)}</strong>, Office: <strong>${window.esc(b.address)}</strong>, GSTIN: <strong>${window.esc(b.gstin)}</strong>, Email: <strong>${window.esc(b.email)}</strong> (hereinafter referred to as the <em>"Second Party"</em> or <em>"Vendor"</em>).</p>

        <h4 style="color:var(--green-900);margin:14px 0 6px;">1. System Scope & Financial Summary</h4>
        <table class="data-table" style="min-width:0;margin-bottom:12px;">
          <tr><th>Capacity</th><td><strong>${c.capacityKw} kWp (${c.systemType})</strong></td><th>Total Project Cost</th><td><strong>${window.formatINR(cost)}</strong></td></tr>
          <tr><th>Est. Central Subsidy</th><td>${window.formatINR(sub)}</td><th>Net Consumer Share</th><td>${window.formatINR(Math.max(0, cost - sub))}</td></tr>
          <tr><th>Advance Received</th><td>${window.formatINR(getCustomerReceived(c.id))}</td><th>Balance Payable</th><td>${window.formatINR(Math.max(0, cost - getCustomerReceived(c.id) - Number(c.discount||0)))}</td></tr>
        </table>

        <h4 style="color:var(--green-900);margin:12px 0 6px;">2. Key Terms & Warranty</h4>
        <ol style="margin:0;padding-left:18px;">
          <li><strong>Components:</strong> Only ALMM-approved DCR solar PV modules and BIS-certified inverters complying with MNRE / DISCOM standards shall be installed.</li>
          <li><strong>Warranties:</strong> Solar PV modules carry a 25-year linear performance warranty; inverter carries manufacturer standard warranty; Vendor provides <strong>5-year free comprehensive maintenance (CMC)</strong> from commissioning.</li>
          <li><strong>Timeline & Net Metering:</strong> Installation and commissioning shall be completed within 30–45 days subject to roof readiness, milestone payment, and DISCOM net-metering approval.</li>
          <li><strong>Dispute Resolution:</strong> Subject to jurisdiction of competent courts in Prayagraj, Uttar Pradesh.</li>
        </ol>

        <div class="a4-sign-row">
          <div class="a4-sign-box">
            <div style="height:68px;"></div>
            <strong>Signature of First Party (Consumer)</strong><br/>
            ${window.esc(c.name)}
          </div>
          <div class="a4-sign-box" style="border-top:none;">
            ${sealHtml}
            <div style="border-top:1.5px solid #374151;padding-top:6px;">
              <strong>For ${window.esc(b.name)} (Second Party)</strong><br/>
              ${window.esc(b.proprietor)} · Proprietor
            </div>
          </div>
        </div>
      </div>`}
      <div class="no-print" style="text-align:center;color:var(--text-muted);font-size:12px;">
        Tip: Upload your official company Seal &amp; Authorized Signature image anytime in <strong>Settings</strong>.
      </div>`;
  }

  // ==================== MODALS & CRUD HANDLERS ====================
  function openCustomerModal(id) {
    const c = id ? state.customers.find(x => x.id === id) : null;
    const p = (c && c.portal) || {};
    openModal(
      c ? `Edit Customer — ${c.name}` : 'Register New Customer',
      `<form id="custModalForm" class="form-grid cols-2">
        <div class="form-group"><label>Full Name *</label><input class="form-control" id="cm_name" required value="${window.esc(c ? c.name : '')}"/></div>
        <div class="form-group"><label>Mobile No.</label><input class="form-control" id="cm_phone" placeholder="9XXXXXXXXX" value="${window.esc(c ? c.phone : '')}"/></div>
        <div class="form-group"><label>Email</label><input class="form-control" id="cm_email" value="${window.esc(c ? c.email : '')}"/></div>
        <div class="form-group"><label>District / State</label><input class="form-control" id="cm_dist" placeholder="PRAYAGRAJ" value="${window.esc(c ? (c.district || p['District Name'] || '') : 'PRAYAGRAJ')}"/></div>
        <div class="form-group"><label>Proposed Capacity (kWp)</label><input class="form-control" id="cm_kw" type="number" step="0.1" value="${c ? c.capacityKw : 3}"/></div>
        <div class="form-group"><label>Sanction Load (kW)</label><input class="form-control" id="cm_load" type="number" step="0.1" value="${c ? (c.sanctionLoadKw || p['Sanction Load (kWp)'] || 1) : 1}"/></div>
        <div class="form-group"><label>System Type</label><select class="form-control" id="cm_type">${['ON-GRID', 'HYBRID', 'OFF-GRID'].map(x => `<option ${c && c.systemType === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="form-group"><label>Subsidy Amount (₹)</label><input class="form-control" id="cm_sub" type="number" value="${c ? (c.subsidyAmount || 0) : 78000}"/></div>
        <div class="form-group"><label>PM Surya Ghar App No.</label><input class="form-control" id="cm_app" value="${window.esc(c ? c.appNo : '')}"/></div>
        <div class="form-group"><label>Electricity Consumer No.</label><input class="form-control" id="cm_cons" value="${window.esc(c ? c.consumerNo : '')}"/></div>
        <div class="form-group"><label>Contract / Quote Value (₹)</label><input class="form-control" id="cm_quote" type="number" value="${c ? (c.quoteAmount || 0) : 0}"/></div>
        <div class="form-group"><label>Discount Allowed (₹)</label><input class="form-control" id="cm_disc" type="number" value="${c ? (c.discount || 0) : 0}"/></div>
        <div class="form-group"><label>Portal Status</label><input class="form-control" id="cm_pstatus" value="${window.esc(c ? (c.portalStatus || c.stage) : 'Installation')}"/></div>
        <div class="form-group"><label>Workflow Stage</label><select class="form-control" id="cm_stage">${['Installation', 'Agreement', 'Subsidy Stage'].map(x => `<option ${c && c.stage === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="form-group"><label>Loan Bank Name</label><input class="form-control" id="cm_bank" value="${window.esc(c ? (c.bank || '') : '')}" list="custBanksList"/><datalist id="custBanksList">${(window.INDIAN_BANKS || []).map(b => `<option value="${window.esc(b.name)}"></option>`).join('')}</datalist></div>
        <div class="form-group"><label>Loan Status</label><input class="form-control" id="cm_lstat" placeholder="Partial Disburse / Disbursed" value="${window.esc(c ? (c.loanStatus || '') : '')}"/></div>
        <div class="form-group"><label>1st Tranche Amt (₹) / UTR</label><div style="display:flex;gap:6px;"><input class="form-control" id="cm_t1" type="number" value="${c ? (c.disb1Amount || 0) : 0}" style="width:45%;"/><input class="form-control" id="cm_t1utr" placeholder="UTR" value="${window.esc(c ? (c.disb1Utr || '') : '')}" style="width:55%;"/></div></div>
        <div class="form-group"><label>2nd Tranche Amt (₹) / UTR</label><div style="display:flex;gap:6px;"><input class="form-control" id="cm_t2" type="number" value="${c ? (c.disb2Amount || 0) : 0}" style="width:45%;"/><input class="form-control" id="cm_t2utr" placeholder="UTR" value="${window.esc(c ? (c.disb2Utr || '') : '')}" style="width:55%;"/></div></div>
        <div class="form-group"><label>PV Module Make</label><input class="form-control" id="cm_modmake" value="${window.esc(c ? (c.moduleMake || '') : '')}"/></div>
        <div class="form-group"><label>Inverter Make / Cap (kW)</label><div style="display:flex;gap:6px;"><input class="form-control" id="cm_invmake" placeholder="Make" value="${window.esc(c ? (c.inverterMake || '') : '')}" style="width:65%;"/><input class="form-control" id="cm_invcap" placeholder="kW" value="${window.esc(c ? (c.inverterCapKw || '') : '')}" style="width:35%;"/></div></div>
        <div class="form-group span-2"><label>PV Module Serial No. / DCR Codes (comma-separated)</label><input class="form-control" id="cm_modsn" value="${window.esc(c ? (c.moduleSerial || '') : '')}"/></div>
        <div class="form-group"><label>Application Date</label><input class="form-control" id="cm_date" type="date" value="${c ? c.date : new Date().toISOString().slice(0, 10)}"/></div>
        <div class="form-group"><label>Inspection Status</label><input class="form-control" id="cm_insp" placeholder="Approved / Return" value="${window.esc(c ? (c.inspectionStatus || '') : '')}"/></div>
        <div class="form-group span-2"><label>Full Consumer Address</label><input class="form-control" id="cm_addr" value="${window.esc(c ? c.address : 'Prayagraj, UP')}"/></div>
      </form>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveCustomer('${id || ''}')">💾 ${t('save')}</button>`,
      'wide'
    );
  }

  function saveCustomer(id) {
    const name = String(document.getElementById('cm_name').value || '').trim();
    const phone = String(document.getElementById('cm_phone').value || '').trim();
    if (!name) return toast('Customer name is required.', 'error');
    const obj = {
      name,
      phone,
      email: document.getElementById('cm_email').value.trim(),
      district: document.getElementById('cm_dist').value.trim(),
      capacityKw: Number(document.getElementById('cm_kw').value) || 3,
      sanctionLoadKw: Number(document.getElementById('cm_load').value) || 1,
      systemType: document.getElementById('cm_type').value,
      subsidyAmount: Number(document.getElementById('cm_sub').value) || 0,
      appNo: document.getElementById('cm_app').value.trim(),
      consumerNo: document.getElementById('cm_cons').value.trim(),
      quoteAmount: Number(document.getElementById('cm_quote').value) || 0,
      discount: Number(document.getElementById('cm_disc').value) || 0,
      portalStatus: document.getElementById('cm_pstatus').value.trim(),
      stage: document.getElementById('cm_stage').value,
      bank: document.getElementById('cm_bank').value.trim(),
      loanStatus: document.getElementById('cm_lstat').value.trim(),
      disb1Amount: Number(document.getElementById('cm_t1').value) || 0,
      disb1Utr: document.getElementById('cm_t1utr').value.trim(),
      disb2Amount: Number(document.getElementById('cm_t2').value) || 0,
      disb2Utr: document.getElementById('cm_t2utr').value.trim(),
      moduleMake: document.getElementById('cm_modmake').value.trim(),
      inverterMake: document.getElementById('cm_invmake').value.trim(),
      inverterCapKw: document.getElementById('cm_invcap').value.trim(),
      moduleSerial: document.getElementById('cm_modsn').value.trim(),
      date: document.getElementById('cm_date').value || new Date().toISOString().slice(0, 10),
      inspectionStatus: document.getElementById('cm_insp').value.trim(),
      address: document.getElementById('cm_addr').value.trim()
    };
    const syncPortal = (target) => {
      target.portal = Object.assign({}, target.portal || {}, {
        'Consumer Name': obj.name,
        'Mobile No. of Consumer': obj.phone,
        'Email of Consumer': obj.email,
        'District Name': obj.district,
        'Proposed PV Capacity (kWp)': String(obj.capacityKw),
        'Sanction Load (kWp)': String(obj.sanctionLoadKw),
        'Subsidy Amount (Rs.)': String(obj.subsidyAmount),
        'Application Number': obj.appNo,
        'Consumer Number': obj.consumerNo,
        'Current Status of Application': obj.portalStatus,
        'Loan Applied at Bank': obj.bank,
        'Loan Status : Pending/ Sanctioned/Rejected': obj.loanStatus,
        'Loan Disbursed Amount (First Tranche)': obj.disb1Amount ? String(obj.disb1Amount) : '',
        'Loan First Tranche Disbursal UTR': obj.disb1Utr,
        'Loan Disbursed Amount (Second Tranche)': obj.disb2Amount ? String(obj.disb2Amount) : '',
        'Loan Second Tranche Disbursal UTR': obj.disb2Utr,
        'PV Module Make': obj.moduleMake,
        'PV Module Serial No': obj.moduleSerial,
        'Inverter Make': obj.inverterMake,
        'Inverter Capacity (kW)': obj.inverterCapKw,
        'Inspection Status (Approved/Return)': obj.inspectionStatus,
        'Consumer Address': obj.address
      });
    };
    if (id) {
      const idx = state.customers.findIndex(x => x.id === id);
      if (idx >= 0) {
        Object.assign(state.customers[idx], obj);
        syncPortal(state.customers[idx]);
      }
    } else {
      const newId = 'CUS-' + String(Date.now()).slice(-5);
      const created = Object.assign({ sr: state.customers.length + 1, id: newId, disb1Date: '', disb2Date: '', installDate: '', inspectionDate: '', state: 'UTTAR PRADESH' }, obj);
      syncPortal(created);
      state.customers.push(created);
      state.installations.push({ id: 'INS-' + String(state.installations.length + 1).padStart(3, '0'), customerId: newId, stage: obj.stage, assignedTo: 'Anurag Pandey', targetDate: obj.date, netMeterDone: obj.stage === 'Subsidy Stage', remarks: 'Newly registered' });
    }
    renumberCustomerSerials(state);
    saveState(); closeModal(); render(); toast('Customer & Excel details saved!');
  }

  function openPaymentModal(defaultCustomerId, prefill) {
    const pf = prefill || {};
    const custId = pf.customerId || defaultCustomerId;
    openModal(
      t('advance.addBtn'),
      `<div class="form-grid cols-2">
        <div class="form-group span-2"><label>Customer *</label><select class="form-control" id="pm_cust">${state.customers.map(c => `<option value="${c.id}" ${c.id === custId ? 'selected' : ''}>${window.esc(c.name)} (${c.capacityKw} kWp)</option>`).join('')}</select></div>
        <div class="form-group"><label>Amount (₹) *</label><input class="form-control" id="pm_amt" type="number" min="1" required placeholder="50000" value="${pf.amount || ''}"/></div>
        <div class="form-group"><label>Date *</label><input class="form-control" id="pm_date" type="date" value="${pf.date || new Date().toISOString().slice(0, 10)}"/></div>
        <div class="form-group"><label>Bank Name (Shown Openly) *</label><input class="form-control" id="pm_bank" placeholder="e.g. State Bank of India, PNB, BOB, HDFC" value="${window.esc(pf.bankName || '')}" list="indianBanksList"/>
          <datalist id="indianBanksList">${(window.INDIAN_BANKS || []).map(b => `<option value="${window.esc(b.name)}"></option>`).join('')}</datalist>
        </div>
        <div class="form-group"><label>Payment Mode</label><select class="form-control" id="pm_mode">${['BANK_TRANSFER', 'BANK_LOAN', 'UPI', 'CASH', 'CHEQUE'].map(m => `<option ${pf.mode === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
        <div class="form-group"><label>Milestone</label><select class="form-control" id="pm_mile">${['Booking Advance', '1st Bank Disbursal', '2nd Bank Disbursal', 'Final Settlement'].map(m => `<option ${pf.milestone === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
        <div class="form-group"><label>Reference / UTR (No discounts here)</label><input class="form-control" id="pm_ref" placeholder="UTR-XXXX" value="${window.esc(pf.ref || '')}"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.savePayment()">💾 Generate Receipt &amp; Save</button>`
    );
  }

  function savePayment() {
    const amount = Number(document.getElementById('pm_amt').value) || 0;
    const ref = document.getElementById('pm_ref').value.trim();
    const bankName = (document.getElementById('pm_bank').value || '').trim() || window.detectBankName(ref) || document.getElementById('pm_mode').value;
    if (amount <= 0) return toast('Enter a valid positive amount.', 'error');
    if (/discount/i.test(ref)) return toast('Log discounts in Customer edit — not as Bank Transfer!', 'warn');
    const id = window.nextReceiptId(state.payments);
    const customerId = document.getElementById('pm_cust').value;
    state.payments.push({
      id,
      customerId,
      date: document.getElementById('pm_date').value || new Date().toISOString().slice(0, 10),
      amount,
      mode: document.getElementById('pm_mode').value,
      bankName,
      milestone: document.getElementById('pm_mile').value,
      ref: ref || 'MANUAL'
    });
    const cust = state.customers.find(c => c.id === customerId);
    if (cust && bankName && !/cash/i.test(bankName)) cust.bank = bankName;
    saveState(); closeModal(); render(); toast(`Payment saved (${bankName}) — Receipt ${id}!`);
  }

  function openInvoiceModal() {
    openModal(
      t('billing.newBtn'),
      `<div class="form-grid cols-2">
        <div class="form-group span-2"><label>Customer</label><select class="form-control" id="im_cust">${state.customers.map(c => `<option value="${c.id}">${window.esc(c.name)} (${window.formatINR(getCustomerQuote(c.id))})</option>`).join('')}</select></div>
        <div class="form-group"><label>Total Invoice Value (Incl. GST ₹)</label><input class="form-control" id="im_total" type="number" value="215000"/></div>
        <div class="form-group"><label>GST %</label><select class="form-control" id="im_gst"><option value="12">12%</option><option value="18">18%</option><option value="5">5%</option></select></div>
        <div class="form-group"><label>Tax Mode</label><select class="form-control" id="im_mode"><option value="CGST_SGST">CGST + SGST (UP)</option><option value="IGST">IGST (Inter-State)</option></select></div>
        <div class="form-group"><label>Status</label><select class="form-control" id="im_status"><option>Unpaid</option><option>Partial</option><option>Paid</option></select></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveInvoice()">💾 Create GST Invoice</button>`
    );
  }

  function saveInvoice() {
    const total = Number(document.getElementById('im_total').value) || 0;
    const rate = Number(document.getElementById('im_gst').value) || 12;
    const taxable = Math.round(total / (1 + rate / 100));
    const gstAmount = total - taxable;
    const id = 'INV-2026-' + String(state.invoices.length + 1).padStart(3, '0');
    state.invoices.push({
      id, customerId: document.getElementById('im_cust').value,
      date: new Date().toISOString().slice(0, 10), hsn: '8541',
      taxMode: document.getElementById('im_mode').value,
      taxable, gstRate: rate, gstAmount, total, paid: 0,
      status: document.getElementById('im_status').value, notes: 'Solar PV System'
    });
    saveState(); closeModal(); render(); toast(`GST Invoice ${id} created.`);
  }

  function openAmountModal() {
    openModal(
      t('amount.addBtn'),
      `<div class="form-grid cols-2">
        <div class="form-group"><label>${t('amount.entryType')}</label><select class="form-control" id="am_type"><option value="CREDIT">${t('amount.credit')}</option><option value="DEBIT">${t('amount.debit')}</option></select></div>
        <div class="form-group"><label>${t('amount.amountLabel')}</label><input class="form-control" id="am_amt" type="number" min="1"/></div>
        <div class="form-group"><label>${t('amount.party')}</label><input class="form-control" id="am_party"/></div>
        <div class="form-group"><label>${t('amount.purpose')}</label><input class="form-control" id="am_purpose"/></div>
        <div class="form-group"><label>Mode</label><select class="form-control" id="am_mode"><option>CASH</option><option>UPI</option><option>BANK_TRANSFER</option></select></div>
        <div class="form-group"><label>${t('date')}</label><input class="form-control" id="am_date" type="date" value="${new Date().toISOString().slice(0, 10)}"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveAmount()">💾 ${t('save')}</button>`
    );
  }

  function saveAmount() {
    const party = document.getElementById('am_party').value.trim();
    const amt = Number(document.getElementById('am_amt').value) || 0;
    if (!party || amt <= 0) return toast('Enter party and amount.', 'error');
    state.amountLedger.push({
      id: 'AMT-' + String(state.amountLedger.length + 1).padStart(3, '0'),
      type: document.getElementById('am_type').value,
      party, purpose: document.getElementById('am_purpose').value.trim() || 'General',
      amount: amt, mode: document.getElementById('am_mode').value,
      date: document.getElementById('am_date').value || new Date().toISOString().slice(0, 10)
    });
    saveState(); closeModal(); render(); toast('Cashbook entry added.');
  }

  function openExpenseModal() {
    openModal(
      t('expenses.addBtn'),
      `<div class="form-grid cols-2">
        <div class="form-group"><label>Category</label><select class="form-control" id="ex_cat"><option>Transport & Logistics</option><option>Installation Labour</option><option>Office & Portal Fees</option><option>Material Purchase</option><option>Staff Salary</option></select></div>
        <div class="form-group"><label>Amount (₹) *</label><input class="form-control" id="ex_amt" type="number" min="1"/></div>
        <div class="form-group"><label>Vendor / Paid To</label><input class="form-control" id="ex_vendor"/></div>
        <div class="form-group"><label>Date</label><input class="form-control" id="ex_date" type="date" value="${new Date().toISOString().slice(0, 10)}"/></div>
        <div class="form-group span-2"><label>Notes</label><input class="form-control" id="ex_notes"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveExpense()">💾 ${t('save')}</button>`
    );
  }

  function saveExpense() {
    const amt = Number(document.getElementById('ex_amt').value) || 0;
    if (amt <= 0) return toast('Enter valid amount.', 'error');
    state.expenses.push({
      id: 'EXP-' + String(state.expenses.length + 1).padStart(3, '0'),
      date: document.getElementById('ex_date').value || new Date().toISOString().slice(0, 10),
      category: document.getElementById('ex_cat').value,
      vendor: document.getElementById('ex_vendor').value.trim() || 'Vendor',
      amount: amt, notes: document.getElementById('ex_notes').value.trim()
    });
    saveState(); closeModal(); render(); toast('Expense recorded.');
  }

  function openProductModal(id) {
    const p = id ? state.products.find(x => x.id === id) : null;
    openModal(
      p ? 'Edit Product' : 'Add Solar Product',
      `<div class="form-grid cols-2">
        <div class="form-group span-2"><label>Product Name *</label><input class="form-control" id="pr_name" value="${window.esc(p ? p.name : '')}"/></div>
        <div class="form-group"><label>Category</label><input class="form-control" id="pr_cat" value="${window.esc(p ? p.category : 'Solar Panels')}"/></div>
        <div class="form-group"><label>Brand</label><input class="form-control" id="pr_brand" value="${window.esc(p ? p.brand : '')}"/></div>
        <div class="form-group"><label>Unit Price (₹)</label><input class="form-control" id="pr_price" type="number" value="${p ? p.price : 14500}"/></div>
        <div class="form-group"><label>GST %</label><input class="form-control" id="pr_gst" type="number" value="${p ? p.gst : 12}"/></div>
        <div class="form-group"><label>Current Stock</label><input class="form-control" id="pr_stock" type="number" value="${p ? p.stock : 10}"/></div>
        <div class="form-group"><label>Reorder Level</label><input class="form-control" id="pr_re" type="number" value="${p ? p.reorder : 4}"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveProduct('${id || ''}')">💾 ${t('save')}</button>`
    );
  }

  function saveProduct(id) {
    const name = document.getElementById('pr_name').value.trim();
    if (!name) return toast('Product name required.', 'error');
    const obj = {
      name, category: document.getElementById('pr_cat').value.trim(),
      brand: document.getElementById('pr_brand').value.trim(),
      price: Number(document.getElementById('pr_price').value) || 0,
      gst: Number(document.getElementById('pr_gst').value) || 12,
      stock: Number(document.getElementById('pr_stock').value) || 0,
      reorder: Number(document.getElementById('pr_re').value) || 4
    };
    if (id) {
      const idx = state.products.findIndex(x => x.id === id);
      if (idx >= 0) Object.assign(state.products[idx], obj);
    } else {
      state.products.push(Object.assign({ id: 'PRD-' + String(state.products.length + 1).padStart(2, '0'), hsn: '8541', unit: 'Nos' }, obj));
    }
    saveState(); closeModal(); render(); toast('Product saved.');
  }

  function openStockModal() {
    openModal('Stock In / Out',
      `<div class="form-grid cols-2">
        <div class="form-group span-2"><label>Product</label><select class="form-control" id="st_prd">${state.products.map(p => `<option value="${p.id}">${window.esc(p.name)} (${p.stock} ${p.unit})</option>`).join('')}</select></div>
        <div class="form-group"><label>Type</label><select class="form-control" id="st_dir"><option value="1">Stock In (+)</option><option value="-1">Stock Out (−)</option></select></div>
        <div class="form-group"><label>Quantity</label><input class="form-control" id="st_qty" type="number" min="1" value="5"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.applyStockModal()">Update Stock</button>`
    );
  }

  function openServiceModal() {
    openModal(t('service.addBtn'),
      `<div class="form-grid cols-2">
        <div class="form-group span-2"><label>Customer</label><select class="form-control" id="sv_cust">${state.customers.map(c => `<option value="${c.id}">${window.esc(c.name)}</option>`).join('')}</select></div>
        <div class="form-group span-2"><label>Issue / Request</label><input class="form-control" id="sv_issue" placeholder="Inverter alert / cleaning / earthing check"/></div>
        <div class="form-group"><label>Priority</label><select class="form-control" id="sv_prio"><option>Medium</option><option>High</option><option>Low</option></select></div>
        <div class="form-group"><label>Assign Staff</label><input class="form-control" id="sv_staff" value="Anurag Pandey"/></div>
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${t('cancel')}</button>
       <button class="btn btn-primary" onclick="window.__AE.saveService()">💾 Save Ticket</button>`
    );
  }

  // ==================== 4-ROW REVERSE-GST QUOTATION LOGIC ====================
  function recalcQuote() {
    if (!document.getElementById('qs_total')) return;
    let sumTaxable = 0, sumGst = 0, sumTotal = 0;
    quoteDraftItems.forEach((it, idx) => {
      const c = window.calcQuoteItemReverseGst(it);
      sumTaxable += c.taxableTotal;
      sumGst += c.gstAmount;
      sumTotal += c.total;
      const rateEl = document.getElementById(`q4_rate_${idx}`);
      const taxEl = document.getElementById(`q4_tax_${idx}`);
      const baseEl = document.getElementById(`q4_base_${idx}`);
      if (rateEl) rateEl.textContent = c.rateExGst.toLocaleString('en-IN');
      if (taxEl) taxEl.textContent = `Tax: ${c.gstAmount.toLocaleString('en-IN')}`;
      if (baseEl) baseEl.textContent = `Base: ${c.taxableTotal.toLocaleString('en-IN')}`;
    });
    const disc = Math.max(0, Math.round(Number(quoteDraftDiscount) || 0));
    const grand = Math.max(0, sumTotal - disc);
    const selCust = state.customers.find(x => x.id === quoteDraftCustomerId);
    const subsidy = (selCust && Number(selCust.subsidyAmount) > 0) ? Number(selCust.subsidyAmount) : window.getPMSubsidy(quoteDraftKw);
    const half = Math.round(sumGst / 2);
    document.getElementById('qs_taxable').textContent = window.formatINR(sumTaxable);
    document.getElementById('qs_gst').textContent = `${window.formatINR(sumGst)} (${window.formatINR(half)}+${window.formatINR(sumGst - half)})`;
    document.getElementById('qs_total').textContent = window.formatINR(grand);
    document.getElementById('qs_subsidy').textContent = '− ' + window.formatINR(subsidy);
    document.getElementById('qs_net').textContent = window.formatINR(Math.max(0, grand - subsidy));
    const tgtEl = document.getElementById('qf_target_total');
    if (tgtEl && document.activeElement !== tgtEl) tgtEl.value = grand;
  }

  function saveQuotation(e) {
    e.preventDefault();
    const customerId = document.getElementById('qf_customer').value || quoteDraftCustomerId;
    const kw = Number(quoteDraftKw) || 2;
    const pwatt = Number(quoteDraftPanelWatt) || 545;
    const disc = Math.max(0, Math.round(Number(quoteDraftDiscount) || 0));
    const items = quoteDraftItems.map((it, idx) => Object.assign({}, it, {
      sr: idx + 1,
      qty: Math.max(1, Number(it.qty) || 1),
      gstPct: Math.max(0, Number(it.gstPct) || 0),
      total: Math.max(0, Math.round(Number(it.total) || 0))
    }));
    let taxable = 0, gstAmount = 0, sumTotal = 0;
    items.forEach(it => {
      const c = window.calcQuoteItemReverseGst(it);
      taxable += c.taxableTotal;
      gstAmount += c.gstAmount;
      sumTotal += c.total;
    });
    const total = Math.max(0, sumTotal - disc);
    const effGst = taxable > 0 ? Math.round((gstAmount / taxable) * 100) : 5;

    const record = {
      id: editingQuoteId || ('QTN-' + String(state.quotations.length + 1).padStart(3, '0')),
      customerId,
      date: quoteDraftDate || new Date().toISOString().slice(0, 10),
      systemType: quoteDraftType,
      capacityKw: kw,
      panelWatt: pwatt,
      panelQty: items[0].qty,
      ratePerKw: kw > 0 ? Math.round(total / kw) : 0,
      includeBattery: Number(items[2].total) > 0,
      batteryCount: Number(items[2].total) > 0 ? items[2].qty : 0,
      gstRate: effGst,
      discount: disc,
      taxable,
      gstAmount,
      total,
      items
    };

    if (editingQuoteId) {
      const idx = state.quotations.findIndex(x => x.id === editingQuoteId);
      if (idx >= 0) state.quotations[idx] = record;
      toast(`Quotation ${record.id} updated!`);
      editingQuoteId = null;
    } else {
      state.quotations.push(record);
      toast(`Quotation ${record.id} saved!`);
    }
    const cust = state.customers.find(c => c.id === customerId);
    if (cust) { cust.quoteAmount = total; cust.discount = disc; }
    saveState(); render();
  }

  // ==================== CSV EXPORT / SMART IMPORT (FULL 66-COL PM SURYA GHAR SUPPORT) ====================
  function parseCsvRows(text, delim) {
    const rows = [];
    let row = [], cell = '', inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === delim) { row.push(cell.trim()); cell = ''; }
        else if (ch === '\n' || ch === '\r') {
          if (ch === '\r' && text[i + 1] === '\n') i++;
          row.push(cell.trim()); cell = '';
          if (row.some(v => v !== '')) rows.push(row);
          row = [];
        } else cell += ch;
      }
    }
    if (cell.length || row.length) {
      row.push(cell.trim());
      if (row.some(v => v !== '')) rows.push(row);
    }
    return rows;
  }

  function parsePortalDateIso(val) {
    const v = String(val || '').trim();
    if (!v) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
    const m = v.match(/^(\d{1,2})[-/]([A-Za-z]{3,}|\d{1,2})[-/](\d{4})$/);
    if (!m) return '';
    const months = { jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06', jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12' };
    const dd = m[1].padStart(2, '0');
    const mm = /^\d+$/.test(m[2]) ? m[2].padStart(2, '0') : (months[m[2].slice(0, 3).toLowerCase()] || '01');
    return `${m[3]}-${mm}-${dd}`;
  }

  function exportCustomersCsv() {
    const portalCols = getPortalColumns();
    const rows = state.customers.map(c => {
      const p = c.portal || {};
      return portalCols.map(col => p[col] !== undefined ? p[col] : '')
        .map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',');
    });
    const blob = new Blob(['\ufeff' + portalCols.map(h => `"${h.replace(/"/g, '""')}"`).join(',') + '\n' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Vendor_My_Applications_Updated_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast(`Exported exact ${state.customers.length} rows × ${portalCols.length} columns Excel CSV!`);
  }

  function findDuplicateCustomer(appNo, regNo, consumerNo) {
    const a = String(appNo || '').trim().toLowerCase();
    const rg = String(regNo || '').trim().toLowerCase();
    const ca = String(consumerNo || '').trim().replace(/^'/, '').toLowerCase();
    if (a) {
      const m = state.customers.find(c => String(c.appNo || (c.portal && c.portal['Application Number']) || '').trim().toLowerCase() === a);
      if (m) return { customer: m, reason: 'Application No.' };
    }
    if (rg) {
      const m = state.customers.find(c => String(c.regNo || (c.portal && c.portal['Consumer Registration Number']) || '').trim().toLowerCase() === rg);
      if (m) return { customer: m, reason: 'Reg No.' };
    }
    if (ca) {
      const m = state.customers.find(c => String(c.consumerNo || (c.portal && c.portal['Consumer Number']) || '').trim().replace(/^'/, '').toLowerCase() === ca);
      if (m) return { customer: m, reason: 'Consumer No.' };
    }
    return null;
  }

  function handleCsvUpload(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const fname = file.name || 'uploaded_file';
    const isExcel = /\.(xlsx|xls|ods)$/i.test(fname);

    const processParsedRows = (parsedRows) => {
      const cleanedRows = (parsedRows || []).map(row =>
        Array.isArray(row) ? row.map(cell => String(cell ?? '').trim()) : []
      ).filter(row => row.some(cell => cell !== ''));
      if (cleanedRows.length < 2) return toast('No data rows found in file.', 'error');

      const rawHeaders = cleanedRows[0].map(h => String(h || '').trim());
      const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const targetCols = getPortalColumns();
      const targetNormMap = {};
      targetCols.forEach(tc => { targetNormMap[norm(tc)] = tc; });

      // Map each incoming Excel/CSV header cleanly to the canonical 66 portal columns
      const headerMap = rawHeaders.map(h => {
        if (targetCols.includes(h)) return h;
        const n = norm(h);
        if (targetNormMap[n]) return targetNormMap[n];
        if (n.includes('scheme')) return 'Scheme (PM Surya Ghar/ Scheme 4/Scheme 5)';
        if (n.includes('loanstatus')) return 'Loan Status : Pending/ Sanctioned/Rejected';
        if (n.includes('subsidyreturnto')) return 'Subsidy Return To (Installation / Inspection)';
        return h;
      });
      const mappedColCount = headerMap.filter(h => targetCols.includes(h)).length;

      importFileName = fname;
      importFailedRows = [];
      importPreviewRows = [];
      importMode = 'EXACT_SYNC';
      importConfirmOverwrite = false;
      importOverwriteManual = false;
      importLastSummary = null;
      const seenAppsInFile = new Set();

      cleanedRows.slice(1).forEach((cols, idx) => {
        const rowNum = idx + 2;
        const portal = {};
        targetCols.forEach(tc => { portal[tc] = ''; });
        headerMap.forEach((mappedH, hi) => {
          let v = String(cols[hi] !== undefined ? cols[hi] : '').trim();
          if (mappedH === 'Consumer Number' && v.startsWith("'")) v = v.slice(1).trim();
          if (targetCols.includes(mappedH) || v) portal[mappedH] = v;
        });

        const name = (portal['Consumer Name'] || '').trim();
        const appNo = (portal['Application Number'] || '').trim();
        const regNo = (portal['Consumer Registration Number'] || '').trim();
        const consNo = (portal['Consumer Number'] || '').trim();

        if (!name && !appNo) {
          importFailedRows.push({ rowNum, reason: 'Missing Consumer Name and Application Number' });
          return;
        }

        const dedupKey = (appNo || regNo || consNo).toLowerCase();
        const inFileDup = dedupKey && seenAppsInFile.has(dedupKey);
        if (dedupKey) seenAppsInFile.add(dedupKey);

        const existingDup = findDuplicateCustomer(appNo, regNo, consNo);
        const dupMatch = inFileDup ? { customer: null, reason: 'Duplicate inside file' } : existingDup;

        const kw = parseFloat(String(portal['Proposed PV Capacity (kWp)'] || '0').replace(/[^\d.]/g, '')) || 0;
        const t1 = parseFloat(String(portal['Loan Disbursed Amount (First Tranche)'] || '0').replace(/[^\d.]/g, '')) || 0;
        const t2 = parseFloat(String(portal['Loan Disbursed Amount (Second Tranche)'] || '0').replace(/[^\d.]/g, '')) || 0;

        importPreviewRows.push({
          rowNum,
          mappedColCount,
          portal,
          sr: parseInt(portal['Serial Number'], 10) || (idx + 1),
          name: name || appNo,
          phone: (portal['Mobile No. of Consumer'] || '').trim(),
          capacityKw: kw,
          received: t1 + t2,
          appNo,
          regNo,
          consumerNo: consNo,
          dupMatch: dupMatch ? (dupMatch.customer ? dupMatch.customer.id : 'IN_FILE') : null,
          dupReason: dupMatch ? dupMatch.reason : ''
        });
      });

      render();
      toast(`Preview ready: ${importPreviewRows.length} valid, ${importFailedRows.length} failed (${mappedColCount} cols mapped).`);
    };

    const reader = new FileReader();
    if (isExcel) {
      if (typeof window.XLSX === 'undefined') {
        input.value = '';
        return toast('Excel reader not loaded — please refresh or upload a .csv file.', 'error');
      }
      reader.onload = ev => {
        try {
          const wb = window.XLSX.read(ev.target.result, { type: 'array', raw: false, cellDates: false });
          const firstSheet = wb.SheetNames && wb.SheetNames[0];
          if (!firstSheet) return toast('No sheet found inside Excel file.', 'error');
          const ws = wb.Sheets[firstSheet];
          const aoa = window.XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: false, blankrows: false });
          processParsedRows(aoa);
        } catch (err) {
          console.error('Excel parse error:', err);
          toast('Could not read Excel file — please check file format or save as CSV.', 'error');
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      reader.onload = ev => {
        const text = String(ev.target.result || '').replace(/^\ufeff/, '');
        const firstLine = text.split(/\r?\n/)[0] || '';
        const delim = firstLine.includes('\t') ? '\t' : ',';
        const parsedRows = parseCsvRows(text, delim);
        processParsedRows(parsedRows);
      };
      reader.readAsText(file);
    }
    input.value = '';
  }

  function commitCsvImport() {
    if (!importPreviewRows || !importPreviewRows.length) return;
    const matchedIdsPreview = new Set(importPreviewRows.filter(r => r.dupMatch && r.dupMatch !== 'IN_FILE').map(r => r.dupMatch));
    const hasDups = matchedIdsPreview.size > 0;
    const missingCountPreview = state.customers.filter(c => !matchedIdsPreview.has(c.id)).length;
    if ((importMode === 'OVERWRITE_NON_MANUAL' && hasDups && !importConfirmOverwrite) ||
        (importMode === 'EXACT_SYNC' && (missingCountPreview > 0 || hasDups) && !importConfirmOverwrite)) {
      return toast('Please tick the confirmation checkbox first.', 'warn');
    }

    let added = 0, updated = 0, skipped = 0, removed = 0;
    const failed = importFailedRows.length;
    const today = new Date().toISOString().slice(0, 10);
    const cols = getPortalColumns();
    const editor = getActiveEditorLabel();
    const exactOrderedCustomers = [];
    const keptIds = new Set();
    const existingSnapshot = state.customers.slice();

    importPreviewRows.forEach((r, idx) => {
      if (r.dupMatch === 'IN_FILE') { skipped++; return; }

      if (r.dupMatch) {
        const existing = existingSnapshot.find(c => c.id === r.dupMatch);
        if (!existing) { skipped++; return; }
        keptIds.add(existing.id);
        removeDeletedCustomerKeys(state, existing);
        if (importMode === 'ADD_ONLY') {
          skipped++;
          return;
        }
        if (!existing.portal) existing.portal = {};
        const manualSet = new Set(existing.manualFields || []);
        let changedAny = false;
        cols.forEach(col => {
          // NEVER overwrite original Application Number
          if (col === 'Application Number' && existing.appNo) return;
          const incoming = String(r.portal[col] ?? '').trim();
          const current = String(existing.portal[col] ?? '').trim();
          if (incoming === current) return;
          if (importMode === 'FILL_BLANK') {
            if (!current && incoming) {
              recordAuditEntry(existing, col, current, incoming);
              syncCustomerFromPortal(existing, col, incoming);
              changedAny = true;
            }
          } else if (importMode === 'OVERWRITE_NON_MANUAL' || importMode === 'EXACT_SYNC') {
            if (manualSet.has(col) && !importOverwriteManual) return;
            recordAuditEntry(existing, col, current, incoming);
            syncCustomerFromPortal(existing, col, incoming);
            changedAny = true;
          }
        });
        if (importMode === 'EXACT_SYNC') {
          const fileSr = parseInt(r.portal && r.portal['Serial Number'], 10);
          if (fileSr > 0) existing.sr = fileSr;
          exactOrderedCustomers.push(existing);
        }
        if (changedAny) {
          existing.updatedAt = new Date().toISOString();
          existing.updatedBy = `${editor} (${importMode === 'EXACT_SYNC' ? 'Exact Sync' : 'CSV Sync'})`;
          updated++;
        } else {
          skipped++;
        }
        return;
      }

      // Brand-new customer record
      const p = r.portal || {};
      const nextSr = state.customers.reduce((mx, c) => Math.max(mx, Number(c.sr) || 0), 0) + 1;
      const sr = r.sr || nextSr;
      const id = 'CUS-' + String(nextSr).padStart(3, '0') + '-' + String(idx + 1) + String(Math.floor(Math.random() * 90 + 10));
      const pStatus = p['Current Status of Application'] || 'Pending';
      const stage = /agreement/i.test(pStatus) ? 'Agreement' : (/subsidy/i.test(pStatus) ? 'Subsidy Stage' : 'Installation');
      const subDate = parsePortalDateIso(p['Application Submitted Date']) || today;
      const newCust = {
        sr, id, name: r.name, phone: r.phone,
        email: p['Email of Consumer'] || '',
        address: p['Consumer Address'] || '',
        district: p['District Name'] || '',
        state: p['State Name'] || '',
        appNo: r.appNo, regNo: r.regNo || r.appNo,
        consumerNo: r.consumerNo, capacityKw: r.capacityKw,
        sanctionLoadKw: parseFloat(p['Sanction Load (kWp)']) || 0,
        systemType: 'ON-GRID', date: subDate,
        quoteAmount: 0, discount: 0,
        subsidyAmount: Math.round(parseFloat(String(p['Subsidy Amount (Rs.)'] || '0').replace(/[^\d.]/g, '')) || 0),
        portalStatus: pStatus, stage,
        bank: p['Loan Applied at Bank'] || '',
        loanTaken: p['Loan Taken (Yes/No)'] || '',
        loanStatus: p['Loan Status : Pending/ Sanctioned/Rejected'] || '',
        disb1Amount: 0, disb1Date: '', disb1Utr: '',
        disb2Amount: 0, disb2Date: '', disb2Utr: '',
        installDate: '', moduleMake: '', moduleSerial: '',
        inverterMake: '', inverterCapKw: '', inspectionStatus: '', inspectionDate: '',
        portal: Object.assign({}, p),
        manualFields: [],
        updatedAt: new Date().toISOString(),
        updatedBy: `${editor} (File Import)`,
        history: [{ at: new Date().toISOString(), user: editor, field: 'File Import', from: '', to: `Added from ${importFileName || 'Excel/CSV'} (${r.appNo || r.name})` }]
      };
      removeDeletedCustomerKeys(state, newCust);
      state.customers.push(newCust);
      keptIds.add(newCust.id);
      if (importMode === 'EXACT_SYNC') exactOrderedCustomers.push(newCust);
      state.installations.push({
        id: 'INS-' + String(nextSr).padStart(3, '0') + '-' + String(idx + 1),
        customerId: id, stage,
        assignedTo: nextSr % 2 === 1 ? 'Anurag Pandey' : 'Vikas Kumar',
        targetDate: parsePortalDateIso(p['Solar Plant Installation Date']) || subDate,
        netMeterDone: /approved/i.test(p['Inspection Status (Approved/Return)'] || ''),
        subsidyClaimed: Boolean((p['Subsidy Redeem Date'] || '').trim()),
        remarks: `Portal: ${pStatus}`
      });
      // Sync tranches, installation & inspection fields cleanly through unified helper
      ['Loan Disbursed Date (First Tranche)', 'Loan First Tranche Disbursal UTR', 'Loan Disbursed Amount (First Tranche)',
       'Loan Disbursed Date (Second Tranche)', 'Loan Second Tranche Disbursal UTR', 'Loan Disbursed Amount (Second Tranche)',
       'Solar Plant Installation Date', 'PV Module Make', 'PV Module Serial No',
       'Inverter Make', 'Inverter Capacity (kW)', 'Inspection Status (Approved/Return)', 'Inspection Date'
      ].forEach(col => syncCustomerFromPortal(newCust, col, p[col] || ''));
      added++;
    });

    if (importMode === 'EXACT_SYNC') {
      const removedCustomers = existingSnapshot.filter(c => !keptIds.has(c.id));
      removedCustomers.forEach(mc => recordDeletedCustomerKeys(state, mc));
      removed = removedCustomers.length;
      const removedIds = new Set(removedCustomers.map(mc => mc.id));
      if (removedIds.size > 0) {
        state.installations = (state.installations || []).filter(i => !removedIds.has(i.customerId));
        if (selectedProfileCustomerId && removedIds.has(selectedProfileCustomerId)) {
          selectedProfileCustomerId = null;
          profileEditMode = false;
          profileDraft = null;
        }
      }
      state.customers = exactOrderedCustomers;
      renumberCustomerSerials(state);
      state.hasExactCsvSync = true;
      state.portalSeedVersion = window.PORTAL_SEED_VERSION || '2026-12-29-48csv';
    }

    renumberCustomerSerials(state);

    const modeLabel = importMode === 'EXACT_SYNC'
      ? 'Exact Sync (File Match)'
      : (importMode === 'ADD_ONLY' ? 'Safe Add Only' : (importMode === 'FILL_BLANK' ? 'Fill Blank Fields Only' : 'Update Matched Records'));
    importLastSummary = { added, updated, removed, skipped, failed, modeLabel };
    importPreviewRows = null;
    importFailedRows = [];
    importFileName = '';
    importConfirmOverwrite = false;
    importOverwriteManual = false;
    state.isSampleData = false;
    saveState();
    render();
    toast(removed
      ? `Exact Sync complete — Total: ${state.customers.length} (Added: ${added}, Updated: ${updated}, Removed: ${removed})`
      : `Import complete — Total: ${state.customers.length} (Added: ${added}, Updated: ${updated}, Skipped: ${skipped}, Failed: ${failed})`);
  }

  // ==================== SCANNABLE UPI QR & VENDOR TERMS HELPERS ====================
  function buildUpiUri(amount, note) {
    const b = state.business;
    const pa = (b.upiId || '').trim();
    if (!pa) return '';
    const pn = encodeURIComponent(b.name || 'ARYA ENTERPRISES');
    const tn = encodeURIComponent((note || 'Solar Payment').slice(0, 48));
    const amtPart = Number(amount) > 0 ? `&am=${Number(amount).toFixed(2)}` : '';
    return `upi://pay?pa=${encodeURIComponent(pa)}&pn=${pn}${amtPart}&cu=INR&tn=${tn}`;
  }

  function buildQrHtml(amount, note, compact = false) {
    const b = state.business;
    if (b.customQrDataUrl) {
      return `<img src="${b.customQrDataUrl}" alt="Payment QR Code" style="${compact ? 'width:96px;height:96px;object-fit:contain;' : 'width:210px;height:210px;object-fit:contain;'}"/>`;
    }
    const upiUri = buildUpiUri(amount, note);
    if (typeof window.qrcode === 'function' && upiUri) {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(upiUri);
        qr.make();
        return qr.createSvgTag(compact ? 3 : 6, 2);
      } catch (e) { /* fallback below */ }
    }
    // Clear sample placeholder (never misleads customers with a fake live UPI ID)
    const size = compact ? 96 : 200;
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Setup Placeholder">
      <rect width="120" height="120" rx="8" fill="#f3fbf5" stroke="#0b5d1e" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="14" y="14" width="24" height="24" fill="none" stroke="#0b5d1e" stroke-width="4"/>
      <rect x="21" y="21" width="10" height="10" fill="#0b5d1e"/>
      <rect x="82" y="14" width="24" height="24" fill="none" stroke="#0b5d1e" stroke-width="4"/>
      <rect x="89" y="21" width="10" height="10" fill="#0b5d1e"/>
      <rect x="14" y="82" width="24" height="24" fill="none" stroke="#0b5d1e" stroke-width="4"/>
      <rect x="21" y="89" width="10" height="10" fill="#0b5d1e"/>
      <text x="60" y="61" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0b5d1e">SET UPI ID</text>
      <text x="60" y="72" text-anchor="middle" font-size="7" font-weight="700" fill="#55685d">or Upload QR</text>
      <text x="60" y="82" text-anchor="middle" font-size="6.5" fill="#55685d">in Settings</text>
    </svg>`;
  }

  function buildTermsHtml() {
    const raw = (state.business.termsAndConditions || (window.DEFAULT_TERMS_AND_CONDITIONS || []).join('\n')).trim();
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    return `
      <div class="a4-tc-box">
        <h4>Terms &amp; Conditions</h4>
        <ol>${lines.map(l => `<li>${window.esc(l)}</li>`).join('')}</ol>
      </div>`;
  }

  function openQrPayModal(presetAmt, presetNote) {
    const b = state.business;
    const amt = Number(presetAmt) > 0 ? Number(presetAmt) : '';
    const note = presetNote || `Solar Payment - ${b.name}`;
    const hasLiveQr = Boolean((b.upiId || '').trim() || b.customQrDataUrl);
    openModal(
      `Online Payment — Scan UPI QR`,
      `<div class="qr-pay-card">
        <div style="font-size:17px;font-weight:900;color:var(--green-800);">${window.esc(b.name)}</div>
        <div style="font-size:12px;color:var(--text-muted);">${window.esc(b.bankName || '')}${b.branch ? ' · ' + window.esc(b.branch) : ''}</div>
        <div class="qr-box" id="qrLiveBox">${buildQrHtml(amt, note, false)}</div>
        <div id="qrAmtCaption" style="font-size:14px;font-weight:900;color:var(--green-900);">${amt ? 'Payable: ' + window.formatINR(amt) : 'Any Amount (Enter below)'}</div>
        ${b.upiId ? `<div class="badge badge-green" style="font-size:12.5px;padding:4px 12px;">UPI ID: ${window.esc(b.upiId)}</div>` : `<div class="badge badge-amber">Set your real UPI ID or upload your QR photo in Settings</div>`}
        <div class="qr-apps-row">
          <span class="badge badge-purple">PhonePe</span>
          <span class="badge badge-blue">Google Pay</span>
          <span class="badge badge-teal">Paytm</span>
          <span class="badge badge-green">BHIM UPI</span>
        </div>
        <div class="form-grid cols-2" style="width:100%;margin-top:8px;text-align:left;">
          <div class="form-group"><label>Amount (₹ Optional)</label><input class="form-control" id="qr_amt_in" type="number" min="0" value="${amt}" placeholder="e.g. 50000" oninput="window.__AE.refreshQrModal()"/></div>
          <div class="form-group"><label>Note / Customer Name</label><input class="form-control" id="qr_note_in" value="${window.esc(note)}" oninput="window.__AE.refreshQrModal()"/></div>
        </div>
        ${hasLiveQr ? '' : `<button class="btn btn-sm btn-soft-blue" onclick="window.__AE.closeModal();window.__AE.navigate('settings');">⚙ Open Settings to Add Real UPI ID / QR Photo</button>`}
      </div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">Close</button>
       <button class="btn btn-primary" onclick="window.print()">🖨 Print QR Standee</button>`
    );
  }

  // ==================== OFFICIAL ARYA ENTERPRISES LETTERHEAD RENDERER ====================
  function renderFourRowLetterheadRows(items) {
    return items.map((it, idx) => {
      const c = window.calcQuoteItemReverseGst(it);
      const dcrText = (it.dcrCode || '').trim();
      return `<tr>
        <td class="ctr"><strong>${idx + 1}</strong></td>
        <td>
          <div class="q4-title">${window.esc(it.title)}</div>
          ${it.spec ? `<div class="q4-spec">${window.esc(it.spec)}</div>` : ''}
          ${dcrText ? `<div class="q4-dcr">${window.esc(it.dcrPrefix || '')}${window.esc(dcrText)}</div>` : ''}
        </td>
        <td>${window.esc(it.make || '—')}</td>
        <td class="ctr" style="font-family:ui-monospace,monospace;font-weight:700;">${window.esc(it.hsn || '—')}</td>
        <td class="ctr"><strong>${c.qty} ${window.esc(it.unit || 'PCS')}</strong></td>
        <td class="num">${c.rateExGst.toLocaleString('en-IN')}</td>
        <td class="ctr">${c.gstPct}%</td>
        <td class="num q4-total-val">${c.total.toLocaleString('en-IN')}</td>
      </tr>`;
    }).join('');
  }

  function buildSlabGstSummaryHtml(items, discount, showSubsidy, kw) {
    const slabs = {};
    let totalTaxable = 0, totalGst = 0, sumTotal = 0;
    items.forEach(it => {
      const c = window.calcQuoteItemReverseGst(it);
      if (c.total <= 0) return;
      const key = String(c.gstPct);
      if (!slabs[key]) slabs[key] = { pct: c.gstPct, taxable: 0, gst: 0, total: 0 };
      slabs[key].taxable += c.taxableTotal;
      slabs[key].gst += c.gstAmount;
      slabs[key].total += c.total;
      totalTaxable += c.taxableTotal;
      totalGst += c.gstAmount;
      sumTotal += c.total;
    });
    const slabKeys = Object.keys(slabs).sort((a, b) => Number(a) - Number(b));
    const disc = Math.max(0, Math.round(Number(discount) || 0));
    const grandTotal = Math.max(0, sumTotal - disc);
    const sub = showSubsidy ? window.getPMSubsidy(kw) : 0;

    const slabsHtml = slabKeys.map(k => {
      const s = slabs[k];
      const half = Math.round(s.gst / 2);
      return `<div class="lh-slab-block">
        <div class="lh-sum-row taxable"><span>${s.pct}% GST Taxable Amount:</span><span>${window.formatINR(s.taxable)}</span></div>
        <div class="lh-sum-row"><span>CGST (Central Tax ${(s.pct / 2).toFixed(s.pct % 2 ? 1 : 0)}%):</span><span>${window.formatINR(half)}</span></div>
        <div class="lh-sum-row"><span>SGST (UP State Tax ${(s.pct / 2).toFixed(s.pct % 2 ? 1 : 0)}%):</span><span>${window.formatINR(s.gst - half)}</span></div>
        <div class="lh-sum-row subtotal"><span>Total (${s.pct}% GST Items):</span><span>${window.formatINR(s.total)}</span></div>
      </div>`;
    }).join('');

    return `
      <div class="lh-gst-box">
        <div>
          ${slabsHtml}
          <div class="lh-sum-row"><span>Total Taxable Value:</span><strong>${window.formatINR(totalTaxable)}</strong></div>
          <div class="lh-sum-row"><span>Total GST (CGST + SGST):</span><strong>${window.formatINR(totalGst)}</strong></div>
          ${disc > 0 ? `<div class="lh-sum-row" style="color:#b45309;"><span>Discount:</span><strong>− ${window.formatINR(disc)}</strong></div>` : ''}
        </div>
        <div>
          <div class="lh-grand-strip">
            <span>GRAND TOTAL:</span>
            <span>${window.formatINR(grandTotal)}</span>
          </div>
          ${showSubsidy && sub > 0 ? `<div class="lh-subsidy-strip"><span>PM Surya Ghar Subsidy (DBT): − ${window.formatINR(sub)}</span><span>Net: ${window.formatINR(Math.max(0, grandTotal - sub))}</span></div>` : ''}
        </div>
      </div>`;
  }

  function renderOfficialLetterheadDoc({ docTitle, docNoLabel, docNo, date, customer, kw, systemType, items, discount = 0, qrAmount = 0, showSubsidy = false }) {
    const b = state.business;
    const c = customer || { name: 'Customer', phone: '', address: '', consumerNo: '' };
    const sumTotal = items.reduce((s, it) => s + window.calcQuoteItemReverseGst(it).total, 0);
    const grandTotal = Math.max(0, sumTotal - Math.max(0, Math.round(Number(discount) || 0)));
    const rawTerms = (b.termsAndConditions || (window.DEFAULT_TERMS_AND_CONDITIONS || []).join('\n')).trim();
    const termLines = rawTerms.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const signHtml = b.customSealDataUrl
      ? `<img class="lh-sign-img" src="${b.customSealDataUrl}" alt="Authorised Signatory"/>`
      : `<img class="lh-sign-img" src="assets/vendor_sign_stamp.png" alt="For ARYA ENTERPRISES — Alok K. Pandey Proprietor"/>`;
    const phaseLabel = Number(kw) >= 5 ? 'Three Phase (415V)' : (b.defaultPhase || 'Single Phase (230V)');
    const discomLabel = b.defaultDiscom || 'PuVVNL (Purvanchal Vidyut Vitran Nigam)';
    const qrHtml = buildQrHtml(qrAmount > 0 ? qrAmount : grandTotal, `${docNo} ${c.name}`, true);

    return `
      <div class="lh-page">
        <img class="lh-header-img" src="assets/letterhead_header.png" alt="ARYA ENTERPRISES Letterhead Header"/>
        <div class="lh-body">
          <div class="lh-title-strip">
            <span class="lh-doc-type">${window.esc(docTitle)}</span>
            <span class="lh-meta">${window.esc(docNoLabel)}: <strong>${window.esc(docNo)}</strong> &nbsp;·&nbsp; Date: <strong>${window.esc(date)}</strong> &nbsp;·&nbsp; Seller GSTIN: <strong>${window.esc(b.gstin)}</strong></span>
          </div>

          <div class="lh-info-grid">
            <div class="lh-info-box">
              <div class="lh-box-head">${showSubsidy ? 'Quoted To (Customer / Buyer Details):' : 'Billed To (Customer / Buyer Details):'}</div>
              <div class="lh-buyer-name">${window.esc(String(c.name || '').toUpperCase())}</div>
              <div style="color:#374151;margin-bottom:3px;">${window.esc(c.address || 'Prayagraj, Uttar Pradesh')}</div>
              <div><strong>Phone:</strong> ${window.esc(c.phone || '—')} &nbsp;&nbsp; <strong>Electricity A/c ID:</strong> ${window.esc(c.consumerNo || '—')}</div>
            </div>
            <div class="lh-info-box">
              <div class="lh-box-head">Solar Plant Technical Profile:</div>
              <div class="lh-tech-row"><span>Plant Capacity:</span><strong>${window.esc(kw)} kWp</strong></div>
              <div class="lh-tech-row"><span>System Type:</span><strong>${window.esc(systemType || 'HYBRID')} Solar System</strong></div>
              <div class="lh-tech-row"><span>Supply Phase:</span><strong>${window.esc(phaseLabel)}</strong></div>
              <div class="lh-tech-row"><span>DISCOM:</span><strong>${window.esc(discomLabel)}</strong></div>
            </div>
          </div>

          <div class="q4-wrap">
            <table class="q4-table">
              <thead>
                <tr>
                  <th class="ctr" style="width:28px;">#</th>
                  <th>Item Description &amp; Technical Specification</th>
                  <th style="width:110px;">Make / Brand</th>
                  <th class="ctr" style="width:74px;">HSN/SAC</th>
                  <th class="ctr" style="width:58px;">Qty</th>
                  <th class="num" style="width:74px;">Rate (₹)</th>
                  <th class="ctr" style="width:46px;">GST%</th>
                  <th class="num" style="width:82px;">Total (₹)</th>
                </tr>
              </thead>
              <tbody>${renderFourRowLetterheadRows(items)}</tbody>
            </table>
          </div>

          <div class="lh-words-bar">
            <strong>TOTAL AMOUNT IN WORDS:</strong> <em>${window.esc(window.numberToWordsINR(grandTotal))}</em>
          </div>

          <div class="lh-bottom-grid">
            <div class="lh-bank-box">
              <div class="lh-bank-lines">
                <div class="lh-bank-head">BANK DETAILS FOR NEFT / RTGS / UPI PAYMENT:</div>
                <div><strong>Bank Name:</strong> ${window.esc(b.bankName || 'PUNJAB NATIONAL BANK')}</div>
                <div><strong>A/c Holder Name:</strong> ${window.esc(b.accountHolder || b.name || 'ARYA ENTERPRISES')}</div>
                <div><strong>Account No.:</strong> <strong style="letter-spacing:0.03em;">${window.esc(b.accountNo || '1006002100110020')}</strong></div>
                <div><strong>IFSC Code:</strong> <strong>${window.esc(b.ifsc || 'PUNB0100600')}</strong></div>
                <div><strong>UPI ID:</strong> <span class="lh-upi">${window.esc(b.upiId || '9415819903m@pnb')}</span></div>
              </div>
              <div class="lh-pnb-qr-card">
                <div class="lh-pnb-qr-badge">pnb UPI</div>
                <div class="qr-svg-wrap">${qrHtml}</div>
                <div class="lh-pnb-qr-upi">${window.esc(b.upiId || '9415819903m@pnb')}</div>
              </div>
            </div>
            ${buildSlabGstSummaryHtml(items, discount, showSubsidy, kw)}
          </div>

          <div class="lh-tc-sign-row">
            <div class="lh-tc-box">
              <h4>Terms &amp; Conditions</h4>
              <div class="lh-eoe">E. &amp; O.E.</div>
              <ol>${termLines.map(l => `<li>${window.esc(l)}</li>`).join('')}</ol>
              <div class="lh-tc-note">Note: 5 Years Free Maintenance &amp; 25 Years Solar Panel Linear Performance Warranty.</div>
            </div>
            <div class="lh-sign-area">
              ${signHtml}
            </div>
          </div>
        </div>
        <img class="lh-footer-img" src="assets/letterhead_footer.png" alt="Solar EPC | Solar Power Solutions | Clean Energy | Green India"/>
      </div>`;
  }

  // Printable Modals (Quotation, Receipt, Invoice)
  function printDocModal(title, html) {
    openModal(title, `<div style="padding:4px 0;">${html}</div>`,
      `<button class="btn btn-outline" onclick="window.__AE.closeModal()">Close</button>
       <button class="btn btn-primary" onclick="window.print()">🖨 ${t('print')}</button>`, 'wide');
  }

  function previewDraftQuotation() {
    const c = state.customers.find(x => x.id === (document.getElementById('qf_customer')?.value || quoteDraftCustomerId)) || { name: 'Customer', phone: '', address: '', consumerNo: '' };
    const sumTotal = quoteDraftItems.reduce((s, it) => s + window.calcQuoteItemReverseGst(it).total, 0);
    const grand = Math.max(0, sumTotal - Number(quoteDraftDiscount || 0));
    printDocModal(
      `Quotation Preview (${editingQuoteId || 'DRAFT'})`,
      renderOfficialLetterheadDoc({
        docTitle: 'SOLAR QUOTATION / ESTIMATE',
        docNoLabel: 'Quote No',
        docNo: editingQuoteId || 'AE/2026-27/QTN-DRAFT',
        date: quoteDraftDate,
        customer: c,
        kw: quoteDraftKw,
        systemType: quoteDraftType,
        items: quoteDraftItems,
        discount: quoteDraftDiscount,
        qrAmount: Math.round(grand * 0.1),
        showSubsidy: true
      })
    );
  }

  function printQuotation(id) {
    const q = state.quotations.find(x => x.id === id); if (!q) return;
    const c = state.customers.find(x => x.id === q.customerId) || { name: q.customerId, phone: '', address: '', consumerNo: '' };
    const items = ensureFourRowItems(q);
    printDocModal(
      `Quotation ${q.id}`,
      renderOfficialLetterheadDoc({
        docTitle: 'SOLAR QUOTATION / ESTIMATE',
        docNoLabel: 'Quote No',
        docNo: `AE/2026-27/${q.id}`,
        date: q.date,
        customer: c,
        kw: q.capacityKw,
        systemType: q.systemType,
        items,
        discount: q.discount || 0,
        qrAmount: Math.round(q.total * 0.1),
        showSubsidy: true
      })
    );
  }

  function printReceipt(id) {
    const p = state.payments.find(x => x.id === id); if (!p) return;
    const c = state.customers.find(x => x.id === p.customerId) || { name: p.customerId, phone: '', address: '' };
    const b = state.business;
    const signHtml = b.customSealDataUrl
      ? `<img class="lh-sign-img" src="${b.customSealDataUrl}" alt="Authorised Signatory"/>`
      : `<img class="lh-sign-img" src="assets/vendor_sign_stamp.png" alt="For ARYA ENTERPRISES"/>`;
    printDocModal(`Payment Receipt ${p.id}`, `
      <div class="lh-page">
        <img class="lh-header-img" src="assets/letterhead_header.png" alt="ARYA ENTERPRISES Header"/>
        <div class="lh-body">
          <div class="lh-title-strip">
            <span class="lh-doc-type">PAYMENT RECEIPT</span>
            <span class="lh-meta">Receipt No: <strong>${window.esc(p.id)}</strong> &nbsp;·&nbsp; Date: <strong>${window.formatDisplayDate(p.date)}</strong> &nbsp;·&nbsp; GSTIN: <strong>${window.esc(b.gstin)}</strong></span>
          </div>
          <div class="lh-info-box" style="margin:12px 0;padding:14px 16px;font-size:12.5px;line-height:1.7;">
            Received with thanks from <strong>${window.esc(c.name)}</strong> a sum of <strong style="color:#0b5d1e;font-size:14px;">${window.formatINR(p.amount)}</strong>
            (<em>${window.esc(window.numberToWordsINR(p.amount))}</em>) via <strong>${window.esc(p.bankName || p.mode)}</strong>
            (${window.esc(p.mode)}, Ref/UTR: <strong>${window.esc(p.ref || '—')}</strong>) towards <strong>${window.esc(p.milestone || 'Solar System Payment')}</strong>.
          </div>
          <div class="lh-tc-sign-row" style="margin-top:26px;">
            <div class="lh-bank-lines">
              <div class="lh-bank-head">Official Bank Account:</div>
              <div><strong>${window.esc(b.bankName)}</strong> · A/c: <strong>${window.esc(b.accountNo)}</strong> · IFSC: <strong>${window.esc(b.ifsc)}</strong> · UPI: <span class="lh-upi">${window.esc(b.upiId)}</span></div>
            </div>
            <div class="lh-sign-area">${signHtml}</div>
          </div>
        </div>
        <img class="lh-footer-img" src="assets/letterhead_footer.png" alt="ARYA ENTERPRISES Footer"/>
      </div>`);
  }

  function printInvoice(id) {
    const inv = state.invoices.find(x => x.id === id); if (!inv) return;
    const c = state.customers.find(x => x.id === inv.customerId) || { name: inv.customerId, phone: '', address: '', consumerNo: '' };
    const items = (Array.isArray(inv.items) && inv.items.length === 4)
      ? inv.items
      : [{
          sr: 1, key: 'solar', title: inv.notes || 'SOLAR POWER GENERATING SYSTEM',
          spec: `Complete Solar Rooftop System (HSN ${inv.hsn || '85414300'})`,
          dcrPrefix: '', dcrCode: '', make: 'ARYA ENTERPRISES', hsn: inv.hsn || '85414300',
          qty: 1, unit: 'SET', gstPct: Number(inv.gstRate) || 5, total: Number(inv.total) || 0
        }];
    const bal = Math.max(0, (Number(inv.total) || 0) - (Number(inv.paid) || 0));
    printDocModal(
      `Tax Invoice ${inv.id}`,
      renderOfficialLetterheadDoc({
        docTitle: 'TAX INVOICE / GST BILL (ORIGINAL FOR RECIPIENT)',
        docNoLabel: 'Invoice No',
        docNo: `AE/2026-27/${inv.id}`,
        date: inv.date,
        customer: c,
        kw: c.capacityKw || 2,
        systemType: c.systemType || 'HYBRID',
        items,
        discount: inv.discount || 0,
        qrAmount: bal > 0 ? bal : inv.total,
        showSubsidy: false
      })
    );
  }

  // ==================== SCROLL PRESERVATION ENGINE ====================
  let lastRenderViewKey = '';
  let lastProfileTabsScrollLeft = 0;

  function updateCloudPillsInPlace() {
    const cloudSt = window.__AE_CLOUD ? window.__AE_CLOUD.getStatus() : { ready: false, user: null };
    document.querySelectorAll('.cloud-pill').forEach(btn => {
      if (cloudSt.user) {
        btn.classList.add('synced');
        btn.title = 'Cloud Synced';
        btn.setAttribute('onclick', 'window.__AE.openCloudModal()');
        btn.textContent = '☁ ' + (cloudSt.user.email || 'Synced').split('@')[0];
      } else {
        btn.classList.remove('synced');
        btn.title = 'Save & access from any mobile/laptop';
        btn.setAttribute('onclick', 'window.__AE.cloudSignIn()');
        btn.textContent = '☁ ' + (state.lang === 'hi' ? 'क्लाउड सेव' : 'Cloud Sync');
      }
    });
  }

  function captureMainScroll(main) {
    const snap = {
      winX: window.scrollX || 0,
      winY: window.scrollY || 0,
      excelLeft: 0,
      excelTop: 0,
      tableWraps: [],
      pfTabsLeft: lastProfileTabsScrollLeft
    };
    const xl = main.querySelector('.excel-sheet-scroll');
    if (xl) {
      snap.excelLeft = xl.scrollLeft;
      snap.excelTop = xl.scrollTop;
    }
    main.querySelectorAll('.table-wrap').forEach(el => {
      snap.tableWraps.push({ left: el.scrollLeft, top: el.scrollTop });
    });
    const pt = main.querySelector('.pf-tabs-bar');
    if (pt) {
      snap.pfTabsLeft = pt.scrollLeft;
      lastProfileTabsScrollLeft = pt.scrollLeft;
    }
    return snap;
  }

  function restoreMainScroll(main, snap, sameView, sameProfile) {
    const apply = () => {
      if (sameView) {
        const xl = main.querySelector('.excel-sheet-scroll');
        if (xl) {
          xl.scrollLeft = snap.excelLeft;
          xl.scrollTop = snap.excelTop;
        }
        const wraps = main.querySelectorAll('.table-wrap');
        snap.tableWraps.forEach((pos, idx) => {
          if (wraps[idx]) {
            wraps[idx].scrollLeft = pos.left;
            wraps[idx].scrollTop = pos.top;
          }
        });
      }
      if (sameProfile) {
        const pt = main.querySelector('.pf-tabs-bar');
        if (pt) pt.scrollLeft = snap.pfTabsLeft;
      }
      if (sameView && (snap.winX || snap.winY)) {
        window.scrollTo(snap.winX, snap.winY);
      }
    };
    apply();
    requestAnimationFrame(apply);
  }

  function bindScrollTrackers(main) {
    const pt = main.querySelector('.pf-tabs-bar');
    if (pt) {
      pt.addEventListener('scroll', () => { lastProfileTabsScrollLeft = pt.scrollLeft; }, { passive: true });
    }
  }

  // ==================== MAIN RENDER ====================
  function render() {
    const main = document.getElementById('mainView');
    const viewKey = `${currentTab}|${selectedProfileCustomerId || ''}|${customerViewMode}|${customerColGroup}`;
    const profileKey = `${currentTab}|${selectedProfileCustomerId || ''}`;
    const sameView = viewKey === lastRenderViewKey;
    const sameProfile = selectedProfileCustomerId && lastRenderViewKey.startsWith(profileKey + '|');
    const snap = captureMainScroll(main);
    if (!sameProfile) lastProfileTabsScrollLeft = 0;

    renderChrome();
    const views = {
      dashboard: renderDashboard,
      customer: renderCustomer,
      quotation: renderQuotation,
      billing: renderBilling,
      advance: renderAdvance,
      amount: renderAmount,
      receipt: renderReceipt,
      products: renderProducts,
      inventory: renderInventory,
      installation: renderInstallation,
      expenses: renderExpenses,
      reports: renderReports,
      service: renderService,
      settings: renderSettings,
      excel: renderExcel,
      whatsapp: renderWhatsapp,
      agreement: renderAgreement
    };
    main.innerHTML = (views[currentTab] || renderDashboard)();
    lastRenderViewKey = viewKey;
    bindScrollTrackers(main);
    if (sameView || sameProfile) {
      restoreMainScroll(main, snap, sameView, sameProfile);
    }
    if (currentTab === 'quotation' && quoteFormOpen) recalcQuote(false);
  }

  // Expose API cleanly
  window.__AE = {
    navigate, toggleSidebar, closeMobileSidebar, closeModal,
    setRole(r) { state.role = r; saveState(); render(); toast(`Switched view role to ${r}`); },
    toggleLang() { state.lang = state.lang === 'hi' ? 'en' : 'hi'; saveState(); render(); },
    setChartFilter(v) { chartFilter = v; render(); },
    toggleChartTotal() { chartShowTotal = !chartShowTotal; render(); },
    setCustomerSearch(v) {
      customerSearch = v;
      render();
      const inp = document.querySelector('.cx-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
    },
    setCustomerFilter(v) { customerFilter = v; render(); },
    setCustomerColGroup(g) { customerColGroup = g; render(); },
    setCustomerViewMode(m) { customerViewMode = m; render(); },
    openCustomerProfile(id, startInEdit = false) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      currentTab = 'customer';
      selectedProfileCustomerId = id;
      profileActiveTab = startInEdit ? 'consumer' : 'overview';
      profileEditMode = Boolean(startInEdit);
      profileDraft = startInEdit ? Object.assign({}, c.portal || {}) : null;
      closeModal();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    closeCustomerProfile() {
      selectedProfileCustomerId = null;
      profileEditMode = false;
      profileDraft = null;
      render();
    },
    setProfileTab(tabId) {
      profileActiveTab = tabId;
      render();
    },
    enterProfileEdit() {
      const c = state.customers.find(x => x.id === selectedProfileCustomerId);
      if (!c) return;
      profileEditMode = true;
      profileDraft = Object.assign({}, c.portal || {});
      if (profileActiveTab === 'overview') profileActiveTab = 'consumer';
      render();
    },
    cancelProfileEdit() {
      profileEditMode = false;
      profileDraft = null;
      render();
      toast('Edit cancelled — no changes saved.');
    },
    updateProfileDraftField(col, val) {
      if (!profileDraft) return;
      profileDraft[col] = val;
    },
    saveProfileEdit() {
      const c = state.customers.find(x => x.id === selectedProfileCustomerId);
      if (!c || !profileDraft) return;
      const cols = getPortalColumns();
      let changedCount = 0;
      cols.forEach(col => {
        if (col === 'Application Number' && c.appNo) return; // immutable original Application Number
        const prev = String((c.portal && c.portal[col]) ?? '').trim();
        const next = String(profileDraft[col] ?? '').trim();
        if (prev !== next) {
          recordAuditEntry(c, col, prev, next);
          syncCustomerFromPortal(c, col, next);
          changedCount++;
        }
      });
      profileEditMode = false;
      profileDraft = null;
      if (changedCount > 0) {
        customerLastSaved = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        saveState();
        toast(`Saved ${changedCount} updated field(s) — logged to History!`);
      } else {
        toast('No fields changed.');
      }
      render();
    },
    printCustomerProfile,
    setCustomerFilterField(field, val) {
      if (field === 'dist') customerDistFilter = val;
      if (field === 'appStatus') customerAppStatusFilter = val;
      if (field === 'loan') customerLoanFilter = val;
      if (field === 'insp') customerInspFilter = val;
      if (field === 'sub') customerSubFilter = val;
      render();
    },
    clearCustomerFilters() {
      customerSearch = '';
      customerFilter = 'ALL';
      customerDistFilter = 'ALL';
      customerAppStatusFilter = 'ALL';
      customerLoanFilter = 'ALL';
      customerInspFilter = 'ALL';
      customerSubFilter = 'ALL';
      render();
    },
    setImportMode(mode) {
      importMode = mode;
      importConfirmOverwrite = false;
      render();
    },
    setImportConfirm(kind, checked) {
      if (kind === 'overwrite') importConfirmOverwrite = Boolean(checked);
      if (kind === 'manual') importOverwriteManual = Boolean(checked);
      render();
    },
    cancelCsvPreview() {
      importPreviewRows = null;
      importFailedRows = [];
      importFileName = '';
      importConfirmOverwrite = false;
      importOverwriteManual = false;
      render();
    },
    updateExcelCell(id, col, value, el) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      if (col === 'Application Number' && c.appNo) {
        toast('Original Application Number is locked for data safety.', 'warn');
        if (el) el.value = c.appNo;
        return;
      }
      const prev = String((c.portal && c.portal[col]) ?? '').trim();
      recordAuditEntry(c, col, prev, value);
      syncCustomerFromPortal(c, col, value);
      customerLastSaved = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      saveState();
      if (el) {
        const td = el.closest('td');
        if (td) {
          if ((col === 'Mobile No. of Consumer' || col === 'Email of Consumer') && !/\*/.test(value) && value.trim()) {
            td.classList.remove('xl-warn-cell');
          }
          if (col === 'Loan Applied at Bank' && value.trim()) td.classList.remove('xl-warn-cell');
          td.classList.add('xl-saved');
          setTimeout(() => td.classList.remove('xl-saved'), 900);
        }
      }
      const stEl = document.getElementById('cx_save_status');
      if (stEl) stEl.textContent = `✓ Saved ${customerLastSaved}`;
      const recEl = document.getElementById('cx_kpi_rec');
      if (recEl) recEl.textContent = window.formatINR(state.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0));
      const subEl = document.getElementById('cx_kpi_sub');
      if (subEl) subEl.textContent = window.formatINR(state.customers.reduce((s, x) => s + (Number(x.subsidyAmount) || 0), 0));
    },
    saveAll66Columns(id) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      const form = document.getElementById('editAll66Form');
      if (!form) return;
      form.querySelectorAll('[data-pcol]').forEach(inp => {
        const col = inp.getAttribute('data-pcol');
        if (col) syncCustomerFromPortal(c, col, inp.value);
      });
      customerLastSaved = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      saveState();
      closeModal();
      render();
      toast(`All 66 columns saved for ${c.name}!`);
    },
    addBlankExcelRow() {
      const cols = getPortalColumns();
      const nextSr = state.customers.reduce((mx, c) => Math.max(mx, Number(c.sr) || 0), 0) + 1;
      const newId = 'CUS-' + String(nextSr).padStart(3, '0') + '-' + String(Date.now()).slice(-3);
      const portal = {};
      cols.forEach(k => { portal[k] = ''; });
      portal['Serial Number'] = String(nextSr);
      portal['Scheme (PM Surya Ghar/ Scheme 4/Scheme 5)'] = 'PM Surya Ghar: Muft Bijli Yojana';
      portal['Current Status of Application'] = 'Upload Agreement';
      portal['State Name'] = 'UTTAR PRADESH';
      portal['District Name'] = 'PRAYAGRAJ';
      portal['Connection Category Name (RWA/Domestic)'] = 'Residential';
      const today = new Date().toISOString().slice(0, 10);
      const newCust = {
        sr: nextSr, id: newId, name: `New Consumer #${nextSr}`, phone: '', email: '',
        address: '', district: 'PRAYAGRAJ', state: 'UTTAR PRADESH',
        appNo: '', regNo: '', consumerNo: '', capacityKw: 3, sanctionLoadKw: 1,
        systemType: 'ON-GRID', date: today, quoteAmount: 0, discount: 0,
        subsidyAmount: 78000, portalStatus: 'Upload Agreement', stage: 'Agreement',
        bank: '', loanTaken: 'No', loanStatus: '', disb1Amount: 0, disb1Date: '', disb1Utr: '',
        disb2Amount: 0, disb2Date: '', disb2Utr: '', installDate: '', moduleMake: '',
        moduleSerial: '', inverterMake: '', inverterCapKw: '', inspectionStatus: '',
        inspectionDate: '', portal
      };
      portal['Consumer Name'] = newCust.name;
      portal['Proposed PV Capacity (kWp)'] = '3.000';
      portal['Subsidy Amount (Rs.)'] = '78000.00';
      state.customers.push(newCust);
      state.installations.push({ id: 'INS-' + String(nextSr).padStart(3, '0'), customerId: newId, stage: 'Agreement', assignedTo: 'Anurag Pandey', targetDate: today, netMeterDone: false, subsidyClaimed: false, remarks: 'Added new row' });
      customerSearch = '';
      customerFilter = 'ALL';
      customerViewMode = 'SHEET';
      saveState();
      render();
      viewCustomerDetail(newId);
      toast(`New row #${nextSr} added with all 66 columns!`);
    },
    openCustomerModal, saveCustomer, viewCustomerDetail,
    updateCustomerStage(id, st) {
      const c = state.customers.find(x => x.id === id);
      if (c) c.stage = st;
      const i = state.installations.find(x => x.customerId === id);
      if (i) { i.stage = st; i.netMeterDone = st === 'Subsidy Stage'; }
      saveState(); render(); toast('Stage updated across Dashboard & Installations!');
    },
    deleteCustomer(id) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      const isHi = state.lang === 'hi';
      const safeName = window.esc(c.name || 'Customer');
      const safeApp = window.esc(c.appNo || (c.portal && c.portal['Application Number']) || '');
      const safeRegDate = window.esc((c.portal && c.portal['Application Submitted Date']) || c.date || '');
      openModal(
        isHi ? '🗑 ग्राहक स्थायी रूप से हटाएँ?' : '🗑 Permanently Delete Customer?',
        `<div style="font-size:13.5px;line-height:1.55;">
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:12px 14px;margin-bottom:12px;color:#991b1b;">
            <strong style="font-size:15px;">${safeName}</strong>
            ${safeApp ? `<div style="margin-top:3px;font-weight:700;">App No.: ${safeApp}</div>` : ''}
            ${safeRegDate ? `<div style="font-size:12px;opacity:0.9;">Reg. Date: ${safeRegDate}</div>` : ''}
          </div>
          <p style="margin:0;color:var(--text);">
            ${isHi
              ? 'यह ग्राहक <strong>Customer List</strong> और <strong>Installations</strong> से स्थायी रूप से हट जाएगा, पेज रिफ्रेश या सिंक करने पर वापस नहीं आएगा, और बाकी सभी ग्राहकों के <strong>Sr. No. अपने-आप रजिस्ट्रेशन डेट के अनुसार 1 से क्रम में</strong> हो जाएँगे।'
              : 'This customer will be permanently removed from <strong>Customer List</strong> and <strong>Installations</strong>, will NOT reappear on refresh or sync, and remaining <strong>Sr. No. values will auto-renumber from 1 by registration date</strong>.'}
          </p>
          <p style="margin:8px 0 0;font-size:12px;color:var(--text-muted);">
            ${isHi ? 'नोट: पुराने पेमेंट रसीद / GST इनवॉइस का हिसाब सुरक्षित रहेगा।' : 'Note: Existing payment receipts / GST invoices remain safe.'}
          </p>
        </div>`,
        `<button class="btn btn-outline" onclick="window.__AE.closeModal()">${isHi ? 'रद्द करें' : 'Cancel'}</button>
         <button class="btn btn-danger" onclick="window.__AE.confirmDeleteCustomer('${window.esc(c.id)}')">🗑 ${isHi ? 'हाँ, स्थायी हटाएँ' : 'Yes, Delete Permanently'}</button>`
      );
    },
    confirmDeleteCustomer(id) {
      const c = state.customers.find(x => x.id === id);
      if (!c) { closeModal(); return; }
      recordDeletedCustomerKeys(state, c);
      state.customers = state.customers.filter(x => x.id !== id);
      renumberCustomerSerials(state);
      state.installations = (state.installations || []).filter(i => i.customerId !== id);
      if (selectedProfileCustomerId === id) {
        selectedProfileCustomerId = null;
        profileEditMode = false;
        profileDraft = null;
      }
      closeModal();
      saveState();
      render();
      toast(state.lang === 'hi'
        ? `"${c.name}" स्थायी रूप से हटा दिया गया — Sr. No. रजिस्ट्रेशन डेट के अनुसार 1 से ${state.customers.length} तक अपडेट हो गए।`
        : `"${c.name}" permanently deleted — Sr. No. updated 1 to ${state.customers.length} by registration date.`);
    },
    toggleQuoteForm() { quoteFormOpen = !quoteFormOpen; render(); },
    autofillQuoteCustomer(id) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      const p = c.portal || {};
      quoteDraftCustomerId = c.id;
      quoteDraftKw = Number(c.capacityKw) || 2;
      quoteDraftType = c.systemType || 'ON-GRID';
      const modWp = Math.round(parseFloat(p['Module Capacity (WP)']) || 0);
      if (modWp >= 400) quoteDraftPanelWatt = modWp;
      const modQty = Math.round(parseFloat(p['Module Quantity']) || 0);
      const items = window.buildDefaultQuoteItems(quoteDraftKw, quoteDraftType, quoteDraftPanelWatt, modQty || undefined);
      if (c.moduleMake) items[0].make = c.moduleMake.split('(')[0].trim();
      if (modQty > 0) items[0].qty = modQty;
      if (c.moduleSerial) items[0].dcrCode = c.moduleSerial;
      if (c.inverterMake) items[1].make = c.inverterMake;
      if (c.inverterCapKw) items[1].spec = `${parseFloat(c.inverterCapKw) || quoteDraftKw} kW ${quoteDraftType} Solar Inverter`;
      const invQty = Math.round(parseFloat(p['Inverter Quantity']) || 0);
      if (invQty > 0) items[1].qty = invQty;
      if (quoteDraftType === 'ON-GRID') items[2].total = 0;
      quoteDraftItems = items;
      render();
    },
    startQuoteForCustomer(id) {
      editingQuoteId = null;
      quoteFormOpen = true;
      currentTab = 'quotation';
      this.autofillQuoteCustomer(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast('Loaded consumer Excel details into Quotation Builder!');
    },
    setMasterSearch(v) {
      masterSearch = v;
      render();
      const inp = document.querySelector('.master-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
    },
    setMasterFilter(v) { masterFilter = v; render(); },
    updateCustomerSystemType(id, tp) {
      const c = state.customers.find(x => x.id === id);
      if (!c) return;
      c.systemType = tp;
      saveState();
      render();
      toast(`${c.name} updated to ${tp}`);
    },
    applyQuotePreset() {
      quoteDraftType = document.getElementById('qf_type')?.value || quoteDraftType;
      quoteDraftKw = Number(document.getElementById('qf_kw')?.value) || quoteDraftKw;
      quoteDraftPanelWatt = Number(document.getElementById('qf_pwatt')?.value) || quoteDraftPanelWatt;
      // Preserve user's custom DCR codes while refreshing system description & panel qty
      const oldDcr = quoteDraftItems.map(it => it.dcrCode || '');
      const fresh = window.buildDefaultQuoteItems(quoteDraftKw, quoteDraftType, quoteDraftPanelWatt);
      fresh.forEach((it, i) => { if (oldDcr[i]) it.dcrCode = oldDcr[i]; });
      quoteDraftItems = fresh;
      render();
    },
    setQuoteMeta(key, val) {
      if (key === 'date') quoteDraftDate = val;
      if (key === 'discount') quoteDraftDiscount = Math.max(0, Number(val) || 0);
      recalcQuote();
    },
    updateQuoteRow(idx, field, val) {
      if (!quoteDraftItems[idx]) return;
      if (field === 'qty' || field === 'gstPct' || field === 'total') {
        quoteDraftItems[idx][field] = Number(val) || 0;
      } else {
        quoteDraftItems[idx][field] = val;
      }
      recalcQuote();
    },
    scaleQuoteToTargetTotal() {
      const target = Math.round(Number(document.getElementById('qf_target_total')?.value) || 0);
      if (target <= 0) return toast('Enter a valid final Grand Total (₹).', 'warn');
      const targetSum = target + Math.max(0, Math.round(Number(quoteDraftDiscount) || 0));
      const activeIdxs = quoteDraftItems.map((it, i) => (Number(it.total) > 0 ? i : -1)).filter(i => i >= 0);
      const idxs = activeIdxs.length ? activeIdxs : [0, 1, 2, 3];
      const curSum = idxs.reduce((s, i) => s + (Number(quoteDraftItems[i].total) || 0), 0);
      let running = 0;
      idxs.forEach((rowIdx, pos) => {
        if (pos < idxs.length - 1) {
          const share = curSum > 0 ? (Number(quoteDraftItems[rowIdx].total) || 0) / curSum : 1 / idxs.length;
          const v = Math.round((share * targetSum) / 100) * 100;
          quoteDraftItems[rowIdx].total = Math.max(0, v);
          running += quoteDraftItems[rowIdx].total;
        } else {
          quoteDraftItems[rowIdx].total = Math.max(0, targetSum - running);
        }
      });
      render();
      toast(`Scaled 4 rows to exact Grand Total ${window.formatINR(target)} (Reverse GST applied)!`);
    },
    loadRefSampleQuote() {
      editingQuoteId = null;
      quoteDraftType = 'HYBRID';
      quoteDraftKw = 2;
      quoteDraftPanelWatt = 545;
      quoteDraftDiscount = 0;
      quoteDraftItems = window.buildDefaultQuoteItems(2, 'HYBRID', 545, 4);
      render();
      toast('Loaded exact reference 4-row sample (₹ 2,25,000 incl. GST).');
    },
    editQuotation(id) {
      const q = state.quotations.find(x => x.id === id);
      if (!q) return;
      editingQuoteId = q.id;
      quoteFormOpen = true;
      quoteDraftCustomerId = q.customerId;
      quoteDraftType = q.systemType || 'HYBRID';
      quoteDraftKw = Number(q.capacityKw) || 2;
      quoteDraftPanelWatt = Number(q.panelWatt) || 545;
      quoteDraftDate = q.date || new Date().toISOString().slice(0, 10);
      quoteDraftDiscount = Number(q.discount) || 0;
      quoteDraftItems = ensureFourRowItems(q).map(it => Object.assign({}, it));
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast(`Editing ${q.id} — update DCR/Serial, HSN, or Total and click Update!`);
    },
    resetQuoteDraft() {
      editingQuoteId = null;
      quoteDraftDiscount = 0;
      quoteDraftItems = window.buildDefaultQuoteItems(quoteDraftKw, quoteDraftType, quoteDraftPanelWatt);
      render();
    },
    previewDraftQuotation,
    recalcQuote, saveQuotation, printQuotation,
    deleteQuotation(id) { state.quotations = state.quotations.filter(x => x.id !== id); saveState(); render(); },
    convertQuoteToInvoice(id) {
      const q = state.quotations.find(x => x.id === id); if (!q) return;
      const items = ensureFourRowItems(q).map(it => Object.assign({}, it));
      let taxable = 0, gstAmount = 0, sumTotal = 0;
      items.forEach(it => {
        const c = window.calcQuoteItemReverseGst(it);
        taxable += c.taxableTotal;
        gstAmount += c.gstAmount;
        sumTotal += c.total;
      });
      const disc = Number(q.discount) || 0;
      const total = Math.max(0, sumTotal - disc);
      const invId = 'INV-2026-' + String(state.invoices.length + 1).padStart(3, '0');
      state.invoices.push({
        id: invId,
        customerId: q.customerId,
        date: new Date().toISOString().slice(0, 10),
        hsn: items[0]?.hsn || '85414300',
        taxMode: 'CGST_SGST',
        taxable,
        gstRate: taxable > 0 ? Math.round((gstAmount / taxable) * 100) : 5,
        gstAmount,
        discount: disc,
        total,
        paid: getCustomerReceived(q.customerId),
        status: 'Partial',
        notes: `${q.capacityKw} kWp ${q.systemType} Solar System`,
        items
      });
      saveState(); navigate('billing'); toast(`Converted ${id} → ${invId} with all 4 rows & DCR/Serial codes!`);
    },
    openInvoiceModal, saveInvoice, printInvoice,
    deleteInvoice(id) { state.invoices = state.invoices.filter(x => x.id !== id); saveState(); render(); },
    openPaymentModal, savePayment, printReceipt,
    deletePayment(id) { state.payments = state.payments.filter(x => x.id !== id); saveState(); render(); },
    openAmountModal, saveAmount,
    deleteAmount(id) { state.amountLedger = state.amountLedger.filter(x => x.id !== id); saveState(); render(); },
    openExpenseModal, saveExpense,
    deleteExpense(id) { state.expenses = state.expenses.filter(x => x.id !== id); saveState(); render(); },
    openProductModal, saveProduct,
    deleteProduct(id) { state.products = state.products.filter(x => x.id !== id); saveState(); render(); },
    loadStandardCatalogue() { state.products = JSON.parse(JSON.stringify(window.STANDARD_CATALOGUE)); saveState(); render(); toast('Standard 10-item solar catalogue loaded!'); },
    openStockModal,
    adjustStock(id, delta) {
      const p = state.products.find(x => x.id === id); if (!p) return;
      p.stock = Math.max(0, Number(p.stock) + delta); saveState(); render();
    },
    applyStockModal() {
      const id = document.getElementById('st_prd').value;
      const dir = Number(document.getElementById('st_dir').value);
      const qty = Number(document.getElementById('st_qty').value) || 1;
      const p = state.products.find(x => x.id === id);
      if (p) p.stock = Math.max(0, Number(p.stock) + dir * qty);
      saveState(); closeModal(); render(); toast('Stock updated!');
    },
    openServiceModal,
    saveService() {
      const issue = document.getElementById('sv_issue').value.trim();
      if (!issue) return toast('Enter issue description.', 'error');
      state.serviceTickets.push({ id: 'SRV-' + String(state.serviceTickets.length + 1).padStart(3, '0'), customerId: document.getElementById('sv_cust').value, date: new Date().toISOString().slice(0, 10), issue, priority: document.getElementById('sv_prio').value, assignedTo: document.getElementById('sv_staff').value.trim(), status: 'Open' });
      saveState(); closeModal(); render(); toast('Service ticket logged.');
    },
    updateTicketStatus(id, st) { const s = state.serviceTickets.find(x => x.id === id); if (s) s.status = st; saveState(); render(); },
    selectReport(k) { selectedReport = k; render(); },
    setAgreementClient(id) { agreementClientId = id; render(); },
    setWaTemplate(k) { waTemplateKey = k; render(); },
    advanceWaQueue() { state.waQueueIndex = (state.waQueueIndex + 1) % Math.max(1, state.customers.length); render(); },
    saveBusinessProfile(e) {
      e.preventDefault();
      state.business.name = document.getElementById('bp_name').value.trim();
      state.business.proprietor = document.getElementById('bp_prop').value.trim();
      state.business.phone = document.getElementById('bp_phone').value.trim();
      state.business.email = document.getElementById('bp_email').value.trim();
      state.business.gstin = document.getElementById('bp_gst').value.trim();
      state.business.branch = document.getElementById('bp_branch').value.trim();
      if (document.getElementById('bp_bank')) state.business.bankName = document.getElementById('bp_bank').value.trim();
      if (document.getElementById('bp_acct')) state.business.accountNo = document.getElementById('bp_acct').value.trim();
      if (document.getElementById('bp_ifsc')) state.business.ifsc = document.getElementById('bp_ifsc').value.trim();
      if (document.getElementById('bp_upi')) state.business.upiId = document.getElementById('bp_upi').value.trim();
      state.business.address = document.getElementById('bp_addr').value.trim();
      saveState(); render(); toast('Business, Bank & UPI profile saved!');
    },
    openQrPayModal,
    refreshQrModal() {
      const amt = Number(document.getElementById('qr_amt_in')?.value || 0);
      const note = document.getElementById('qr_note_in')?.value || '';
      const box = document.getElementById('qrLiveBox');
      const cap = document.getElementById('qrAmtCaption');
      if (box) box.innerHTML = buildQrHtml(amt, note, false);
      if (cap) cap.textContent = amt > 0 ? 'Payable: ' + window.formatINR(amt) : 'Any Amount (Enter below)';
    },
    parseAndOpenPaymentFromSms() {
      const raw = (document.getElementById('sms_raw')?.value || '').trim();
      const customerId = document.getElementById('sms_cust')?.value;
      const milestone = document.getElementById('sms_mile')?.value || '1st Bank Disbursal';
      if (!raw) return toast('Paste a Bank SMS / NEFT / UTR alert first.', 'warn');
      const parsed = window.parseBankPaymentText(raw);
      if (!parsed || parsed.amount <= 0) return toast('Could not detect ₹ amount — enter manually in the form.', 'warn');
      openPaymentModal(customerId, {
        customerId,
        amount: parsed.amount,
        date: parsed.date,
        bankName: parsed.bankName,
        mode: parsed.mode,
        ref: parsed.ref,
        milestone
      });
      toast(`Detected ${window.formatINR(parsed.amount)} from ${parsed.bankName}!`);
    },
    uploadSealImage(input) {
      const file = input.files && input.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = ev => { state.business.customSealDataUrl = ev.target.result; saveState(); render(); toast('Custom Seal & Signature uploaded!'); };
      r.readAsDataURL(file);
    },
    resetSealImage() { state.business.customSealDataUrl = ''; saveState(); render(); toast('Switched to default stamp.'); },
    uploadQrImage(input) {
      const file = input.files && input.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = ev => { state.business.customQrDataUrl = ev.target.result; saveState(); render(); toast('Custom QR Code photo uploaded!'); };
      r.readAsDataURL(file);
    },
    resetQrImage() { state.business.customQrDataUrl = ''; saveState(); render(); toast('Custom QR removed.'); },
    saveTermsOnly() {
      const el = document.getElementById('bp_tc');
      if (!el) return;
      state.business.termsAndConditions = el.value.trim();
      saveState(); toast('Vendor Terms & Conditions saved — printed on all Quotations & GST Invoices!');
    },
    resetDefaultTerms() {
      state.business.termsAndConditions = (window.DEFAULT_TERMS_AND_CONDITIONS || []).join('\n');
      saveState(); render(); toast('Restored default Vendor Terms & Conditions.');
    },
    async cloudSignIn() {
      if (!window.__AE_CLOUD) return toast('Cloud sync module loading...', 'warn');
      try {
        const res = await window.__AE_CLOUD.signInAndSync();
        if (res.restored) {
          toast('Cloud workspace loaded from your Google account!');
        } else {
          await window.__AE_CLOUD.saveToCloud(state);
          toast('Signed in & saved your workspace to the cloud!');
        }
        render();
      } catch (err) {
        const msg = err && err.message ? err.message : 'Sign-in cancelled';
        toast(msg.includes('popup') ? 'Popup blocked — allow popups or open link directly in browser.' : 'Cloud Sync: ' + msg, 'warn');
      }
    },
    async cloudSaveNow() {
      if (!window.__AE_CLOUD) return toast('Cloud sync unavailable in offline mode.', 'warn');
      try {
        await window.__AE_CLOUD.saveToCloud(state);
        render(); toast('☁ Saved to Cloud — accessible from any phone or laptop!');
      } catch (err) {
        toast('Cloud save failed: ' + (err.message || err), 'warn');
      }
    },
    openCloudModal() {
      const st = window.__AE_CLOUD ? window.__AE_CLOUD.getStatus() : { user: null };
      openModal('Cloud Sync — Google Account',
        st.user
          ? `<div style="text-align:center;padding:8px 0;">
              <div style="font-size:34px;margin-bottom:6px;">☁️</div>
              <p style="margin:0;font-weight:800;color:var(--green-800);">Connected &amp; Synced</p>
              <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-muted);">${window.esc(st.user.email || '')}</p>
              <p style="margin:8px 0 0;font-size:11.5px;color:var(--text-soft);">Last sync: ${st.lastCloudSyncAt ? new Date(st.lastCloudSyncAt).toLocaleString() : 'Ready'}</p>
            </div>`
          : `<p style="margin:0;">Sign in with Google to save your data securely to the cloud and access it from any mobile or laptop.</p>`,
        st.user
          ? `<button class="btn btn-outline" onclick="window.__AE.cloudSignOut()">Sign Out</button>
             <button class="btn btn-primary" onclick="window.__AE.cloudSaveNow()">☁ Save Now</button>`
          : `<button class="btn btn-primary" onclick="window.__AE.cloudSignIn()">Sign in with Google</button>`,
        'narrow'
      );
    },
    async cloudSignOut() {
      if (window.__AE_CLOUD) await window.__AE_CLOUD.signOutCloud();
      closeModal(); render(); toast('Signed out of Cloud Sync.');
    },
    applyCloudState(parsed) {
      if (!parsed || !Array.isArray(parsed.customers)) return;
      const combined = Object.assign(window.createSampleState(), parsed, {
        business: Object.assign({}, window.DEFAULT_BUSINESS, parsed.business || {})
      });
      state = mergePortalSeedIntoState(combined);
      try {
        localStorage.setItem(window.STORAGE_KEY, JSON.stringify(state));
      } catch (e) { /* ignore quota errors during remote hydrate */ }
      const main = document.getElementById('mainView');
      const ae = document.activeElement;
      const isEditingInMain = main && ae && main.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
      if (isEditingInMain) {
        updateCloudPillsInPlace();
        return;
      }
      render();
    },
    syncEmbeddedCsvNow() {
      const beforeCount = state.customers.length;
      const beforePays = state.payments.length;
      const deletedCount = Array.isArray(state.deletedPortalKeys) ? new Set(state.deletedPortalKeys.filter(k => k.startsWith('app:'))).size : 0;
      state.portalSeedVersion = ''; // force non-destructive merge pass while keeping existing real records & deletedPortalKeys
      state.isSampleData = false;
      state = mergePortalSeedIntoState(state);
      saveState();
      render();
      const addedC = Math.max(0, state.customers.length - beforeCount);
      const addedP = Math.max(0, state.payments.length - beforePays);
      const delNote = deletedCount ? ` (${deletedCount} deleted/archived kept removed)` : '';
      toast(addedC || addedP
        ? `Synced CSV safely! Added ${addedC} consumer(s) & ${addedP} bank disbursal(s)${delNote}.`
        : `All ${state.customers.length} active CSV consumers & 66 columns are up to date${delNote}!`);
    },
    onCloudStatusChange() { updateCloudPillsInPlace(); },
    onCloudError(msg) { toast('Cloud sync warning: ' + msg, 'warn'); },
    exportCustomersCsv, handleCsvUpload, commitCsvImport,
    downloadBackupJson() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `Arya_Enterprises_Backup_${new Date().toISOString().slice(0, 10)}.json`; a.click();
      toast('JSON backup downloaded!');
    },
    restoreBackupJson(input) {
      const file = input.files && input.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!Array.isArray(parsed.customers)) throw new Error('Invalid backup');
          state = Object.assign(window.createSampleState(), parsed);
          saveState(); render(); toast('Backup restored!');
        } catch (err) { toast('Invalid JSON backup file.', 'error'); }
      };
      r.readAsText(file);
    },
    reloadSampleData() { state = window.createSampleState(); saveState(); render(); toast('Sample data reloaded.'); },
    confirmResetAll() {
      openModal('Confirm Reset All Data',
        `<p style="margin:0;color:var(--rose-600);font-weight:700;">⚠ This will permanently clear all customers, quotations, invoices, receipts, and expenses in this browser.</p><p style="margin:8px 0 0;font-size:12.5px;color:var(--text-muted);">Recommended: download a JSON backup first.</p>`,
        `<button class="btn btn-outline" onclick="window.__AE.closeModal()">Cancel</button>
         <button class="btn btn-danger" onclick="window.__AE.executeResetAll()">Yes, Clear Everything</button>`, 'narrow');
    },
    executeResetAll() {
      state = Object.assign(window.createSampleState(), {
        isSampleData: false, customers: [], payments: [], quotations: [],
        invoices: [], amountLedger: [], expenses: [], installations: [], serviceTickets: [], waQueue: []
      });
      saveState(); closeModal(); render(); toast('All records cleared.');
    },
    handleGlobalSearch(rawQuery) {
      const pop = document.getElementById('globalSearchPop');
      if (!pop) return;
      const q = String(rawQuery || '').trim().toLowerCase();
      if (!q) {
        pop.classList.remove('open');
        pop.innerHTML = '';
        return;
      }
      const hits = [];
      state.customers.forEach(c => {
        if ([c.name, c.phone, c.appNo, c.consumerNo, c.address].some(v => String(v || '').toLowerCase().includes(q))) {
          hits.push({ icon: '👤', label: c.name, sub: `${c.capacityKw} kWp · ${c.phone || c.appNo || ''}`, tab: 'customer' });
        }
      });
      state.quotations.forEach(qt => {
        const cust = state.customers.find(c => c.id === qt.customerId);
        if ([qt.id, cust ? cust.name : '', qt.systemType].some(v => String(v || '').toLowerCase().includes(q))) {
          hits.push({ icon: '📄', label: `${qt.id} — ${cust ? cust.name : qt.customerId}`, sub: `${window.formatINR(qt.total)} · ${qt.systemType}`, tab: 'quotation' });
        }
      });
      state.invoices.forEach(inv => {
        const cust = state.customers.find(c => c.id === inv.customerId);
        if ([inv.id, cust ? cust.name : ''].some(v => String(v || '').toLowerCase().includes(q))) {
          hits.push({ icon: '🧾', label: `${inv.id} — ${cust ? cust.name : inv.customerId}`, sub: `${window.formatINR(inv.total)} · ${inv.status}`, tab: 'billing' });
        }
      });
      state.products.forEach(p => {
        if ([p.name, p.brand, p.category, p.hsn].some(v => String(v || '').toLowerCase().includes(q))) {
          hits.push({ icon: '📦', label: p.name, sub: `Stock: ${p.stock} ${p.unit} · HSN ${p.hsn}`, tab: 'inventory' });
        }
      });
      const shown = hits.slice(0, 8);
      pop.innerHTML = shown.length
        ? shown.map(h => `<button type="button" class="gs-hit" onclick="window.__AE.navigate('${h.tab}');document.getElementById('globalSearchPop')?.classList.remove('open');">
            <span class="gs-hit-ic">${h.icon}</span>
            <span class="gs-hit-txt"><strong>${window.esc(h.label)}</strong><small>${window.esc(h.sub)}</small></span>
          </button>`).join('')
        : `<div class="gs-empty">${state.lang === 'hi' ? 'कोई रिकॉर्ड नहीं मिला।' : 'No matching records found.'}</div>`;
      pop.classList.add('open');
    },
    openAiAssistantModal() {
      const m = computeMetrics();
      const topPending = state.customers
        .map(c => ({ c, due: Math.max(0, getCustomerQuote(c.id) - getCustomerReceived(c.id) - (Number(c.discount) || 0)) }))
        .filter(x => x.due > 0)
        .sort((a, b) => b.due - a.due)
        .slice(0, 5);
      const body = `
        <div style="display:grid;gap:12px;">
          <div style="background:#f0faf3;border:1px solid #bce4c7;border-radius:10px;padding:12px;">
            <strong style="color:var(--green-800);display:block;margin-bottom:4px;">${state.lang === 'hi' ? 'लाइव बिजनेस सारांश' : 'Live Business Summary'}</strong>
            <div style="font-size:13px;line-height:1.6;">
              • ${state.lang === 'hi' ? 'कुल ग्राहक' : 'Total Customers'}: <b>${m.totalCustomers}</b> (${m.quotedClientsCount} ${state.lang === 'hi' ? 'कोटेशन' : 'quoted'})<br>
              • ${state.lang === 'hi' ? 'कुल बिक्री (कोटेशन)' : 'Total Sales (Quoted)'}: <b>${window.formatINR(m.totalContract)}</b><br>
              • ${state.lang === 'hi' ? 'कुल प्राप्त' : 'Total Received'}: <b>${window.formatINR(m.totalReceived)}</b> (${m.collectionPct}%)<br>
              • ${state.lang === 'hi' ? 'कुल बकाया' : 'Pending Amount'}: <b style="color:var(--rose-600);">${window.formatINR(m.pendingAmount)}</b><br>
              • ${state.lang === 'hi' ? 'लो स्टॉक आइटम' : 'Low Stock Items'}: <b>${m.lowStock.length}</b>
            </div>
          </div>
          ${topPending.length ? `
          <div>
            <strong style="font-size:13px;color:var(--text);display:block;margin-bottom:6px;">${state.lang === 'hi' ? 'शीर्ष बकाया ग्राहक (फॉलो-अप करें)' : 'Top Pending Balances (Follow Up)'}</strong>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${topPending.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:8px;font-size:12.5px;">
                <span><strong>${window.esc(x.c.name)}</strong> (${x.c.capacityKw} kWp)</span>
                <span style="font-weight:800;color:var(--rose-600);">${window.formatINR(x.due)}</span>
              </div>`).join('')}
            </div>
          </div>` : ''}
        </div>`;
      openModal(
        state.lang === 'hi' ? 'स्मार्ट बिजनेस असिस्टेंट' : 'Smart Business Assistant',
        body,
        `<button class="btn btn-outline" onclick="window.__AE.closeModal();window.__AE.navigate('whatsapp')">${state.lang === 'hi' ? 'WhatsApp फॉलो-अप' : 'WhatsApp Follow-Up'}</button>
         <button class="btn btn-primary" onclick="window.__AE.closeModal();window.__AE.navigate('quotation')">${state.lang === 'hi' ? 'नया कोटेशन' : 'New Quotation'}</button>`,
        'narrow'
      );
    },
    openNotificationsModal() {
      const m = computeMetrics();
      const openSrv = state.serviceTickets.filter(x => x.status !== 'Resolved');
      const items = [];
      if (m.unquotedCount > 0) items.push({ t: `${m.unquotedCount} ${state.lang === 'hi' ? 'ग्राहकों का कोटेशन अभी लंबित है' : 'customers pending quotation'}`, tab: 'quotation', cls: 'amber' });
      m.lowStock.forEach(p => items.push({ t: `${state.lang === 'hi' ? 'लो स्टॉक' : 'Low stock'}: ${p.name} (${p.stock} ${p.unit})`, tab: 'inventory', cls: 'red' }));
      openSrv.forEach(s => items.push({ t: `${state.lang === 'hi' ? 'सर्विस टिकट' : 'Service ticket'} ${s.id}: ${s.issue}`, tab: 'service', cls: 'blue' }));
      openModal(
        state.lang === 'hi' ? 'अलर्ट व नोटिफिकेशन' : 'Alerts & Notifications',
        items.length
          ? `<div style="display:flex;flex-direction:column;gap:8px;">${items.map(i => `<button type="button" class="notif-row ${i.cls}" onclick="window.__AE.closeModal();window.__AE.navigate('${i.tab}')">${window.esc(i.t)} →</button>`).join('')}</div>`
          : `<p style="margin:0;color:var(--green-800);font-weight:700;">✓ ${state.lang === 'hi' ? 'सभी काम अपडेट हैं!' : 'Everything is up to date!'}</p>`,
        `<button class="btn btn-primary" onclick="window.__AE.closeModal()">${state.lang === 'hi' ? 'ठीक है' : 'Close'}</button>`,
        'narrow'
      );
    },
    refreshView() {
      render();
      toast(state.lang === 'hi' ? 'डैशबोर्ड रिफ्रेश हो गया!' : 'Dashboard refreshed!');
    }
  };

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const inp = document.getElementById('globalSearchInput');
      if (inp) inp.focus();
    }
  });
  document.addEventListener('click', e => {
    const pop = document.getElementById('globalSearchPop');
    if (pop && !e.target.closest('.global-search-wrap')) pop.classList.remove('open');
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && sidebarMobileOpen) {
      sidebarMobileOpen = false;
      applySidebarClasses();
    }
  });

  render();
})();
