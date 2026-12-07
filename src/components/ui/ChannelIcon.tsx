import { Mail } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'

interface ChannelIconProps {
  name: 'whatsapp' | 'instagram' | 'email'
  className?: string
}

export function ChannelIcon({ name, className }: ChannelIconProps) {
  if (name === 'whatsapp') return <WhatsAppIcon className={className} />
  if (name === 'instagram') return <InstagramIcon className={className} />
  return <Mail className={className} aria-hidden="true" />
}
