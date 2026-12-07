import { Code2, Gauge, Handshake, LayoutGrid, Palette, Search, ShieldCheck, Smartphone, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ProcessStep {
  number: string
  title: string
  description: string
  meta: string
  icon: LucideIcon
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand client requirements, goals and business needs.',
    meta: 'Brief · Goals · Scope',
    icon: Search,
  },
  {
    number: '02',
    title: 'Plan & Design',
    description: 'Prepare project structure, visual direction and functionality.',
    meta: 'Sitemap · UI direction',
    icon: LayoutGrid,
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build the website with modern technologies.',
    meta: 'Frontend · Integrations',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Test & Launch',
    description: 'Test responsiveness, functionality and performance before deployment.',
    meta: 'QA · Deploy',
    icon: Gauge,
  },
  {
    number: '05',
    title: 'Support',
    description: 'Provide agreed maintenance and technical support.',
    meta: 'Handover · Maintenance',
    icon: ShieldCheck,
  },
]

export interface Value {
  title: string
  description: string
  icon: LucideIcon
  wide?: boolean
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  company?: string
}

/**
 * Add genuine, permission-granted client reviews here. While this array is
 * empty, the site shows an honest invitation instead of invented testimonials.
 */
export const testimonials: Testimonial[] = []

export const values: Value[] = [
  {
    title: 'Affordable development',
    description:
      'A lean two-person studio means less overhead and a fairer price — without cutting corners on the build.',
    icon: Sparkles,
    wide: true,
  },
  {
    title: 'Modern UI/UX design',
    description: 'Interfaces designed around clarity, hierarchy and your brand — not a recycled template.',
    icon: Palette,
  },
  {
    title: 'Responsive websites',
    description: 'Tested from small phones to large desktops, with no horizontal overflow or broken layouts.',
    icon: Smartphone,
  },
  {
    title: 'Custom development',
    description: 'Built to your requirements, with the flexibility to add what your business actually needs.',
    icon: Code2,
  },
  {
    title: 'Transparent pricing',
    description: 'Development and maintenance costs are separated clearly. No hidden add-ons in the quote.',
    icon: Handshake,
  },
  {
    title: 'Direct communication',
    description: 'You speak with the developers doing the work — not an account manager relaying messages.',
    icon: Gauge,
    wide: true,
  },
  {
    title: 'Reliable post-launch support',
    description: 'An agreed support period, a clear scope and a direct channel for questions after launch.',
    icon: ShieldCheck,
  },
  {
    title: 'Solutions tailored to you',
    description: 'Your content, your goals, your workflow. The site is shaped around your business.',
    icon: LayoutGrid,
  },
]
