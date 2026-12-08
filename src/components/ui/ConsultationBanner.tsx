import { ArrowRight, CalendarCheck } from 'lucide-react';
import { FIRM_INFO } from '../../data/firmInfo';
import { GoldContourWaves } from './GoldAccents';
import { LinkButton } from './Button';
import { Reveal } from './Reveal';

interface ConsultationBannerProps {
  title?: string;
  description?: string;
}

export function ConsultationBanner({
  title = "Let's Discuss Your Requirements",
  description = 'Get structured guidance for audit, direct & indirect taxation, corporate structuring, or regulatory compliance.',
}: ConsultationBannerProps) {
  return (
    <section className="py-12 sm:py-16 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#0C1E33] via-[#132B47] to-[#0C1E33] text-ivory navy-panel-shadow border border-gold/30">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <GoldContourWaves opacity={0.35} />
            </div>

            <div className="relative px-7 py-9 sm:px-12 sm:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="flex items-start gap-5 max-w-2xl">
                <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-gold/45 bg-navy-mid/80 text-gold-light">
                  <CalendarCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-ivory leading-tight">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-ivory/75 leading-relaxed">
                    {description}
                  </p>
                  <p className="mt-2 text-xs text-gold-light/90 font-medium">
                    {FIRM_INFO.officeHours} · {FIRM_INFO.appointmentNotice}
                  </p>
                </div>
              </div>

              <div className="shrink-0 lg:border-l lg:border-ivory/15 lg:pl-8">
                <LinkButton to="/contact" variant="gold" className="w-full sm:w-auto px-7 py-3.5">
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
