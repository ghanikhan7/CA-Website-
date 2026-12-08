import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import { CA_SERVICES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { LinkButton } from '../components/ui/Button';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule, GoldContourWaves } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';
import { ServiceIcon } from '../components/ui/ServiceIcon';

const ENGAGEMENT_STAGES = [
  {
    step: '01',
    title: 'Initial Diagnostic',
    description: 'Understand entity structure, compliance history, and commercial goals.',
  },
  {
    step: '02',
    title: 'Document Review',
    description: 'Examine financial statements, ledgers, portal reconciliations, and filings.',
  },
  {
    step: '03',
    title: 'Structured Execution',
    description: 'Prepare audit schedules, tax computations, or advisory deliverables cleanly.',
  },
  {
    step: '04',
    title: 'Ongoing Governance',
    description: 'Maintain compliance calendars and periodic management review cadences.',
  },
] as const;

export function ServicesPage() {
  usePageMeta({
    title: `Services | ${FIRM_INFO.name}`,
    description:
      'Explore Audit & Assurance, Taxation (Income Tax, GST, TDS), Corporate Advisory, Accounting & Bookkeeping, Financial Advisory, and Compliance services.',
  });

  return (
    <>
      {/* 1. DEEP NAVY HERO WITH QUICK-JUMP SERVICE INDEX */}
      <section className="relative bg-navy text-ivory border-b border-gold/30 overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <GoldContourWaves opacity={0.3} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-8" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Practice Disciplines
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory leading-[1.1]">
                Comprehensive Financial, Tax &amp;{' '}
                <span className="italic text-gold-light">Compliance Services.</span>
              </h1>
              <p className="text-base text-ivory/75 leading-relaxed max-w-xl">
                Six integrated Chartered Accountancy service lines built to support compliance accuracy, operational transparency, and long-term financial clarity.
              </p>
            </div>

            <div className="lg:col-span-5 bg-navy-mid/70 border border-gold/30 rounded-xl p-6 navy-panel-shadow">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light font-semibold mb-3">
                Quick Navigation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {CA_SERVICES.map((service) => (
                  <a
                    key={service.slug}
                    href={`#${service.slug}`}
                    className="flex items-center gap-2 text-ivory/85 hover:text-gold-light transition-colors py-1"
                  >
                    <span className="font-serif text-gold-light font-semibold">{service.index}</span>
                    <span className="truncate">{service.shortTitle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALTERNATING SERVICE SPREADS */}
      <div>
        {CA_SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              id={service.slug}
              key={service.slug}
              className={`${isEven ? 'bg-ivory' : 'bg-white'} py-16 sm:py-20 border-b border-rule scroll-mt-20`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="p-3 bg-white rounded-xl border border-rule depth-card">
                        <div className="overflow-hidden rounded-lg aspect-[16/10] bg-navy">
                          <img
                            src={service.heroImage}
                            alt={service.heroImageAlt}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-gold-light">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                            {service.index} · {service.tagline}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                        <Link
                          to={`/services/${service.slug}`}
                          className="hover:text-gold-dark transition-colors"
                        >
                          {service.title}
                        </Link>
                        {service.subtitleTag && (
                          <span className="ml-2 text-lg font-normal text-muted">
                            ({service.subtitleTag})
                          </span>
                        )}
                      </h2>

                      <p className="text-base text-muted leading-relaxed">
                        {service.shortSummary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        {service.keyHighlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-2 rounded-lg bg-white border border-rule px-3.5 py-3 text-xs font-medium text-ink"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <LinkButton to={`/services/${service.slug}`} variant="secondary">
                          <span>View {service.shortTitle} Scope</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </LinkButton>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. FOUR-STAGE ENGAGEMENT METHODOLOGY */}
      <section className="py-16 sm:py-20 bg-ivory-warm border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-3 mb-2.5">
              <AnimatedGoldRule className="w-7" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                How We Work
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
              Structured Engagement Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGAGEMENT_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.05}>
                <div className="h-full rounded-xl bg-white border border-rule p-6 depth-card">
                  <span className="font-serif text-2xl font-bold text-gold-dark">{stage.step}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{stage.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{stage.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
