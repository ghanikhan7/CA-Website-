export type ServiceIconName =
  | 'FileCheck2'
  | 'Coins'
  | 'Briefcase'
  | 'Laptop'
  | 'TrendingUp'
  | 'ShieldCheck'
  | 'Building2'
  | 'Factory'
  | 'ShoppingBag'
  | 'HeartPulse'
  | 'Landmark'
  | 'CalendarCheck';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface CAService {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitleTag?: string;
  tagline: string;
  shortSummary: string;
  keyHighlights: string[];
  heroImage: string;
  heroImageAlt: string;
  introduction: string[];
  deliverables: DeliverableItem[];
  workflowSteps: WorkflowStep[];
  faqs: FAQItem[];
  iconName: ServiceIconName;
}

export interface IndustrySector {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
  iconName: ServiceIconName;
  relatedServiceSlugs: string[];
}

export type InsightCategory =
  | 'GST & Indirect Tax'
  | 'Direct Tax'
  | 'Audit & Assurance'
  | 'Regulatory & RBI'
  | 'Corporate Advisory';

export interface InsightSection {
  heading: string;
  paragraphs: string[];
}

export interface CAInsightArticle {
  slug: string;
  category: InsightCategory;
  title: string;
  excerpt: string;
  readingTime: string;
  editorialLabel: string;
  image: string;
  imageAlt: string;
  relatedServiceSlug: string;
  sections: InsightSection[];
  keyTakeaways: string[];
}

export interface ConsultationPayload {
  fullName: string;
  phone: string;
  organization: string;
  serviceArea: string;
  consultationMode: string;
  message: string;
  consent: boolean;
}

export interface CareerEnquiryPayload {
  fullName: string;
  phone: string;
  areaOfInterest: string;
  qualificationStage: string;
  backgroundSummary: string;
  consent: boolean;
}

export interface FormSubmissionPreview {
  status: 'validated_preview';
  submittedAt: string;
  referenceNote: string;
  summaryLines: { label: string; value: string }[];
  integrationNote: string;
}
