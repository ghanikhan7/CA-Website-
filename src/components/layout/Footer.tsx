import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, MapPin } from 'lucide-react';
import { FIRM_INFO, NAV_LINKS } from '../../data/firmInfo';
import { CA_SERVICES } from '../../data/services';
import { FirmMonogram } from '../ui/FirmMonogram';
import { SkylineWatermark } from '../ui/GoldAccents';

export function Footer() {
  return (
    <footer className="relative bg-navy text-ivory border-t border-gold/35 overflow-hidden">
      <div className="pointer-events-none absolute right-6 bottom-10 hidden lg:block" aria-hidden="true">
        <SkylineWatermark className="w-72 h-44" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <FirmMonogram className="w-10 h-10 text-ivory shrink-0" />
              <div className="leading-tight">
                <span className="block font-serif text-xl font-bold text-ivory">
                  {FIRM_INFO.name}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light font-semibold">
                  {FIRM_INFO.subtitle}
                </span>
              </div>
            </div>
            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              {FIRM_INFO.shortDescription}
            </p>
            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-gold/55 px-4 py-2 text-xs font-semibold text-gold-light hover:bg-gold hover:text-navy transition-colors"
              >
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Schedule Consultation</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-gold-light mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ivory/80 hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-gold-light mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CA_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-ivory/80 hover:text-gold-light transition-colors"
                  >
                    {service.title}
                    {service.subtitleTag ? ` (${service.subtitleTag})` : ''}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-gold-light">
              Consultation Desk
            </h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-gold-light shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-ivory">{FIRM_INFO.officeHours}</p>
                  <p className="text-xs text-ivory/70 mt-0.5 leading-relaxed">
                    {FIRM_INFO.appointmentNotice}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-1" aria-hidden="true" />
                <p className="text-xs text-ivory/75 leading-relaxed">
                  {FIRM_INFO.locationNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Informational Bar */}
        <div className="pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()} {FIRM_INFO.name}. All Rights Reserved.
          </p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Informational Overview · Prior appointment required for professional accounting, tax, or advisory engagements.
          </p>
        </div>
      </div>
    </footer>
  );
}
