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
    accent: 'bg-[#FFBE98] text-[#2A2D30] border border-[#FFBE98]',
    secondary: 'bg-[#F0BBB4] text-[#2A2D30] border border-[#F0BBB4]',
    outline: 'bg-white/80 text-[#515559] border border-[#515559]/20',
    muted: 'bg-[#FFF7F2] text-[#515559] border border-[#515559]/10',
    glow: 'bg-[#FFBE98]/90 text-[#2A2D30] border border-[#FFBE98] shadow-sm',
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
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[#EA785B] animate-pulse" />}
      {children}
    </span>
  )
}
