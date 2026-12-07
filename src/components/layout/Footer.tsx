import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { services } from '../../data/services'
import { contactChannels, site } from '../../data/site'
import { scrollToId } from '../../lib/utils'
import { BrandMark } from '../ui/BrandMark'
import { ChannelIcon } from '../ui/ChannelIcon'

const footerNav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#0c0c0c]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/25 to-transparent" aria-hidden="true" />

      <div className="container-x relative pt-16 sm:pt-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_1fr_0.9fr] lg:gap-8">
          <div>
            <BrandMark />
            <p className="mt-6 font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[30px]">
              We Build.
              <br />
              <span className="text-brand">You Grow.</span>
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-white/40">
              {site.secondaryTagline} An independent digital development studio working with clients
              worldwide.
            </p>

            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="group mt-6 inline-flex items-center gap-2 text-[12.5px] font-medium text-white/65 transition-colors hover:text-brand"
            >
              Start a project
              <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-brand/40">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </button>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/55 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">Services</p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[13px] text-white/55 transition-colors hover:text-brand"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">Connect</p>
            <ul className="mt-4 space-y-2.5">
              {contactChannels.map((channel) => (
                <li key={channel.id}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.id === 'email' ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-colors hover:text-brand"
                    >
                      <ChannelIcon name={channel.id} className="h-3.5 w-3.5 text-white/35 group-hover:text-brand" />
                      {channel.label}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-[13px] text-white/30">
                      <ChannelIcon name={channel.id} className="h-3.5 w-3.5 text-white/20" />
                      {channel.label}
                      <span className="rounded-full border border-white/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-white/25">
                        soon
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[180px] text-[11px] leading-relaxed text-white/25">
              Prefer the form? Send your brief and we will reply directly.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-white/30">
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-white/20 sm:block">
              {site.tagline}
            </span>
            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="group inline-flex items-center gap-1.5 text-[11.5px] text-white/40 transition-colors hover:text-brand"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative select-none overflow-hidden px-3 pb-1" aria-hidden="true">
        <p className="whitespace-nowrap text-center font-display text-[clamp(3.2rem,12.5vw,10.5rem)] font-bold leading-[0.78] tracking-[-0.065em] text-white/[0.055]">
          ROCKBOTTOM<span className="text-brand/30">®</span>
        </p>
      </div>
    </footer>
  )
}
