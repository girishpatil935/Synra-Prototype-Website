import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'

interface HeroSectionProps {
  onStartProject?: () => void
  onExploreWork?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreWork,
}) => {
  const heroRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 1.0,
    stagger: 0.12,
    ease: 'power3.out',
  })

  return (
    <section className="relative min-h-[92vh] pt-36 md:pt-44 pb-20 flex flex-col justify-between overflow-hidden bg-[var(--color-bg-main)] text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)]/12">
      {/* Subtle Warm Glow Orbs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[var(--color-accent-primary)]/30 via-[var(--color-accent-secondary)]/20 to-[var(--color-bg-surface)]/40 rounded-full blur-[160px] pointer-events-none" />

      {/* Subtle Grid Canvas */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <Container size="xl" className="relative z-10 my-auto">
        <div ref={heroRef} className="max-w-6xl space-y-12">
          {/* Eyebrow Agency Badge */}
          <div className="flex items-center gap-3">
            <Badge variant="accent" dot>
              DIGITAL GROWTH PARTNER FOR BUSINESSES
            </Badge>
            <span className="hidden sm:inline-block font-mono text-xs text-[var(--color-text-primary)] tracking-wider uppercase font-semibold">
              BUILD • GROW • MANAGE
            </span>
          </div>

          {/* Main Business Promise Headline */}
          <div className="space-y-3">
            <h1 className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px] text-[var(--color-text-heading)] tracking-tight leading-[1.02] select-none">
              WE BUILD YOUR DIGITAL PRESENCE. <br />
              <span className="italic font-normal text-[var(--color-text-heading)]">
                WE HELP PEOPLE FIND YOU.
              </span> <br />
              WE HELP YOUR BUSINESS GROW.
            </h1>
          </div>

          {/* Supporting Copy & CTAs */}
          <div className="space-y-8 pt-4 max-w-2xl">
            <Typography variant="body-lg" className="text-[var(--color-text-primary)] text-lg sm:text-xl md:text-2xl font-normal leading-relaxed">
              SYNRA is your dedicated digital growth partner — websites, search visibility, and ongoing management, so you get more customers.
            </Typography>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                variant="primary"
                size="xl"
                showArrow
                onClick={onStartProject}
                className="shadow-sm hover:shadow-md"
              >
                Start a Project
              </Button>

              <Button
                variant="secondary"
                size="xl"
                onClick={() => {
                  if (onExploreWork) {
                    onExploreWork()
                  } else {
                    const el = document.getElementById('services')
                    el?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
              >
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
