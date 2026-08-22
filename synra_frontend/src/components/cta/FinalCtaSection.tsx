import React from 'react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { SITE_META } from '@/data/siteData'
import { Sparkles, MessageSquare } from 'lucide-react'

interface FinalCtaSectionProps {
  onStartProject?: () => void
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onStartProject }) => {
  const ctaRef = useGsapReveal<HTMLDivElement>({
    y: 40,
    opacity: 0,
    duration: 1.0,
    stagger: 0.15,
  })

  return (
    <section id="contact" className="py-28 md:py-44 bg-[var(--color-bg-main)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      {/* Ambient Warm Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[var(--color-accent-primary)]/35 via-[var(--color-accent-secondary)]/25 to-[var(--color-bg-surface)]/40 rounded-full blur-[170px] pointer-events-none" />

      {/* Subtle Grid Canvas */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <Container size="xl" className="relative z-10">
        <div ref={ctaRef} className="max-w-5xl mx-auto space-y-12 text-center">
          {/* Eyebrow */}
          <div className="flex justify-center">
            <Badge variant="accent" dot>
              START YOUR GROWTH JOURNEY
            </Badge>
          </div>

          {/* Business Call-to-Action Headline */}
          <div className="space-y-2">
            <h2 className="font-serif font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[112px] text-[var(--color-text-heading)] tracking-tight leading-[0.94] select-none">
              READY TO GROW <br />
              <span className="italic font-normal text-[var(--color-text-heading)] relative inline-block">
                YOUR BUSINESS
                <span className="absolute bottom-2 left-0 right-0 h-[4px] bg-gradient-to-r from-[var(--color-accent-highlight)] to-[var(--color-accent-primary)] rounded-full opacity-80" />
              </span>{' '}
              <br />
              ONLINE?
            </h2>
          </div>

          {/* Supporting Business Narrative */}
          <p className="font-sans text-lg sm:text-xl md:text-2xl text-[var(--color-text-primary)] max-w-2xl mx-auto font-normal leading-relaxed">
            Let's discuss how SYNRA can build your professional website, rank your business on Google, and manage your ongoing digital growth.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="xl"
              showArrow
              onClick={onStartProject}
              className="shadow-sm hover:shadow-md min-w-[220px]"
            >
              Start a Project
            </Button>

            <Button
              variant="secondary"
              size="xl"
              onClick={() => {
                window.location.href = `mailto:${SITE_META.email}?subject=SYNRA%20Business%20Growth%20Inquiry`
              }}
              icon={<MessageSquare className="w-5 h-5 text-[var(--color-accent-highlight)]" />}
              className="min-w-[220px]"
            >
              Talk to SYNRA
            </Button>
          </div>

          {/* Direct Email Indicator */}
          <div className="pt-6 font-mono text-xs text-[var(--color-text-primary)] flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--color-accent-highlight)]" />
            <span>DIRECT INQUIRIES: <strong className="text-[var(--color-text-heading)]">{SITE_META.email}</strong></span>
          </div>
        </div>
      </Container>
    </section>
  )
}
