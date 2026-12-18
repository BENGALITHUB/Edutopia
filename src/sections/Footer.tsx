import { MapPin, Phone, Mail, HelpCircle, ArrowUpRight } from 'lucide-react'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { LEGAL } from '../data/content'
import type { LegalId } from '../data/content'
import { SITE } from '../data/site'
import { useSite } from '../lib/SiteContext'
import { onAnchorClick } from '../lib/scroll'

const YEAR = 2026

/* ── Link model: in-page anchor, legal modal, or external href ── */
type FooterLink =
  | { label: string; id: string; kind?: 'anchor' }
  | { label: string; legal: LegalId; kind: 'legal' }
  | { label: string; href: string; kind: 'external' }

type Column = { title: string; links: FooterLink[] }

/* Primary navigation columns (Preply-style link farm, Edutopia content) */
const PRIMARY: Column[] = [
  {
    title: 'About Us',
    links: [
      { label: 'Who We Are', id: 'about' },
      { label: 'Why Edutopia', id: 'why' },
      { label: 'How It Works', id: 'why' },
      { label: 'Our Mentors', id: 'mentors' },
      { label: 'Student Certification', id: 'certification' },
      { label: 'Contact Us', id: 'contact' },
    ],
  },
  {
    title: 'For Students',
    links: [
      { label: 'All Courses', id: 'courses' },
      { label: 'Course Fees', id: 'fees' },
      { label: 'Admission Enquiry', id: 'contact' },
      { label: 'Curriculum', id: 'courses' },
      { label: 'FAQs', id: 'faq' },
      { label: 'Internship Policy', legal: 'internship', kind: 'legal' },
    ],
  },
  {
    title: 'Opportunities',
    links: [
      { label: 'Internships', id: 'internships' },
      { label: 'Placements', id: 'placements' },
      { label: 'Career Counselling', id: 'contact' },
      { label: 'Certificate Verification', id: 'certification' },
      { label: 'Internship Terms', legal: 'internship', kind: 'legal' },
    ],
  },
  {
    title: 'Our Courses',
    links: [
      { label: 'AI & Machine Learning', id: 'courses' },
      { label: 'Full Stack Web Development', id: 'courses' },
      { label: 'Digital Marketing & SEO', id: 'courses' },
      { label: 'UI/UX & Graphic Design', id: 'courses' },
      { label: 'Data Analytics', id: 'courses' },
    ],
  },
]

/* SEO keyword grid — long-tail, locally targeted, crawlable */
const SEO_GRID: Column[] = [
  {
    title: 'Learn in Kolkata',
    links: [
      { label: 'Learn AI in Kolkata', id: 'courses' },
      { label: 'Learn Web Development in Kolkata', id: 'courses' },
      { label: 'Learn Digital Marketing in Kolkata', id: 'courses' },
      { label: 'Learn UI/UX Design in Kolkata', id: 'courses' },
      { label: 'Learn Data Analytics in Kolkata', id: 'courses' },
    ],
  },
  {
    title: 'Offline Training',
    links: [
      { label: 'Offline AI Course', id: 'courses' },
      { label: 'Offline Coding Bootcamp', id: 'courses' },
      { label: 'SEO Training Course', id: 'courses' },
      { label: 'Graphic Design Course', id: 'courses' },
      { label: 'Data Analytics Training', id: 'courses' },
    ],
  },
  {
    title: 'Career & Internships',
    links: [
      { label: 'Internship-Oriented Training', id: 'internships' },
      { label: 'Placement Assistance', id: 'placements' },
      { label: 'Project-Based Learning', id: 'why' },
      { label: 'Career Counselling', id: 'contact' },
      { label: 'Practical Skill Development', id: 'why' },
    ],
  },
]

/* Nearby service areas (local SEO) */
const AREAS = ['Jadavpur', 'Garia', 'Tollygunge', 'Ballygunge', 'Dhakuria', 'Santoshpur', 'Golpark', 'Gariahat']

const LEGAL_ITEMS: { id: LegalId; label: string }[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'refund', label: 'Refund Policy' },
  { id: 'internship', label: 'Internship Terms' },
  { id: 'accessibility', label: 'Accessibility' },
]

/* SiteNavigationElement schema for search + AI answer engines. */
const NAV_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Edutopia Kolkata — Site Navigation',
  itemListElement: [
    ['About', 'about'],
    ['Why Us', 'why'],
    ['Courses', 'courses'],
    ['Certification', 'certification'],
    ['Course Fees', 'fees'],
    ['Mentors', 'mentors'],
    ['Internships', 'internships'],
    ['Placements', 'placements'],
    ['FAQs', 'faq'],
    ['Contact', 'contact'],
  ].map(([name, id], i) => ({
    '@type': 'SiteNavigationElement',
    position: i + 1,
    name,
    url: `https://www.edutopiakolkata.com/#${id}`,
  })),
}

/* Custom crisp social SVGs */
function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}
function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function YoutubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" />
    </svg>
  )
}
function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const LINK_CLASS =
  'text-[0.98rem] text-slate underline decoration-warm-grey decoration-1 underline-offset-[3px] transition-colors hover:text-emerald hover:decoration-emerald'

/** Renders one footer link as anchor / legal button / external link. */
function FooterLinkItem({ link, onLegal }: { link: FooterLink; onLegal: (id: LegalId) => void }) {
  if (link.kind === 'legal') {
    return (
      <button type="button" onClick={() => onLegal(link.legal)} className={`${LINK_CLASS} cursor-pointer text-left`}>
        {link.label}
      </button>
    )
  }
  if (link.kind === 'external') {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {link.label}
      </a>
    )
  }
  return (
    <a href={`#${link.id}`} onClick={(e) => onAnchorClick(e, link.id)} className={LINK_CLASS}>
      {link.label}
    </a>
  )
}

function Column({ col, onLegal }: { col: Column; onLegal: (id: LegalId) => void }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
        {col.title}
      </h4>
      <ul className="space-y-2.5">
        {col.links.map((link) => (
          <li key={link.label}>
            <FooterLinkItem link={link} onLegal={onLegal} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { openLegal } = useSite()

  const socials = [
    { name: 'Instagram', icon: InstagramIcon, url: SITE.socials.Instagram || 'https://instagram.com' },
    { name: 'LinkedIn', icon: LinkedinIcon, url: SITE.socials.LinkedIn || 'https://linkedin.com' },
    { name: 'YouTube', icon: YoutubeIcon, url: SITE.socials.YouTube || 'https://youtube.com' },
    { name: 'Facebook', icon: FacebookIcon, url: SITE.socials.Facebook || 'https://facebook.com' },
  ]

  return (
    <footer className="relative bg-[#F7F4EE] px-3 py-6 sm:px-5 sm:py-10 lg:px-6">
      <div className="mx-auto max-w-[1720px]">
        <div className="relative overflow-hidden rounded-[32px] border border-warm-grey bg-[#FAF8F5] p-6 shadow-[0_8px_40px_-12px_rgba(109,40,169,0.18)] sm:p-10 xl:p-14">
          {/* Vibrant top accent bar */}
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-emerald via-lime-bright to-tangerine" />

          {/* Brand row */}
          <div className="flex flex-col gap-6 border-b border-warm-grey pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <a
                href="#top"
                onClick={(e) => onAnchorClick(e, 'top')}
                aria-label="Edutopia Kolkata"
                className="inline-flex"
              >
                <Logo size="lg" />
              </a>
              <h3 className="mt-5 font-serif text-[1.8rem] font-bold leading-none tracking-tight text-gradient sm:text-[2.05rem]">
                Learn. Create. Grow.
              </h3>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-slate">
                Kolkata’s offline centre for practical, career-focused training — hands-on courses, mentorship,
                certification and internships.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald/20 bg-mint px-4 py-2 text-sm font-semibold text-emerald">
                <MapPin size={14} className="shrink-0" />
                <span>Offline Practical Centre · Kolkata</span>
              </div>
              <a href="#contact" onClick={(e) => onAnchorClick(e, 'contact')} className="btn btn-tangerine font-semibold">
                Book Free Counselling
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Primary link columns */}
          <div className="grid grid-cols-2 gap-8 border-b border-warm-grey py-10 md:grid-cols-4">
            {PRIMARY.map((col) => (
              <Column key={col.title} col={col} onLegal={openLegal} />
            ))}
          </div>

          {/* Support · Contacts · Social · Hours */}
          <div className="grid grid-cols-2 gap-8 border-b border-warm-grey py-10 md:grid-cols-4">
            <div>
              <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
                Support
              </h4>
              <a href="#contact" onClick={(e) => onAnchorClick(e, 'contact')} className={`inline-flex items-center gap-2 ${LINK_CLASS}`}>
                <HelpCircle size={16} className="shrink-0 no-underline" />
                Need any help?
              </a>
            </div>

            <div>
              <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
                Contacts
              </h4>
              <p className="text-[0.95rem] leading-relaxed text-slate">🇮🇳 India</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-[0.95rem] leading-relaxed text-slate transition-colors hover:text-emerald"
              >
                44, Shyama Pally, Bapuji Nagar, Jadavpur, Kolkata, West Bengal 700032
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 text-[0.98rem] font-bold text-charcoal transition-colors hover:text-emerald"
              >
                <Phone size={15} className="shrink-0 text-emerald" />
                {SITE.phone}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-2 flex items-center gap-2 text-[0.98rem] font-bold text-charcoal transition-colors hover:text-emerald"
              >
                <Mail size={15} className="shrink-0 text-emerald" />
                {SITE.email}
              </a>
            </div>

            <div>
              <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
                Follow Us
              </h4>
              <ul className="space-y-2.5">
                {socials.map((s) => {
                  const Icon = s.icon
                  return (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Edutopia on ${s.name}`}
                        className="group inline-flex items-center gap-2.5 text-[0.98rem] text-slate transition-colors hover:text-emerald"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint text-charcoal transition-colors group-hover:bg-emerald group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        {s.name}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
                Centre Hours
              </h4>
              <p className="text-[0.95rem] leading-relaxed text-slate">{SITE.hours}</p>
              <a
                href={SITE.googleFormsRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[0.98rem] font-semibold text-emerald hover:text-forest"
              >
                Register Now
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── SEO keyword grid (crawlable, answer-engine friendly) ── */}
          <section aria-labelledby="footer-seo-heading" className="border-b border-warm-grey py-10">
            <h4 id="footer-seo-heading" className="mb-6 font-display text-[1.15rem] font-extrabold text-charcoal sm:text-[1.3rem]">
              Offline Skill Training &amp; Internship Centre in <span className="text-gradient">Kolkata</span>
            </h4>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {SEO_GRID.map((col) => (
                <Column key={col.title} col={col} onLegal={openLegal} />
              ))}
              <div>
                <h4 className="mb-4 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
                  Areas We Serve
                </h4>
                <p className="text-[0.95rem] leading-relaxed text-slate">
                  {AREAS.join(' · ')} and the wider Kolkata &amp; South 24 Parganas region.
                </p>
              </div>
            </div>
          </section>

          {/* Find us map */}
          <section className="py-10" aria-labelledby="footer-map-heading">
            <h4 id="footer-map-heading" className="mb-3 font-display text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-emerald">
              Find Us
            </h4>
            <iframe
              title="Map to Edutopia Kolkata, Jadavpur"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`}
              className="h-56 w-full rounded-2xl border border-warm-grey sm:h-64"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </section>

          {/* Bottom bar */}
          <div className="flex flex-col gap-4 border-t border-warm-grey pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-slate">© {YEAR} Edutopia Kolkata. All rights reserved.</p>
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {LEGAL_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLegal(item.id)}
                  className="text-sm text-slate transition-colors hover:text-emerald"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* SEO / AIO structured navigation data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(NAV_SCHEMA) }} />

      {/* Accessible Legal Dialogs Modal */}
      <LegalDialogs />
    </footer>
  )
}

/** Legal documents shown in an accessible dialog (retaining complete original text and draft warnings). */
export function LegalDialogs() {
  const { legal, closeLegal } = useSite()
  const doc = LEGAL.find((d) => d.id === legal)

  return (
    <Modal open={!!doc} onClose={closeLegal} title={doc?.title ?? ''}>
      {doc ? (
        <div className="mt-4 text-[0.98rem] text-slate leading-relaxed">
          {doc.draft ? (
            <div className="rounded-xl border border-dashed border-tangerine/80 bg-tangerine/10 px-4 py-3 text-[0.9rem] font-medium text-charcoal">
              <strong className="font-bold">⚠️ Draft Policy Notice: </strong>
              {doc.draft}
            </div>
          ) : null}

          {doc.intro ? <p className="mt-4 font-medium text-charcoal">{doc.intro}</p> : null}

          {doc.sections.map((s, i) => (
            <div key={i} className="mt-6 border-t border-warm-grey/60 pt-4 first:border-0 first:pt-0">
              {s.heading ? (
                <h3 className="font-display text-[1.15rem] font-bold tracking-normal text-charcoal">
                  {s.heading}
                </h3>
              ) : null}
              {s.text ? <p className="mt-2 text-slate leading-relaxed">{s.text}</p> : null}
              {s.list ? (
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-slate">
                  {s.list.map((li) => (
                    <li key={li} className="leading-relaxed">
                      {li}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          {doc.outro ? <p className="mt-6 font-medium text-charcoal">{doc.outro}</p> : null}

          <div className="mt-8 border-t border-warm-grey pt-5 flex justify-end">
            <button type="button" onClick={closeLegal} className="btn btn-emerald font-semibold">
              Close document
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
