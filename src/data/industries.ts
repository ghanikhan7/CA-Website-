import type { IndustrySector } from '../types';

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'startups-smes',
    index: '01',
    title: 'Startups & SMEs',
    subtitle: 'Incorporation, Seed Readiness & Virtual CFO',
    description:
      'High-growth startups and owner-managed SMEs need clean financial foundations from day one—covering entity setup, DPIIT & statutory registrations, monthly MIS, burn-rate tracking, and investor-ready compliance.',
    focusPoints: [
      'Entity structuring, DPIIT & statutory registrations',
      'Monthly bookkeeping, MIS & cash-flow governance',
      'ESOP accounting, cap-table & due diligence support',
      'GST, TDS & annual ROC compliance calendars',
    ],
    image: '/images/sector-startups.jpg',
    imageAlt: 'Contemporary glass corporate tower serving startups and SMEs',
    iconName: 'Building2',
    relatedServiceSlugs: ['corporate-advisory', 'accounting-bookkeeping', 'financial-advisory'],
  },
  {
    id: 'manufacturing',
    index: '02',
    title: 'Manufacturing',
    subtitle: 'Cost Accounting, Inventory Audits & Working Capital',
    description:
      'Manufacturing enterprises operate with capital-intensive plant assets, multi-tier supplier networks, and complex GST input credit trails. We support cost discipline, inventory verification, and lender reporting.',
    focusPoints: [
      'Stock & inventory audits across plant locations',
      'Job-work GST compliance & input tax credit matching',
      'CMA data & term-loan project reports for banks',
      'Product costing, margin analysis & statutory audits',
    ],
    image: '/images/sector-manufacturing.jpg',
    imageAlt: 'Modern precision industrial and manufacturing facility exterior',
    iconName: 'Factory',
    relatedServiceSlugs: ['audit-assurance', 'taxation', 'financial-advisory'],
  },
  {
    id: 'retail-ecommerce',
    index: '03',
    title: 'Retail & E-commerce',
    subtitle: 'High-Volume Reconciliation, TCS & Inventory Control',
    description:
      'Omnichannel retailers and D2C brands process high transaction volumes across marketplaces, payment gateways, and warehouses—requiring automated GST/TCS reconciliations and real-time margin visibility.',
    focusPoints: [
      'Marketplace settlement & payment gateway reconciliations',
      'E-commerce GST, TCS & multi-state registration compliance',
      'SKU-level gross margin & returns tracking',
      'Automated bookkeeping & periodic internal control reviews',
    ],
    image: '/images/sector-retail.jpg',
    imageAlt: 'Upscale retail commerce composition in soft daylight',
    iconName: 'ShoppingBag',
    relatedServiceSlugs: ['taxation', 'accounting-bookkeeping', 'audit-assurance'],
  },
  {
    id: 'healthcare',
    index: '04',
    title: 'Healthcare',
    subtitle: 'Clinics, Diagnostics, Hospitals & Medical Practices',
    description:
      'Healthcare providers, diagnostic centres, and specialty clinics balance patient care with complex GST exemptions, equipment depreciation, consultant payouts, and regulatory compliance.',
    focusPoints: [
      'GST exemption & mixed-supply advisory for medical services',
      'Consultant & doctor TDS compliance (Section 194J / 192)',
      'Medical equipment financing & depreciation schedules',
      'Trust, society & corporate hospital statutory audits',
    ],
    image: '/images/sector-healthcare.jpg',
    imageAlt: 'Contemporary healthcare centre and medical institution exterior',
    iconName: 'HeartPulse',
    relatedServiceSlugs: ['audit-assurance', 'taxation', 'compliance-regulatory'],
  },
  {
    id: 'real-estate',
    index: '05',
    title: 'Real Estate',
    subtitle: 'RERA Accounting, Project Cash-Flows & Tax Structuring',
    description:
      'Real estate developers, infrastructure contractors, and commercial lessors navigate project-wise escrow accounting, RERA certifications, works-contract GST rules, and capital gains structuring.',
    focusPoints: [
      'RERA project accounting & periodic CA certifications',
      'Works-contract & joint-development GST advisory',
      'Project-wise cost allocation & cash-flow forecasting',
      'Capital gains structuring & property TDS compliance',
    ],
    image: '/images/sector-realestate.jpg',
    imageAlt: 'Commercial real estate and modern urban architecture at golden hour',
    iconName: 'Landmark',
    relatedServiceSlugs: ['audit-assurance', 'taxation', 'corporate-advisory'],
  },
];
