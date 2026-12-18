import { ArrowUpRight, Rocket } from 'lucide-react'
import { Reveal, SplitHeading } from '../components/motion-ui'
import { onAnchorClick } from '../lib/scroll'

/**
 * Placements — placeholder section under the Opportunities group.
 * Placement outcomes & hiring partners land in a later pass.
 */
export function Placements() {
  return (
    <section id="placements" aria-labelledby="placements-title" className="relative bg-white py-12 sm:py-16 lg:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Opportunities</p>
            </Reveal>
            <SplitHeading
              id="placements-title"
              parts={['Placement support', ['from day one.', 'tangerine']]}
              className="mt-5 text-[clamp(2.1rem,5vw,3.8rem)] font-bold text-charcoal"
            />
            <Reveal delay={0.12}>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-slate">
                Portfolio reviews, interview preparation and referrals help you step into the job market with
                confidence. Placement outcomes and hiring-partner details will be published here shortly.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="#contact"
                onClick={(e) => onAnchorClick(e, 'contact')}
                className="btn btn-tangerine mt-7 font-semibold"
              >
                Ask about placements
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <span
              aria-hidden="true"
              className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-tangerine text-charcoal shadow-[var(--shadow-card)]"
            >
              <Rocket size={38} />
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
