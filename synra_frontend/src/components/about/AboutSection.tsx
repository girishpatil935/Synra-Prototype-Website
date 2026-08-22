import React from 'react'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { TEAM_MEMBERS } from '@/data/siteData'

export const AboutSection: React.FC = () => {
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
  })

  const teamMembers = TEAM_MEMBERS

  const capabilities = [
    { label: 'Websites', detail: 'Professional Sites, E-commerce, Landing Pages' },
    { label: 'Search SEO', detail: 'Google Search Dominance & Local SEO Maps' },
    { label: 'Social Media', detail: 'Instagram & LinkedIn Growth Strategy' },
    { label: 'Management', detail: 'Website Maintenance, Updates & Security' },
    { label: 'Automation', detail: 'Workflow Optimization & Lead Systems' },
  ]

  return (
    <section id="about" className="py-24 md:py-36 bg-[var(--color-bg-main)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      {/* Background Soft Ambient Orb */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[550px] h-[550px] bg-[var(--color-accent-primary)]/20 rounded-full blur-[170px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-20">
          {/* Headline Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-8 border-b border-[var(--color-text-primary)]/15">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="accent" dot>
                05 // ABOUT SYNRA
              </Badge>
              <h2 className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[var(--color-text-heading)] tracking-tight leading-[0.95]">
                Five people. <br />
                <span className="italic font-normal text-[var(--color-text-heading)]">One vision.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="font-sans text-base sm:text-lg text-[var(--color-text-primary)] font-normal leading-relaxed">
                SYNRA is a nimble, dedicated digital growth company. We aren't a bloated agency or fragmented freelance network — we are a focused team of builders, search strategists, and operations specialists committed to making your business thrive online.
              </p>
            </div>
          </div>

          {/* 5 Core Pillars Tags Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {capabilities.map((cap) => (
              <div
                key={cap.label}
                className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-2xl p-5 hover:border-[var(--color-accent-primary)] transition-colors group shadow-sm"
              >
                <span className="font-mono text-xs text-[var(--color-accent-highlight)] uppercase tracking-wider block font-semibold">
                  GROWTH ENGINE
                </span>
                <span className="font-serif font-bold text-2xl text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors block pt-1">
                  {cap.label}
                </span>
                <span className="font-sans text-xs text-[var(--color-text-primary)] pt-2 block leading-snug">
                  {cap.detail}
                </span>
              </div>
            ))}
          </div>

          {/* 5 Team Member Placeholders Grid */}
          <div className="space-y-8 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-wider block font-semibold">
                  Dedicated Growth Team
                </span>
                <h3 className="font-serif font-bold text-3xl text-[var(--color-text-heading)]">
                  The Specialists Behind SYNRA
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--color-text-heading)] bg-[var(--color-accent-primary)] px-4 py-1.5 rounded-full border border-[var(--color-accent-primary)] font-semibold w-max">
                5 SPECIALISTS • COMPLETE OPERATIONAL SUPPORT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {teamMembers.map((member) => {
                const Icon = member.icon
                return (
                  <div
                    key={member.name}
                    className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 flex flex-col justify-between hover:border-[var(--color-accent-primary)] hover:-translate-y-1 transition-all duration-300 group shadow-sm"
                  >
                    <div className="space-y-6">
                      {/* Editorial Avatar Circle Placeholder */}
                      <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent-primary)] border border-[var(--color-accent-primary)] flex items-center justify-center text-[var(--color-text-heading)] font-serif font-bold text-2xl group-hover:scale-105 transition-transform shadow-sm">
                        {member.initials}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-xl text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                          {member.name}
                        </h4>
                        <p className="font-sans font-semibold text-xs text-[var(--color-accent-highlight)]">
                          {member.role}
                        </p>
                      </div>

                      <p className="font-sans text-xs text-[var(--color-text-primary)] leading-relaxed pt-1">
                        {member.focus}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[var(--color-text-primary)]/12 mt-6 flex items-center justify-between font-mono text-[10px] text-[var(--color-text-primary)]">
                      <span>SYNRA TEAM</span>
                      <Icon className="w-3.5 h-3.5 text-[var(--color-accent-highlight)]" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
