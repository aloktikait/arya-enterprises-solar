/* Complete 100% Bilingual Dictionary — English (en) & Hindi (hi) */
window.I18N = {
  en: {
    brandTitle: 'ARYA ENTERPRISES',
    brandSub: 'Solar Management System',
    brandTagline: 'Green Energy | Better Tomorrow',
    online: 'Online',
    proprietor: 'Proprietor',
    liveDb: 'Live Database',
    clients: 'Clients',
    sampleBadge: 'Sample Data · Click to Import Excel',
    menuToggle: 'Open / Close Menu',
    langSwitch: 'हिंदी / EN',
    allData: 'All Data',
    thisMonth: 'This Month',
    thisYear: 'This Year',
    viewAll: 'View All →',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    print: 'Print A4 PDF',
    exportCsv: 'Export CSV',
    importData: 'Import Excel / CSV',
    search: 'Search',
    actions: 'Actions',
    status: 'Status',
    date: 'Date',
    notes: 'Notes',
    amountText: 'Amount (₹)',
    total: 'Total',
    none: 'None',

    nav: {
      dashboard: 'Dashboard',
      customer: 'Customer',
      quotation: 'Quotation',
      billing: 'GST Billing',
      advance: 'Advance Payment',
      amount: 'Amount Management',
      receipt: 'Receipt',
      products: 'Solar Products',
      inventory: 'Inventory',
      installation: 'Installation',
      expenses: 'Expenses',
      reports: 'Reports',
      service: 'Service',
      settings: 'Settings',
      excel: 'Master Excel (Sync)',
      whatsapp: 'WhatsApp & Call',
      agreement: 'Solar Agreement',
      logout: 'Lock Screen'
    },

    dash: {
      amountMgmt: 'Amount Mgmt',
      masterExcel: 'Master Excel',
      agreement: 'Agreement',
      whatsapp: 'WhatsApp',
      totalCustomers: 'Total Customers',
      liveFeed: 'Live Feed',
      totalQuotations: 'Total Quotations',
      pendingSuffix: 'Pending',
      totalSales: 'Total Sales',
      quotedClients: 'Quoted Clients',
      advanceReceived: 'Total Received',
      paidSuffix: 'Paid',
      receivedOfContract: 'of Contract',
      pendingAmount: 'Pending Amount',
      discountPrefix: 'Discount',
      salesOverview: 'Sales Overview',
      salesQuoteLegend: 'Sales (Quotation)',
      receivedLegend: 'Received',
      showTotal: '+ Total',
      monthlyOnly: 'Monthly',
      systemWiseSales: 'Solar System Wise Sales',
      recentActivities: 'Recent Activities',
      quickActions: 'Quick Actions',
      installationStatus: 'Installation Status',
      productInventory: 'Product Inventory',
      qaNewQuote: 'New Quotation',
      qaBill: 'Generate Bill',
      qaPayment: 'Add Payment',
      qaCustomer: 'Add Customer',
      qaInventory: 'Update Stock',
      qaInstall: 'Log Installation',
      salesGraph: 'Sales Graph',
      noProducts: 'No products in inventory yet',
      addFirstProduct: '+ Add First Product',
      lowStock: 'Low Stock',
      quoted: 'Quoted',
      stageSurvey: 'Survey / Pending',
      stageAgreement: 'Agreement',
      stageSubsidy: 'Subsidy Stage'
    },

    roles: {
      ADMIN: 'ADMIN',
      MANAGER: 'MANAGER',
      ACCOUNTANT: 'ACCOUNTANT',
      INSTALLATION_STAFF: 'INSTALLATION STAFF'
    },

    customer: {
      title: 'Customer Master Registry',
      addBtn: '+ Register Customer',
      searchPlaceholder: 'Search Sr.No, Name, Phone, App No, Consumer No...',
      all: 'All',
      quotedOnly: 'Quoted',
      unquoted: 'Unquoted',
      subsidyStage: 'Subsidy Stage',
      colSr: 'Sr.',
      colName: 'Customer Name & Mobile',
      colCapacity: 'System / Type',
      colApp: 'App No / Consumer No',
      colQuote: 'Contract / Quote',
      colDisb: 'Bank Disbursal (1st + 2nd)',
      colReceived: 'Total Received',
      colDiscount: 'Discount',
      colPending: 'Pending',
      colStage: 'Stage',
      validPhoneWarn: 'Add valid 10-digit mobile'
    },

    quote: {
      title: 'Solar Quotation Generator',
      showConfig: '+ Show Configurator',
      hideConfig: '− Hide Configurator',
      selectCustomer: 'Select Customer (Autofill)',
      systemType: 'System Type',
      capacityKw: 'Required Capacity (kWp)',
      panelWatt: 'Panel Wattage (W)',
      panelQty: 'Panel Quantity (Auto)',
      manualOverride: 'Manual Override',
      ratePerKw: 'Rate per kW (₹)',
      includeBattery: 'Include Battery Backup Module',
      batteryAh: 'Battery Capacity (Ah)',
      batteryVolt: 'System Voltage (V)',
      batteryCount: 'Battery Count',
      batteryUnitPrice: 'Price / Battery (Incl. GST ₹)',
      estBackup: 'Est. Backup (400W Load)',
      gstRate: 'GST % (Solar Composite)',
      discountRs: 'Discount (₹)',
      taxableVal: 'Taxable Value',
      gstVal: 'GST Amount',
      grossTotal: 'Gross Total',
      subsidyEst: 'PM Surya Ghar Subsidy',
      netPayable: 'Net After Subsidy',
      saveQuote: 'Save Quotation',
      convertInvoice: 'Convert to Invoice',
      shareWa: 'Share on WhatsApp'
    },

    billing: {
      title: 'GST Tax Billing & Invoices',
      newBtn: '+ Create GST Invoice',
      empty: 'No GST invoices created yet. Create one or convert any quotation.',
      invoiceNo: 'Invoice No.',
      taxMode: 'Tax Mode',
      cgstSgst: 'CGST + SGST (Intra-State UP)',
      igst: 'IGST (Inter-State)'
    },

    advance: {
      title: 'Advance Payment & Milestones',
      addBtn: '+ Record Payment',
      note: 'Discounts are tracked separately and never counted as Bank Transfers or Cash collections.',
      mode: 'Payment Mode',
      ref: 'Reference / UTR',
      milestone: 'Milestone',
      warnDateOrder: 'Date anomaly: 2nd disbursal is dated before 1st disbursal.'
    },

    amount: {
      title: 'Amount Management (Cashbook)',
      addBtn: '+ Add Entry',
      entryType: 'Entry Type',
      credit: 'Money In (Credit)',
      debit: 'Money Out (Debit)',
      party: 'Paid To / Received From *',
      amountLabel: 'Amount (₹) *',
      purpose: 'Purpose / Category *',
      totalIn: 'Total In',
      totalOut: 'Total Out',
      netCash: 'Net Cash Balance'
    },

    receipt: {
      title: 'Payment Receipts Archive',
      empty: 'No receipts generated yet.',
      receiptNo: 'Receipt No.'
    },

    products: {
      title: 'Solar Products Catalogue',
      addBtn: '+ Add Product',
      loadStd: 'Load Standard Catalogue'
    },

    inventory: {
      title: 'Warehouse Inventory & Stock',
      stockIn: '+ Stock In',
      stockOut: '− Stock Out'
    },

    install: {
      title: 'Site Installation & Subsidy Tracker',
      addBtn: '+ Update / Log Stage'
    },

    expenses: {
      title: 'Business Expenses & Reconciled P&L',
      addBtn: '+ Add Expense'
    },

    reports: {
      title: 'Reports & A4 PDF Export Center'
    },

    service: {
      title: 'Service, Maintenance & Warranty',
      addBtn: '+ Log Service Ticket',
      empty: 'No service or warranty tickets logged yet.'
    },

    settings: {
      title: 'Settings, Branding & Data Backup',
      businessProfile: 'Business Profile',
      sealTitle: 'Vendor Seal & Authorized Signature',
      uploadSeal: 'Upload Seal / Signature Image',
      resetSeal: 'Use Default Stamp',
      backupJson: 'Download JSON Backup',
      restoreJson: 'Restore JSON Backup',
      loadSample: 'Reload Sample Data',
      resetAll: 'Reset All Data'
    },

    excel: {
      title: 'Master Excel & CSV Sync Center',
      downloadTemplate: 'Download Master Excel (.CSV)',
      downloadXls: 'Download Excel (.XLS)',
      uploadLabel: 'Upload Excel / CSV File from Old Site'
    },

    wa: {
      title: 'WhatsApp & Calling Queue',
      addToQueue: 'Add to Queue',
      nextQueue: 'Call Next',
      templateLabel: 'Message Template',
      invalidNum: 'Missing / Masked Number'
    },

    agreement: {
      title: 'PM Surya Ghar RTS Agreement (Annexure 2)',
      selectClient: 'Select Customer',
      printAgreement: 'Print 4-Page A4 Agreement'
    }
  },

  hi: {
    brandTitle: 'आर्या एंटरप्राइजेज़',
    brandSub: 'सोलर मैनेजमेंट सिस्टम',
    brandTagline: 'हरित ऊर्जा | बेहतर कल',
    online: 'ऑनलाइन',
    proprietor: 'प्रोपराइटर',
    liveDb: 'लाइव डेटाबेस',
    clients: 'ग्राहक',
    sampleBadge: 'डेमो डेटा · Excel इम्पोर्ट करें',
    menuToggle: 'मेनू खोलें / बंद करें',
    langSwitch: 'English / हिं',
    allData: 'सारा डेटा',
    thisMonth: 'इस माह',
    thisYear: 'इस वर्ष',
    viewAll: 'सभी देखें →',
    save: 'सेव करें',
    cancel: 'रद्द करें',
    edit: 'बदलें',
    delete: 'हटाएँ',
    print: 'A4 PDF प्रिंट',
    exportCsv: 'CSV डाउनलोड',
    importData: 'Excel / CSV इम्पोर्ट',
    search: 'खोजें',
    actions: 'कार्य',
    status: 'स्थिति',
    date: 'तारीख',
    notes: 'विवरण',
    amountText: 'राशि (₹)',
    total: 'कुल',
    none: 'कोई नहीं',

    nav: {
      dashboard: 'डैशबोर्ड',
      customer: 'ग्राहक',
      quotation: 'कोटेशन',
      billing: 'GST बिलिंग',
      advance: 'एडवांस पेमेंट',
      amount: 'रकम प्रबंधन',
      receipt: 'रसीद',
      products: 'सोलर प्रोडक्ट्स',
      inventory: 'इन्वेंट्री / स्टॉक',
      installation: 'इंस्टॉलेशन',
      expenses: 'खर्चे',
      reports: 'रिपोर्ट्स',
      service: 'सर्विस',
      settings: 'सेटिंग्स',
      excel: 'मास्टर Excel (सिंक)',
      whatsapp: 'व्हाट्सएप व कॉल',
      agreement: 'सोलर एग्रीमेंट',
      logout: 'लॉक स्क्रीन'
    },

    dash: {
      amountMgmt: 'रकम प्रबंधन',
      masterExcel: 'मास्टर Excel',
      agreement: 'एग्रीमेंट',
      whatsapp: 'व्हाट्सएप',
      totalCustomers: 'कुल ग्राहक',
      liveFeed: 'लाइव रिकॉर्ड',
      totalQuotations: 'कुल कोटेशन',
      pendingSuffix: 'बाकी',
      totalSales: 'कुल बिक्री',
      quotedClients: 'कोटेशन ग्राहक',
      advanceReceived: 'कुल प्राप्त राशि',
      paidSuffix: 'भुगतान',
      receivedOfContract: 'अनुबंध का',
      pendingAmount: 'बकाया राशि',
      discountPrefix: 'छूट',
      salesOverview: 'बिक्री विवरण',
      salesQuoteLegend: 'बिक्री (कोटेशन)',
      receivedLegend: 'प्राप्त राशि',
      showTotal: '+ कुल',
      monthlyOnly: 'मासिक',
      systemWiseSales: 'सिस्टम क्षमता अनुसार बिक्री',
      recentActivities: 'हाल की गतिविधियाँ',
      quickActions: 'त्वरित कार्य',
      installationStatus: 'इंस्टॉलेशन स्थिति',
      productInventory: 'प्रोडक्ट इन्वेंट्री',
      qaNewQuote: 'नया कोटेशन',
      qaBill: 'GST बिल बनाएँ',
      qaPayment: 'पेमेंट जोड़ें',
      qaCustomer: 'ग्राहक जोड़ें',
      qaInventory: 'स्टॉक अपडेट',
      qaInstall: 'इंस्टॉलेशन लॉग',
      salesGraph: 'बिक्री ग्राफ़',
      noProducts: 'इन्वेंट्री में अभी कोई प्रोडक्ट नहीं है',
      addFirstProduct: '+ पहला प्रोडक्ट जोड़ें',
      lowStock: 'कम स्टॉक',
      quoted: 'कोटेशन पूर्ण',
      stageSurvey: 'सर्वे / लंबित',
      stageAgreement: 'एग्रीमेंट',
      stageSubsidy: 'सब्सिडी चरण'
    },

    roles: {
      ADMIN: 'एडमिन',
      MANAGER: 'मैनेजर',
      ACCOUNTANT: 'अकाउंटेंट',
      INSTALLATION_STAFF: 'इंस्टॉलेशन स्टाफ'
    },

    customer: {
      title: 'ग्राहक मास्टर रजिस्ट्री',
      addBtn: '+ नया ग्राहक जोड़ें',
      searchPlaceholder: 'क्र., नाम, मोबाइल, आवेदन सं., उपभोक्ता सं. खोजें...',
      all: 'सभी',
      quotedOnly: 'कोटेशन वाले',
      unquoted: 'बिना कोटेशन',
      subsidyStage: 'सब्सिडी चरण',
      colSr: 'क्र.',
      colName: 'ग्राहक नाम व मोबाइल',
      colCapacity: 'सिस्टम / प्रकार',
      colApp: 'आवेदन / उपभोक्ता सं.',
      colQuote: 'कोटेशन राशि',
      colDisb: 'बैंक डिस्बर्सल (पहली + दूसरी)',
      colReceived: 'कुल प्राप्त',
      colDiscount: 'छूट',
      colPending: 'बकाया',
      colStage: 'चरण',
      validPhoneWarn: 'सही 10 अंकों का मोबाइल जोड़ें'
    },

    quote: {
      title: 'सोलर कोटेशन जनरेटर',
      showConfig: '+ कॉन्फ़िगरेटर खोलें',
      hideConfig: '− कॉन्फ़िगरेटर छिपाएँ',
      selectCustomer: 'ग्राहक चुनें (ऑटोफिल)',
      systemType: 'सिस्टम प्रकार',
      capacityKw: 'आवश्यक क्षमता (kWp)',
      panelWatt: 'पैनल वाट क्षमता (W)',
      panelQty: 'पैनल संख्या (ऑटो)',
      manualOverride: 'मैनुअल बदलाव',
      ratePerKw: 'प्रति kW दर (₹)',
      includeBattery: 'बैटरी बैकअप जोड़ें',
      batteryAh: 'बैटरी क्षमता (Ah)',
      batteryVolt: 'सिस्टम वोल्टेज (V)',
      batteryCount: 'बैटरी संख्या',
      batteryUnitPrice: 'कीमत / बैटरी (GST सहित ₹)',
      estBackup: 'अनुमानित बैकअप (400W लोड)',
      gstRate: 'GST % (सोलर)',
      discountRs: 'छूट (₹)',
      taxableVal: 'कर योग्य राशि',
      gstVal: 'GST राशि',
      grossTotal: 'कुल राशि',
      subsidyEst: 'PM सूर्य घर सब्सिडी',
      netPayable: 'सब्सिडी बाद देय',
      saveQuote: 'कोटेशन सेव करें',
      convertInvoice: 'GST बिल में बदलें',
      shareWa: 'व्हाट्सएप पर भेजें'
    },

    billing: {
      title: 'GST टैक्स बिलिंग व इनवॉइस',
      newBtn: '+ नया GST बिल बनाएँ',
      empty: 'अभी कोई GST बिल नहीं बना है। नया बिल बनाएँ या कोटेशन बदलें।',
      invoiceNo: 'बिल नं.',
      taxMode: 'टैक्स प्रकार',
      cgstSgst: 'CGST + SGST (उत्तर प्रदेश)',
      igst: 'IGST (अन्य राज्य)'
    },

    advance: {
      title: 'एडवांस पेमेंट व किस्त विवरण',
      addBtn: '+ पेमेंट दर्ज करें',
      note: 'छूट (Discount) को अलग दर्ज किया जाता है और इसे बैंक/नकद संग्रह में नहीं जोड़ा जाता।',
      mode: 'भुगतान माध्यम',
      ref: 'संदर्भ / UTR',
      milestone: 'किस्त चरण',
      warnDateOrder: 'तारीख़ त्रुटि: दूसरी किस्त पहली किस्त से पहले की है।'
    },

    amount: {
      title: 'रकम प्रबंधन (कैशबुक)',
      addBtn: '+ नई प्रविष्टि',
      entryType: 'प्रविष्टि प्रकार',
      credit: 'रकम आई (क्रेडिट)',
      debit: 'रकम दी (डेबिट)',
      party: 'किसे दिया / किससे लिया *',
      amountLabel: 'कितनी राशि (₹) *',
      purpose: 'उद्देश्य / श्रेणी *',
      totalIn: 'कुल आय',
      totalOut: 'कुल व्यय',
      netCash: 'शुद्ध नकद शेष'
    },

    receipt: {
      title: 'पेमेंट रसीद संग्रह',
      empty: 'अभी कोई रसीद नहीं बनी है।',
      receiptNo: 'रसीद नं.'
    },

    products: {
      title: 'सोलर प्रोडक्ट्स कैटलॉग',
      addBtn: '+ नया प्रोडक्ट',
      loadStd: 'मानक कैटलॉग लोड करें'
    },

    inventory: {
      title: 'गोदाम इन्वेंट्री व स्टॉक',
      stockIn: '+ स्टॉक आया',
      stockOut: '− स्टॉक गया'
    },

    install: {
      title: 'साइट इंस्टॉलेशन व सब्सिडी ट्रैकर',
      addBtn: '+ चरण अपडेट करें'
    },

    expenses: {
      title: 'व्यापारिक खर्चे व लाभ-हानि (P&L)',
      addBtn: '+ नया खर्च जोड़ें'
    },

    reports: {
      title: 'रिपोर्ट्स व A4 PDF एक्सपोर्ट'
    },

    service: {
      title: 'सर्विस, मेंटेनेंस व वारंटी',
      addBtn: '+ सर्विस टिकट जोड़ें',
      empty: 'अभी कोई सर्विस या वारंटी टिकट दर्ज नहीं है।'
    },

    settings: {
      title: 'सेटिंग्स, ब्रांडिंग व डेटा बैकअप',
      businessProfile: 'व्यवसाय विवरण',
      sealTitle: 'मुहर व अधिकृत हस्ताक्षर (Seal & Sign)',
      uploadSeal: 'मुहर / हस्ताक्षर फोटो अपलोड करें',
      resetSeal: 'डिफ़ॉल्ट मुहर उपयोग करें',
      backupJson: 'JSON बैकअप डाउनलोड',
      restoreJson: 'JSON बैकअप रीस्टोर',
      loadSample: 'डेमो डेटा पुनः लोड करें',
      resetAll: 'सारा डेटा साफ़ करें'
    },

    excel: {
      title: 'मास्टर Excel व CSV सिंक सेंटर',
      downloadTemplate: 'मास्टर Excel (.CSV) डाउनलोड',
      downloadXls: 'Excel (.XLS) डाउनलोड',
      uploadLabel: 'पुरानी वेबसाइट की Excel / CSV फ़ाइल अपलोड करें'
    },

    wa: {
      title: 'व्हाट्सएप व कॉलिंग कतार',
      addToQueue: 'कतार में जोड़ें',
      nextQueue: 'अगली कॉल',
      templateLabel: 'मैसेज टेम्पलेट',
      invalidNum: 'अपूर्ण / छुपा हुआ नंबर'
    },

    agreement: {
      title: 'PM सूर्य घर RTS एग्रीमेंट (Annexure 2)',
      selectClient: 'ग्राहक चुनें',
      printAgreement: '4-पेज A4 एग्रीमेंट प्रिंट करें'
    }
  }
};
