import React from 'react'
import { cn } from '@/lib/utils'

export type CardVariant = 'default' | 'surface' | 'glass' | 'outline'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  interactive?: boolean
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({
  variant = 'surface',
  interactive = false,
  className,
  children,
  ...props
}) => {
  const variantStyles: Record<CardVariant, string> = {
    default: 'bg-[var(--color-bg-card)] border border-[var(--color-text-primary)]/12 text-[var(--color-text-primary)]',
    surface: 'bg-[var(--color-bg-surface)] border border-[var(--color-text-primary)]/12 text-[var(--color-text-primary)]',
    glass: 'bg-[var(--color-bg-card)]/80 backdrop-blur-md border border-[var(--color-text-primary)]/12 text-[var(--color-text-primary)]',
    outline: 'bg-transparent border border-[var(--color-text-primary)]/20 text-[var(--color-text-primary)]',
  }

  const interactiveStyles = interactive
    ? 'hover:border-[var(--color-accent-primary)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer'
    : ''

  return (
    <div
      className={cn(
        'rounded-3xl p-6 sm:p-8',
        variantStyles[variant],
        interactiveStyles,
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
