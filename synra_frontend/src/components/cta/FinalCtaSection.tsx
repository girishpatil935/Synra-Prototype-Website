import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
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
    <section id="contact" className="py-28 md:py-44 bg-[#F7E9DE] text-[#515559] relative overflow-hidden border-b border-[#515559]/12">
      {/* Ambient Warm Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#FFBE98]/35 via-[#F0BBB4]/25 to-[#FFF7F2]/40 rounded-full blur-[170px] pointer-events-none" />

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
            <h2 className="font-serif font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[112px] text-[#2A2D30] tracking-tight leading-[0.94] select-none">
              READY TO GROW <br />
              <span className="italic font-normal text-[#2A2D30] relative inline-block">
                YOUR BUSINESS
                <span className="absolute bottom-2 left-0 right-0 h-[4px] bg-gradient-to-r from-[#EA785B] to-[#FFBE98] rounded-full opacity-80" />
              </span>{' '}
              <br />
              ONLINE?
            </h2>
          </div>

          {/* Supporting Business Narrative */}
          <p className="font-sans text-lg sm:text-xl md:text-2xl text-[#515559] max-w-2xl mx-auto font-normal leading-relaxed">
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
              icon={<MessageSquare className="w-5 h-5 text-[#EA785B]" />}
              className="min-w-[220px]"
            >
              Talk to SYNRA
            </Button>
          </div>

          {/* Direct Email Indicator */}
          <div className="pt-6 font-mono text-xs text-[#515559] flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#EA785B]" />
            <span>DIRECT INQUIRIES: <strong className="text-[#2A2D30]">{SITE_META.email}</strong></span>
          </div>
        </div>
      </Container>
    </section>
  )
}
