import React from 'react'
import { cn } from '@/lib/utils'

export type BadgeVariant = 'accent' | 'secondary' | 'outline' | 'muted' | 'glow'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
  children: React.ReactNode
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'accent',
  dot = false,
  className,
  children,
  ...props
}) => {
  const variantStyles: Record<BadgeVariant, string> = {
    accent: 'bg-[var(--color-accent-primary)] text-[var(--color-text-heading)] border border-[var(--color-accent-primary)]',
    secondary: 'bg-[var(--color-accent-secondary)] text-[var(--color-text-heading)] border border-[var(--color-accent-secondary)]',
    outline: 'bg-[var(--color-bg-card)]/80 text-[var(--color-text-primary)] border border-[var(--color-text-primary)]/20',
    muted: 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] border border-[var(--color-text-primary)]/10',
    glow: 'bg-[var(--color-accent-primary)]/90 text-[var(--color-text-heading)] border border-[var(--color-accent-primary)] shadow-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-mono text-xs uppercase tracking-wider font-semibold',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-highlight)] animate-pulse" />}
      {children}
    </span>
  )
}
