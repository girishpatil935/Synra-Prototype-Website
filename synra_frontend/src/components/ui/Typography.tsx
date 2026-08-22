import React from 'react'
import { cn } from '@/lib/utils'

export type TypographyVariant =
  | 'display-2xl'
  | 'display-xl'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'eyebrow'

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  as?: React.ElementType
  children: React.ReactNode
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body-md',
  as,
  className,
  children,
  ...props
}) => {
  const Component = as || getDefaultElement(variant)

  const variantStyles: Record<TypographyVariant, string> = {
    'display-2xl': 'font-serif font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[104px] tracking-tight leading-[0.95] text-[var(--color-text-heading)]',
    'display-xl': 'font-serif font-bold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.0] text-[var(--color-text-heading)]',
    h1: 'font-serif font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[var(--color-text-heading)]',
    h2: 'font-serif font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[var(--color-text-heading)]',
    h3: 'font-serif font-bold text-2xl sm:text-3xl text-[var(--color-text-heading)]',
    h4: 'font-serif font-bold text-xl sm:text-2xl text-[var(--color-text-heading)]',
    'body-lg': 'font-sans text-lg sm:text-xl font-normal text-[var(--color-text-primary)] leading-relaxed',
    'body-md': 'font-sans text-base text-[var(--color-text-primary)] leading-relaxed',
    'body-sm': 'font-sans text-sm text-[var(--color-text-primary)] leading-relaxed',
    eyebrow: 'font-mono text-xs uppercase tracking-widest text-[var(--color-text-primary)] font-semibold',
  }

  return (
    <Component className={cn(variantStyles[variant], className)} {...props}>
      {children}
    </Component>
  )
}

function getDefaultElement(variant: TypographyVariant): React.ElementType {
  switch (variant) {
    case 'display-2xl':
    case 'display-xl':
    case 'h1':
      return 'h1'
    case 'h2':
      return 'h2'
    case 'h3':
      return 'h3'
    case 'h4':
      return 'h4'
    case 'eyebrow':
      return 'span'
    default:
      return 'p'
  }
}
