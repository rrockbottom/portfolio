import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, LayoutGrid } from 'lucide-react'
import { projectFilters, projects } from '../../data/projects'
import type { Project, ProjectFilter } from '../../data/projects'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function ProjectMedia({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#141414]">
      <div className="flex items-center gap-2 border-b border-white/[0.08] bg-[#181818] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
          <span className="h-2 w-2 rounded-full bg-white/[0.07]" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-white/[0.05] bg-black/25 px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/35">
          {project.url ? project.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'demo offline'}
        </span>
        {project.live ? (
          <span className="hidden items-center gap-1.5 rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-brand sm:flex">
            <span className="h-1 w-1 rounded-full bg-brand" />
            Live
          </span>
        ) : (
          <span className="hidden items-center gap-1.5 rounded-full bg-white/[0.04] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/35 sm:flex">
            Offline
          </span>
        )}
      </div>

      <div className={cn('relative', wide ? 'aspect-[16/8]' : 'aspect-[16/10]')}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            width={1600}
            height={wide ? 800 : 1000}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[#121212]">
            <div className="absolute inset-0 bg-grid-sm opacity-25" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,106,26,0.16),transparent_60%)]" />
            <span className="relative select-none font-display text-[92px] font-bold leading-none tracking-[-0.08em] text-outline-brand">
              B
            </span>
            <span className="relative mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
              <span className="h-1 w-1 rounded-full bg-white/30" />
              Preview unavailable — demo offline
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60" />
        <div className="pointer-events-none absolute inset-0 bg-brand/[0.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </div>
  )
}

function ProjectCard({ project, wide, index }: { project: Project; wide: boolean; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.15), ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/50 transition-colors duration-500 hover:border-white/20',
        wide && 'md:col-span-2',
      )}
    >
      <ProjectMedia project={project} wide={wide} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
            <span className="h-1 w-1 rounded-full bg-brand" />
            {project.category}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            {project.live ? 'Live project' : 'Archive'}
          </span>
        </div>

        <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{project.description}</p>

        {project.stack.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white/40"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
          {project.live && project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/75 transition-colors hover:text-brand"
              aria-label={`View ${project.name} live website (opens in a new tab)`}
            >
              View live website
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-white/35">
              <span className="h-1 w-1 rounded-full bg-white/20" />
              Demo currently offline
            </span>
          )}
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/20">
            Case {project.id.slice(0, 2).toUpperCase()}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const reduceMotion = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section id="work" className="section-pad relative scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Selected Work.
              <br />
              <span className="text-white/40">Real Experiences.</span>
            </>
          }
          description="A selection of websites we have designed and built. Each card links to the live project where it is publicly available."
        />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {projectFilters.map((option) => {
              const count =
                option.value === 'All'
                  ? projects.length
                  : projects.filter((project) => project.category === option.value).length
              const isActive = filter === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={isActive}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-all duration-300',
                    isActive
                      ? 'border-brand bg-brand text-ink'
                      : 'border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white',
                  )}
                >
                  {option.label}
                  <span
                    className={cn(
                      'font-mono text-[9px]',
                      isActive ? 'text-ink/60' : 'text-white/25',
                    )}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:block">
            {String(visible.length).padStart(2, '0')} projects shown
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} projects shown
        </p>

        <motion.div layout className="grid items-stretch gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.length > 0 ? (
              visible.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  wide={filter === 'All' ? index === 0 : visible.length === 1}
                />
              ))
            ) : (
              <motion.div
                key="empty"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.01] px-6 py-16 text-center"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-brand">
                  <LayoutGrid className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  No {filter === 'Landing Page' ? 'landing page' : filter.toLowerCase()} case studies
                  yet.
                </h3>
                <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-muted">
                  We add projects here as they wrap. In the meantime, explore everything we have
                  built so far — or tell us what you want to create.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('All')}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] font-medium text-white/75 transition-colors hover:border-brand/40 hover:text-brand"
                >
                  View all work
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.08] bg-panel/40 px-6 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-lg font-medium text-white">Your project could be next.</p>
            <p className="mt-1 text-[13px] text-muted">
              Share a short brief and we will tell you what is possible.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-5 py-3 text-[12.5px] font-medium text-brand transition-colors hover:bg-brand hover:text-ink"
          >
            Start your project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
