import React from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import { PORTFOLIO_PROJECTS } from '@/data/siteData'
import { ArrowUpRight } from 'lucide-react'

interface SelectedWorkSectionProps {
  onSelectProject?: (projectId: string) => void
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  const sectionRef = useGsapReveal<HTMLDivElement>({
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
  })

  const projects = PORTFOLIO_PROJECTS

  return (
    <section id="work" className="py-24 md:py-36 bg-[var(--color-bg-main)] text-[var(--color-text-primary)] relative overflow-hidden border-b border-[var(--color-text-primary)]/12">
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-[var(--color-accent-primary)]/20 rounded-full blur-[160px] pointer-events-none" />

      <Container size="xl">
        <div ref={sectionRef} className="space-y-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--color-text-primary)]/15">
            <div className="space-y-3 max-w-2xl">
              <Badge variant="accent" dot>
                02 // CLIENT SUCCESS STORIES
              </Badge>
              <Typography variant="display-xl" className="text-[var(--color-text-heading)]">
                BUSINESSES WE'VE GROWN
              </Typography>
            </div>
            <Typography variant="body-md" className="max-w-md text-[var(--color-text-primary)] font-normal">
              Real businesses. Real digital growth. Here's how we've helped clients build their online presence, rank higher, and win more customers.
            </Typography>
          </div>

          {/* Asymmetric Portfolio Layout */}
          <div className="space-y-16">
            {/* Project 1: Wide Hero Showcase Card */}
            <div
              className="group cursor-pointer"
              onClick={() => onSelectProject?.(projects[0].id)}
            >
              <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-[var(--color-accent-primary)] transition-all duration-500 space-y-8">
                {/* Visual Image Container */}
                <div className={`w-full ${projects[0].aspectRatio} rounded-2xl overflow-hidden relative bg-[var(--color-bg-surface)]`}>
                  <img
                    src={projects[0].image}
                    alt={`${projects[0].title} — ${projects[0].industry}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-text-heading)]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4 bg-[var(--color-bg-card)]/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-[var(--color-text-primary)]/12 font-mono text-xs text-[var(--color-text-heading)]">
                    {projects[0].industry}
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap gap-2 pb-1">
                      {projects[0].services.map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                    <Typography variant="h2" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors duration-300">
                      {projects[0].title}
                    </Typography>
                    <Typography variant="body-md" className="text-[var(--color-text-primary)]">
                      {projects[0].description}
                    </Typography>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-sans font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors min-w-max">
                    <span>View Case Study</span>
                    <div className="w-10 h-10 rounded-full border border-[var(--color-text-primary)]/20 flex items-center justify-center group-hover:bg-[var(--color-accent-primary)] group-hover:border-[var(--color-accent-primary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5 text-[var(--color-text-heading)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Projects 2 & 3: Staggered 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div
                className="md:col-span-6 group cursor-pointer"
                onClick={() => onSelectProject?.(projects[1].id)}
              >
                <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-[var(--color-accent-primary)] transition-all duration-500 space-y-6">
                  <div className={`w-full ${projects[1].aspectRatio} rounded-2xl overflow-hidden relative bg-gradient-to-tr ${projects[1].fallbackGradient}`}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-2">
                      <span className="font-serif italic text-xl text-[var(--color-text-heading)] font-semibold">Architecture & E-commerce Showcase</span>
                      <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-highlight)] font-bold">Aura Digital Platform</span>
                    </div>
                    <div className="absolute top-4 right-4 bg-[var(--color-bg-card)]/95 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--color-text-primary)]/12 font-mono text-[11px] text-[var(--color-text-heading)]">
                      {projects[1].industry}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {projects[1].services.map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                    <Typography variant="h3" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors duration-300">
                      {projects[1].title}
                    </Typography>
                    <Typography variant="body-sm" className="text-[var(--color-text-primary)]">
                      {projects[1].description}
                    </Typography>
                    <div className="pt-2 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="md:col-span-6 md:mt-16 group cursor-pointer"
                onClick={() => onSelectProject?.(projects[2].id)}
              >
                <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-[var(--color-accent-primary)] transition-all duration-500 space-y-6">
                  <div className={`w-full ${projects[2].aspectRatio} rounded-2xl overflow-hidden relative bg-gradient-to-tr ${projects[2].fallbackGradient} flex items-center justify-center`}>
                    <div className="text-center p-6 space-y-2">
                      <span className="font-serif italic text-2xl text-white opacity-90 font-normal">Financial Services Web Portal</span>
                      <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-primary)] block font-semibold">Solaris Digital System</span>
                    </div>
                    <div className="absolute top-4 right-4 bg-[var(--color-bg-card)]/95 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--color-text-primary)]/12 font-mono text-[11px] text-[var(--color-text-heading)]">
                      {projects[2].industry}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {projects[2].services.map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                    <Typography variant="h3" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors duration-300">
                      {projects[2].title}
                    </Typography>
                    <Typography variant="body-sm" className="text-[var(--color-text-primary)]">
                      {projects[2].description}
                    </Typography>
                    <div className="pt-2 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 4: Full-Width 2-Column Split Card */}
            <div
              className="group cursor-pointer"
              onClick={() => onSelectProject?.(projects[3].id)}
            >
              <div className="bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-[var(--color-accent-primary)] transition-all duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <Badge variant="accent">{projects[3].industry}</Badge>
                      <span className="font-mono text-xs text-[var(--color-text-primary)] font-semibold">04 / SUCCESS STORY</span>
                    </div>
                    <Typography variant="h2" className="text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors duration-300">
                      {projects[3].title}
                    </Typography>
                    <Typography variant="body-md" className="text-[var(--color-text-primary)]">
                      {projects[3].description}
                    </Typography>
                    <div className="flex flex-wrap gap-2">
                      {projects[3].services.map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                    <div className="pt-2 flex items-center gap-2 text-base font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent-highlight)] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative bg-gradient-to-tr from-[var(--color-bg-surface)] to-[var(--color-accent-primary)]/40 border border-[var(--color-text-primary)]/12 p-8 flex flex-col justify-between">
                      <div className="font-serif italic text-3xl text-[var(--color-text-heading)] font-semibold leading-tight">
                        Healthcare Landing Pages & Google Search Growth
                      </div>
                      <div className="font-mono text-xs text-[var(--color-text-primary)] uppercase tracking-wider font-semibold">
                        Valence Digital Growth System
                      </div>
                    </div>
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
