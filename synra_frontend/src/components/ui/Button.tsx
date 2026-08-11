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
    'inline-flex items-center justify-center font-sans font-semibold transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-[#FFBE98] text-[#2A2D30] hover:bg-[#EA785B] hover:text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-[#FFBE98]',
    secondary:
      'bg-white text-[#2A2D30] hover:bg-[#FFF7F2] border border-[#515559]/20 shadow-sm hover:border-[#FFBE98]',
    outline:
      'bg-transparent text-[#2A2D30] border border-[#515559]/30 hover:border-[#EA785B] hover:text-[#EA785B] hover:bg-white/60',
    ghost:
      'bg-transparent text-[#515559] hover:text-[#2A2D30] hover:bg-white/50',
    link:
      'bg-transparent text-[#2A2D30] hover:text-[#EA785B] p-0 underline-offset-4 hover:underline',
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
