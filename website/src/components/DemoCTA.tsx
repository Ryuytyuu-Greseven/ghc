import { Mail, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

interface DemoCTAProps {
  onRequestDemo: () => void
  onJoinWaitlist?: () => void
}

export default function DemoCTA({ onRequestDemo, onJoinWaitlist }: DemoCTAProps) {
  return (
    <section id="demo" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal className="rounded-3xl bg-gradient-to-br from-primary-600 via-teal-700 to-primary-900 px-8 py-14 text-center shadow-xl transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary-600/20 sm:px-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200 border border-white/20 backdrop-blur-md">
            <Sparkles size={13} className="text-amber-300 animate-pulse" />
            Early Access Onboarding
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            See Medsyn AI running for your hospital network.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-100">
            Join the waitlist for priority facility onboarding or request a personalized walkthrough with our engineering team.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {onJoinWaitlist && (
              <button
                type="button"
                onClick={onJoinWaitlist}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-primary-800 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-50 hover:shadow-lg"
              >
                <Sparkles size={18} className="text-amber-500" />
                Join Early Access Waitlist
              </button>
            )}

            <button
              type="button"
              onClick={onRequestDemo}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
            >
              <Mail size={18} />
              Request a Live Demo
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

