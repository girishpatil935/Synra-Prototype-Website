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
    default: 'bg-white border border-[#515559]/12 text-[#515559]',
    surface: 'bg-[#FFF7F2] border border-[#515559]/12 text-[#515559]',
    glass: 'bg-white/80 backdrop-blur-md border border-[#515559]/12 text-[#515559]',
    outline: 'bg-transparent border border-[#515559]/20 text-[#515559]',
  }

  const interactiveStyles = interactive
    ? 'hover:border-[#FFBE98] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer'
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
