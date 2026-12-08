import { FIRM_INFO } from '../data/firmInfo';
import { usePageMeta } from '../hooks/usePageMeta';
import { LinkButton } from '../components/ui/Button';

export function NotFoundPage() {
  usePageMeta({
    title: `Page Not Found | ${FIRM_INFO.name}`,
    description: `The requested page could not be found on ${FIRM_INFO.name}.`,
  });

  return (
    <section className="py-24 sm:py-32 bg-ivory">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
          This Page Could Not Be Located
        </h1>
        <p className="text-base text-muted leading-relaxed">
          The page you requested may have moved or is unavailable. Return to the homepage or explore our Chartered Accountancy services.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3.5">
          <LinkButton to="/" variant="primary">
            <span>Return to Home</span>
          </LinkButton>
          <LinkButton to="/services" variant="secondary">
            <span>Our Services</span>
          </LinkButton>
          <LinkButton to="/contact" variant="gold">
            <span>Book a Consultation</span>
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
