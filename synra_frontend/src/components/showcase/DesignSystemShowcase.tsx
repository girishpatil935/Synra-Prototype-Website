import React, { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useGsapReveal } from '@/hooks/useGsapReveal'
import {
  Sparkles,
  Layers,
  Type,
  Layout,
  Globe,
  TrendingUp,
  Zap,
  Bot,
  Compass,
  CheckCircle2,
  Sliders,
  Code2,
  Boxes
} from 'lucide-react'

export const DesignSystemShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'typography' | 'buttons' | 'cards' | 'grid'>('overview')
  const revealRef = useGsapReveal<HTMLDivElement>({ stagger: 0.15, duration: 0.9 })

  const servicesSample = [
    {
      title: 'Bespoke Web Platforms',
      icon: Globe,
      tag: 'Websites',
      description: 'High-conversion, ultra-fast web architectures engineered with React, Vite, and tailormade editorial interactions.',
      tech: ['React', 'TypeScript', 'Tailwind', 'GSAP']
    },
    {
      title: 'Digital Growth & SEO',
      icon: TrendingUp,
      tag: 'SEO & Growth',
      description: 'Data-led customer acquisition, technical SEO architecture, and revenue funnel scaling.',
      tech: ['Search SEO', 'Analytics', 'Funnels', 'CRO']
    },
    {
      title: 'AI Automation & Tech',
      icon: Bot,
      tag: 'AI Technology',
      description: 'Next-gen AI workflows, custom LLM integrations, and automated operational pipelines.',
      tech: ['Python', 'LLMs', 'Workflows', 'APIs']
    },
    {
      title: 'Brand Identity Systems',
      icon: Compass,
      tag: 'Branding',
      description: 'Distinctive visual identities, design tokens, voice, and positioning for modern tech leaders.',
      tech: ['Design System', 'Typography', 'Visual Identity']
    },
  ]

  return (
    <div className="pt-20 pb-24 space-y-20 bg-[#FFF7A3] text-[#334155]">
      {/* System Component Filter Tabs */}
      <Container size="xl">
        <div className="flex items-center justify-between border-b border-[#7FA8D6]/20 pb-6 overflow-x-auto gap-4">
          <div className="flex items-center gap-2 min-w-max">
            {[
              { id: 'overview', label: 'Agency Capabilities', icon: Boxes },
              { id: 'typography', label: 'Editorial Typography', icon: Type },
              { id: 'buttons', label: 'Buttons & CTAs', icon: Zap },
              { id: 'cards', label: 'Cards & Surfaces', icon: Layers },
              { id: 'grid', label: 'Grid & Containers', icon: Layout },
            ].map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFE08A] text-[#1A2332] font-bold shadow-[0_4px_16px_rgba(255,224,138,0.55)]'
                      : 'bg-[#FFF7D6] text-[#334155] hover:text-[#1A2332] hover:bg-white border border-[#A8C6E7]/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </Container>

      {/* SECTION 1: AGENCY CAPABILITIES & CARDS */}
      {(activeTab === 'overview' || activeTab === 'cards') && (
        <section className="space-y-10">
          <Container size="xl">
            <div className="space-y-3">
              <Typography variant="eyebrow">04 / UI Component Surfaces</Typography>
              <Typography variant="h2" className="text-[#1A2332]">
                Cloud Puff Card Primitives
              </Typography>
              <Typography variant="body-md" className="max-w-2xl text-[#334155]">
                Structured service primitives built on Cloud Puff surface cards (`#FFF7D6`) sitting cleanly on the Buttercup Sky (`#FFF7A3`) canvas.
              </Typography>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
              {servicesSample.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Card key={idx} variant="glass" interactive className="flex flex-col justify-between h-full bg-[#FFF7D6] border border-[#A8C6E7]/50 shadow-sm">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[#FFE08A] border border-[#A8C6E7] flex items-center justify-center text-[#1A2332]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <Badge variant="accent">{item.tag}</Badge>
                      </div>

                      <div className="space-y-2">
                        <Typography variant="h3" className="text-[#1A2332]">
                          {item.title}
                        </Typography>
                        <Typography variant="body-sm" className="text-[#334155]">
                          {item.description}
                        </Typography>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-[#7FA8D6]/20 mt-6 flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <Badge key={t} variant="muted">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                )
              })}
            </div>
          </Container>
        </section>
      )}

      {/* SECTION 2: EDITORIAL TYPOGRAPHY */}
      {(activeTab === 'overview' || activeTab === 'typography') && (
        <section className="space-y-10 bg-[#FFF7D6] py-16 border-y border-[#7FA8D6]/20">
          <Container size="xl">
            <div className="space-y-3">
              <Typography variant="eyebrow">05 / Editorial Typography Hierarchy</Typography>
              <Typography variant="h2" className="text-[#1A2332]">
                Cormorant Garamond & Manrope
              </Typography>
              <Typography variant="body-md" className="max-w-2xl text-[#334155]">
                Serif display titles in Deep Navy (`#1A2332`), paired with clean sans-serif body text in Slate Navy (`#334155`).
              </Typography>
            </div>

            <div className="space-y-8 pt-8 border-t border-[#7FA8D6]/20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline py-4 border-b border-[#7FA8D6]/15">
                <div className="lg:col-span-3 font-mono text-xs text-[#7FA8D6] font-semibold">display-2xl (Serif 96px)</div>
                <div className="lg:col-span-9">
                  <Typography variant="display-2xl">Digital Synergy.</Typography>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline py-4 border-b border-[#7FA8D6]/15">
                <div className="lg:col-span-3 font-mono text-xs text-[#7FA8D6] font-semibold">display-xl (Serif 72px)</div>
                <div className="lg:col-span-9">
                  <Typography variant="display-xl">Synergy. Strategy. Results.</Typography>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline py-4 border-b border-[#7FA8D6]/15">
                <div className="lg:col-span-3 font-mono text-xs text-[#7FA8D6] font-semibold">h1 (Serif 60px)</div>
                <div className="lg:col-span-9">
                  <Typography variant="h1">Engineering Web Platforms</Typography>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline py-4 border-b border-[#7FA8D6]/15">
                <div className="lg:col-span-3 font-mono text-xs text-[#7FA8D6] font-semibold">h2 (Serif 48px)</div>
                <div className="lg:col-span-9">
                  <Typography variant="h2">AI Workflows & Data-Led Growth</Typography>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline py-4 border-b border-[#7FA8D6]/15">
                <div className="lg:col-span-3 font-mono text-xs text-[#7FA8D6] font-semibold">body-lg (Sans-serif 20px)</div>
                <div className="lg:col-span-9">
                  <Typography variant="body-lg">
                    SYNRA collaborates with ambitious enterprises to design, build, and scale world-class web applications, automated growth engines, and commanding brand identities.
                  </Typography>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* SECTION 3: BUTTONS & CTAs */}
      {(activeTab === 'overview' || activeTab === 'buttons') && (
        <section className="space-y-10">
          <Container size="xl">
            <div className="space-y-3">
              <Typography variant="eyebrow">06 / Buttons & Action Highlights</Typography>
              <Typography variant="h2" className="text-[#1A2332]">
                Sunwashed CTAs & Morning Breeze Highlights
              </Typography>
              <Typography variant="body-md" className="max-w-2xl text-[#334155]">
                Primary actions rendered in Sunwashed (`#FFE08A`) with Morning Breeze (`#7FA8D6`) hover states.
              </Typography>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Primary CTA (Sunwashed)</Typography>
                <Typography variant="body-sm">Sunwashed primary background with Deep Navy text.</Typography>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="primary" size="md" showArrow>
                    Start a Project
                  </Button>
                  <Button variant="primary" size="sm" showArrow>
                    Small CTA
                  </Button>
                </div>
              </Card>

              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Secondary Button</Typography>
                <Typography variant="body-sm">Cloud Puff surface button with Dowdy Blue border.</Typography>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="secondary" size="md">
                    Explore Services
                  </Button>
                  <Button variant="secondary" size="sm">
                    Learn More
                  </Button>
                </div>
              </Card>

              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Outline & Ghost</Typography>
                <Typography variant="body-sm">Translucent subtle outline and ghost triggers.</Typography>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="outline" size="md" showArrow>
                    Our Process
                  </Button>
                  <Button variant="ghost" size="md">
                    View Docs
                  </Button>
                </div>
              </Card>

              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Icon Buttons</Typography>
                <Typography variant="body-sm">Circular pill triggers for standalone actions.</Typography>
                <div className="flex items-center gap-3 pt-2">
                  <Button variant="primary" size="icon" icon={<Sparkles className="w-5 h-5" />} />
                  <Button variant="secondary" size="icon" icon={<Code2 className="w-5 h-5" />} />
                  <Button variant="outline" size="icon" icon={<Sliders className="w-5 h-5" />} />
                </div>
              </Card>

              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Link Button (Morning Breeze)</Typography>
                <Typography variant="body-sm">Inline link with Morning Breeze hover underline.</Typography>
                <div className="flex items-center gap-4 pt-2">
                  <Button variant="link" showArrow>
                    Read Case Study
                  </Button>
                  <Button variant="link">
                    Download Specs
                  </Button>
                </div>
              </Card>

              <Card variant="glass" className="space-y-4 bg-[#FFF7D6] border border-[#A8C6E7]/50">
                <Typography variant="h4" className="text-[#1A2332]">Badges & Indicators</Typography>
                <Typography variant="body-sm">Category pills and status indicators.</Typography>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="accent" dot>
                    Active Project
                  </Badge>
                  <Badge variant="outline">
                    React 19
                  </Badge>
                  <Badge variant="glow">
                    SYNRA AI
                  </Badge>
                </div>
              </Card>
            </div>
          </Container>
        </section>
      )}

      {/* SECTION 4: CONTAINER SCALE */}
      {(activeTab === 'overview' || activeTab === 'grid') && (
        <section className="space-y-10">
          <Container size="xl">
            <div className="space-y-3">
              <Typography variant="eyebrow">07 / Layout Consistency</Typography>
              <Typography variant="h2" className="text-[#1A2332]">
                Responsive Containers & Padding
              </Typography>
              <Typography variant="body-md" className="max-w-2xl text-[#334155]">
                Container boundaries sitting on the Buttercup Sky canvas.
              </Typography>
            </div>

            <div className="space-y-4 pt-4">
              <div className="bg-[#FFF7D6] border border-[#A8C6E7] rounded-xl p-4 text-center font-mono text-xs text-[#1A2332] shadow-sm">
                Container xl (max-w-[1440px]) — Main Agency Page Canvas
              </div>
              <div className="max-w-5xl mx-auto bg-[#FFF7D6] border border-[#7FA8D6]/30 rounded-xl p-4 text-center font-mono text-xs text-[#334155] shadow-sm">
                Container lg (max-w-5xl) — Editorial Content & Case Studies
              </div>
              <div className="max-w-3xl mx-auto bg-[#FFF7D6] border border-[#7FA8D6]/30 rounded-xl p-4 text-center font-mono text-xs text-[#334155] shadow-sm">
                Container sm (max-w-3xl) — Focused Statements & Forms
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Verification Banner */}
      <Container size="xl">
        <div className="glass-panel bg-[#FFF7D6] rounded-3xl p-8 md:p-12 relative overflow-hidden border border-[#A8C6E7] shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#7FA8D6]" />
                <Typography variant="eyebrow">Buttercup Sky Palette System Active</Typography>
              </div>
              <Typography variant="h2" className="text-[#1A2332]">SYNRA Production Visual Identity</Typography>
              <Typography variant="body-md" className="text-[#334155]">
                Buttercup Sky (`#FFF7A3`) dominates as the main global canvas background. Sunwashed (`#FFE08A`) powers primary CTAs. Dowdy Blue (`#A8C6E7`) & Cloud Puff (`#FFF7D6`) style cards and borders. Morning Breeze (`#7FA8D6`) accents hovers.
              </Typography>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 min-w-max">
              <Button variant="primary" size="lg" showArrow onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Back to Top
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
