import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { PROCESS_STEPS } from '@/data/siteData'

export const ProcessSection: React.FC = () => {
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
  })

  const steps = PROCESS_STEPS

  return (
    <section id="process" className="py-24 md:py-36 bg-[#F7E9DE] text-[#515559] relative overflow-hidden border-b border-[#515559]/12">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#FFBE98]/20 rounded-full blur-[160px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#515559]/15">
            <div className="space-y-3 max-w-2xl">
              <Badge variant="accent" dot>
                04 // HOW WE WORK WITH YOU
              </Badge>
              <Typography variant="display-xl" className="text-[#2A2D30]">
                OUR BUSINESS METHODOLOGY
              </Typography>
            </div>
            <Typography variant="body-md" className="max-w-md text-[#515559] font-normal">
              A clear, 5-stage roadmap designed to get your business built, found, and generating consistent revenue online.
            </Typography>
          </div>

          {/* Connected Process Steps Timeline Layout */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {/* Connecting Step Line Indicator */}
            <div className="hidden md:block absolute top-[68px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#F0BBB4] via-[#FFBE98] to-[#EA785B] z-0 opacity-50" />

            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="bg-white border border-[#515559]/12 rounded-3xl p-6 sm:p-8 relative z-10 flex flex-col justify-between hover:border-[#FFBE98] hover:-translate-y-1.5 transition-all duration-300 group shadow-sm hover:shadow-lg"
                >
                  <div className="space-y-6">
                    {/* Step Top Badge & Icon */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-[#2A2D30] px-3 py-1 bg-[#FFBE98] rounded-full border border-[#FFBE98]">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#FFF7F2] border border-[#515559]/12 flex items-center justify-center text-[#EA785B] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Step Title & Subtitle */}
                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#2A2D30] group-hover:text-[#EA785B] transition-colors">
                        {step.title}
                      </h3>
                      <p className="font-sans font-semibold text-sm text-[#2A2D30] leading-snug">
                        {step.subtitle}
                      </p>
                    </div>

                    <p className="font-sans text-xs text-[#515559] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#515559]/12 mt-6 flex items-center justify-between font-mono text-[11px] text-[#515559]">
                    <span>STAGE {step.number}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EA785B]" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
