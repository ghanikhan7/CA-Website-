import { FIRM_INFO } from '../data/firmInfo';
import type {
  CareerEnquiryPayload,
  ConsultationPayload,
  FormSubmissionPreview,
} from '../types';

export function validateContactPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 10 && digits.length <= 13 && /^\d+$/.test(digits);
}

/**
 * INTEGRATION POINT (Consultation Enquiry):
 * Validates user input on the frontend and returns a structured confirmation preview
 * without claiming unconfigured email/server transmission.
 * Connect to a firm backend endpoint or CRM webhook when deployed.
 */
export async function submitConsultationEnquiry(
  payload: ConsultationPayload
): Promise<FormSubmissionPreview> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    status: 'validated_preview',
    submittedAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    referenceNote: `Consultation request validated for ${FIRM_INFO.name}. ${FIRM_INFO.appointmentNotice}`,
    summaryLines: [
      { label: 'Name', value: payload.fullName.trim() },
      { label: 'Phone', value: payload.phone.trim() },
      ...(payload.organization.trim()
        ? [{ label: 'Organization', value: payload.organization.trim() }]
        : []),
      { label: 'Service Area', value: payload.serviceArea },
      { label: 'Preferred Format', value: payload.consultationMode },
    ],
    integrationNote:
      'Static preview mode: connect src/services/enquiryService.ts to your backend API or form relay when deploying live.',
  };
}

/**
 * INTEGRATION POINT (General Career / Articleship Enquiry):
 * Validates applicant input locally and prepares a structured summary preview.
 */
export async function submitCareerEnquiry(
  payload: CareerEnquiryPayload
): Promise<FormSubmissionPreview> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    status: 'validated_preview',
    submittedAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    referenceNote: `General application enquiry validated for ${FIRM_INFO.name}. Submissions are reviewed as practice requirements arise.`,
    summaryLines: [
      { label: 'Applicant', value: payload.fullName.trim() },
      { label: 'Phone', value: payload.phone.trim() },
      { label: 'Practice Track', value: payload.areaOfInterest },
      { label: 'Qualification Stage', value: payload.qualificationStage },
    ],
    integrationNote:
      'Static preview mode: connect src/services/enquiryService.ts to your recruitment inbox or backend endpoint when deploying live.',
  };
}
