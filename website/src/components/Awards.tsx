import { useState } from 'react'
import { Trophy, Landmark, Sparkles, Building2, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import AwardModal from './AwardModal'

const HACK2SKILL_URL =
  'https://hack2skill.com/event/codeforcommunities?utm_source=hack2skill&utm_medium=homepage&sectionid=6a324af2c56c84eb93f7e417'

const AWARDS = [
  {
    icon: Trophy,
    badge: 'Top 2 Winner',
    title: "Google Cloud's Build with AI: Code for Communities",
    description:
      'Recognized as a top 2 finalist for applying Google Cloud AI to solve real public healthcare operations challenges — bed shortages, stockouts, and fragmented facility data — in collaboration with the Central Government of India.',
    iconGradient: 'from-primary-500 to-teal-600',
    badgeColor: 'bg-primary-50 text-primary-700 dark:bg-primary-950/80 dark:text-primary-300 border border-primary-200 dark:border-primary-800/80',
    borderColor: 'border-slate-200 hover:border-primary-300 dark:border-slate-800 dark:hover:border-primary-700',
    bgGradient: 'from-white via-slate-50/50 to-white dark:from-slate-900 dark:to-slate-900',
    glowColor: 'bg-primary-500/10 dark:bg-primary-400/10',
    accentLine: 'from-primary-500 to-teal-400',
    actionText: 'View Winner Certificate',
    link: HACK2SKILL_URL,
    linkText: 'View Event Page',
  },
  {
    icon: Landmark,
    badge: 'Government Recognition',
    title: 'Central Government Recognition',
    description:
      "Medsyn AI's approach to unifying public healthcare administration was recognized in the top 2 by the Central Government of India — through a hackathon conducted in collaboration with Google Cloud — for its potential impact on citizen health services.",
    iconGradient: 'from-teal-500 to-emerald-600',
    badgeColor: 'bg-teal-50 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 border border-teal-200 dark:border-teal-800/80',
    borderColor: 'border-slate-200 hover:border-teal-300 dark:border-slate-800 dark:hover:border-teal-700',
    bgGradient: 'from-white via-slate-50/50 to-white dark:from-slate-900 dark:to-slate-900',
    glowColor: 'bg-teal-500/10 dark:bg-teal-400/10',
    accentLine: 'from-teal-500 to-emerald-400',
    actionText: 'View Recognition Details',
    link: HACK2SKILL_URL,
    linkText: 'View Event Page',
  },
  {
    icon: Building2,
    badge: 'Incubated Facility',
    title: 'Ratan Tata Innovation Hub',
    description:
      'Proudly incubated at the Ratan Tata Innovation Hub, advancing technology-driven healthcare solutions to modernize and synchronize public health administration across Primary Health Centres and District Hospitals.',
    iconGradient: 'from-primary-600 to-cyan-600',
    badgeColor: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/80 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/80',
    borderColor: 'border-slate-200 hover:border-cyan-300 dark:border-slate-800 dark:hover:border-cyan-700',
    bgGradient: 'from-white via-slate-50/50 to-white dark:from-slate-900 dark:to-slate-900',
    glowColor: 'bg-cyan-500/10 dark:bg-cyan-400/10',
    accentLine: 'from-primary-600 to-cyan-400',
    actionText: 'Inspect Hub Incubation',
    link: 'https://rtih.co.in',
    linkText: 'Visit Ratan Tata Innovation Hub',
  },
]

export default function Awards() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selectedAward = selectedIndex !== null ? AWARDS[selectedIndex] : null

  return (
    <section
      id="recognition"
      className="relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950 text-slate-900 dark:text-white"
    >
      {/* Glow Backdrop Orbs */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 0%, rgba(20,184,166,0.1) 0%, rgba(20,184,166,0) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:border-primary-800/80 dark:bg-primary-900/40 dark:text-primary-300">
            <Sparkles size={13} className="text-primary-500 dark:text-primary-400 animate-pulse" />
            Recognition &amp; Incubation
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Backed by <span className="bg-gradient-to-r from-primary-600 to-teal-500 bg-clip-text text-transparent dark:from-primary-400 dark:to-teal-300">Leading Innovation Ecosystems</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Medsyn AI's approach to public healthcare hasn't just been our own claim — it's been
            independently validated and supported by premier institutions.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map((award, i) => (
            <Reveal key={award.title} delay={i * 120}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedIndex(i)
                  }
                }}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border ${award.borderColor} bg-gradient-to-b ${award.bgGradient} p-8 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary-500/10 dark:bg-slate-900`}
              >
                {/* Background Icon Watermark */}
                <award.icon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-slate-900/[0.03] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 dark:text-white/[0.04]"
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full ${award.glowColor} blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div>
                  <div className="relative flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${award.iconGradient} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}>
                      <award.icon size={26} strokeWidth={2} />
                    </div>
                    <span className={`rounded-full ${award.badgeColor} px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider shadow-xs`}>
                      {award.badge}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-bold leading-snug text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {award.title}
                  </h3>

                  <div className={`relative mt-3 h-0.5 w-12 bg-gradient-to-r ${award.accentLine} rounded-full`} />

                  <p className="relative mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {award.description}
                  </p>
                </div>

                <div className="relative mt-8 flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform">
                  <span>{award.actionText}</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AwardModal
        award={selectedAward}
        onClose={() => setSelectedIndex(null)}
        link={HACK2SKILL_URL}
      />
    </section>
  )
}

