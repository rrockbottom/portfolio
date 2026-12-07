/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ROCKBOTTOM — SITE CONFIGURATION
 *
 *  Everything marked "EDIT ME" is a placeholder. Fill these in before launch.
 *  Empty contact values disable outbound links (nothing points to a fake
 *  destination). The floating WhatsApp button falls back to the enquiry form.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'ROCKBOTTOM',
  wordmark: 'ROCKBOTTOM',
  tagline: 'We Build. You Grow.',
  secondaryTagline: 'From Ideas to Digital Reality.',
  description:
    'ROCKBOTTOM is an independent digital development studio helping individuals and businesses turn ideas into powerful online experiences through modern design and technology.',
} as const

/** EDIT ME — WhatsApp number in international format, digits only. Example: "919876543210" */
export const whatsappNumber = ''

/** EDIT ME — Full Instagram profile URL. Example: "https://www.instagram.com/yourhandle" */
export const instagramUrl = ''

/** EDIT ME — Official email address. Example: "hello@yourdomain.com" */
export const emailAddress = ''

export const defaultWhatsAppMessage =
  "Hello ROCKBOTTOM! I'm interested in your website development services. I would like to discuss my project."

export interface ContactChannel {
  id: 'whatsapp' | 'instagram' | 'email'
  label: string
  value: string
  href: string | null
  hint: string
}

const digitsOnly = (value: string) => value.replace(/[^\d]/g, '')

export const isConfigured = (value: string) => value.trim().length > 0

export const getWhatsAppHref = (message = defaultWhatsAppMessage): string | null => {
  const number = digitsOnly(whatsappNumber)
  return number.length >= 8 ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null
}

export const getEmailHref = (subject = 'Project enquiry via ROCKBOTTOM'): string | null =>
  isConfigured(emailAddress)
    ? `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`
    : null

export const getInstagramHref = (): string | null => {
  if (!isConfigured(instagramUrl)) return null
  return /^https?:\/\//.test(instagramUrl) ? instagramUrl : `https://instagram.com/${instagramUrl}`
}

export const contactChannels: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: isConfigured(whatsappNumber) ? `+${digitsOnly(whatsappNumber)}` : 'Number available on request',
    href: getWhatsAppHref(),
    hint: 'Fastest way to reach us',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: isConfigured(instagramUrl) ? instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\/?/, '@') : 'Profile coming soon',
    href: getInstagramHref(),
    hint: 'Behind-the-scenes work',
  },
  {
    id: 'email',
    label: 'Email',
    value: isConfigured(emailAddress) ? emailAddress : 'Address available on request',
    href: getEmailHref(),
    hint: 'For detailed briefs',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const

export const navSectionIds = ['home', 'about', 'services', 'work', 'pricing', 'contact'] as const

/**
 * EDIT ME — Replace with the real founders when ready. Photos are optional;
 * without one, a designed monogram badge is shown (no stock identities).
 */
export interface Founder {
  id: string
  name: string
  role: string
  photo: string
  bio: string
  socials: { label: string; href: string }[]
}

export const founders: Founder[] = [
  {
    id: '01',
    name: 'Founder 01',
    role: 'Co-Founder · Developer',
    photo: '',
    bio: '',
    socials: [],
  },
  {
    id: '02',
    name: 'Founder 02',
    role: 'Co-Founder · Developer',
    photo: '',
    bio: '',
    socials: [],
  },
]
