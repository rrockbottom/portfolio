export interface PricingPackage {
  id: string
  name: string
  description: string
  development: number | null
  maintenance: number | null
  maintenanceLabel?: string
  initialTotal: number | null
  fromOnly?: number
  custom?: boolean
  featured?: boolean
  includes: string[]
  formValue: string
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce Website',
    description: 'A complete online storefront with products, cart, checkout and order management.',
    development: 8000,
    maintenance: 2000,
    maintenanceLabel: 'Six-month maintenance',
    initialTotal: 10000,
    featured: true,
    includes: [
      'Product catalog & detail pages',
      'Cart and checkout flow',
      'Payment gateway integration',
      'Order management dashboard',
    ],
    formValue: 'E-commerce Website',
  },
  {
    id: 'business',
    name: 'Business Website',
    description: 'A professional website for your business, services and brand identity.',
    development: 7000,
    maintenance: 1000,
    maintenanceLabel: 'Six-month maintenance',
    initialTotal: 8000,
    includes: [
      'Home, about & services sections',
      'Contact page & enquiry form',
      'WhatsApp and Google Maps',
      'Basic SEO setup',
    ],
    formValue: 'Business Website',
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio',
    description: 'A personal website that presents your work, skills and experience.',
    development: null,
    maintenance: null,
    initialTotal: null,
    fromOnly: 3999,
    includes: ['Project showcase', 'Skills & experience', 'Resume download'],
    formValue: 'Personal Portfolio',
  },
  {
    id: 'landing',
    name: 'Landing Page',
    description: 'A focused, high-converting page for a product, campaign or service.',
    development: null,
    maintenance: null,
    initialTotal: null,
    fromOnly: 2999,
    includes: ['Custom hero', 'Lead form', 'Responsive layout'],
    formValue: 'Landing Page',
  },
  {
    id: 'redesign',
    name: 'Website Redesign',
    description: 'A modern rebuild of an outdated website, without losing what works.',
    development: null,
    maintenance: null,
    initialTotal: null,
    fromOnly: 2999,
    includes: ['Website audit', 'Visual redesign', 'Responsive optimisation'],
    formValue: 'Website Redesign',
  },
  {
    id: 'maintenance',
    name: 'Website Maintenance',
    description: 'Ongoing technical support, fixes and updates for an agreed period.',
    development: null,
    maintenance: null,
    initialTotal: null,
    custom: true,
    includes: ['Bug fixes', 'Content updates', 'Technical support'],
    formValue: 'Website Maintenance',
  },
]

export const packageNote =
  'Domain registration, hosting, paid third-party services, premium APIs and additional features are charged separately unless included in your quotation.'
