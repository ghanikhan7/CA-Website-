export const FIRM_INFO = {
  name: 'RK & Associates',
  shortName: 'RK & Associates',
  subtitle: 'Chartered Accountants',
  monogram: 'RK',
  tagline: 'Financial Clarity for a Stronger Business Tomorrow.',
  shortDescription:
    'A Chartered Accountancy firm delivering audit, taxation, compliance, and strategic financial advisory with integrity and discipline.',
  officeHours: 'Mon – Sat · By Prior Appointment',
  locationNote: 'Office address & direct telephone to be confirmed upon onboarding.',
  appointmentNotice:
    'Consultations are scheduled by prior appointment. Please submit an enquiry to confirm a suitable time.',
} as const;

export const TRUST_PILLARS = [
  {
    title: 'Audit & Assurance',
    subtitle: 'Statutory & Internal Rigour',
    iconName: 'CalendarCheck' as const,
  },
  {
    title: 'Taxation & GST',
    subtitle: 'Direct & Indirect Advisory',
    iconName: 'Coins' as const,
  },
  {
    title: 'Multi-Sector Reach',
    subtitle: 'SMEs to Enterprises',
    iconName: 'Building2' as const,
  },
  {
    title: 'Compliance-First',
    subtitle: 'Ethical & Structured Approach',
    iconName: 'ShieldCheck' as const,
  },
] as const;

export const FIRM_PILLARS = [
  {
    title: 'Client-Centric Approach',
    description:
      'Every engagement is tailored around your operational realities, reporting timelines, and long-term business objectives.',
  },
  {
    title: 'Ethical & Transparent',
    description:
      'Disciplined adherence to ICAI professional standards, clear documentation, and candid technical guidance.',
  },
  {
    title: 'Growth-Oriented Advisory',
    description:
      'Actionable financial reporting, tax structuring, and governance insights built to support sustainable growth.',
  },
] as const;

export const PRACTICE_GOVERNANCE = [
  {
    numeral: '01',
    title: 'Independent Assurance',
    description:
      'Audit procedures anchored in objective verification, internal control testing, and transparent financial reporting.',
  },
  {
    numeral: '02',
    title: 'Proactive Tax Planning',
    description:
      'Structured direct and indirect tax review ahead of statutory deadlines to prevent avoidable disputes or interest.',
  },
  {
    numeral: '03',
    title: 'Reliable MIS & Accounting',
    description:
      'Timely ledger finalisation, reconciliations, and board-ready management reporting for informed decision-making.',
  },
  {
    numeral: '04',
    title: 'Confidentiality & Ethics',
    description:
      'Strict protection of client financial data, statutory filings, and strategic transaction records.',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Insights', to: '/insights' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
] as const;
