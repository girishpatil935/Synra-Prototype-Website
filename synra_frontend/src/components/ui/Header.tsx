import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Container } from './Container'
import { Button } from './Button'
import { NAV_LINKS, SITE_META } from '@/data/siteData'
import { Menu, X, Sparkles, ArrowUpRight } from 'lucide-react'

interface HeaderProps {
  onContactClick?: () => void
}

export const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-5',
        scrolled
          ? 'bg-[#F7E9DE]/94 backdrop-blur-xl border-b border-[#515559]/12 py-3.5 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <Container size="xl">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE98] rounded-xl">
            <div className="w-10 h-10 rounded-xl bg-[#FFBE98] p-0.5 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-sm border border-[#FFBE98]">
              <div className="w-full h-full bg-[#F7E9DE] rounded-[10px] flex items-center justify-center">
                <span className="font-serif text-[#2A2D30] font-bold text-2xl leading-none">S</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl tracking-tight text-[#2A2D30] group-hover:text-[#EA785B] transition-colors duration-300 leading-none">
                SYNRA<span className="text-[#EA785B]">.</span>
              </span>
              <span className="font-mono text-[9px] uppercase text-[#515559] tracking-widest hidden sm:inline-block pt-1">
                {SITE_META.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 bg-white/80 border border-[#515559]/12 rounded-full px-7 py-2.5 backdrop-blur-md shadow-sm" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-sans font-semibold text-[#515559] hover:text-[#2A2D30] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE98] rounded-full px-2 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              showArrow
              onClick={onContactClick}
              className="hidden sm:inline-flex"
            >
              Start a Project
            </Button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 text-[#2A2D30] hover:text-[#EA785B] rounded-xl border border-[#515559]/20 bg-white/90 shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE98]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Premium Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bottom-0 bg-[#F7E9DE]/98 backdrop-blur-2xl border-b border-[#515559]/15 p-6 shadow-2xl flex flex-col justify-between animate-in slide-in-from-top duration-300 z-50 overflow-y-auto">
          <div className="space-y-8 pt-4">
            <div className="flex items-center gap-2 border-b border-[#515559]/15 pb-4">
              <Sparkles className="w-4 h-4 text-[#EA785B]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#515559] font-semibold">
                SYNRA Studio Menu
              </span>
            </div>

            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-3xl font-serif font-medium text-[#2A2D30] hover:text-[#EA785B] transition-colors group py-1"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#EA785B] font-semibold">0{idx + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-6 h-6 text-[#EA785B] opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#515559]/15 space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#515559] uppercase tracking-wider block font-semibold">Inquiries</span>
              <p className="font-sans text-base font-semibold text-[#2A2D30]">{SITE_META.email}</p>
            </div>

            <Button
              variant="primary"
              size="lg"
              showArrow
              onClick={() => {
                setMobileOpen(false)
                onContactClick?.()
              }}
              className="w-full justify-center text-base"
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
