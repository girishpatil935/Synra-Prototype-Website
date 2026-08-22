import React, { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { SERVICE_PILLARS } from '@/data/siteData'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export const ServicesSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number>(0)
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
  })

  const pillars = SERVICE_PILLARS

  return (
    <section id="services" className="py-24 md:py-36 bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      {/* Subtle Warm Surface Background Accent Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent-primary)]/20 rounded-full blur-[180px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-20">
          {/* Section Header */}
          <div className="space-y-6 max-w-5xl">
            <Badge variant="accent" dot>
              03 // WHAT WE DO FOR YOUR BUSINESS
            </Badge>

            <div className="space-y-4">
              <h2 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[var(--color-text-heading)] tracking-tight leading-[1.05]">
                EVERYTHING YOUR BUSINESS NEEDS TO WIN ONLINE.{' '}
                <span className="italic font-normal text-[var(--color-accent-highlight)] block sm:inline">
                  WE BUILD, GROW & MANAGE YOUR DIGITAL PRESENCE.
                </span>
              </h2>
            </div>
          </div>

          {/* 3-Pillar Service Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
            {/* Left Column: Pillar Navigation Selector */}
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-widest block pb-2 font-semibold">
                Three Pillars of Digital Growth
              </span>

              {pillars.map((pillar, idx) => {
                const isActive = activePillar === idx
                return (
                  <div
                    key={pillar.title}
                    onClick={() => setActivePillar(idx)}
                    className={`p-6 sm:p-8 rounded-3xl border transition-all duration-400 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-bg-card)] border-[var(--color-accent-primary)] shadow-md -translate-y-0.5'
                        : 'bg-[var(--color-bg-card)]/60 border-[var(--color-text-primary)]/10 hover:bg-[var(--color-bg-card)] hover:border-[var(--color-accent-primary)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-sm font-semibold text-[var(--color-accent-highlight)]">
                          {pillar.number}
                        </span>
                        <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[var(--color-text-heading)] tracking-tight">
                          {pillar.title}
                        </h3>
                      </div>
                      <ArrowRight
                        className={`w-5 h-5 transition-transform duration-300 ${
                          isActive ? 'text-[var(--color-text-heading)] translate-x-1' : 'text-[var(--color-text-primary)]'
                        }`}
                      />
                    </div>

                    <p className="font-sans text-sm text-[var(--color-text-primary)] pt-3 line-clamp-2">
                      {pillar.tagline}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Right Column: Active Pillar Expanded Detail */}
            <div className="lg:col-span-7">
              <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-8 sm:p-12 shadow-md flex flex-col justify-between h-full space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[var(--color-text-primary)]/12 pb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[var(--color-text-heading)] px-3 py-1 bg-[var(--color-accent-primary)] rounded-full font-semibold">
                        STAGE {pillars[activePillar].number}
                      </span>
                      <span className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-wider font-semibold">
                        {pillars[activePillar].title} CAPABILITIES
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-4xl sm:text-5xl text-[var(--color-text-heading)]">
                      {pillars[activePillar].title}
                    </h3>
                    <p className="font-sans text-base sm:text-lg text-[var(--color-text-primary)] leading-relaxed">
                      {pillars[activePillar].description}
                    </p>
                  </div>
                </div>

                {/* Service Deliverable Items List */}
                <div className="space-y-4 pt-6 border-t border-[var(--color-text-primary)]/12">
                  <span className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-wider block font-semibold">
                    Core Deliverables Included
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {pillars[activePillar].items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--color-bg-surface)] border border-[var(--color-text-primary)]/10 hover:border-[var(--color-accent-primary)] transition-colors group"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[var(--color-accent-highlight)] shrink-0" />
                        <span className="font-sans font-semibold text-base text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
