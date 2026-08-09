import { useState, useEffect } from 'react'
import {
  ArrowRight,
  Trophy,
  BedDouble,
  PackageSearch,
  Mic,
  Activity,
  CheckCircle2,
  Building2,
  Landmark,
  Sparkles,
} from 'lucide-react'

const STATS = [
  { value: '10+', label: 'Unified operational modules' },
  { value: '7+', label: 'Regional languages (voice AI)' },
  { value: '100%', label: 'Hands-free accessibility' },
  { value: '24/7', label: 'Real-time bed & inventory sync' },
]

const TOP_BADGES = [
  {
    id: 'google',
    icon: Trophy,
    highlight: 'Top 2 Winner',
    label: "Google Cloud's Build with AI, in partnership with Central Government of India",
    gradient: 'from-amber-400 to-orange-500',
    border: 'border-amber-300/60 dark:border-amber-700/50',
    bg: 'from-amber-50 via-orange-50 to-amber-50 dark:from-amber-900/30 dark:via-orange-950/30 dark:to-amber-900/30',
    textColor: 'text-amber-900 dark:text-amber-200',
    dotColor: 'text-amber-400 dark:text-amber-600',
  },
  {
    id: 'tatainnovation',
    icon: Building2,
    highlight: 'Incubated',
    label: 'Proudly Incubated at Ratan Tata Innovation Hub',
    gradient: 'from-teal-500 to-emerald-600',
    border: 'border-teal-300/60 dark:border-teal-700/50',
    bg: 'from-teal-50 via-emerald-50 to-teal-50 dark:from-teal-900/30 dark:via-emerald-950/30 dark:to-teal-900/30',
    textColor: 'text-teal-900 dark:text-teal-200',
    dotColor: 'text-teal-400 dark:text-teal-600',
  },
  {
    id: 'gov',
    icon: Landmark,
    highlight: 'Central Gov Recognition',
    label: 'Recognized by Central Government of India for Public Healthcare Transformation',
    gradient: 'from-cyan-500 to-blue-600',
    border: 'border-cyan-300/60 dark:border-cyan-700/50',
    bg: 'from-cyan-50 via-blue-50 to-cyan-50 dark:from-cyan-900/30 dark:via-blue-950/30 dark:to-cyan-900/30',
    textColor: 'text-cyan-900 dark:text-cyan-200',
    dotColor: 'text-cyan-400 dark:text-cyan-600',
  },
]

interface HeroProps {
  onJoinWaitlist?: () => void
}

export default function Hero({ onJoinWaitlist }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'beds' | 'inventory' | 'voice'>('beds')
  const [badgeIndex, setBadgeIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setBadgeIndex((prev) => (prev + 1) % TOP_BADGES.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [isPaused])

  const activeBadge = TOP_BADGES[badgeIndex]

  return (
    <section id="top" className="relative overflow-hidden bg-white dark:bg-slate-900 pb-20 pt-16 lg:pb-28 lg:pt-24">
      {/* Background Glow Mesh */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(148 163 184 / 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.15) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(20,184,166,0.15) 0%, rgba(20,184,166,0) 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        {/* Sliding Auto-Rotating Top Highlight Badge */}
        <div
          className="animate-fade-up flex flex-col items-center justify-center gap-2 [animation-fill-mode:both]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <a
            key={activeBadge.id}
            href="#recognition"
            className={`relative flex w-fit max-w-[90vw] animate-glow-pulse items-center gap-2.5 overflow-hidden rounded-full border ${activeBadge.border} bg-gradient-to-r ${activeBadge.bg} py-1.5 pl-1.5 pr-4 transition-all duration-500 hover:scale-[1.03] shadow-sm`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${activeBadge.gradient} text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]`}
            >
              <activeBadge.icon size={12} strokeWidth={2.25} />
            </span>
            <span className={`text-xs font-semibold ${activeBadge.textColor}`}>
              <span className="font-extrabold">{activeBadge.highlight}</span>
              <span className={`mx-1.5 ${activeBadge.dotColor}`}>•</span>
              {activeBadge.label}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/25"
            />
          </a>

          {/* Badge Indicators */}
          <div className="flex items-center gap-1.5">
            {TOP_BADGES.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBadgeIndex(idx)}
                aria-label={`Show ${b.highlight}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === badgeIndex
                    ? 'w-5 bg-primary-600 dark:bg-primary-400'
                    : 'w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Hero Main Headline */}
        <h1 className="mx-auto mt-6 max-w-4xl animate-fade-up text-4xl font-extrabold tracking-tight text-slate-900 [animation-delay:100ms] [animation-fill-mode:both] dark:text-white sm:text-5xl lg:text-6xl">
          Run your entire public hospital network from one <span className="text-gradient">AI-powered platform</span>.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-slate-600 [animation-delay:200ms] [animation-fill-mode:both] dark:text-slate-300">
          Medsyn AI unifies patient admissions, real-time bed allocations, staff attendance, and medicine
          supply chains across Primary Health Centres (PHCs), CHCs, and District Hospitals.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-wrap animate-fade-up items-center justify-center gap-3.5 [animation-delay:300ms] [animation-fill-mode:both]">
          <button
            type="button"
            onClick={onJoinWaitlist}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-teal-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-primary-700 hover:to-teal-700 hover:shadow-xl hover:shadow-primary-600/30"
          >
            <Sparkles size={18} className="text-amber-300 animate-pulse" />
            Join Early Access Waitlist
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-primary-600 dark:hover:bg-slate-800"
          >
            Explore Platform Features
          </a>
        </div>

        {/* Live Interactive Preview Teaser Card */}
        <div className="mx-auto mt-14 max-w-4xl animate-fade-up [animation-delay:350ms] [animation-fill-mode:both]">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/80 dark:shadow-slate-950/60">
            {/* Header bar of interactive widget */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 bg-slate-50/80 px-6 py-3.5 dark:border-slate-800/70 dark:bg-slate-800/50">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500" />
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  GHC Central Operations Dashboard — Live Stream
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Activity size={13} className="animate-pulse" />
                <span>3 PHC & 2 CHC Facilities Synced</span>
              </div>
            </div>

            {/* Interactive Tab Controls */}
            <div className="flex border-b border-slate-200/70 dark:border-slate-800/70">
              <button
                type="button"
                onClick={() => setActiveTab('beds')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'beds'
                    ? 'border-b-2 border-primary-600 bg-primary-50/50 text-primary-700 dark:bg-primary-950/30 dark:text-primary-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <BedDouble size={16} />
                Live Bed Allocation
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'inventory'
                    ? 'border-b-2 border-primary-600 bg-primary-50/50 text-primary-700 dark:bg-primary-950/30 dark:text-primary-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <PackageSearch size={16} />
                AI Stock Redistribution
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('voice')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'voice'
                    ? 'border-b-2 border-primary-600 bg-primary-50/50 text-primary-700 dark:bg-primary-950/30 dark:text-primary-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Mic size={16} />
                Voice AI Stream
              </button>
            </div>

            {/* Widget Content Body */}
            <div className="p-6 text-left">
              {activeTab === 'beds' && (
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">ICU Capacity (King George Hospital)</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">37 / 40</span>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">92.5% Occupied</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: '92.5%' }} />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">General Ward (PHC Kommadi)</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">18 / 30</span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">60% Occupied</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: '60%' }} />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pediatric Unit (CHC Rampur)</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">8 / 25</span>
                      <span className="text-xs font-bold text-teal-600 dark:text-teal-400">32% Occupied</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div className="h-full bg-teal-500" style={{ width: '32%' }} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'inventory' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:border-amber-800/60 dark:text-amber-200">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                      <span className="font-bold">Low Stock Alert:</span>
                      <span>Paracetamol 500mg at PHC Kommadi (320 units remaining &lt; threshold 500)</span>
                    </div>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">AI Suggested Transfer</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5 text-xs text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
                      <span className="font-bold">Autonomous Requisition Dispatched:</span>
                      <span>300 units approved from CHC Rampur surplus (Expiry in 180 days)</span>
                    </div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">Transit Status: Dispatched</span>
                  </div>
                </div>
              )}

              {activeTab === 'voice' && (
                <div className="flex items-center gap-4 rounded-xl bg-slate-50/80 border border-slate-200 p-4 dark:bg-slate-800/40 dark:border-slate-800">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white shadow-md">
                    <Mic size={18} className="animate-pulse" />
                  </div>
                  <div className="flex-1 text-xs">
                    <p className="font-bold text-slate-800 dark:text-slate-200">Telugu Voice Requisition (Phone Call Gateway)</p>
                    <p className="text-slate-600 dark:text-slate-400 italic">"కొమ్మాది ఆరోగ్య కేంద్రంలో పారాసిటమాల్ స్టాక్ తనిఖీ చేయండి..."</p>
                  </div>
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-[11px] font-bold text-primary-800 dark:bg-primary-950 dark:text-primary-300">
                    Converted &amp; Transacted
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-fade-up rounded-2xl border border-slate-100 bg-white/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/40 [animation-fill-mode:both]"
              style={{ animationDelay: `${400 + i * 80}ms` }}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-extrabold text-primary-600 dark:text-primary-400">
                {stat.value}
              </dd>
              <p className="mt-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

