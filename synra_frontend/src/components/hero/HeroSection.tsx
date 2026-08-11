import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { HERO_METRICS, SITE_META, CUSTOMER_JOURNEY } from '@/data/siteData'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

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
    <section className="relative min-h-[92vh] pt-36 md:pt-44 pb-20 flex flex-col justify-between overflow-hidden bg-[#F7E9DE] text-[#515559] border-b border-[#515559]/12">
      {/* Subtle Warm Glow Orbs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#FFBE98]/30 via-[#F0BBB4]/20 to-[#FFF7F2]/40 rounded-full blur-[160px] pointer-events-none" />

      {/* Subtle Grid Canvas */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <Container size="xl" className="relative z-10 my-auto">
        <div ref={heroRef} className="max-w-6xl space-y-12">
          {/* Eyebrow Agency Badge */}
          <div className="flex items-center gap-3">
            <Badge variant="accent" dot>
              DIGITAL GROWTH PARTNER FOR BUSINESSES
            </Badge>
            <span className="hidden sm:inline-block font-mono text-xs text-[#515559] tracking-wider uppercase font-semibold">
              BUILD • GROW • MANAGE
            </span>
          </div>

          {/* Main Business Promise Headline */}
          <div className="space-y-3">
            <h1 className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px] text-[#2A2D30] tracking-tight leading-[1.02] select-none">
              WE BUILD YOUR DIGITAL PRESENCE. <br />
              <span className="italic font-normal text-[#2A2D30]">
                WE HELP PEOPLE FIND YOU.
              </span> <br />
              WE HELP YOUR BUSINESS GROW.
            </h1>
          </div>

          {/* Customer Journey Flow Strip */}
          <div className="bg-white/80 border border-[#515559]/15 rounded-2xl p-4 sm:p-6 shadow-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-[#EA785B] block font-semibold pb-3">
              YOUR COMPLETE GROWTH JOURNEY WITH SYNRA:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-center text-center">
              {CUSTOMER_JOURNEY.map((j, idx) => (
                <React.Fragment key={j.step}>
                  <div className="bg-[#FFF7F2] border border-[#515559]/10 rounded-xl p-3 flex flex-col items-center justify-center hover:border-[#FFBE98] transition-colors">
                    <span className="font-mono text-[10px] text-[#EA785B] font-bold">STEP {j.step}</span>
                    <span className="font-serif font-bold text-base text-[#2A2D30] pt-0.5">{j.title}</span>
                    <span className="font-sans text-[11px] text-[#515559] line-clamp-1">{j.desc}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Supporting Copy & CTAs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
            {/* Supporting Copy */}
            <div className="lg:col-span-7 space-y-4">
              <Typography variant="body-lg" className="text-[#515559] text-lg sm:text-xl md:text-2xl font-normal leading-relaxed max-w-2xl">
                SYNRA is your dedicated digital growth partner. We build professional websites, rank your business on Google Search & Maps, manage your social channels, and maintain your online presence so you get more customers.
              </Typography>

              <div className="flex flex-wrap items-center gap-4 font-sans text-xs font-semibold text-[#2A2D30] pt-2">
                <span className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full border border-[#515559]/10">
                  <CheckCircle2 className="w-4 h-4 text-[#EA785B]" />
                  Websites & E-commerce
                </span>
                <span className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full border border-[#515559]/10">
                  <CheckCircle2 className="w-4 h-4 text-[#EA785B]" />
                  SEO & Local Search
                </span>
                <span className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full border border-[#515559]/10">
                  <CheckCircle2 className="w-4 h-4 text-[#EA785B]" />
                  Ongoing Management
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-start xl:items-center gap-4">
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

          {/* 3 Core Pillars Summary Bar */}
          <div className="pt-10 border-t border-[#515559]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {HERO_METRICS.map((m, idx) => {
              const Icon = m.icon
              return (
                <div
                  key={idx}
                  className="bg-white/80 border border-[#515559]/12 rounded-2xl p-5 hover:border-[#FFBE98] transition-all duration-300 group shadow-sm"
                >
                  <div className="flex items-center justify-between pb-3">
                    <span className="font-serif font-bold text-2xl sm:text-3xl text-[#2A2D30] group-hover:text-[#EA785B] transition-colors">
                      {m.value}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#FFBE98] flex items-center justify-center text-[#2A2D30] group-hover:scale-110 transition-transform shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="font-sans font-semibold text-sm text-[#2A2D30]">{m.label}</p>
                  <p className="font-mono text-xs text-[#515559] pt-0.5">{m.detail}</p>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
