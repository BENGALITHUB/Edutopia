import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Logo } from '../components/Logo'
import { Magnetic } from '../components/motion-ui'
import { NAV, NAV_SECTION_IDS, type NavItem } from '../data/site'
import { useActiveSection, useFocusTrap, useScrollLock } from '../lib/hooks'
import { EASE_OUT } from '../lib/motion'
import { onAnchorClick } from '../lib/scroll'

/** Every section id reachable from one top-level nav item (for active highlighting). */
function itemIds(item: NavItem): string[] {
  const ids = [item.anchor]
  for (const g of item.groups) {
    ids.push(g.id)
    if (g.children) for (const c of g.children) ids.push(c.id)
  }
  return ids
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState<string | null>(null)
  const active = useActiveSection(NAV_SECTION_IDS)
  const reduced = useReducedMotion()
  const header = useRef<HTMLElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > 20
    if (next !== scrolled) setScrolled(next)
  })
  useFocusTrap(header, open, () => setOpen(false))
  useScrollLock(open)

  const closeAll = () => {
    setOpen(false)
    setMenu(null)
    setMobileOpen(null)
  }

  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(null)
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-warm-grey bg-white/90 shadow-[0_8px_30px_-18px_rgb(109_40_169/0.18)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/40 backdrop-blur-sm'
      }`}
    >
      <div
        className={`wrap flex items-center justify-between gap-4 transition-[height] duration-300 ${
          scrolled ? 'h-[76px]' : 'h-[92px]'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => onAnchorClick(e, 'top')}
          aria-label="Edutopia Kolkata Home"
          className="rounded-xl focus-visible:outline-emerald"
        >
          <Logo />
        </a>

        {/* Desktop Navigation — hover / focus dropdowns */}
        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1.5 rounded-full border-2 border-warm-grey bg-ivory/80 p-2 shadow-sm">
            {NAV.map((item) => {
              const ids = itemIds(item)
              const on = active ? ids.includes(active) : false
              const isOpen = menu === item.label
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu((m) => (m === item.label ? null : m))}
                >
                  <a
                    href={`#${item.anchor}`}
                    onClick={(e) => {
                      setMenu(null)
                      onAnchorClick(e, item.anchor)
                    }}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-current={on ? 'true' : undefined}
                    onFocus={() => setMenu(item.label)}
                    className={`relative z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 text-[1.05rem] font-semibold transition-colors ${
                      on ? 'text-white' : 'text-slate hover:text-charcoal'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </a>
                  {on ? (
                    <m.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-full bg-emerald shadow-xs"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  ) : null}

                  <AnimatePresence>
                    {isOpen ? (
                      <m.div
                        role="menu"
                        aria-label={item.label}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="absolute left-1/2 top-full z-20 w-64 -translate-x-1/2 pt-3"
                      >
                        <div className="relative rounded-2xl border border-warm-grey bg-white/95 p-2 shadow-[0_24px_60px_-24px_rgb(109_40_169/0.35)] backdrop-blur-xl">
                        <span
                          aria-hidden="true"
                          className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-warm-grey bg-white/95"
                        />
                        <ul className="relative flex flex-col gap-0.5">
                          {item.groups.map((g) => (
                            <li key={g.id}>
                              <a
                                href={`#${g.id}`}
                                role="menuitem"
                                onClick={(e) => {
                                  setMenu(null)
                                  onAnchorClick(e, g.id)
                                }}
                                className={`flex items-center justify-between rounded-xl px-3 py-2 text-[0.92rem] font-semibold transition-colors ${
                                  active === g.id ? 'bg-mint text-emerald' : 'text-charcoal hover:bg-ivory hover:text-emerald'
                                }`}
                              >
                                {g.label}
                                {g.children ? (
                                  <span className="text-xs font-medium text-slate">{g.children.length}</span>
                                ) : (
                                  <ArrowUpRight size={15} aria-hidden="true" className="text-slate" />
                                )}
                              </a>
                              {g.children ? (
                                <ul className="ml-3 mt-0.5 flex flex-col gap-0.5 border-l border-warm-grey pl-3">
                                  {g.children.map((c) => (
                                    <li key={c.id}>
                                      <a
                                        href={`#${c.id}`}
                                        role="menuitem"
                                        onClick={(e) => {
                                          setMenu(null)
                                          onAnchorClick(e, c.id)
                                        }}
                                        className={`block rounded-lg px-3 py-1.5 text-[0.88rem] transition-colors ${
                                          active === c.id
                                            ? 'font-semibold text-emerald'
                                            : 'text-slate hover:text-emerald'
                                        }`}
                                      >
                                        {c.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                        </div>
                      </m.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2.5">
          <Magnetic className="hidden sm:inline-flex">
            <a
              href="#contact"
              onClick={(e) => onAnchorClick(e, 'contact')}
              className="btn btn-tangerine btn-sm font-semibold shadow-sm"
            >
              Free Counselling
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Magnetic>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm-grey bg-white text-charcoal shadow-xs transition-colors hover:border-emerald hover:text-emerald xl:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Reading Progress Indicator */}
      <m.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-1px] h-[2.5px] origin-left bg-gradient-to-r from-emerald via-lime to-tangerine"
        style={{ scaleX: scrollYProgress, opacity: scrolled ? 1 : 0 }}
      />

      {/* Mobile Drawer — nested accordion */}
      <AnimatePresence>
        {open ? (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile site menu"
            className="border-b border-warm-grey bg-white/95 px-6 pb-6 pt-2 shadow-lg backdrop-blur-xl xl:hidden"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <ul className="flex flex-col divide-y divide-warm-grey/60">
              {NAV.map((item) => {
                const expanded = mobileOpen === item.label
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileOpen((m) => (m === item.label ? null : item.label))}
                      className="flex w-full items-center justify-between py-3.5 text-left font-display text-[1.05rem] font-semibold text-charcoal transition-colors hover:text-emerald"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${expanded ? 'rotate-180 text-emerald' : 'text-slate'}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <m.ul
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="overflow-hidden pb-2 pl-1"
                        >
                          {item.groups.map((g) => (
                            <li key={g.id}>
                              <a
                                href={`#${g.id}`}
                                onClick={(e) => onAnchorClick(e, g.id, closeAll)}
                                className="block py-2 font-display text-[0.98rem] font-semibold text-charcoal transition-colors hover:text-emerald"
                              >
                                {g.label}
                              </a>
                              {g.children ? (
                                <ul className="ml-3 border-l border-warm-grey pl-3">
                                  {g.children.map((c) => (
                                    <li key={c.id}>
                                      <a
                                        href={`#${c.id}`}
                                        onClick={(e) => onAnchorClick(e, c.id, closeAll)}
                                        className="block py-1.5 text-[0.92rem] text-slate transition-colors hover:text-emerald"
                                      >
                                        {c.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </li>
                          ))}
                        </m.ul>
                      ) : null}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
            <div className="mt-5 pt-3">
              <a
                href="#contact"
                onClick={(e) => onAnchorClick(e, 'contact', closeAll)}
                className="btn btn-tangerine w-full justify-center"
              >
                Book Free Counselling
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
