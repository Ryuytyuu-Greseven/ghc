import { useState } from 'react'
import {
  TrendingUp,
  BedDouble,
  PackageSearch,
  Users,
  Send,
  XCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import Reveal from './Reveal'

interface ImpactCard {
  id: string
  icon: typeof BedDouble
  title: string
  metric: string
  metricLabel: string
  before: string
  after: string
}

const IMPACT_CARDS: ImpactCard[] = [
  {
    id: 'beds',
    icon: BedDouble,
    title: 'Bed Capacity & Patient Allocations',
    metric: '100%',
    metricLabel: 'Real-time visibility',
    before:
      'Patients turned away or delayed at emergency wards because staff relied on manual phone calls to confirm bed availability.',
    after:
      'Live bed tracking decrements capacity instantly on admission and releases beds on discharge across ICU and general wards.',
  },
  {
    id: 'inventory',
    icon: PackageSearch,
    title: 'Medicine Inventory & Expiry Prevention',
    metric: '45%',
    metricLabel: 'Reduction in stock waste',
    before:
      'Rural Primary Health Centres experienced sudden medicine stockouts while surplus supplies expired unused at nearby facilities.',
    after:
      'AI inventory analytics constantly monitor thresholds, sending early alerts and proposing branch-to-branch redistributions.',
  },
  {
    id: 'staff',
    icon: Users,
    title: 'Staff Duty & Attendance Security',
    metric: '0',
    metricLabel: 'Backdated attendance entries',
    before:
      'Paper registers led to unverified duty logs, proxy sign-ins, and difficulty knowing who was on duty during night shifts.',
    after:
      'Digital Check-In Gateway enforces one-per-day fraud-resistant check-ins with clear, tamper-proof shift visibility.',
  },
  {
    id: 'requisitions',
    icon: Send,
    title: 'Supply Chain Requisitions & Approvals',
    metric: 'Instant',
    metricLabel: 'Automated dispatch tracking',
    before:
      'Restocking orders required paper forms, physical signatures, and weeks of delay between rural clinics and central warehouses.',
    after:
      'Low stock thresholds automatically trigger digital requisition requests with instant SMS/email alerts to district managers.',
  },
]

export default function NetworkImpact() {
  const [activeId, setActiveId] = useState<string>(IMPACT_CARDS[0].id)
  const activeCard = IMPACT_CARDS.find((c) => c.id === activeId) || IMPACT_CARDS[0]

  return (
    <section id="impact" className="relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(20,184,166,0.1) 0%, rgba(20,184,166,0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
            <TrendingUp size={14} />
            Measurable Impact
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Operational transformation from day one.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Medsyn AI modernizes public healthcare operations by eliminating manual paper bottlenecks
            and replacing guesswork with live operational intelligence.
          </p>
        </Reveal>

        {/* Impact Highlights Grid */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_CARDS.map((card, i) => {
            const isSelected = card.id === activeId
            return (
              <Reveal key={card.id} delay={i * 80}>
                <button
                  type="button"
                  onClick={() => setActiveId(card.id)}
                  className={`w-full h-full text-left rounded-2xl border p-5 transition-all duration-300 ${
                    isSelected
                      ? 'border-primary-500 bg-white shadow-xl shadow-primary-500/10 ring-2 ring-primary-500/20 dark:border-primary-500 dark:bg-slate-900'
                      : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                        isSelected
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      <card.icon size={20} />
                    </div>
                    <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                      {card.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {card.metricLabel}
                  </p>
                </button>
              </Reveal>
            )
          })}
        </div>

        {/* Detailed Before vs After Comparison Card */}
        <Reveal delay={150} className="mx-auto mt-8 max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 bg-slate-50/80 px-8 py-5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <activeCard.icon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {activeCard.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Key Performance Outcome: <span className="font-semibold text-primary-600 dark:text-primary-400">{activeCard.metricLabel} ({activeCard.metric})</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid divide-y divide-slate-200 dark:divide-slate-800 md:grid-cols-2 md:divide-x md:divide-y-0">
              {/* Before Column */}
              <div className="p-8 bg-rose-50/30 dark:bg-rose-950/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  <XCircle size={16} />
                  Traditional Operations
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeCard.before}
                </p>
              </div>

              {/* After Column */}
              <div className="p-8 bg-emerald-50/30 dark:bg-emerald-950/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={16} />
                  With Medsyn AI
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeCard.after}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/50 px-8 py-4 dark:border-slate-800 dark:bg-slate-800/30 text-xs text-slate-500 dark:text-slate-400">
              <span>Select another card above to compare operational outcomes.</span>
              <a
                href="#demo"
                className="inline-flex items-center gap-1 font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                Schedule a Walkthrough
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
