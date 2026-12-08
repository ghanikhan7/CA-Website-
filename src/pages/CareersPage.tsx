import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CAREERS_DATA } from '../data/careers';
import { FIRM_INFO } from '../data/firmInfo';
import { submitCareerEnquiry, validateContactPhone } from '../services/enquiryService';
import type { FormSubmissionPreview } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { ActionButton } from '../components/ui/Button';
import { AnimatedGoldRule, GoldContourWaves } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';

const QUALIFICATION_STAGES = [
  'CA Articleship Candidate',
  'CA Intermediate / Semi-Qualified',
  'Qualified Chartered Accountant (ACA / FCA)',
  'Commerce Graduate / Accounting Executive',
] as const;

export function CareersPage() {
  usePageMeta({
    title: `Careers & Articleship | ${FIRM_INFO.name}`,
    description: `Explore Chartered Accountancy practice tracks, ICAI articleship training exposure, and submit a general application enquiry at ${FIRM_INFO.name}.`,
  });

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [areaOfInterest, setAreaOfInterest] = useState<string>(CAREERS_DATA.tracks[0].title);
  const [qualificationStage, setQualificationStage] = useState<string>(QUALIFICATION_STAGES[0]);
  const [backgroundSummary, setBackgroundSummary] = useState('');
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
      nextErrors.phone = 'Please enter a valid 10-digit telephone number.';
    }
    if (backgroundSummary.trim().length < 15) {
      nextErrors.backgroundSummary =
        'Please share a brief overview of your ICAI stage, qualifications, or relevant experience.';
    }
    if (!consent) {
      nextErrors.consent =
        'Please confirm that this submission is a general expression of interest.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitCareerEnquiry({
        fullName,
        phone,
        areaOfInterest,
        qualificationStage,
        backgroundSummary,
        consent,
      });
      setPreview(result);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. ASYMMETRIC WARM IVORY HERO */}
      <section className="relative bg-ivory border-b border-rule overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <GoldContourWaves opacity={0.25} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-8" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Careers &amp; Articleship
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-[1.1]">
                Grow Within a{' '}
                <span className="italic text-gold-dark">Structured CA Practice.</span>
              </h1>
              <p className="text-base text-muted leading-relaxed">
                {CAREERS_DATA.intro}
              </p>
              <div className="rounded-lg bg-white border-l-2 border-gold px-4 py-3 text-xs text-ink leading-relaxed depth-card">
                {CAREERS_DATA.notice}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-3 bg-white rounded-xl border border-rule depth-card">
                <div className="overflow-hidden rounded-lg aspect-[16/10] bg-navy">
                  <img
                    src="/images/office-lounge.jpg"
                    alt="Collaborative consultation lounge at RK & Associates Chartered Accountants"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRAINING CULTURE & PRACTICE TRACKS */}
      <section className="py-16 sm:py-20 bg-white border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-2.5">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Practice Culture
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                What Defines Our Training Environment
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CAREERS_DATA.culturePillars.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-xl bg-ivory border border-rule p-6 depth-card">
                    <span className="font-serif text-2xl font-bold text-gold-dark">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-rule grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Practice Tracks
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-navy">
                Areas of Professional Exposure
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Candidates interested in ICAI articleship training or associate roles gain practical experience across four core tracks.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-rule border-y border-rule">
              {CAREERS_DATA.tracks.map((track, idx) => (
                <div key={track.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline">
                  <span className="sm:col-span-1 font-serif text-lg font-bold text-gold-dark">
                    0{idx + 1}
                  </span>
                  <h3 className="sm:col-span-5 font-serif text-xl font-semibold text-navy">
                    {track.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-muted leading-relaxed">
                    {track.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. GENERAL APPLICATION ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <div className="flex items-center justify-center gap-3">
              <AnimatedGoldRule className="w-7" origin="center" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                General Enquiry
              </span>
              <AnimatedGoldRule className="w-7" origin="center" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
              Submit a General Application Enquiry
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Share your qualification stage and practice interests below.
            </p>
          </div>

          {preview ? (
            <div className="bg-white rounded-xl border border-rule p-8 sm:p-10 depth-card space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Enquiry Validated · {preview.submittedAt}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mt-1">
                    Application Summary Prepared
                  </h3>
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
                Edit Application Details
              </ActionButton>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-xl border border-rule p-7 sm:p-10 depth-card space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="career-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                  />
                  {errors.fullName && <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="career-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Contact Number *
                  </label>
                  <input
                    id="career-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit contact number"
                    className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="career-track" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Practice Track
                  </label>
                  <select
                    id="career-track"
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                    className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                  >
                    {CAREERS_DATA.tracks.map((track) => (
                      <option key={track.title} value={track.title}>
                        {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="career-stage" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Qualification Stage
                  </label>
                  <select
                    id="career-stage"
                    value={qualificationStage}
                    onChange={(e) => setQualificationStage(e.target.value)}
                    className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                  >
                    {QUALIFICATION_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="career-summary" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                  Academic &amp; Experience Background *
                </label>
                <textarea
                  id="career-summary"
                  rows={4}
                  value={backgroundSummary}
                  onChange={(e) => setBackgroundSummary(e.target.value)}
                  placeholder="Share your ICAI exam status, articleship / post-qualification exposure, and preferred practice area..."
                  className="w-full rounded-md bg-ivory/60 border border-rule px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
                {errors.backgroundSummary && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.backgroundSummary}</p>
                )}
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
                    I understand this is a general expression of interest and does not constitute a confirmed job opening or offer of articleship/employment.
                  </span>
                </label>
                {errors.consent && <p className="mt-1.5 text-xs text-red-700">{errors.consent}</p>}
              </div>

              <ActionButton type="submit" variant="gold" disabled={submitting}>
                <span>{submitting ? 'Preparing Summary...' : 'Submit General Enquiry'}</span>
              </ActionButton>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
