import type { CAInsightArticle, InsightCategory } from '../types';

export const INSIGHT_CATEGORIES: ('All' | InsightCategory)[] = [
  'All',
  'GST & Indirect Tax',
  'Direct Tax',
  'Regulatory & RBI',
  'Audit & Assurance',
  'Corporate Advisory',
];

export const INSIGHTS_EDITORIAL_DISCLAIMER =
  'Editorial Briefing Notice: The briefings below illustrate the analytical structure of our Knowledge Centre. They are provided for general educational orientation only, do not reflect client-specific tax positions, and do not constitute formal professional advice.';

export const CA_INSIGHTS: CAInsightArticle[] = [
  {
    slug: 'key-gst-compliance-priorities',
    category: 'GST & Indirect Tax',
    title: 'Key GST Reconciliation & Compliance Priorities for Businesses',
    excerpt:
      'A structured overview of GSTR-2B input tax credit matching, e-invoicing controls, and annual return readiness.',
    readingTime: '4 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-gst.jpg',
    imageAlt: 'Sunlit Chartered Accountant desk with tax folders and brass pen',
    relatedServiceSlug: 'taxation',
    sections: [
      {
        heading: 'Why Monthly GSTR-2B Reconciliation Matters',
        paragraphs: [
          'Input tax credit (ITC) claims under GST are directly dependent on supplier filings appearing in Form GSTR-2B. Waiting until annual return preparation to uncover vendor defaults often leads to avoidable interest liabilities and working capital friction.',
          'Establishing a monthly maker-checker reconciliation between purchase registers and GSTR-2B enables finance teams to follow up with non-compliant vendors immediately.',
        ],
      },
      {
        heading: 'Operational Controls to Maintain Year-Round',
        paragraphs: [
          'Verify HSN/SAC classifications across invoices, review reverse charge mechanism (RCM) applicability on freight or legal services, and reconcile e-way bills with outward supply registers every quarter.',
        ],
      },
    ],
    keyTakeaways: [
      'Match purchase registers monthly against GSTR-2B before filing GSTR-3B.',
      'Monitor vendor filing compliance and Section 16(2)(c) conditions.',
      'Reconcile e-invoice IRN data with book turnover quarterly.',
    ],
  },
  {
    slug: 'income-tax-planning-individuals',
    category: 'Direct Tax',
    title: 'Income Tax Planning & Regime Comparison for Individuals',
    excerpt:
      'Practical considerations when evaluating tax regimes, capital gains documentation, and advance tax schedules.',
    readingTime: '4 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-tax.jpg',
    imageAlt: 'Deep navy and matte gold ascending financial growth bars',
    relatedServiceSlug: 'taxation',
    sections: [
      {
        heading: 'Evaluating Old vs. New Tax Regimes Objectively',
        paragraphs: [
          'Choosing between tax regimes depends on actual eligible deductions such as housing loan interest, Section 80C/80D commitments, and HRA exemptions rather than assumptions from prior years.',
          'Preparing a side-by-side computation early in the financial year helps salaried professionals and proprietors calibrate TDS and advance tax instalments accurately.',
        ],
      },
      {
        heading: 'Reconciling AIS, TIS & Form 26AS Prior to Filing',
        paragraphs: [
          'Cross-checking dividend credits, bank interest, and securities transactions reflected in the Annual Information Statement (AIS) prevents automated discrepancy notices after return processing.',
        ],
      },
    ],
    keyTakeaways: [
      'Compare regimes annually based on actual eligible deductions.',
      'Track quarterly advance tax due dates if non-salary income exists.',
      'Reconcile AIS/TIS entries before submitting your income tax return.',
    ],
  },
  {
    slug: 'rbi-regulatory-governance-essentials',
    category: 'Regulatory & RBI',
    title: 'RBI & Regulatory Updates: Governance Essentials for Businesses',
    excerpt:
      'Core compliance checkpoints for MCA/ROC annual filings, FEMA reporting, and statutory governance calendars.',
    readingTime: '5 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-compliance.jpg',
    imageAlt: 'Warm oak desk with compliance review folio and fountain pen',
    relatedServiceSlug: 'compliance-regulatory',
    sections: [
      {
        heading: 'Maintaining an Integrated Statutory Calendar',
        paragraphs: [
          'Growing companies frequently manage overlapping deadlines across MCA/ROC filings, RBI/FEMA reporting for foreign equity or remittances, and MSME vendor payment disclosures.',
          'Consolidating these obligations into a single board-monitored calendar prevents late fees and strengthens readiness during bank renewals or investor diligence.',
        ],
      },
      {
        heading: 'Cross-Border Remittances & FLA Filings',
        paragraphs: [
          'Entities with foreign direct investment or overseas subsidiaries must ensure timely FC-GPR/FC-TRS reporting and annual Foreign Liabilities and Assets (FLA) filings with the RBI.',
        ],
      },
    ],
    keyTakeaways: [
      'Keep statutory registers, board minutes, and ROC filings synchronized.',
      'Verify MSME Form-1 and DPT-3 applicability every reporting cycle.',
      'Complete Form 15CA/15CB and FLA returns within statutory timelines.',
    ],
  },
  {
    slug: 'internal-controls-growing-smes',
    category: 'Audit & Assurance',
    title: 'Strengthening Internal Financial Controls in Growing SMEs',
    excerpt:
      'How simple segregation of duties and monthly bank reconciliations reduce leakage and streamline statutory audits.',
    readingTime: '4 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-compliance.jpg',
    imageAlt: 'Structured compliance desk for internal control reviews',
    relatedServiceSlug: 'audit-assurance',
    sections: [
      {
        heading: 'Moving Beyond Year-End Compliance Audits',
        paragraphs: [
          'As transaction volume scales, informal approval habits create reconciliation backlogs. Implementing dual-authorization on vendor payouts and independent bank reconciliations builds immediate control clarity.',
        ],
      },
    ],
    keyTakeaways: [
      'Separate vendor onboarding, invoice approval, and payment release.',
      'Perform monthly physical-to-book inventory spot checks.',
      'Archive digital supporting vouchers linked to every journal entry.',
    ],
  },
  {
    slug: 'virtual-cfo-cashflow-governance',
    category: 'Corporate Advisory',
    title: 'Cash-Flow Discipline & Working Capital Forecasting for Founders',
    excerpt:
      'Why profitable P&L statements can still experience liquidity strain without receivable and inventory governance.',
    readingTime: '5 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-tax.jpg',
    imageAlt: 'Financial growth bar chart for cash-flow and working capital planning',
    relatedServiceSlug: 'financial-advisory',
    sections: [
      {
        heading: 'Profitability vs. Operating Liquidity',
        paragraphs: [
          'Rising revenue paired with lengthening receivable days or slow-moving stock can tighten cash reserves rapidly. A rolling 13-week cash-flow forecast gives leadership early visibility into funding needs.',
        ],
      },
    ],
    keyTakeaways: [
      'Track debtor ageing buckets (0–30, 31–60, 61–90+ days) weekly.',
      'Align supplier credit terms with customer collection cycles.',
      'Review unit contribution margins alongside fixed overhead commitments.',
    ],
  },
  {
    slug: 'due-diligence-readiness-checklist',
    category: 'Corporate Advisory',
    title: 'Preparing Clean Financial Records Before Investor Due Diligence',
    excerpt:
      'Essential accounting, tax, and secretarial hygiene steps that accelerate capital-raising and M&A reviews.',
    readingTime: '4 min read',
    editorialLabel: 'Editorial Briefing',
    image: '/images/insight-gst.jpg',
    imageAlt: 'Organized financial folders for investor due diligence preparation',
    relatedServiceSlug: 'corporate-advisory',
    sections: [
      {
        heading: 'Organising Your Financial Data Room Early',
        paragraphs: [
          'Institutional investors scrutinise historical revenue cut-offs, related-party transactions, cap-table filings, and open tax assessments. Proactive pre-diligence reviews prevent valuation adjustments late in a deal.',
        ],
      },
    ],
    keyTakeaways: [
      'Ensure audited financials tie seamlessly to GST and income tax filings.',
      'Maintain signed copies of all shareholder, vendor, and lease agreements.',
      'Resolve legacy ROC or TDS defaults prior to opening a data room.',
    ],
  },
];
