import { useState } from 'react'
import { Trophy, Landmark, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import AwardModal from './AwardModal'

const HACK2SKILL_URL =
  'https://hack2skill.com/event/codeforcommunities?utm_source=hack2skill&utm_medium=homepage&sectionid=6a324af2c56c84eb93f7e417'

const AWARDS = [
  {
    icon: Trophy,
    badge: 'Top 2',
    title: "Google Cloud's Build with AI: Code for Communities",
    description:
      'Recognized as a top 2 finalist for applying Google Cloud Vertex AI to solve real public healthcare operations challenges — bed shortages, stockouts, and fragmented facility data — in collaboration with the Central Government of India.',
  },
  {
    icon: Landmark,
    badge: 'Top 2',
    title: 'Central Government Recognition',
    description:
      "Medsyn AI's approach to unifying public healthcare administration was recognized in the top 2 by the Central Government of India — through a hackathon conducted in collaboration with Google Cloud — for its potential impact on citizen health services.",
  },
]

export default function Awards() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selectedAward = selectedIndex !== null ? AWARDS[selectedIndex] : null

  return (
    <section
      id="recognition"
      className="relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 50% 0%, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
            <Sparkles size={12} />
            Recognition
          </span>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Validated outside our own team, twice over.
          </p>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Medsyn AI's approach to public healthcare hasn't just been our own claim — it's been
            independently recognized.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:flex">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200 bg-white text-amber-500 shadow-md dark:border-amber-800 dark:bg-slate-900 dark:text-amber-400">
              <Sparkles size={18} />
            </div>
          </div>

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
                className="group relative h-full cursor-pointer overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/80 to-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10 dark:border-amber-900/40 dark:from-amber-950/20 dark:to-slate-900 dark:hover:border-amber-700"
              >
                <award.icon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 text-amber-900/[0.05] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 dark:text-amber-300/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-400/10 blur-2xl transition-opacity duration-300 group-hover:opacity-80 dark:bg-amber-500/10"
                />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30 ring-4 ring-white/70 dark:ring-slate-900/70">
                    <award.icon size={28} strokeWidth={2} />
                  </div>
                  <span className="rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                    {award.badge}
                  </span>
                </div>

                <h3 className="relative mt-6 text-xl font-bold leading-snug text-slate-900 dark:text-white">
                  {award.title}
                </h3>
                <div className="relative mt-3 h-px w-12 bg-gradient-to-r from-amber-400 to-transparent" />
                <p className="relative mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {award.description}
                </p>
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
