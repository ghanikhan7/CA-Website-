import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ChevronRight } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import { CA_SERVICES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Accordion } from '../components/ui/Accordion';
import { LinkButton } from '../components/ui/Button';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = CA_SERVICES.find((item) => item.slug === slug);

  usePageMeta({
    title: service ? `${service.title} | ${FIRM_INFO.name}` : `Service | ${FIRM_INFO.name}`,
    description: service ? service.shortSummary : FIRM_INFO.shortDescription,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = CA_SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      {/* 1. BREADCRUMB HEADER & FULL-WIDTH BANNER IMAGE */}
      <section className="bg-ivory border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link to="/" className="hover:text-navy transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <Link to="/services" className="hover:text-navy transition-colors">
                  Services
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="text-navy font-medium">{service.title}</span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  {service.index} · {service.tagline}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-tight">
                {service.title}
                {service.subtitleTag && (
                  <span className="block text-xl font-normal text-muted mt-1">
                    {service.subtitleTag}
                  </span>
                )}
              </h1>
            </div>
            <p className="lg:col-span-5 text-base text-muted leading-relaxed">
              {service.shortSummary}
            </p>
          </div>

          <div className="p-3 bg-white rounded-xl border border-rule depth-card">
            <div className="overflow-hidden rounded-lg aspect-[16/9] lg:aspect-[21/8] bg-navy">
              <img
                src={service.heroImage}
                alt={service.heroImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE DOSSIER + STICKY SIDEBAR */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-14">
              <Reveal>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-gold-light">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                      Practice Overview
                    </h2>
                  </div>
                  <div className="space-y-4 text-base text-muted leading-relaxed">
                    {service.introduction.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="pt-10 border-t border-rule">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
                    Key Deliverables &amp; Advisory Scope
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {service.deliverables.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl bg-ivory border border-rule p-6 depth-card"
                      >
                        <h3 className="font-serif text-xl font-semibold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="pt-10 border-t border-rule">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
                    Engagement Workflow
                  </h2>
                  <div className="divide-y divide-rule border-y border-rule">
                    {service.workflowSteps.map((step) => (
                      <div
                        key={step.step}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-3 py-5 items-baseline"
                      >
                        <span className="sm:col-span-2 font-serif text-xl font-bold text-gold-dark">
                          {step.step}
                        </span>
                        <h3 className="sm:col-span-4 font-serif text-xl font-semibold text-navy">
                          {step.title}
                        </h3>
                        <p className="sm:col-span-6 text-sm text-muted leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="pt-10 border-t border-rule">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
                    Frequently Asked Questions
                  </h2>
                  <Accordion items={service.faqs} idPrefix={service.slug} />
                </div>
              </Reveal>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-8">
              <div className="rounded-xl bg-navy text-ivory p-7 border border-gold/40 navy-panel-shadow space-y-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-mid border border-gold/40 text-gold-light">
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light font-semibold">
                      Advisory Desk
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-ivory">
                      {service.shortTitle}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-ivory/75 leading-relaxed">
                  Share your entity structure and requirements to arrange an initial consultation with {FIRM_INFO.name}.
                </p>

                <div className="border-t border-ivory/15 pt-4 text-xs text-ivory/80 space-y-1">
                  <p className="font-semibold text-gold-light">{FIRM_INFO.officeHours}</p>
                  <p>{FIRM_INFO.appointmentNotice}</p>
                </div>

                <LinkButton to="/contact" variant="gold" className="w-full justify-between">
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>

              <div className="rounded-xl bg-ivory border border-rule p-6 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Other Practice Areas
                </p>
                <ul className="divide-y divide-rule">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        to={`/services/${other.slug}`}
                        className="group flex items-center justify-between py-3 text-sm font-medium text-navy hover:text-gold-dark transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-serif font-semibold text-gold-dark">{other.index}</span>
                          <span>{other.title}</span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
