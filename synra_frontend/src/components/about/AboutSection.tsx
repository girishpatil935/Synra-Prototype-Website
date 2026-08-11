import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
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
    <section id="about" className="py-24 md:py-36 bg-[#F7E9DE] text-[#515559] relative overflow-hidden border-b border-[#515559]/12">
      {/* Background Soft Ambient Orb */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[550px] h-[550px] bg-[#FFBE98]/20 rounded-full blur-[170px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-20">
          {/* Headline Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-8 border-b border-[#515559]/15">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="accent" dot>
                05 // ABOUT SYNRA
              </Badge>
              <h2 className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#2A2D30] tracking-tight leading-[0.95]">
                Five people. <br />
                <span className="italic font-normal text-[#2A2D30]">One vision.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="font-sans text-base sm:text-lg text-[#515559] font-normal leading-relaxed">
                SYNRA is a nimble, dedicated digital growth company. We aren't a bloated agency or fragmented freelance network — we are a focused team of builders, search strategists, and operations specialists committed to making your business thrive online.
              </p>
            </div>
          </div>

          {/* 5 Core Pillars Tags Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {capabilities.map((cap) => (
              <div
                key={cap.label}
                className="bg-white border border-[#515559]/12 rounded-2xl p-5 hover:border-[#FFBE98] transition-colors group shadow-sm"
              >
                <span className="font-mono text-xs text-[#EA785B] uppercase tracking-wider block font-semibold">
                  GROWTH ENGINE
                </span>
                <span className="font-serif font-bold text-2xl text-[#2A2D30] group-hover:text-[#EA785B] transition-colors block pt-1">
                  {cap.label}
                </span>
                <span className="font-sans text-xs text-[#515559] pt-2 block leading-snug">
                  {cap.detail}
                </span>
              </div>
            ))}
          </div>

          {/* 5 Team Member Placeholders Grid */}
          <div className="space-y-8 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#515559] uppercase tracking-wider block font-semibold">
                  Dedicated Growth Team
                </span>
                <h3 className="font-serif font-bold text-3xl text-[#2A2D30]">
                  The Specialists Behind SYNRA
                </h3>
              </div>
              <span className="font-mono text-xs text-[#2A2D30] bg-[#FFBE98] px-4 py-1.5 rounded-full border border-[#FFBE98] font-semibold w-max">
                5 SPECIALISTS • COMPLETE OPERATIONAL SUPPORT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {teamMembers.map((member) => {
                const Icon = member.icon
                return (
                  <div
                    key={member.name}
                    className="bg-white border border-[#515559]/12 rounded-3xl p-6 flex flex-col justify-between hover:border-[#FFBE98] hover:-translate-y-1 transition-all duration-300 group shadow-sm"
                  >
                    <div className="space-y-6">
                      {/* Editorial Avatar Circle Placeholder */}
                      <div className="w-16 h-16 rounded-2xl bg-[#FFBE98] border border-[#FFBE98] flex items-center justify-center text-[#2A2D30] font-serif font-bold text-2xl group-hover:scale-105 transition-transform shadow-sm">
                        {member.initials}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-xl text-[#2A2D30] group-hover:text-[#EA785B] transition-colors">
                          {member.name}
                        </h4>
                        <p className="font-sans font-semibold text-xs text-[#EA785B]">
                          {member.role}
                        </p>
                      </div>

                      <p className="font-sans text-xs text-[#515559] leading-relaxed pt-1">
                        {member.focus}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#515559]/12 mt-6 flex items-center justify-between font-mono text-[10px] text-[#515559]">
                      <span>SYNRA TEAM</span>
                      <Icon className="w-3.5 h-3.5 text-[#EA785B]" />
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
