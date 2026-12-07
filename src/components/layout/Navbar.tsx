import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { navLinks, navSectionIds } from '../../data/site'
import { useActiveSection, useScrolled } from '../../lib/hooks'
import { cn } from '../../lib/utils'
import { BrandMark } from '../ui/BrandMark'
import { ButtonLink } from '../ui/Button'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(24)
  const active = useActiveSection(navSectionIds)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
          scrolled || menuOpen
            ? 'border-b border-white/[0.08] bg-ink/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ink/70'
            : 'border-b border-transparent bg-transparent',
        )}
      >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 sm:h-20">
        <a
          href="#home"
          className="relative z-[60] rounded-md py-1"
          aria-label="ROCKBOTTOM — back to top"
        >
          <BrandMark />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = active === id
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200',
                  isActive ? 'text-white' : 'text-white/55 hover:text-white',
                )}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 30 }
                    }
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="#contact" className="hidden px-5 py-3 lg:inline-flex">
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.03] transition-colors hover:border-white/30 lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={cn(
                  'absolute left-0 top-0 h-[1.5px] w-5 rounded-full bg-white transition-all duration-300',
                  menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : '',
                )}
              />
              <span
                className={cn(
                  'absolute bottom-0 left-0 h-[1.5px] w-5 rounded-full bg-white transition-all duration-300',
                  menuOpen ? 'bottom-1/2 translate-y-1/2 -rotate-45' : '',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-brand"
        style={{ scaleX: scrollYProgress, opacity: 0.75 }}
        aria-hidden="true"
      />
      </header>

      <AnimatePresence>
        {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} /> : null}
      </AnimatePresence>
    </>
  )
}
