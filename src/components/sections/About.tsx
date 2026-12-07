import { ArrowUpRight, Quote } from 'lucide-react'
import { founders } from '../../data/site'
import type { Founder } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'

function FounderCard({ founder, index }: { founder: Founder; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-panel/60 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
        <div className="relative aspect-[1/1] overflow-hidden bg-[#151515]">
          {founder.photo ? (
            <img
              src={founder.photo}
              alt={`${founder.name}, ${founder.role} at ROCKBOTTOM`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,106,26,0.18),transparent_58%)]" />
              <div className="absolute inset-0 bg-grid-sm opacity-[0.22]" />
              <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.22em] text-white/40">
                Founder
              </span>
              <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                RB—F{founder.id}
              </span>
              <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 select-none font-display text-[140px] font-bold leading-none tracking-[-0.08em] text-outline-brand sm:text-[160px]">
                {founder.id}
              </span>
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-panel to-transparent" />
              <span className="absolute bottom-5 left-5 flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-brand" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                  Studio ID
                </span>
              </span>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col border-t border-white/[0.07] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">{founder.name}</h3>
              <p className="mt-1 text-[13px] text-muted">{founder.role}</p>
            </div>
            <span className="mt-1 font-mono text-[10px] text-brand/70">{founder.id}</span>
          </div>

          {founder.bio ? (
            <p className="mt-4 text-[13px] leading-relaxed text-white/50">{founder.bio}</p>
          ) : null}

          {founder.socials.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {founder.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/60 transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  )
}

export function About() {
  return (
    <section id="about" className="section-pad relative scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About us"
          title={
            <>
              Two Developers.
              <br />
              <span className="text-white/40">One Vision.</span>
            </>
          }
          description="We are a passionate two-person development team focused on building modern, functional and visually impressive websites. We combine creativity and technology to help businesses and individuals establish their digital presence."
        />

        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {founders.map((founder, index) => (
              <FounderCard key={founder.id} founder={founder} index={index} />
            ))}
          </div>

          <Reveal delay={0.12} className="h-full">
            <aside className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.09] bg-[linear-gradient(160deg,#1c1c1c_0%,#141414_100%)] p-6 sm:p-8">
              <div>
                <Quote className="h-7 w-7 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-6 font-display text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-white sm:text-[25px]">
                  No account managers. No hand-offs. You talk directly to the people writing your
                  code.
                </p>
                <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
                  Every project is handled by the same two developers — from the first conversation
                  to the final deployment.
                </p>
              </div>

              <div className="mt-8">
                <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4">
                  {[
                    { value: '02', label: 'Developers' },
                    { value: '06', label: 'Services' },
                    { value: '01', label: 'Point of contact' },
                  ].map((stat) => (
                    <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="font-display text-xl font-semibold text-white sm:text-2xl">
                          {stat.value}
                        </span>
                        <span className="mt-1 block text-[10px] leading-tight text-white/45">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <ButtonLink href="#contact" className="mt-6 w-full">
                  Let&apos;s Work Together
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </ButtonLink>
                <p className="mt-3 text-center text-[11px] text-white/30">
                  A short brief is enough to start.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
