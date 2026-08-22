import React, { useState } from 'react'
import { X, CheckCircle2 } from 'lucide-react'
import { Button } from './Button'
import { Badge } from './Badge'
import { SITE_META } from '@/data/siteData'

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')

  if (!isOpen) return null

  const servicesOptions = [
    'Professional Website / E-commerce',
    'SEO & Local Google Search',
    'Social Media & Content Strategy',
    'Ongoing Website Management',
    'Branding & Google Business Setup',
  ]

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service))
    } else {
      setSelectedServices([...selectedServices, service])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setSelectedServices([])
    setEmail('')
    setDetails('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--color-text-heading)]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[var(--color-bg-surface)] border border-[var(--color-text-primary)]/20 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-[var(--color-text-primary)]/20 text-[var(--color-text-heading)] hover:bg-[var(--color-accent-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="accent" dot>
                  BUSINESS GROWTH INTAKE
                </Badge>
                <span className="font-mono text-xs text-[var(--color-text-primary)] font-semibold">SYNRA STUDIO</span>
              </div>
              <h3 className="font-serif font-bold text-3xl sm:text-4xl text-[var(--color-text-heading)]">
                Grow Your Business With SYNRA
              </h3>
              <p className="font-sans text-sm text-[var(--color-text-primary)]">
                Tell us about your business goals. We reply within 24 hours with a practical growth strategy and project roadmap.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 pt-2">
              {/* Service Selection */}
              <div className="space-y-3">
                <label className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-primary)] block font-semibold">
                  What growth services does your business need?
                </label>
                <div className="flex flex-wrap gap-2">
                  {servicesOptions.map((s) => {
                    const isSelected = selectedServices.includes(s)
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleService(s)}
                        className={`px-4 py-2 rounded-full font-sans text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--color-accent-primary)] border-[var(--color-accent-primary)] text-[var(--color-text-heading)] shadow-sm'
                            : 'bg-[var(--color-bg-card)] border-[var(--color-text-primary)]/20 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-main)]'
                        }`}
                      >
                        {s}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-primary)] block font-semibold">
                  Your Work / Business Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@yourbusiness.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/20 text-[var(--color-text-heading)] placeholder-[var(--color-text-primary)]/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] shadow-sm"
                />
              </div>

              {/* Project Brief Details */}
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-primary)] block font-semibold">
                  Business Context & Timeline
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your business, current website (if any), target customers, or growth goals..."
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/20 text-[var(--color-text-heading)] placeholder-[var(--color-text-primary)]/60 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] shadow-sm resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-mono text-xs text-[var(--color-text-primary)]">
                  Direct email: <strong className="text-[var(--color-text-heading)]">{SITE_META.email}</strong>
                </span>
                <Button variant="primary" size="md" showArrow type="submit" className="w-full sm:w-auto">
                  Submit Inquiry
                </Button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Submission State */
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[var(--color-accent-primary)] border border-[var(--color-accent-primary)] flex items-center justify-center text-[var(--color-text-heading)] mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-text-heading)]" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-3xl text-[var(--color-text-heading)]">
                Inquiry Received
              </h3>
              <p className="font-sans text-sm text-[var(--color-text-primary)] max-w-md mx-auto">
                Thank you for contacting SYNRA. Our growth team will review your business goals and reach out at <strong className="text-[var(--color-text-heading)]">{email}</strong> within 24 hours.
              </p>
            </div>

            <Button variant="primary" size="md" onClick={handleReset} className="mx-auto">
              Close Window
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
