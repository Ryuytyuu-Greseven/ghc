import { useState } from 'react'
import {
  ShieldCheck,
  Building,
  KeyRound,
  FileCheck2,
  Lock,
  Database,
  RefreshCw,
  QrCode,
  FileSpreadsheet,
  Network,
  CheckCircle2,
} from 'lucide-react'
import Reveal from './Reveal'

interface MilestoneSpec {
  id: string
  milestone: string
  title: string
  role: 'M1' | 'HIP (M2)' | 'HIU (M3)'
  summary: string
  features: string[]
  fhirProfile?: string
}

const ABDM_SPECS: MilestoneSpec[] = [
  {
    id: 'm1-abha',
    milestone: 'Milestone 1',
    title: 'ABHA Creation & Profile Verification',
    role: 'M1',
    summary:
      'Seamless citizen onboarding with 14-digit ABHA creation via Aadhaar / Mobile OTP and unique @abdm PHR address assignment.',
    features: [
      'Aadhaar e-KYC & Mobile OTP validation',
      'Human-readable ABHA handle assignment (e.g. name@abdm)',
      'Demographic profile auto-population for clinic registration',
      'QR code scan-and-share for instant OPD check-ins',
    ],
  },
  {
    id: 'm2-hip',
    milestone: 'Milestone 2',
    title: 'HIP Gateway (Health Information Provider)',
    role: 'HIP (M2)',
    summary:
      'Publishes clinical consultations, e-prescriptions, and lab reports into India\'s national exchange upon patient consent.',
    features: [
      'HFR (Health Facility Registry) facility registration & binding',
      'Care Context creation and linking to patient ABHA',
      'Automatic generation of NRCeS FHIR R4 document bundles',
      'Encrypted data push responding to authorized HIE-CM transfer requests',
    ],
    fhirProfile: 'OPConsultRecord | PrescriptionRecord | DiagnosticReportRecord',
  },
  {
    id: 'm3-hiu',
    milestone: 'Milestone 3',
    title: 'HIU Gateway (Health Information User)',
    role: 'HIU (M3)',
    summary:
      'Enables clinicians to request and fetch longitudinal medical histories across hospitals nationwide with explicit patient consent.',
    features: [
      'Digital consent lifecycle (Request, Approve, Deny, Revoke)',
      'HIE-CM consent artifact verification & session key exchange',
      'Decryption & parsing of incoming HL7 FHIR R4 document bundles',
      'Unified longitudinal medical timeline view inside doctor dashboard',
    ],
    fhirProfile: 'FHIR R4 Bundle Parser & Decryptor (Diffie-Hellman Key Exchange)',
  },
]

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Citizen ABHA Verification',
    desc: 'Patient presents 14-digit ABHA ID or scans QR code at facility desk.',
    actor: 'Patient / Receptionist',
    icon: QrCode,
  },
  {
    step: '02',
    title: 'Consent Request via HIE-CM',
    desc: 'Clinician raises consent request scoped to specific record types and date range.',
    actor: 'HIU Gateway',
    icon: KeyRound,
  },
  {
    step: '03',
    title: 'Patient Mobile Consent Approval',
    desc: 'Patient receives notification on ABHA app and approves tokenized consent artifact.',
    actor: 'ABDM Consent Manager',
    icon: Lock,
  },
  {
    step: '04',
    title: 'Encrypted FHIR Payload Transfer',
    desc: 'HIP packages health records into FHIR R4 bundle & securely pushes via gateway.',
    actor: 'HIP Gateway',
    icon: FileSpreadsheet,
  },
]

export default function ABDMIntegration() {
  const [selectedMilestone, setSelectedMilestone] = useState<string>(ABDM_SPECS[0].id)
  const activeSpec = ABDM_SPECS.find((s) => s.id === selectedMilestone) || ABDM_SPECS[0]
  const [activeStep, setActiveStep] = useState<number>(0)

  return (
    <section id="abdm" className="relative overflow-hidden bg-slate-50 py-24 text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Glow Backdrop Orbs */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px] dark:bg-teal-500/15" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/15" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700 dark:border-teal-800/80 dark:bg-teal-950/40 dark:text-teal-300">
            <Network size={14} className="animate-pulse text-teal-600 dark:text-teal-400" />
            National Health Ecosystem Standards
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Seamless <span className="text-gradient">ABDM, HIP &amp; HIU</span> Integration
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Built from the ground up to comply with NHA’s Ayushman Bharat Digital Mission. Connect Primary Health Centres and District Hospitals to India's national health data exchange network.
          </p>
        </Reveal>

        {/* ABDM Architecture Badges */}
        <Reveal delay={100} className="mx-auto mt-10 max-w-4xl">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/80 p-3.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/60">
              <ShieldCheck className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">ABHA 14-Digit</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">National Health ID</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/80 p-3.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/60">
              <Building className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">HIP Enabled</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Health Info Provider</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/80 p-3.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/60">
              <Database className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">HIU Enabled</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Health Info User</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/80 p-3.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/60">
              <FileCheck2 className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">FHIR R4 Bundles</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">NRCeS Standardized</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Milestone Selector & Interactive Details */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Milestone Selection Tabs (Left Column) */}
          <div className="space-y-4 lg:col-span-5">
            {ABDM_SPECS.map((spec, idx) => {
              const isSelected = spec.id === selectedMilestone
              return (
                <Reveal key={spec.id} delay={idx * 80}>
                  <button
                    type="button"
                    onClick={() => setSelectedMilestone(spec.id)}
                    className={`w-full text-left rounded-2xl border p-5 transition-all duration-300 ${
                      isSelected
                        ? 'border-teal-500 bg-white shadow-xl shadow-teal-500/10 ring-2 ring-teal-500/20 translate-x-1 dark:border-teal-500 dark:bg-slate-900 dark:ring-2 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700 dark:hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-extrabold tracking-wide text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60">
                        {spec.role}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{spec.milestone}</span>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                      {spec.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {spec.summary}
                    </p>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* Detailed Milestone Panel (Right Column) */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    {activeSpec.milestone} Specifications
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {activeSpec.title}
                  </h3>
                </div>
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60">
                  {activeSpec.role} Gateway
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeSpec.summary}
              </p>

              <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technical Capabilities &amp; API Flows:
              </h4>

              <ul className="mt-3 space-y-2.5">
                {activeSpec.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {activeSpec.fhirProfile && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs font-mono text-teal-700 dark:border-slate-800 dark:bg-slate-950 dark:text-teal-300 flex items-center gap-2">
                  <RefreshCw size={14} className="shrink-0 text-teal-600 dark:text-teal-400 animate-spin" />
                  <span>FHIR Standard Profile: {activeSpec.fhirProfile}</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Interactive ABDM Consent & Exchange Pipeline Simulator */}
        <Reveal delay={150} className="mt-16">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-gradient-to-b dark:from-slate-900/90 dark:to-slate-950">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                End-to-End Data Exchange Cycle
              </span>
              <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                How Health Records Flow via ABDM Gateways
              </h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Click any step to inspect the security and tokenized consent protocol.
              </p>
            </div>

            {/* Step Selector Pipeline Bar */}
            <div className="mt-8 grid gap-4 sm:grid-cols-4">
              {WORKFLOW_STEPS.map((w, idx) => {
                const isActive = idx === activeStep
                return (
                  <button
                    key={w.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-teal-500 bg-teal-50 shadow-md ring-2 ring-teal-500/20 dark:border-teal-500 dark:bg-teal-500/10 dark:ring-2 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">Step {w.step}</span>
                      <w.icon size={16} className={isActive ? 'text-teal-600 dark:text-teal-300' : 'text-slate-400 dark:text-slate-500'} />
                    </div>
                    <h4 className="mt-2 text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{w.title}</h4>
                  </button>
                )
              })}
            </div>

            {/* Active Step Highlight Details */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 border border-teal-200 dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/30">
                  {WORKFLOW_STEPS[activeStep].step}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {WORKFLOW_STEPS[activeStep].title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {WORKFLOW_STEPS[activeStep].desc}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200 shadow-sm dark:bg-slate-800 dark:text-teal-300 dark:border-slate-700">
                <span className="text-slate-500 dark:text-slate-400">Protocol Actor:</span>
                <span className="text-slate-900 dark:text-white font-bold">{WORKFLOW_STEPS[activeStep].actor}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
