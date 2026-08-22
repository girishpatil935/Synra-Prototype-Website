import type { ReactNode } from 'react'

export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl'
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
export type TypographyVariant = 'display-2xl' | 'display-xl' | 'h1' | 'h2' | 'h3' | 'h4' | 'body-lg' | 'body-md' | 'body-sm' | 'eyebrow' | 'caption'

export interface BaseProps {
  className?: string
  children?: ReactNode
}

export interface ServiceItem {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
}

export interface MetricItem {
  label: string
  value: string
  change?: string
}

export interface NavItem {
  label: string
  href: string
  isExternal?: boolean
}
