import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import { CA_INSIGHTS, INSIGHTS_EDITORIAL_DISCLAIMER } from '../data/insights';
import { CA_SERVICES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { LinkButton } from '../components/ui/Button';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { NotFoundPage } from './NotFoundPage';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = CA_INSIGHTS.find((item) => item.slug === slug);

  usePageMeta({
    title: article ? `${article.title} | ${FIRM_INFO.name}` : `Insight | ${FIRM_INFO.name}`,
    description: article ? article.excerpt : FIRM_INFO.shortDescription,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedService = CA_SERVICES.find((s) => s.slug === article.relatedServiceSlug);

  return (
    <>
      <section className="bg-ivory border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link to="/" className="hover:text-navy transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <Link to="/insights" className="hover:text-navy transition-colors">
                  Insights
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="text-navy font-medium">{article.category}</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
              <span className="text-gold-dark">{article.category}</span>
              <span className="text-muted">
                {article.editorialLabel} · {article.readingTime}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-navy leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      <article className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8 max-w-3xl">
              <div className="overflow-hidden rounded-xl border border-rule depth-card aspect-[16/9] bg-navy">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-xs text-muted border-l-2 border-gold pl-4 leading-relaxed">
                {INSIGHTS_EDITORIAL_DISCLAIMER}
              </p>

              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-base text-muted leading-relaxed">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="pt-6 border-t border-rule">
                <LinkButton to="/insights" variant="secondary">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Knowledge Centre</span>
                </LinkButton>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-8">
              <div className="rounded-xl bg-ivory border border-rule p-7 depth-card space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Key Takeaways
                </p>
                <ul className="space-y-3 text-sm text-ink">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark shrink-0 mt-2" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedService && (
                <div className="rounded-xl bg-white border border-rule p-7 depth-card space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Related Service
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-navy">
                    {relatedService.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {relatedService.shortSummary}
                  </p>
                  <Link
                    to={`/services/${relatedService.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold-dark transition-colors pt-1"
                  >
                    <span>Explore {relatedService.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      <ConsultationBanner />
    </>
  );
}
