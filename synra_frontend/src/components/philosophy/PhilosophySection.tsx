import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { CheckCircle2 } from 'lucide-react'

export const PhilosophySection: React.FC = () => {
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 1.0,
    stagger: 0.15,
  })

  return (
    <section id="philosophy" className="py-28 md:py-44 bg-[var(--color-bg-main)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-tr from-[var(--color-accent-primary)]/25 via-[var(--color-accent-secondary)]/20 to-[var(--color-bg-surface)]/30 rounded-full blur-[180px] pointer-events-none" />

      {/* Subtle Grid Canvas */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <Container size="xl" className="relative z-10">
        <div ref={sectionRef} className="max-w-5xl mx-auto space-y-16">
          {/* Section Kicker */}
          <div className="flex items-center justify-center gap-2">
            <Badge variant="accent" dot>
              OUR GROWTH PHILOSOPHY
            </Badge>
          </div>

          {/* Large Motto Display */}
          <div className="text-center space-y-6">
            <h2 className="font-serif font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[var(--color-text-heading)] tracking-tight leading-[0.95] select-none">
              Synergy. <br />
              <span className="italic font-normal text-[var(--color-text-heading)]">Strategy.</span> <br />
              Results.
            </h2>
          </div>

          {/* Business Growth Narrative */}
          <div className="pt-8 max-w-3xl mx-auto space-y-8 text-center">
            <Typography variant="body-lg" className="text-[var(--color-text-heading)] text-xl sm:text-2xl md:text-3xl font-serif leading-relaxed">
              “A website shouldn't just look great — it must work as a 24/7 lead generation engine for your business.”
            </Typography>

            <Typography variant="body-md" className="text-[var(--color-text-primary)] text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
              SYNRA connects website engineering, local search optimization, content strategy, and ongoing management into one reliable growth system. We focus on clear messaging, high search rankings, and predictable customer acquisition.
            </Typography>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-widest font-semibold">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-accent-highlight)]" />
                Web Engineering
              </span>
              <span className="text-[var(--color-accent-highlight)]">•</span>
              <span>Search SEO</span>
              <span className="text-[var(--color-accent-highlight)]">•</span>
              <span>Local Dominance</span>
              <span className="text-[var(--color-accent-highlight)]">•</span>
              <span>Ongoing Operations</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
