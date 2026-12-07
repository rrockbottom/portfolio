export type ProjectCategory = 'E-commerce' | 'Business' | 'Portfolio' | 'Landing Page'

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  description: string
  stack: string[]
  url: string | null
  image: string | null
  alt: string
  /** False when the public demo is currently unavailable. */
  live: boolean
}

/**
 * Add projects here — the grid, filters and links update automatically.
 * Keep descriptions to verified contributions only. Use genuine screenshots.
 */
export const projects: Project[] = [
  {
    id: 'triosworld',
    name: 'TriosWorld',
    category: 'E-commerce',
    description:
      "A streetwear storefront for an Indian men's label — collection browsing, product filtering and a WhatsApp-assisted shopping flow.",
    stack: [],
    url: 'https://www.triosworld.in/',
    image: '/work/triosworld.jpg',
    alt: 'TriosWorld men’s streetwear storefront homepage',
    live: true,
  },
  {
    id: 'pixelbees',
    name: 'Pixelbees Photography',
    category: 'Business',
    description:
      'An editorial portfolio and enquiry experience for a Salem-based photography studio, built around large imagery and cinematic pacing.',
    stack: [],
    url: 'https://pixelbees.vercel.app/',
    image: '/work/pixelbees.jpg',
    alt: 'Pixel Bees Photography homepage with cinematic dark typography',
    live: true,
  },
  {
    id: 'babycon',
    name: 'Babycon',
    category: 'E-commerce',
    description:
      'An e-commerce build for the Babycon store. The public demo is currently offline; project details are available on request.',
    stack: [],
    url: null,
    image: null,
    alt: '',
    live: false,
  },
]

export const projectFilters = [
  { label: 'All', value: 'All' },
  { label: 'E-commerce', value: 'E-commerce' },
  { label: 'Business', value: 'Business' },
  { label: 'Portfolio', value: 'Portfolio' },
  { label: 'Landing Pages', value: 'Landing Page' },
] as const

export type ProjectFilter = (typeof projectFilters)[number]['value']


