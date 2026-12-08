import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import { CA_SERVICES } from '../data/services';
import { submitConsultationEnquiry, validateContactPhone } from '../services/enquiryService';
import type { FormSubmissionPreview } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { ActionButton } from '../components/ui/Button';
import { AnimatedGoldRule, GoldContourWaves } from '../components/ui/GoldAccents';

const CONSULTATION_MODES = [
  'In-Office Consultation (By Appointment)',
  'Scheduled Video / Call Review',
] as const;

export function ContactPage() {
  usePageMeta({
    title: `Contact | ${FIRM_INFO.name}`,
    description: `Schedule a consultation with ${FIRM_INFO.name} for Audit & Assurance, Taxation, Corporate Advisory, Accounting, Financial Advisory, or Compliance.`,
  });

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [serviceArea, setServiceArea] = useState(CA_SERVICES[0].title);
  const [consultationMode, setConsultationMode] = useState<string>(CONSULTATION_MODES[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState<FormSubmissionPreview | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!validateContactPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Please provide a brief overview of your requirement.';
    }
    if (!consent) {
      nextErrors.consent =
        'Please acknowledge that submitting an enquiry does not establish a formal engagement.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitConsultationEnquiry({
        fullName,
        phone,
        organization,
        serviceArea,
        consultationMode,
        message,
        consent,
      });
      setPreview(result);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. DEEP NAVY CONSULTATION HEADER */}
      <section className="relative bg-navy text-ivory border-b border-gold/30 overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <GoldContourWaves opacity={0.3} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AnimatedGoldRule className="w-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Consultation Desk
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory leading-tight">
              Book a <span className="italic text-gold-light">Consultation.</span>
            </h1>
            <p className="text-base text-ivory/75 leading-relaxed">
              Share your requirements across audit, direct or indirect taxation, accounting, or corporate advisory to schedule an appointment with {FIRM_INFO.name}.
            </p>
          </div>
        </div>
      </section>

      {/* 2. DIRECTORY & CONSULTATION FORM */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Desk Information & Photo */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-rule p-7 depth-card space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Practice Details
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mt-1">
                    {FIRM_INFO.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted mt-0.5">
                    {FIRM_INFO.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-rule border-y border-rule text-sm">
                  <div className="py-4 flex items-start gap-3">
                    <Clock className="h-4 w-4 text-gold-dark shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">{FIRM_INFO.officeHours}</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">
                        {FIRM_INFO.appointmentNotice}
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold-dark shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Office Location</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">
                        {FIRM_INFO.locationNote}
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <CalendarCheck className="h-4 w-4 text-gold-dark shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Engagement Scope</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">
                        Audit &amp; Assurance · Income Tax &amp; GST · Corporate &amp; Financial Advisory · Accounting &amp; ROC Compliance
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-rule depth-card">
                <div className="overflow-hidden rounded-lg aspect-[16/10] bg-navy">
                  <img
                    src="/images/office-boardroom.jpg"
                    alt="Executive conference room at RK & Associates Chartered Accountants"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            {/* Right Interactive Consultation Form */}
            <div className="lg:col-span-7">
              {preview ? (
                <div className="bg-white rounded-xl border border-rule p-8 sm:p-10 depth-card space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                        Enquiry Validated · {preview.submittedAt}
                      </p>
                      <h2 className="font-serif text-3xl font-semibold text-navy mt-1">
                        Consultation Summary Ready
                      </h2>
                      <p className="text-sm text-muted mt-2 leading-relaxed">
                        {preview.referenceNote}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-rule border-y border-rule text-sm">
                    {preview.summaryLines.map((line) => (
                      <div key={line.label} className="py-3 flex flex-wrap justify-between gap-2">
                        <dt className="text-muted">{line.label}</dt>
                        <dd className="font-semibold text-navy">{line.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="text-xs text-muted">{preview.integrationNote}</p>

                  <ActionButton type="button" variant="secondary" onClick={() => setPreview(null)}>
                    Edit Consultation Details
                  </ActionButton>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white rounded-xl border border-rule p-7 sm:p-10 depth-card space-y-6"
                >
                  <div className="border-b border-rule pb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                      Enquiry Form
                    </p>
                    <h2 className="font-serif text-3xl font-semibold text-navy mt-1">
                      Request an Advisory Appointment
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                      {errors.fullName && <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                        Contact Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit contact number"
                        className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                      Company / Entity Name (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Entity, firm, or individual"
                      className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                        Service Required
                      </label>
                      <select
                        id="contact-service"
                        value={serviceArea}
                        onChange={(e) => setServiceArea(e.target.value)}
                        className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      >
                        {CA_SERVICES.map((service) => (
                          <option key={service.slug} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="General Advisory Enquiry">General Advisory Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-mode" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                        Preferred Format
                      </label>
                      <select
                        id="contact-mode"
                        value={consultationMode}
                        onChange={(e) => setConsultationMode(e.target.value)}
                        className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      >
                        {CONSULTATION_MODES.map((mode) => (
                          <option key={mode} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                      Requirement Summary *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your audit, taxation, compliance, or financial advisory requirement..."
                      className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-navy"
                      />
                      <span className="text-xs text-muted leading-relaxed">
                        I understand this form is for scheduling an initial consultation and does not constitute formal tax, audit, or financial advice.
                      </span>
                    </label>
                    {errors.consent && <p className="mt-1.5 text-xs text-red-700">{errors.consent}</p>}
                  </div>

                  <ActionButton type="submit" variant="gold" disabled={submitting}>
                    <span>{submitting ? 'Preparing Summary...' : 'Submit Consultation Request'}</span>
                  </ActionButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
