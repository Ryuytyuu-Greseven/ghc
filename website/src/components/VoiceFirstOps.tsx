import { useState, useEffect, useRef } from 'react'
import {
  Mic,
  Volume2,
  CalendarCheck,
  Stethoscope,
  PackageSearch,
  BellRing,
  Globe,
  CheckCircle2,
  Play,
  Square,
} from 'lucide-react'
import Reveal from './Reveal'

interface VoiceUseCase {
  id: string
  title: string
  icon: typeof CalendarCheck
  voiceQuery: string
  agentResponse: string
  actionCompleted: string
  language: string
}

const VOICE_USE_CASES: VoiceUseCase[] = [
  {
    id: 'appointments',
    title: 'Voice Appointment Scheduling',
    icon: CalendarCheck,
    voiceQuery: 'Schedule a general consultation for patient Rahul Sharma with Doctor Anitha tomorrow at 10 AM.',
    agentResponse: 'Patient Rahul Sharma registered for General Consultation with Doctor Anitha Rao at 10:00 AM tomorrow. Confirmation sent via SMS.',
    actionCompleted: 'Appointment booked & SMS notification queued',
    language: 'English / Hindi',
  },
  {
    id: 'clinical',
    title: 'Hands-Free Vitals & Prescriptions',
    icon: Stethoscope,
    voiceQuery: 'Log patient vitals: Blood pressure 120 over 80, pulse 72, and prescribe Paracetamol 500 milligram twice daily.',
    agentResponse: 'Vitals recorded into digital health record. Prescription for Paracetamol 500 milligram twice daily generated with post-meal reminder.',
    actionCompleted: 'E-Prescription & Vitals saved without touching a keyboard',
    language: 'Telugu / English',
  },
  {
    id: 'inventory',
    icon: PackageSearch,
    title: 'Voice Stock Requisitions',
    voiceQuery: 'Check paracetamol stock at Kommadi primary health centre and raise a transfer request if below 500 units.',
    agentResponse: 'Current stock is 320 units. Below threshold. Drafted inter-facility transfer of 300 units from Rampur community health centre. Approved.',
    actionCompleted: 'Branch balance checked & requisition dispatched',
    language: 'Bengali / English',
  },
  {
    id: 'alerts',
    title: 'Voice Emergency Shortage Alerts',
    icon: BellRing,
    voiceQuery: 'Alert the district medical officer about ICU bed availability at King George Hospital.',
    agentResponse: 'ICU capacity alert dispatched to District Medical Officer. 3 of 40 ICU beds currently available.',
    actionCompleted: 'Emergency voice alert broadcasted to district office',
    language: 'Tamil / Kannada / Gujarati',
  },
]

const LANGUAGES = [
  'English',
  'Hindi (हिंदी)',
  'Telugu (తెలుగు)',
  'Bengali (বাংলা)',
  'Kannada (ಕನ್ನಡ)',
  'Tamil (தமிழ்)',
  'Gujarati (ગુજરાતી)',
]

export default function VoiceFirstOps() {
  const [activeUseCaseId, setActiveUseCaseId] = useState<string>(VOICE_USE_CASES[0].id)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speechStage, setSpeechStage] = useState<'idle' | 'agent'>('idle')
  const activeCase = VOICE_USE_CASES.find((c) => c.id === activeUseCaseId) || VOICE_USE_CASES[0]

  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis
    }
  }, [])

  const stopAllSpeech = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
    }
    setIsPlaying(false)
    setSpeechStage('idle')
  }

  const startVoicePlayback = (useCase: VoiceUseCase) => {
    stopAllSpeech()
    setIsPlaying(true)
    setSpeechStage('agent')

    if (!synthRef.current) {
      // Fallback simulation if browser speech synthesis is unavailable
      setTimeout(() => stopAllSpeech(), 3500)
      return
    }

    const agentUtterance = new SpeechSynthesisUtterance(useCase.agentResponse)
    agentUtterance.rate = 1.0
    agentUtterance.pitch = 1.05
    agentUtterance.onend = () => {
      stopAllSpeech()
    }
    agentUtterance.onerror = () => {
      stopAllSpeech()
    }

    synthRef.current.speak(agentUtterance)
  }

  return (
    <section id="voice-first" className="relative overflow-hidden bg-white py-24 dark:bg-slate-900">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 60% at 20% 50%, rgba(20,184,166,0.08) 0%, rgba(20,184,166,0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:border-primary-800 dark:bg-primary-900/40 dark:text-primary-300">
            <Mic size={14} className="animate-pulse text-primary-600 dark:text-primary-400" />
            Beyond Traditional IVR
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Conversational Voice AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Replaces traditional IVR menus with a natural conversational AI over standard phone calls. Citizens speak naturally in their regional language to check bed availability, inquire about medications, and book appointments — completely removing digital literacy barriers.
          </p>
        </Reveal>

        {/* 7 Regional Languages Banner */}
        <Reveal delay={100} className="mx-auto mt-8 max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/40">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
              <Globe size={15} className="text-primary-600 dark:text-primary-400" />
              7+ Regional Languages Supported (More Coming Soon):
            </span>
            {LANGUAGES.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-slate-700 dark:text-slate-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Interactive Voice Use Cases Showcase */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Voice Use Case Cards */}
          <div className="space-y-4 lg:col-span-5">
            {VOICE_USE_CASES.map((uc, i) => {
              const isSelected = uc.id === activeUseCaseId
              return (
                <Reveal key={uc.id} delay={i * 70}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveUseCaseId(uc.id)
                      startVoicePlayback(uc)
                    }}
                    className={`w-full text-left rounded-2xl border p-5 transition-all duration-300 ${
                      isSelected
                        ? 'border-primary-600 bg-white shadow-xl shadow-primary-600/10 ring-2 ring-primary-600/20 translate-x-1 dark:border-primary-500 dark:bg-slate-800 dark:shadow-xl dark:shadow-primary-500/15 dark:ring-2 dark:ring-primary-500/30 dark:translate-x-1'
                        : 'border-slate-200 bg-slate-50/80 hover:border-slate-300 hover:bg-white hover:translate-x-0.5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 dark:hover:translate-x-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                            isSelected
                              ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30 dark:bg-primary-500 dark:text-slate-950 dark:shadow-primary-500/30'
                              : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          <uc.icon size={20} />
                        </div>
                        <div>
                          <h3
                            className={`text-sm transition-colors duration-200 ${
                              isSelected
                                ? 'font-bold text-primary-700 dark:text-primary-300'
                                : 'font-semibold text-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {uc.title}
                          </h3>
                          <span
                            className={`mt-0.5 inline-block text-xs transition-colors duration-200 ${
                              isSelected
                                ? 'font-semibold text-primary-600 dark:text-primary-400'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {uc.language}
                          </span>
                        </div>
                      </div>
                      <Volume2
                        size={18}
                        className={`transition-colors duration-200 ${
                          isSelected
                            ? 'text-primary-600 dark:text-primary-400 animate-pulse'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* Right Column: Live Simulated Voice Agent Interface */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/90 p-8 shadow-xl dark:border-slate-800 dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950">
              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-500/10 blur-3xl" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white shadow-md">
                    <Mic size={20} />
                    {isPlaying && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 animate-ping rounded-full bg-emerald-500" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Medsyn AI Voice Agent</h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {speechStage === 'agent'
                        ? '🗣️ AI Agent Speaking Response Output...'
                        : 'Ready for Voice Input'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (isPlaying) stopAllSpeech()
                      else startVoicePlayback(activeCase)
                    }}
                    className="flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-700 shadow-md"
                  >
                    {isPlaying ? <Square size={13} /> : <Play size={13} />}
                    {isPlaying ? 'Stop Voice' : 'Play Voice Sound'}
                  </button>
                </div>
              </div>

              {/* Animated Waveform Visualizer */}
              <div className="my-8 flex h-14 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-inner dark:border-slate-800/80 dark:bg-slate-950/60">
                {Array.from({ length: 26 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-1 rounded-full transition-all duration-200 ${
                      isPlaying
                        ? 'bg-gradient-to-t from-primary-600 via-teal-400 to-emerald-400 animate-pulse'
                        : 'bg-slate-300 dark:bg-slate-800'
                    }`}
                    style={{
                      height: isPlaying
                        ? `${Math.max(10, Math.abs(Math.sin((idx + (isPlaying ? Date.now() / 150 : 0))) * 42) + 12)}px`
                        : `${(idx % 4) * 4 + 8}px`,
                      animationDelay: `${idx * 0.05}s`,
                    }}
                  />
                ))}
              </div>

              {/* User Voice Input Bubble */}
              <div className="space-y-4">
                <div className="rounded-2xl rounded-tl-sm p-4 text-sm bg-white border border-slate-200 text-slate-800 shadow-sm dark:bg-slate-800/90 dark:border-slate-700/60 dark:text-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400 mb-1 flex items-center gap-1">
                    <Mic size={12} />
                    Spoken User Input ({activeCase.language.split('/')[0].trim()})
                  </p>
                  <p className="italic font-medium">"{activeCase.voiceQuery}"</p>
                </div>

                {/* AI Voice Agent Action & Response */}
                <div
                  className={`rounded-2xl rounded-tr-sm p-5 text-sm transition-all duration-300 border shadow-sm ${
                    speechStage === 'agent'
                      ? 'bg-emerald-50/90 border-emerald-400 text-slate-900 ring-2 ring-emerald-500/20 dark:bg-slate-800 dark:border-emerald-400 dark:text-white dark:ring-2 dark:ring-emerald-400/30'
                      : 'bg-primary-50/70 border-primary-200 text-slate-900 dark:bg-slate-800/90 dark:border-slate-700/60 dark:text-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300 flex items-center gap-1.5">
                      <Volume2 size={14} className="text-primary-600 dark:text-primary-400" />
                      AI Agent Spoken Response & Action
                    </p>
                    {speechStage === 'agent' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 animate-pulse">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Speaking
                      </span>
                    )}
                  </div>

                  <p className="leading-relaxed text-sm font-normal text-slate-800 dark:text-slate-100">
                    {activeCase.agentResponse}
                  </p>

                  <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-emerald-100/90 px-3 py-2 text-xs font-semibold text-emerald-900 border border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800/60">
                    <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>System Executed: {activeCase.actionCompleted}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
