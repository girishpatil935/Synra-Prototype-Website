import React from 'react'
import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  showArrow?: boolean
  icon?: React.ReactNode
  children?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  showArrow = false,
  icon,
  children,
  className,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-sans font-semibold transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-primary)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-[var(--color-accent-primary)] text-[var(--color-text-heading)] hover:bg-[var(--color-accent-highlight)] hover:text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-[var(--color-accent-primary)]',
    secondary:
      'bg-[var(--color-bg-card)] text-[var(--color-text-heading)] hover:bg-[var(--color-bg-surface)] border border-[var(--color-text-primary)]/20 shadow-sm hover:shadow-md hover:border-[var(--color-accent-primary)] hover:-translate-y-0.5',
    outline:
      'bg-transparent text-[var(--color-text-heading)] border border-[var(--color-text-primary)]/30 hover:border-[var(--color-accent-highlight)] hover:text-[var(--color-accent-highlight)] hover:bg-[var(--color-bg-card)]/60 hover:-translate-y-0.5',
    ghost:
      'bg-transparent text-[var(--color-text-primary)] hover:text-[var(--color-text-heading)] hover:bg-[var(--color-bg-card)]/50 hover:-translate-y-0.5',
    link:
      'bg-transparent text-[var(--color-text-heading)] hover:text-[var(--color-accent-highlight)] p-0 underline-offset-4 hover:underline',
  }

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5',
    xl: 'text-lg px-8 py-4 gap-3 font-bold',
    icon: 'p-2.5 rounded-full',
  }

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children && <span>{children}</span>}
      {showArrow && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  )
}
