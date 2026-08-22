import { useState } from 'react'
import { Header } from '@/components/ui/Header'
import { HeroSection } from '@/components/hero/HeroSection'
import { SelectedWorkSection } from '@/components/portfolio/SelectedWorkSection'
import { ServicesSection } from '@/components/services/ServicesSection'
import { PhilosophySection } from '@/components/philosophy/PhilosophySection'
import { ProcessSection } from '@/components/process/ProcessSection'
import { AboutSection } from '@/components/about/AboutSection'
import { InsightsSection } from '@/components/insights/InsightsSection'
import { FinalCtaSection } from '@/components/cta/FinalCtaSection'
import { Footer } from '@/components/ui/Footer'
import { ProjectModal } from '@/components/ui/ProjectModal'

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleStartProject = () => {
    setIsModalOpen(true)
  }

  const handleExploreWork = () => {
    const el = document.getElementById('work')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-main)] text-[var(--color-text-primary)] flex flex-col font-sans selection:bg-[var(--color-accent-primary)]/40 selection:text-[var(--color-text-heading)]">
      {/* 1. Navbar Header */}
      <Header onContactClick={handleStartProject} />

      {/* Main Public Content Area */}
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <HeroSection
          onStartProject={handleStartProject}
          onExploreWork={handleExploreWork}
        />

        {/* 3. Selected Work Section */}
        <SelectedWorkSection onSelectProject={handleStartProject} />

        {/* 4. Services Pillars Section (BUILD, GROW, AUTOMATE) */}
        <ServicesSection />

        {/* 5. Philosophy Section (Synergy. Strategy. Results.) */}
        <PhilosophySection />

        {/* 6. Process Section (01 DISCOVER to 05 GROW) */}
        <ProcessSection />

        {/* 7. About SYNRA Team Section (Five people. One vision.) */}
        <AboutSection />

        {/* 8. Insights Section */}
        <InsightsSection />

        {/* 9. Final Call To Action Section */}
        <FinalCtaSection onStartProject={handleStartProject} />
      </main>

      {/* 10. Studio Footer */}
      <Footer />

      {/* Project Scope Intake Modal */}
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default App
