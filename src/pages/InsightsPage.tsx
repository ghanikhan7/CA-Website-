import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FIRM_INFO } from '../data/firmInfo';
import {
  CA_INSIGHTS,
  INSIGHT_CATEGORIES,
  INSIGHTS_EDITORIAL_DISCLAIMER,
} from '../data/insights';
import type { InsightCategory } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { ConsultationBanner } from '../components/ui/ConsultationBanner';
import { AnimatedGoldRule } from '../components/ui/GoldAccents';
import { Reveal } from '../components/ui/Reveal';

export function InsightsPage() {
  usePageMeta({
    title: `Knowledge Centre | ${FIRM_INFO.name}`,
    description:
      'Editorial briefings on GST reconciliations, direct tax planning, regulatory governance, internal controls, and corporate financial strategy.',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? CA_INSIGHTS
      : CA_INSIGHTS.filter((article) => article.category === selectedCategory);

  const [leadArticle, ...restArticles] = filteredArticles;

  return (
    <>
      {/* 1. KNOWLEDGE CENTRE HEADER WITH CATEGORY TABS */}
      <section className="bg-ivory border-b border-rule">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AnimatedGoldRule className="w-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Insights &amp; Updates
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-tight">
              Knowledge Centre
            </h1>
            <p className="text-base text-muted leading-relaxed">
              Structured briefings covering GST compliance, income tax planning, audit controls, and regulatory governance.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-4"
          >
            {INSIGHT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`py-2 text-xs font-semibold uppercase tracking-[0.15em] border-b-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-gold text-navy'
                      : 'border-transparent text-muted hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ARTICLES */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <p className="text-xs text-muted border-l-2 border-gold pl-4 leading-relaxed max-w-4xl">
            {INSIGHTS_EDITORIAL_DISCLAIMER}
          </p>

          {leadArticle && (
            <Reveal>
              <Link
                to={`/insights/${leadArticle.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-ivory border border-rule depth-card hover:border-gold/70 hover:depth-card-hover transition-all duration-300"
              >
                <div className="lg:col-span-6 overflow-hidden bg-navy aspect-[16/10] lg:aspect-auto">
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Featured · {leadArticle.category}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-navy group-hover:text-gold-dark transition-colors leading-snug">
                      {leadArticle.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rule flex items-center justify-between text-xs text-muted">
                    <span>
                      {leadArticle.editorialLabel} · {leadArticle.readingTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-navy group-hover:text-gold-dark">
                      <span>Read Briefing</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {restArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.05}>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group h-full flex flex-col bg-ivory/70 hover:bg-white rounded-xl border border-rule overflow-hidden depth-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:depth-card-hover"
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
          )}
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
