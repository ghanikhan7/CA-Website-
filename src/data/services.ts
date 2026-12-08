import type { CAService } from '../types';

export const CA_SERVICES: CAService[] = [
  {
    slug: 'audit-assurance',
    index: '01',
    title: 'Audit & Assurance',
    shortTitle: 'Audit & Assurance',
    tagline: 'Statutory, Internal & Tax Audit Services',
    shortSummary:
      'Independent audit examinations, internal control evaluations, and statutory assurance aligned with Indian Accounting Standards and regulatory mandates.',
    keyHighlights: [
      'Statutory & Tax Audits',
      'Internal Control Reviews',
      'Management & Stock Audits',
    ],
    heroImage: '/images/hero-ca-desk.jpg',
    heroImageAlt: 'Chartered Accountant financial desk with ledgers and audit schedules',
    iconName: 'FileCheck2',
    introduction: [
      'Credible financial reporting underpins stakeholder confidence, lender trust, and statutory compliance. Our audit practice delivers methodical verification without disrupting day-to-day business operations.',
      'From statutory audits under the Companies Act and tax audits under Section 44AB to risk-based internal audits, we identify control gaps early and issue clear, actionable audit observations.',
    ],
    deliverables: [
      {
        title: 'Statutory & Tax Audits',
        description:
          'Comprehensive audit of financial statements, Form 3CA/3CB-3CD reporting, and verification of statutory disclosures.',
      },
      {
        title: 'Internal & Operational Audits',
        description:
          'Process-level evaluation of procurement, inventory, revenue cycles, and internal financial controls.',
      },
      {
        title: 'GST & Concurrent Audits',
        description:
          'Periodic reconciliation audits covering input tax credits, branch transfers, and sector-specific compliance.',
      },
      {
        title: 'Special Purpose Certifications',
        description:
          'Net worth certificates, turnover certifications, utilization statements, and bank compliance certificates.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Scope & Risk Assessment',
        description:
          'Understand entity structure, accounting systems, and applicable statutory reporting frameworks.',
      },
      {
        step: '02',
        title: 'Substantive & Control Testing',
        description:
          'Examine ledgers, supporting vouchers, bank reconciliations, and internal approval workflows.',
      },
      {
        step: '03',
        title: 'Draft Observation Review',
        description:
          'Discuss audit findings and reconciliation adjustments transparently with management before finalisation.',
      },
      {
        step: '04',
        title: 'Signed Reports & Recommendations',
        description:
          'Issue compliant audit reports along with practical internal control improvement notes.',
      },
    ],
    faqs: [
      {
        question: 'When is a tax audit mandatory under Indian Income Tax law?',
        answer:
          'Tax audit applicability under Section 44AB depends on business turnover or professional gross receipts thresholds, digital transaction ratios, and presumptive taxation criteria. We evaluate your exact turnover profile each financial year.',
      },
      {
        question: 'How does an internal audit differ from a statutory audit?',
        answer:
          'A statutory audit expresses an independent opinion on annual financial statements for regulators and shareholders, whereas an internal audit runs periodically to strengthen operational controls, prevent leakage, and improve management visibility.',
      },
      {
        question: 'What records should be prepared before an annual audit begins?',
        answer:
          'Trial balance, general ledger extracts, bank statements and reconciliations, fixed asset schedules, GST return summaries (GSTR-1/3B/2B), TDS returns, and key board resolutions or contracts.',
      },
    ],
  },
  {
    slug: 'taxation',
    index: '02',
    title: 'Taxation',
    shortTitle: 'Taxation',
    subtitleTag: 'Income Tax, GST, TDS',
    tagline: 'Direct Tax, GST & Withholding Compliance',
    shortSummary:
      'Structured income tax advisory, GST compliance and reconciliations, TDS/TCS filings, and representation before tax authorities.',
    keyHighlights: [
      'Income Tax Filings & Planning',
      'GST Returns & ITC Reconciliation',
      'TDS Compliance & Assessments',
    ],
    heroImage: '/images/insight-gst.jpg',
    heroImageAlt: 'Organized tax folders and laptop for direct tax and GST filings',
    iconName: 'Coins',
    introduction: [
      'Navigating direct and indirect tax regulations requires continuous attention to statutory amendments, matching requirements, and filing calendars.',
      'We assist individuals, partnerships, LLPs, and corporate entities with accurate return preparation, advance tax computation, GST input tax credit reconciliations, and structured responses to departmental notices.',
    ],
    deliverables: [
      {
        title: 'Corporate & Individual Income Tax',
        description:
          'Annual ITR filings, advance tax projections, capital gains computation, and tax regime comparisons.',
      },
      {
        title: 'GST Advisory & Returns',
        description:
          'Monthly and quarterly GSTR-1/3B filings, GSTR-2B input credit matching, annual returns, and e-invoicing guidance.',
      },
      {
        title: 'TDS & Withholding Compliance',
        description:
          'Quarterly TDS/TCS return filings (24Q, 26Q, 27Q), lower deduction guidance, and Form 16/16A issuance.',
      },
      {
        title: 'Notice & Assessment Support',
        description:
          'Drafting factual replies to scrutiny notices, reconciliation statements, and appellate representation.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Tax Profile Review',
        description:
          'Review income streams, GST outward/inward registers, AIS/TIS data, and Form 26AS.',
      },
      {
        step: '02',
        title: 'Reconciliation & Computation',
        description:
          'Match books of accounts against portal statements to eliminate mismatches prior to filing.',
      },
      {
        step: '03',
        title: 'Timely Statutory Filing',
        description:
          'Execute direct tax, GST, and TDS filings well ahead of due dates to avoid late fees or interest.',
      },
      {
        step: '04',
        title: 'Ongoing Notice Monitoring',
        description:
          'Track portal communications and respond promptly to any departmental queries.',
      },
    ],
    faqs: [
      {
        question: 'Why is monthly GSTR-2B reconciliation important?',
        answer:
          'Input tax credit claims are tightly linked to supplier filings reflected in GSTR-2B. Regular reconciliation identifies non-compliant vendors early and protects working capital from credit reversals.',
      },
      {
        question: 'Do you assist salaried individuals and HUFs as well as businesses?',
        answer:
          'Yes. We advise salaried professionals, proprietors, HUFs, NRIs with Indian income, and corporate entities across income tax planning and return filings.',
      },
      {
        question: 'How should a taxpayer respond to an income tax or GST notice?',
        answer:
          'Never ignore statutory timelines. Share the notice and supporting ledgers promptly so a structured, evidence-backed response can be prepared before the due date.',
      },
    ],
  },
  {
    slug: 'corporate-advisory',
    index: '03',
    title: 'Corporate Advisory',
    shortTitle: 'Corporate Advisory',
    tagline: 'Entity Structuring, Due Diligence & Governance',
    shortSummary:
      'Entity incorporation, capital and business structuring, financial due diligence, and corporate governance advisory for growing enterprises.',
    keyHighlights: [
      'Entity Setup & Structuring',
      'Financial Due Diligence',
      'Shareholder & Board Advisory',
    ],
    heroImage: '/images/about-office-building.jpg',
    heroImageAlt: 'Contemporary glass and sandstone corporate office headquarters',
    iconName: 'Briefcase',
    introduction: [
      'Strategic corporate decisions—from choosing the right legal structure at inception to onboarding investors or restructuring operations—have lasting tax and compliance consequences.',
      'We work closely with founders, directors, and promoters to build clean corporate structures and conduct thorough financial due diligence.',
    ],
    deliverables: [
      {
        title: 'Business Incorporation & Structuring',
        description:
          'Advisory on Private Limited, LLP, Partnership, and OPC structures based on liability, tax, and funding needs.',
      },
      {
        title: 'Financial Due Diligence',
        description:
          'Buy-side and sell-side review of historical financials, working capital quality, and contingent liabilities.',
      },
      {
        title: 'Restructuring & Capital Planning',
        description:
          'Capital infusion structuring, share allotment compliance, and inter-company transaction reviews.',
      },
      {
        title: 'Board & Promoter Advisory',
        description:
          'Financial governance frameworks, ESOP accounting support, and investor readiness reviews.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Strategic Diagnostic',
        description:
          'Assess ownership goals, investor requirements, and regulatory implications.',
      },
      {
        step: '02',
        title: 'Structuring Blueprint',
        description:
          'Map tax-efficient and compliant entity, equity, or transaction structures.',
      },
      {
        step: '03',
        title: 'Documentation & Filings',
        description:
          'Coordinate statutory registrations, valuation reports, and regulatory submissions.',
      },
      {
        step: '04',
        title: 'Post-Transaction Integration',
        description:
          'Establish ongoing governance calendars and reporting protocols.',
      },
    ],
    faqs: [
      {
        question: 'Should a startup incorporate as an LLP or a Private Limited Company?',
        answer:
          'Private Limited Companies are generally preferred when raising external equity or issuing ESOPs, while LLPs offer operational simplicity for closely held service practices. We help evaluate both options objectively.',
      },
      {
        question: 'What does financial due diligence cover before an investment or acquisition?',
        answer:
          'It examines revenue recognition, margin sustainability, debt covenants, tax compliance history, related-party balances, and working capital requirements.',
      },
    ],
  },
  {
    slug: 'accounting-bookkeeping',
    index: '04',
    title: 'Accounting & Bookkeeping',
    shortTitle: 'Accounting & Bookkeeping',
    tagline: 'Clean Ledgers, MIS Reporting & Payroll',
    shortSummary:
      'Disciplined day-to-day bookkeeping, monthly ledger closing, management information systems (MIS), and payroll compliance.',
    keyHighlights: [
      'Monthly Book Closing & Reconciliations',
      'MIS & Cash-Flow Reporting',
      'Payroll & Accounts Payable Oversight',
    ],
    heroImage: '/images/insight-compliance.jpg',
    heroImageAlt: 'Clean executive desk with financial review sheet and fountain pen',
    iconName: 'Laptop',
    introduction: [
      'Accurate, up-to-date books are the foundation of sound management decisions and stress-free audits. Waiting until year-end to clean ledgers creates unnecessary blind spots.',
      'Our accounting team establishes structured monthly close routines, reconciles bank and party balances, and delivers clear MIS packs tailored for founders and finance teams.',
    ],
    deliverables: [
      {
        title: 'End-to-End Bookkeeping',
        description:
          'Systematic recording of sales, purchases, expenses, fixed assets, and bank entries in modern cloud/ERP tools.',
      },
      {
        title: 'Monthly Financial Close & MIS',
        description:
          'Timely P&L, balance sheet, ageing schedules, and variance commentary for management review.',
      },
      {
        title: 'Bank & Party Reconciliations',
        description:
          'Periodic reconciliation of vendor statements, customer receivables, and multi-bank accounts.',
      },
      {
        title: 'Payroll & Statutory Deductions',
        description:
          'Monthly salary computation, PF/ESIC/PT coordination, and TDS withholding schedules.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Chart of Accounts Setup',
        description:
          'Align ledger structure with industry reporting needs and statutory audit schedules.',
      },
      {
        step: '02',
        title: 'Scheduled Data Capture',
        description:
          'Establish clean digital invoice and bank feed workflows with minimal manual friction.',
      },
      {
        step: '03',
        title: 'Monthly Close & Review',
        description:
          'Reconcile control accounts and review key ratios with business leadership.',
      },
      {
        step: '04',
        title: 'Audit-Ready Year-End',
        description:
          'Maintain clean schedules throughout the year for seamless statutory finalisation.',
      },
    ],
    faqs: [
      {
        question: 'Which accounting platforms do you support?',
        answer:
          'We work smoothly across TallyPrime, Zoho Books, QuickBooks, and standard ERP exports depending on your existing team setup.',
      },
      {
        question: 'How often are MIS reports shared?',
        answer:
          'Monthly reporting is standard for growing businesses, with quarterly review packs available for smaller entities.',
      },
    ],
  },
  {
    slug: 'financial-advisory',
    index: '05',
    title: 'Financial Advisory',
    shortTitle: 'Financial Advisory',
    tagline: 'Virtual CFO, Budgeting & Project Finance',
    shortSummary:
      'Virtual CFO leadership, cash-flow forecasting, CMA data & project reports, and working capital optimization.',
    keyHighlights: [
      'Virtual CFO & Board Reporting',
      'CMA Data & Project Reports',
      'Budgeting & Cash-Flow Forecasting',
    ],
    heroImage: '/images/insight-tax.jpg',
    heroImageAlt: 'Ascending matte-gold 3D financial performance bars on deep navy',
    iconName: 'TrendingUp',
    introduction: [
      'Growing enterprises frequently need senior financial leadership well before hiring a full-time CFO becomes viable.',
      'Our financial advisory practice provides structured budgeting, unit-economics analysis, bankable project reports (CMA data), and ongoing Virtual CFO guidance.',
    ],
    deliverables: [
      {
        title: 'Virtual CFO Services',
        description:
          'Strategic financial oversight, quarterly board presentations, margin analysis, and KPI tracking.',
      },
      {
        title: 'Cash-Flow & Working Capital',
        description:
          'Rolling cash-flow projections, receivable cycle improvement, and inventory efficiency metrics.',
      },
      {
        title: 'Project Finance & CMA Data',
        description:
          'Detailed financial projections, CMA data preparation, and term-loan/working-capital documentation.',
      },
      {
        title: 'Budgeting & Cost Control',
        description:
          'Annual operating budgets, departmental cost benchmarking, and variance analysis.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Financial Baseline Audit',
        description:
          'Analyse margins, cash conversion cycles, cost drivers, and existing debt structures.',
      },
      {
        step: '02',
        title: 'Forecasting Model Build',
        description:
          'Construct transparent 12-to-36-month P&L, balance sheet, and cash-flow models.',
      },
      {
        step: '03',
        title: 'Capital & Lender Readiness',
        description:
          'Prepare structured information memoranda and CMA schedules where funding is planned.',
      },
      {
        step: '04',
        title: 'Monthly Performance Cadence',
        description:
          'Track actuals against budget and refine strategy as market conditions evolve.',
      },
    ],
    faqs: [
      {
        question: 'What is CMA data and when do banks require it?',
        answer:
          'Credit Monitoring Arrangement (CMA) data presents historical and projected financial performance in a standardised banking format required for new working capital limits, renewals, or term loans.',
      },
      {
        question: 'Who benefits most from Virtual CFO support?',
        answer:
          'Founder-led SMEs, funded startups, and mid-sized family businesses scaling revenue or preparing for institutional credit or equity.',
      },
    ],
  },
  {
    slug: 'compliance-regulatory',
    index: '06',
    title: 'Compliance & Regulatory',
    shortTitle: 'Compliance & Regulatory',
    tagline: 'ROC / MCA Filings, FEMA & Secretarial Governance',
    shortSummary:
      'Timely MCA/ROC annual filings, statutory register maintenance, FEMA/RBI reporting, and ongoing regulatory governance.',
    keyHighlights: [
      'Annual MCA / ROC Filings',
      'FEMA & RBI Compliance',
      'Statutory Registers & Resolutions',
    ],
    heroImage: '/images/office-boardroom.jpg',
    heroImageAlt: 'Executive conference table for regulatory governance reviews',
    iconName: 'ShieldCheck',
    introduction: [
      'Missed statutory filings carry heavy daily penalties, director disqualification risks, and friction during bank reviews or investor due diligence.',
      'We maintain disciplined compliance calendars covering Registrar of Companies (ROC/MCA) filings, board governance records, and cross-border FEMA reporting requirements.',
    ],
    deliverables: [
      {
        title: 'Annual ROC / MCA Filings',
        description:
          'Preparation and filing of AOC-4, MGT-7/7A, LLP Form 8 & Form 11, DIR-3 KYC, and DPT-3.',
      },
      {
        title: 'Event-Based Corporate Filings',
        description:
          'Director appointments/resignations, registered office changes, charge creation/satisfaction, and capital alterations.',
      },
      {
        title: 'FEMA & Cross-Border Reporting',
        description:
          'Coordination on FC-GPR, FC-TRS, FLA annual returns, and inward/outward remittance certifications (15CA/15CB).',
      },
      {
        title: 'Compliance Health Checks',
        description:
          'Comprehensive review of past filings to identify and regularise pending statutory gaps.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Statutory Calendar Mapping',
        description:
          'Catalog every applicable ROC, tax, labour, and FEMA obligation by entity type.',
      },
      {
        step: '02',
        title: 'Document & Resolution Prep',
        description:
          'Draft board notices, minutes, and supporting schedules ahead of filing windows.',
      },
      {
        step: '03',
        title: 'Portal Filing & Verification',
        description:
          'Submit verified forms and archive SRNs and signed acknowledgements systematically.',
      },
      {
        step: '04',
        title: 'Quarterly Governance Review',
        description:
          'Provide management with a clean compliance status scorecard.',
      },
    ],
    faqs: [
      {
        question: 'What are the key annual filings for a Private Limited Company and an LLP?',
        answer:
          'Private Limited Companies generally file AOC-4 (financial statements), MGT-7/7A (annual return), and DIR-3 KYC for directors, while LLPs file Form 11 (annual return) and Form 8 (statement of accounts & solvency).',
      },
      {
        question: 'When is Form 15CA / 15CB required?',
        answer:
          'Form 15CA and CA certificate 15CB are typically required prior to making specified foreign remittances under the Income Tax Act to verify applicable withholding tax.',
      },
    ],
  },
];
