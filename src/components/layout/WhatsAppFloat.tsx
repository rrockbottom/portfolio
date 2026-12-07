import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { defaultWhatsAppMessage, getWhatsAppHref } from '../../data/site'
import { scrollToId } from '../../lib/utils'
import { WhatsAppIcon } from '../ui/BrandIcons'

const whatsappHref = getWhatsAppHref(defaultWhatsAppMessage)

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            id="whatsapp-popover"
            role="dialog"
            aria-label="Contact ROCKBOTTOM"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(300px,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-panel p-4 shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span className="text-[12.5px] font-semibold text-white">WhatsApp</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp message"
                className="grid h-6 w-6 place-items-center rounded-full text-white/40 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-3 text-[12px] leading-relaxed text-white/55">
              Our WhatsApp number is being finalised. Send your project details through the enquiry
              form and we&apos;ll reply as soon as it is live.
            </p>

            <button
              type="button"
              onClick={() => {
                setOpen(false)
                scrollToId('contact')
              }}
              className="mt-4 inline-flex w-full items-center justify-between rounded-lg bg-brand px-3.5 py-2.5 text-[11.5px] font-semibold text-ink transition-colors hover:bg-brand-light"
            >
              Open enquiry form
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ROCKBOTTOM on WhatsApp (opens in a new tab)"
          className="group relative grid h-14 w-14 place-items-center rounded-full border border-[#25D366]/30 bg-[#142019] text-[#25D366] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#25D366] hover:text-[#0b1a12]"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-white/10 bg-panel px-3 py-2 text-[11px] text-white/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block">
            Chat on WhatsApp
          </span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="whatsapp-popover"
          aria-label={open ? 'Close WhatsApp message' : 'Contact ROCKBOTTOM on WhatsApp'}
          className="group relative grid h-14 w-14 place-items-center rounded-full border border-[#25D366]/30 bg-[#142019] text-[#25D366] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#25D366] hover:text-[#0b1a12]"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#142019] bg-brand" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
