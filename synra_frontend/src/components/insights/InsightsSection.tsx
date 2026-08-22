import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { INSIGHTS_ARTICLES } from '@/data/siteData'
import { ArrowUpRight, Clock } from 'lucide-react'

export const InsightsSection: React.FC = () => {
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
  })

  const articles = INSIGHTS_ARTICLES
  const featuredArticle = articles[0]
  const sideArticles = articles.slice(1)

  return (
    <section id="insights" className="py-24 md:py-36 bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[550px] h-[550px] bg-[var(--color-accent-primary)]/20 rounded-full blur-[170px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--color-text-primary)]/15">
            <div className="space-y-3 max-w-2xl">
              <Badge variant="accent" dot>
                06 // BUSINESS GROWTH INSIGHTS
              </Badge>
              <Typography variant="display-xl" className="text-[var(--color-text-heading)]">
                PRACTICAL GROWTH GUIDES
              </Typography>
            </div>
            <Typography variant="body-md" className="max-w-md text-[var(--color-text-primary)] font-normal">
              Actionable strategies, how-to guides, and real-world frameworks for growing your business online.
            </Typography>
          </div>

          {/* Editorial Magazine Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Featured Main Article (Left 7 Columns) */}
            <div className="lg:col-span-7 group cursor-pointer">
              <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl hover:border-[var(--color-accent-primary)] transition-all duration-500 flex flex-col justify-between h-full space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="accent">{featuredArticle.category}</Badge>
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-text-primary)] font-semibold">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-accent-highlight)]" />
                      <span>{featuredArticle.date}</span>
                      <span>•</span>
                      <span>{featuredArticle.readTime}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Typography variant="h2" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors leading-tight">
                      {featuredArticle.title}
                    </Typography>
                    <Typography variant="body-lg" className="text-[var(--color-text-primary)]">
                      {featuredArticle.description}
                    </Typography>
                  </div>
                </div>

                <div className="pt-6 border-t border-[var(--color-text-primary)]/12 flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-wider font-semibold">
                    FEATURED GUIDE
                  </span>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                    <span>Read Article</span>
                    <div className="w-9 h-9 rounded-full border border-[var(--color-text-primary)]/20 flex items-center justify-center group-hover:bg-[var(--color-accent-primary)] group-hover:border-[var(--color-accent-primary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
                      <ArrowUpRight className="w-4 h-4 text-[var(--color-text-heading)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Articles Stack (Right 5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              {sideArticles.map((article) => (
                <div key={article.id} className="group cursor-pointer">
                  <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[var(--color-accent-primary)] transition-all duration-300 space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{article.category}</Badge>
                      <span className="font-mono text-xs text-[var(--color-text-primary)] font-semibold">{article.date}</span>
                    </div>

                    <div className="space-y-2">
                      <Typography variant="h4" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors leading-snug">
                        {article.title}
                      </Typography>
                      <Typography variant="body-sm" className="text-[var(--color-text-primary)] line-clamp-2">
                        {article.description}
                      </Typography>
                    </div>

                    <div className="pt-3 flex items-center justify-between text-xs font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                      <span className="font-mono text-[11px] text-[var(--color-text-primary)]">{article.readTime}</span>
                      <div className="flex items-center gap-1">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
