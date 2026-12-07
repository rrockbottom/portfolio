import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { contactChannels, navLinks } from '../../data/site'
import { scrollToId } from '../../lib/utils'
import { ChannelIcon } from '../ui/ChannelIcon'

interface MobileMenuProps {
  onClose: () => void
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    const focusable = panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    focusable?.[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [])

  const navigate = (href: string) => {
    const id = href.replace('#', '')
    onClose()
    window.setTimeout(() => scrollToId(id), 90)
  }

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-2xl lg:hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />

      <div className="container-x relative flex min-h-[100svh] flex-col pb-8 pt-28">
        <nav aria-label="Mobile primary" className="flex flex-col">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault()
                navigate(link.href)
              }}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 + index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-baseline justify-between border-b border-white/[0.08] py-4"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[10px] tracking-[0.18em] text-brand/70">
                  0{index + 1}
                </span>
                <span className="font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium leading-none tracking-[-0.03em] text-white transition-colors group-hover:text-brand">
                  {link.label}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
            </motion.a>
          ))}
        </nav>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
          className="mt-10"
        >
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              navigate('#contact')
            }}
            className="flex w-full items-center justify-between rounded-2xl bg-brand px-5 py-4 text-ink"
          >
            <span className="text-sm font-semibold">Let&apos;s build something</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <div className="mt-7 grid gap-2.5">
            {contactChannels.map((channel) => (
              <div key={channel.id} className="flex items-center gap-3 text-sm text-white/50">
                <ChannelIcon name={channel.id} className="h-4 w-4 text-brand/80" />
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {channel.label} — {channel.value}
                  </a>
                ) : (
                  <span>
                    {channel.label} — <span className="text-white/30">coming soon</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <p className="mt-auto pt-12 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
          {`© ${new Date().getFullYear()} ROCKBOTTOM · We Build. You Grow.`}
        </p>
      </div>
    </motion.div>
  )
}
