import { Search, Compass, Code2, Rocket, TrendingUp, Globe, BarChart3, Wrench, ShieldCheck, Code, Zap, Bot } from 'lucide-react'

export const SITE_META = {
  title: 'SYNRA — Digital Growth Partner for Businesses | Build. Grow. Manage.',
  description: 'SYNRA is a practical digital growth partner for businesses. We build your digital presence, help people find your business through SEO & search, and manage your online growth.',
  tagline: 'Synergy. Strategy. Results.',
  email: 'hello@synra.studio',
  location: 'Global Remote Studio',
  estYear: '2026',
  url: 'https://synra.studio',
}

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

export const CUSTOMER_JOURNEY = [
  { step: '01', title: 'BUSINESS', desc: 'Your Company & Goals' },
  { step: '02', title: 'BUILD', desc: 'Website, E-commerce & Brand' },
  { step: '03', title: 'GET FOUND', desc: 'SEO, Google & Social Media' },
  { step: '04', title: 'GET CUSTOMERS', desc: 'Funnels & High Conversions' },
  { step: '05', title: 'GROW & MANAGE', desc: 'Continuous Support & Scaling' },
]

export const HERO_METRICS = [
  {
    icon: Globe,
    value: 'BUILD',
    label: 'Websites & E-commerce',
    detail: 'High-converting digital presence',
  },
  {
    icon: BarChart3,
    value: 'GROW',
    label: 'SEO & Search Dominance',
    detail: 'Get found on Google & Social',
  },
  {
    icon: Wrench,
    value: 'MANAGE',
    label: 'Ongoing Maintenance & Ops',
    detail: 'Performance, content & security',
  },
]

export const PORTFOLIO_PROJECTS = [
  {
    id: 'kronos',
    title: 'KRONOS HEAVY INDUSTRIES',
    industry: 'Industrial Energy & Engineering',
    services: ['Professional Website', 'Google Business Setup', 'SEO System'],
    description:
      'Engineered a modern web platform and local search architecture that increased qualified inbound customer inquiries by 140%.',
    image: '/images/kronos.jpg',
    fallbackGradient: 'from-[var(--color-text-heading)] to-[var(--color-text-primary)]',
    aspectRatio: 'aspect-[16/9] md:aspect-[21/9]',
  },
  {
    id: 'aura',
    title: 'AURA SMART ARCHITECTURE',
    industry: 'Architecture & Construction',
    services: ['E-commerce & Portfolio', 'Instagram Strategy', 'Local SEO'],
    description:
      'Designed a high-conversion digital showcase and local search presence for a premier architecture firm.',
    image: '/images/aura.jpg',
    fallbackGradient: 'from-[var(--color-accent-secondary)]/40 to-[var(--color-accent-primary)]/30',
    aspectRatio: 'aspect-[4/3] md:aspect-[5/4]',
  },
  {
    id: 'solaris',
    title: 'SOLARIS CAPITAL MANAGEMENT',
    industry: 'Financial Services & Investment',
    services: ['Web Application', 'Website Maintenance', 'Analytics'],
    description:
      'Built an institutional client portal and high-speed web application with ongoing SEO management.',
    image: '/images/solaris.jpg',
    fallbackGradient: 'from-[var(--color-text-primary)] to-[var(--color-text-heading)]',
    aspectRatio: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'valence',
    title: 'VALENCE BIOTECH LABS',
    industry: 'Healthcare & Life Sciences',
    services: ['Landing Pages', 'Content Strategy', 'Google Search'],
    description:
      'Created custom landing pages and content systems optimized to acquire clinical trial partners.',
    image: '/images/valence.jpg',
    fallbackGradient: 'from-[var(--color-accent-primary)]/30 to-[var(--color-accent-secondary)]/30',
    aspectRatio: 'aspect-[16/9]',
  },
]

export const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'BUILD',
    tagline: 'Establish Your High-Converting Digital Presence',
    description:
      'We design and develop fast, professional websites, high-converting landing pages, e-commerce stores, and Google Business profiles built to convert visitors into loyal customers.',
    items: [
      'Professional Websites',
      'E-commerce Solutions',
      'High-Converting Landing Pages',
      'Brand Identity Systems',
      'Google Business Setup',
    ],
    accentColor: 'var(--color-accent-primary)',
  },
  {
    number: '02',
    title: 'GROW',
    tagline: 'Help People Find & Choose Your Business',
    description:
      'We drive targeted traffic to your business through technical search engine optimization (SEO), local Google Search dominance, social media presence, and strategic content.',
    items: [
      'Search Engine Optimization (SEO)',
      'Local SEO & Maps Dominance',
      'Google Search Visibility',
      'Instagram & LinkedIn Growth',
      'Content & Performance Analytics',
    ],
    accentColor: 'var(--color-accent-secondary)',
  },
  {
    number: '03',
    title: 'MANAGE',
    tagline: 'Keep Your Business Running & Growing 24/7',
    description:
      'We take care of your digital infrastructure so you can focus on running your business. From continuous website maintenance and security to ongoing SEO and content updates.',
    items: [
      'Website Maintenance & Speed',
      'Ongoing SEO Management',
      'Social Media Management',
      'Regular Content Updates',
      '24/7 Performance Monitoring',
    ],
    accentColor: 'var(--color-accent-highlight)',
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Understand your business, audience & revenue goals.',
    description:
      'We analyze your target market, competitors, current online visibility, and key growth objectives to craft a clear digital roadmap.',
    icon: Search,
  },
  {
    number: '02',
    title: 'BUILD',
    subtitle: 'Design & develop your complete digital presence.',
    description:
      'We build your professional website, e-commerce platform, branding, and Google Business profile optimized for conversion.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'GET FOUND',
    subtitle: 'Rank on Google Search & dominate local discovery.',
    description:
      'We execute technical SEO, local search optimization, content strategy, and social media channels so customers easily find your business.',
    icon: Compass,
  },
  {
    number: '04',
    title: 'GET CUSTOMERS',
    subtitle: 'Turn visitors into paying clients & inbound leads.',
    description:
      'We refine conversion funnels, clear CTAs, contact mechanisms, and analytics tracking to maximize your return on investment.',
    icon: Rocket,
  },
  {
    number: '05',
    title: 'MANAGE & GROW',
    subtitle: 'Ongoing updates, maintenance & continuous scaling.',
    description:
      'We manage your website, monitor speed and security, update content, and continuously optimize SEO so your business keeps growing.',
    icon: TrendingUp,
  },
]

export const TEAM_MEMBERS = [
  {
    name: 'Harshit Mishra',
    role: 'Founder',
    focus: 'Web Platforms & Digital Growth Strategy',
    initials: 'HM',
    icon: Compass,
  },
  {
    name: 'Khush',
    role: 'Co-Founder',
    focus: 'Professional Websites & Visual Identity',
    initials: 'K',
    icon: Code,
  },
  {
    name: 'Vastal Telang',
    role: 'CEO',
    focus: 'Google Ranking & Local Search Dominance',
    initials: 'VT',
    icon: Zap,
  },
  {
    name: 'Girish Patil',
    role: 'Employee',
    focus: 'Social Media & Ongoing Management',
    initials: 'GP',
    icon: Bot,
  },
  {
    name: 'Prathamesh Chuamwal',
    role: 'Employee',
    focus: 'Website Maintenance & Security',
    initials: 'PC',
    icon: ShieldCheck,
  },
]

export const INSIGHTS_ARTICLES = [
  {
    id: 'local-seo',
    category: 'SEO & Growth' as const,
    title: 'How Local Businesses Can Dominate Google Search & Maps in 2026',
    description:
      'Practical strategies to optimize your Google Business profile, local keywords, and customer reviews to win local market share.',
    date: 'AUG 2026',
    readTime: '5 MIN READ',
  },
  {
    id: 'landing-pages',
    category: 'Web Engineering' as const,
    title: '5 Elements of a Website That Converts Visitors Into Inbound Leads',
    description:
      'Why simple messaging, fast page loads, clear trust signals, and strong call-to-actions outperform complex ornamental designs.',
    date: 'JUL 2026',
    readTime: '6 MIN READ',
  },
  {
    id: 'website-maintenance',
    category: 'Digital Operations' as const,
    title: 'Why Ongoing Website Maintenance is Critical for Business Growth',
    description:
      'How continuous performance monitoring, security updates, and fresh content protect your search rankings and customer trust.',
    date: 'JUL 2026',
    readTime: '4 MIN READ',
  },
  {
    id: 'social-growth',
    category: 'Social Media' as const,
    title: 'Building an Authentic Instagram & LinkedIn Strategy for Local Brands',
    description:
      'How small and medium businesses can create consistent, high-converting social media content without spending hours daily.',
    date: 'JUN 2026',
    readTime: '5 MIN READ',
  },
]
