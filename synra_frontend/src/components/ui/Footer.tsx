import React from 'react'
import { Container } from './Container'
import { Typography } from './Typography'
import { Button } from './Button'
import { ArrowUpRight, Globe } from 'lucide-react'
import { SITE_META } from '@/data/siteData'

export const Footer: React.FC = () => {
  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Insights', href: '#insights' },
    { label: 'Contact', href: '#contact' },
  ]

  const servicePillars = [
    { label: 'Build', href: '#services' },
    { label: 'Grow', href: '#services' },
    { label: 'Automate', href: '#services' },
  ]

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      href: 'https://github.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
  ]

  return (
    <footer className="bg-[var(--color-bg-main)] border-t border-[var(--color-text-primary)]/15 pt-20 pb-12 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--color-accent-primary)]/25 rounded-full blur-[140px] pointer-events-none" />

      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[var(--color-text-primary)]/15">
          {/* Brand & Motto Column (4 Cols) */}
          <div className="md:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <a href="#" className="inline-block">
                <span className="font-serif font-bold text-3xl text-[var(--color-text-heading)] tracking-tight">
                  SYNRA<span className="text-[var(--color-accent-highlight)]">.</span>
                </span>
              </a>
              <Typography variant="h3" className="text-[var(--color-text-heading)] font-serif max-w-md">
                Synergy. Strategy. Results.
              </Typography>
              <Typography variant="body-md" className="max-w-sm text-[var(--color-text-primary)]">
                We engineer high-performance web platforms, data-driven digital growth, bespoke AI automation, and commanding brand identities.
              </Typography>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[var(--color-text-primary)]/20 flex items-center justify-center text-[var(--color-text-heading)] hover:text-[var(--color-accent-highlight)] hover:border-[var(--color-accent-highlight)] transition-colors bg-[var(--color-bg-card)] shadow-sm"
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links Column (2 Cols) */}
          <div className="md:col-span-2 space-y-4">
            <Typography variant="eyebrow">Navigation</Typography>
            <ul className="space-y-3 font-sans text-sm text-[var(--color-text-primary)]">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[var(--color-accent-highlight)] transition-colors font-semibold flex items-center gap-1 group">
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (2 Cols) */}
          <div className="md:col-span-2 space-y-4">
            <Typography variant="eyebrow">Services</Typography>
            <ul className="space-y-3 font-sans text-sm text-[var(--color-text-primary)]">
              {servicePillars.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[var(--color-accent-highlight)] transition-colors font-semibold flex items-center gap-1 group">
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Text Column (2 Cols) */}
          <div className="md:col-span-2 space-y-4">
            <Typography variant="eyebrow">Social</Typography>
            <ul className="space-y-3 font-sans text-sm text-[var(--color-text-primary)]">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-highlight)] transition-colors font-semibold flex items-center gap-1 group">
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiries Column (2 Cols) */}
          <div className="md:col-span-2 space-y-4">
            <Typography variant="eyebrow">Inquiries</Typography>
            <div className="space-y-3 font-sans text-sm text-[var(--color-text-primary)]">
              <p className="text-[var(--color-text-heading)] font-semibold">{SITE_META.email}</p>
              <p className="text-xs text-[var(--color-text-primary)]">Global Remote Studio</p>
              <div className="pt-2">
                <Button variant="secondary" size="sm" showArrow onClick={() => {
                  window.location.href = `mailto:${SITE_META.email}`
                }}>
                  Book Call
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--color-text-primary)]">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[var(--color-accent-highlight)]" />
            <span>© 2026 SYNRA. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 font-semibold">
            <a href="#" className="hover:text-[var(--color-text-heading)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[var(--color-text-heading)] transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-[var(--color-text-heading)] transition-colors">
              System Standards
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
