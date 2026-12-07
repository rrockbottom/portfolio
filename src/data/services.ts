import { Briefcase, RefreshCw, Rocket, ShoppingCart, UserRound, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  number: string
  title: string
  description: string
  features: string[]
  price: number | null
  priceLabel: string
  icon: LucideIcon
  /** Value used to preselect the enquiry form's "Service Required" field. */
  formValue: string
}

export const services: Service[] = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'E-commerce Development',
    description:
      'Launch your online store with a modern shopping experience and powerful management functionality.',
    features: [
      'Product catalog',
      'Product detail pages',
      'Shopping cart',
      'Checkout functionality',
      'Payment gateway integration',
      'Customer accounts',
      'Order management',
      'Admin dashboard',
      'Responsive design',
    ],
    price: 8000,
    priceLabel: '₹8,000',
    icon: ShoppingCart,
    formValue: 'E-commerce Website',
  },
  {
    id: 'business',
    number: '02',
    title: 'Business Websites',
    description:
      'Build a professional online presence that showcases your business, services and brand identity.',
    features: [
      'Professional homepage',
      'About section',
      'Services section',
      'Contact page',
      'WhatsApp integration',
      'Google Maps integration',
      'Contact forms',
      'Basic SEO setup',
      'Responsive design',
    ],
    price: 7000,
    priceLabel: '₹7,000',
    icon: Briefcase,
    formValue: 'Business Website',
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Personal Portfolios',
    description:
      'Showcase your skills, experience, achievements and projects through a personalized professional portfolio.',
    features: [
      'About me',
      'Skills and experience',
      'Project showcase',
      'Resume download',
      'Social media links',
      'Contact section',
    ],
    price: 3999,
    priceLabel: '₹3,999',
    icon: UserRound,
    formValue: 'Personal Portfolio',
  },
  {
    id: 'landing',
    number: '04',
    title: 'Landing Pages',
    description:
      'Create high-converting landing pages for products, campaigns, businesses and services.',
    features: [
      'Custom hero section',
      'Clear calls to action',
      'Responsive layout',
      'Lead enquiry form',
      'Product or service highlights',
    ],
    price: 2999,
    priceLabel: '₹2,999',
    icon: Rocket,
    formValue: 'Landing Page',
  },
  {
    id: 'redesign',
    number: '05',
    title: 'Website Redesign',
    description:
      'Transform outdated websites into modern, responsive and professional digital experiences.',
    features: [
      'Existing website audit',
      'UI/UX improvements',
      'Modern visual redesign',
      'Responsive optimization',
      'Performance improvements',
    ],
    price: 2999,
    priceLabel: '₹2,999',
    icon: RefreshCw,
    formValue: 'Website Redesign',
  },
  {
    id: 'maintenance',
    number: '06',
    title: 'Website Maintenance',
    description:
      'Keep your website updated, secure and functioning through reliable technical support.',
    features: [
      'Bug fixes',
      'Minor content updates',
      'Technical assistance',
      'Basic maintenance checks',
      'Agreed support period',
    ],
    price: null,
    priceLabel: 'Custom quotation',
    icon: Wrench,
    formValue: 'Website Maintenance',
  },
]
