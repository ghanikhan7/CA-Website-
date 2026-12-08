import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import { INDUSTRY_SECTORS } from '../data/industries';
import { CA_SERVICES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';
import { ServiceIcon } from '../components/ui/ServiceIcon';

export function IndustriesPage() {
  usePageMeta({
    title: `Industries We Serve | ${FIRM_INFO.name}`,
    description:
      'Sector-focused Chartered Accountancy services for Startups & SMEs, Manufacturing, Retail & E-commerce, Healthcare, and Real Estate.',
  });

  return (
    <>
      {/* 1. WARM IVORY SPLIT HEADER */}
      <section className="bg-ivory border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-8" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Industries We Serve
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-[1.1]">
                Diverse Sectors.{' '}
                <span className="italic text-gold-dark">Real Expertise.</span>
              </h1>
            </div>
            <p className="lg:col-span-5 text-base text-muted leading-relaxed lg:border-l border-rule lg:pl-8">
              Every industry carries distinct tax treatments, inventory models, and regulatory compliance demands. Our practice structures advisory around your sector realities.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ALTERNATING SECTOR SHOWCASES */}
      <div>
        {INDUSTRY_SECTORS.map((sector, idx) => {
          const isEven = idx % 2 === 0;
          const relatedServices = CA_SERVICES.filter((s) =>
            sector.relatedServiceSlugs.includes(s.slug)
          );

          return (
            <section
              key={sector.id}
              className={`${isEven ? 'bg-white' : 'bg-ivory'} py-16 sm:py-20 border-b border-rule`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="relative pb-4 pr-4">
                        <div
                          className="hidden sm:block absolute bottom-0 right-0 w-3/4 h-3/4 border border-gold/45 rounded-xl pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="relative overflow-hidden rounded-xl border border-rule depth-card bg-navy">
                          <img
                            src={sector.image}
                            alt={sector.imageAlt}
                            className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-gold-light">
                          <ServiceIcon name={sector.iconName} className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                            Sector {sector.index} · {sector.subtitle}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                        {sector.title}
                      </h2>

                      <p className="text-base text-muted leading-relaxed">
                        {sector.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-rule">
                        {sector.focusPoints.map((point) => (
                          <div key={point} className="flex items-start gap-2.5 text-sm text-ink pt-2">
                            <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>

                      {relatedServices.length > 0 && (
                        <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em]">
                          <span className="text-muted">Relevant Services:</span>
                          {relatedServices.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="inline-flex items-center gap-1 text-navy hover:text-gold-dark transition-colors"
                            >
                              <span>{service.shortTitle}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <ConsultationBanner />
    </>
  );
}
