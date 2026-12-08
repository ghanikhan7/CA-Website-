import { CheckCircle2 } from 'lucide-react';
import { FIRM_INFO, FIRM_PILLARS, PRACTICE_GOVERNANCE } from '../data/firmInfo';
import { usePageMeta } from '../hooks/usePageMeta';
import { VisitingCard3D } from '../components/about/VisitingCard3D';
import { LinkButton } from '../components/ui/Button';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule, GoldContourWaves } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';

export function AboutPage() {
  usePageMeta({
    title: `About Us | ${FIRM_INFO.name}`,
    description: `Learn about ${FIRM_INFO.name} — Chartered Accountants committed to audit integrity, taxation clarity, and disciplined financial governance.`,
  });

  return (
    <>
      {/* 1. ARCHITECTURAL SPLIT HEADER */}
      <section className="relative bg-ivory border-b border-rule overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-8" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  About the Practice
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-[1.1]">
                Disciplined Financial Stewardship &amp;{' '}
                <span className="italic text-gold-dark">Advisory Rigour.</span>
              </h1>
              <p className="text-base text-muted leading-relaxed">
                {FIRM_INFO.name} is an independent Chartered Accountancy practice committed to providing enterprises, promoters, and individuals with reliable audit assurance, clear tax guidance, and structured regulatory governance.
              </p>
              <div className="pt-2">
                <LinkButton to="/services" variant="primary">
                  <span>Explore Our Services</span>
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative p-3 bg-white rounded-xl border border-rule depth-card">
                <div className="overflow-hidden rounded-lg aspect-[16/10] bg-navy">
                  <img
                    src="/images/office-boardroom.jpg"
                    alt="Executive boardroom at RK & Associates Chartered Accountants"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIRM PHILOSOPHY & GOVERNANCE STANDARDS */}
      <section className="py-16 sm:py-24 bg-white border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Our Approach
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                Methodical Preparation Before Every Filing or Opinion
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Financial governance is built on clean underlying records. Before issuing an audit report, structuring a tax position, or submitting statutory filings, we verify documentation end-to-end.
              </p>

              <ul className="space-y-3 pt-2 border-t border-rule">
                {FIRM_PILLARS.map((pillar) => (
                  <li key={pillar.title} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-navy">{pillar.title}</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">{pillar.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PRACTICE_GOVERNANCE.map((item, idx) => (
                <Reveal key={item.numeral} delay={idx * 0.05}>
                  <div className="h-full rounded-xl bg-ivory border border-rule p-7 depth-card hover:border-gold/60 transition-colors">
                    <span className="font-serif text-2xl font-bold text-gold-dark">
                      {item.numeral}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE INTERACTIVE 3D VISITING CARD (ABOUT PAGE ONLY) */}
      <section className="relative py-16 sm:py-24 bg-ivory-warm border-b border-rule overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <GoldContourWaves opacity={0.3} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Practice Card
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                {FIRM_INFO.name} at a Glance
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Interact with our digital practice card to review our core Chartered Accountancy services and consultation scheduling details.
              </p>
              <div className="rounded-lg bg-white border border-rule p-5 space-y-2 text-sm depth-card">
                <p className="font-semibold text-navy">{FIRM_INFO.officeHours}</p>
                <p className="text-xs text-muted leading-relaxed">{FIRM_INFO.appointmentNotice}</p>
              </div>
              <div className="pt-1">
                <LinkButton to="/contact" variant="gold">
                  <span>Book a Consultation</span>
                </LinkButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <VisitingCard3D />
            </Reveal>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
