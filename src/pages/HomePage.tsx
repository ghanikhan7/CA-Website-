import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, Handshake, MessageCircle, Scale, TrendingUp } from 'lucide-react';
import { FIRM_INFO, FIRM_PILLARS, TRUST_PILLARS } from '../data/firmInfo';
import { CA_SERVICES } from '../data/services';
import { INDUSTRY_SECTORS } from '../data/industries';
import { CA_INSIGHTS } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { LinkButton } from '../components/ui/Button';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule, GoldContourWaves } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';
import { ServiceIcon } from '../components/ui/ServiceIcon';

export function HomePage() {
  usePageMeta({
    title: `${FIRM_INFO.name} | ${FIRM_INFO.subtitle}`,
    description: FIRM_INFO.shortDescription,
  });

  const shouldReduceMotion = useReducedMotion();
  const featuredInsights = CA_INSIGHTS.slice(0, 3);

  return (
    <>
      {/* 1. HERO WITH CURVED GOLD-ACCENTED EDITORIAL SPLIT */}
      <section className="relative bg-ivory overflow-hidden">
        <div className="relative mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:min-h-[560px]">
          {/* Left Typography & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 lg:col-span-6 px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:py-20 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <AnimatedGoldRule className="w-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                {FIRM_INFO.subtitle}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold text-navy leading-[1.09]">
              Financial Clarity for a Stronger{' '}
              <span className="block italic font-semibold text-gold-dark mt-1">
                Business Tomorrow.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-[17px] text-muted leading-relaxed max-w-md">
              Audit, taxation, compliance and advisory services structured to help enterprises and individuals grow with confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <LinkButton to="/services" variant="primary">
                <span>Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton to="/contact" variant="secondary">
                <MessageCircle className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>Get in Touch</span>
              </LinkButton>
            </div>
          </motion.div>

          {/* Right Sunlit CA Desk Photograph with Curved Sweeping Divider */}
          <div className="relative lg:col-span-6 min-h-[300px] sm:min-h-[380px] lg:min-h-full">
            <div className="lg:absolute lg:inset-y-0 lg:-left-16 lg:right-0 overflow-hidden bg-navy">
              <img
                src="/images/hero-ca-desk.jpg"
                alt="Chartered Accountant executive desk with financial ledgers, laptop, and statements"
                className="w-full h-full object-cover"
              />
              {/* Subtle curved ivory-to-gold arc along the left boundary on desktop */}
              <svg
                viewBox="0 0 180 600"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 left-0 h-full w-32 pointer-events-none"
              >
                <path d="M0 0 H150 Q 30 300 10 600 H0 Z" fill="#FAF7F2" />
                <path
                  d="M150 0 Q 30 300 10 600"
                  fill="none"
                  stroke="#B89047"
                  strokeWidth="2.5"
                  strokeOpacity="0.8"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ELEVATED 3D-DEPTH TRUST BAR (QUALITATIVE PILLARS — NO FAKE STATS) */}
      <section className="relative z-20 -mt-8 sm:-mt-10 pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal yOffset={10}>
            <div className="bg-white rounded-xl border border-rule depth-bar px-6 py-6 sm:px-8 sm:py-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-rule">
                {TRUST_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={`flex items-center gap-4 ${
                      idx > 0 ? 'lg:pl-8' : ''
                    } ${idx < TRUST_PILLARS.length - 1 ? 'lg:pr-6' : ''}`}
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ivory border border-gold/30 text-gold-dark">
                      <ServiceIcon name={pillar.iconName} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-serif text-lg font-bold text-navy leading-tight">
                        {pillar.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5">{pillar.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR SERVICES — SUBTLE 3D ELEVATION & NAVY/GOLD HOVER INTERACTIONS */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Our Services
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                Comprehensive Financial &amp; Compliance Services
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold-dark transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {CA_SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative h-full flex flex-col items-center justify-between text-center rounded-xl bg-white border border-rule p-6 depth-card transition-all duration-300 hover:-translate-y-1.5 hover:bg-gradient-to-b hover:from-[#122944] hover:to-[#0C1E33] hover:border-gold/70 hover:depth-card-hover overflow-hidden"
                >
                  <div className="w-full flex flex-col items-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-ivory text-gold-dark border border-gold/25 group-hover:bg-navy-mid group-hover:border-gold/55 group-hover:text-gold-light transition-colors duration-300">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>

                    <h3 className="mt-4 font-serif text-[17px] font-semibold text-navy group-hover:text-ivory leading-snug transition-colors duration-300">
                      {service.title}
                    </h3>

                    {service.subtitleTag && (
                      <p className="mt-1 text-[11px] text-muted group-hover:text-ivory/75 transition-colors duration-300">
                        ({service.subtitleTag})
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-3 w-full flex items-center justify-center">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rule text-navy group-hover:border-gold/70 group-hover:text-gold-light transition-all duration-300">
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT THE FIRM — LAYERED GOLD-FRAMED ARCHITECTURE + SUBTLE 3D PLAQUE */}
      <section className="relative py-16 sm:py-24 bg-white border-y border-rule overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-10 right-0 w-full h-56 opacity-40"
          aria-hidden="true"
        >
          <GoldContourWaves opacity={0.4} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Layered Photo + Subtle 3D Navy/Gold Plaque */}
            <Reveal className="lg:col-span-6">
              <div className="relative pb-6 sm:pr-6">
                {/* Offset Architectural Gold Frame */}
                <div
                  className="hidden sm:block absolute -top-4 -left-4 w-3/4 h-3/4 border border-gold/55 rounded-lg pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-xl border border-rule depth-card bg-navy">
                  <img
                    src="/images/about-office-building.jpg"
                    alt="Contemporary glass and sandstone corporate office of RK & Associates"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>

                {/* Subtle 3D Elevated Navy & Gold Plaque */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 rounded-lg bg-gradient-to-br from-[#132B47] to-[#0C1E33] text-ivory px-6 py-4 border border-gold/60 navy-panel-shadow flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gold/15 border border-gold/40 text-gold-light">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-base font-semibold text-ivory leading-tight">
                      A Trusted CA Partner
                    </p>
                    <p className="text-[11px] text-gold-light uppercase tracking-[0.14em] mt-0.5">
                      ICAI-Aligned Practice
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Firm Identity & Three Value Pillars */}
            <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <AnimatedGoldRule className="w-7" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    About the Firm
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                  A Trusted CA Partner for Individuals &amp; Businesses
                </h2>
              </div>

              <p className="text-base text-muted leading-relaxed">
                {FIRM_INFO.name} is a Chartered Accountancy firm committed to delivering practical, reliable, and value-driven financial solutions. Our focus rests on statutory compliance, disciplined accounting, and long-term financial stability for our clients.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-rule">
                {FIRM_PILLARS.map((pillar, idx) => {
                  const Icon = idx === 0 ? Handshake : idx === 1 ? Scale : TrendingUp;
                  return (
                    <div key={pillar.title} className="pt-3 flex items-start gap-2.5">
                      <Icon className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-serif text-sm font-bold text-navy leading-snug">
                          {pillar.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <LinkButton to="/about" variant="primary">
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE — DEEP NAVY BAND WITH IMAGE CARDS & HOVER ZOOM */}
      <section className="relative py-16 sm:py-24 bg-navy text-ivory overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <GoldContourWaves opacity={0.25} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center gap-3">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Industries We Serve
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory leading-tight">
                Diverse Sectors. Real Expertise.
              </h2>
              <p className="text-sm text-ivory/75 leading-relaxed">
                Sector-focused tax, audit, and compliance guidance shaped around operational realities.
              </p>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light hover:text-white transition-colors pt-1"
              >
                <span>Explore All Sectors</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {INDUSTRY_SECTORS.map((sector, idx) => (
                <Reveal key={sector.id} delay={idx * 0.05}>
                  <Link
                    to="/industries"
                    className="group block relative rounded-xl overflow-hidden border border-ivory/15 hover:border-gold/70 bg-navy-mid navy-panel-shadow transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/4.6] overflow-hidden">
                      <img
                        src={sector.image}
                        alt={sector.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div
                      className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081524] via-[#081524]/85 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-center gap-2">
                      <ServiceIcon
                        name={sector.iconName}
                        className="h-4 w-4 text-gold-light shrink-0"
                      />
                      <span className="font-serif text-sm font-semibold text-ivory leading-tight">
                        {sector.title}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSIGHTS & UPDATES — KNOWLEDGE CENTRE */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <AnimatedGoldRule className="w-7" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Insights &amp; Updates
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
                Latest from Our Knowledge Centre
              </h2>
            </div>

            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold-dark transition-colors shrink-0"
            >
              <span>View All Insights</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredInsights.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="group h-full flex flex-col bg-white rounded-xl border border-rule overflow-hidden depth-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:depth-card-hover"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-navy">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {article.category}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-muted leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between text-xs text-muted">
                      <span>
                        {article.editorialLabel} · {article.readingTime}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold/45 text-gold-dark group-hover:bg-gold group-hover:text-white transition-colors">
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
