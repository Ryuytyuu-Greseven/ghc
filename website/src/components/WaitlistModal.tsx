import { useEffect, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import {
  X,
  User,
  Mail,
  Building2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Briefcase,
  Layers,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_WAITLIST_TEMPLATE_ID ||
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
  'template_c29x7a6'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

interface WaitlistModalProps {
  open: boolean
  onClose: () => void
}

interface FormState {
  name: string
  email: string
  organization: string
  facilityType: string
  role: string
  message: string
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  facilityType: 'PHC',
  role: 'Medical Officer',
  message: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function WaitlistModal({ open, onClose }: WaitlistModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [ticketNumber, setTicketNumber] = useState<number>(142)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      setForm(INITIAL_FORM)
      setErrors({})
      setStatus('idle')
      setErrorMessage('')
    }
  }, [open])

  if (!open) return null

  const setField = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) nextErrors.email = 'Please enter your email.'
    else if (!EMAIL_RE.test(form.email)) nextErrors.email = 'Please enter a valid email address.'
    if (!form.organization.trim()) nextErrors.organization = 'Please enter your organization.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const generatedTicket = Math.floor(Math.random() * 80) + 120
    setTicketNumber(generatedTicket)
    setStatus('submitting')

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      // Simulate submission success if EmailJS credentials are not populated in local .env
      setTimeout(() => {
        setStatus('success')
      }, 700)
      return
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          organization: form.organization,
          facility_type: form.facilityType,
          role: form.role,
          message: form.message || 'No additional message provided.',
          ticket_number: generatedTicket,
          form_type: 'Early Access Waitlist',
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      )
      setStatus('success')
    } catch (err: unknown) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to submit waitlist request. Please try again.',
      )
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Modal Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl transition-all dark:border-slate-800 dark:bg-slate-900 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X size={20} />
        </button>

        {status === 'success' ? (
          <div className="py-6 text-center animate-fade-up">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 size={36} />
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Sparkles size={12} />
              Waitlist Confirmation Sent
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
              You're on the Waitlist!
            </h3>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Thank you, <span className="font-bold text-slate-900 dark:text-white">{form.name}</span>. We've reserved your priority access spot for <span className="font-bold">{form.organization}</span>.
            </p>

            {/* Waitlist Ticket Badge */}
            <div className="my-6 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-teal-950/30">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Priority Waitlist Ticket
              </p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                #{ticketNumber}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                A confirmation email has been dispatched to <span className="font-medium text-slate-700 dark:text-slate-300">{form.email}</span>.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-primary-600 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-primary-700"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-primary-600 dark:bg-primary-950 dark:text-primary-400">
                <Sparkles size={18} />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                Early Access Program
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
              Join the Medsyn AI Waitlist
            </h3>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Get priority onboarding for your Primary Health Centre, CHC, or District Hospital network.
            </p>

            {status === 'error' && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-300">
                <AlertCircle size={16} className="shrink-0 text-rose-500 mt-0.5" />
                <p>{errorMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative mt-1">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={setField('name')}
                    placeholder="Dr. Rajesh Kumar"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary-500"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
              </div>

              {/* Work Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Work Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative mt-1">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={setField('email')}
                    placeholder="rajesh@health.gov.in"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary-500"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
              </div>

              {/* Organization */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Organization / Hospital Network <span className="text-rose-500">*</span>
                </label>
                <div className="relative mt-1">
                  <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={form.organization}
                    onChange={setField('organization')}
                    placeholder="Kommadi PHC / District Health Office"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary-500"
                  />
                </div>
                {errors.organization && <p className="mt-1 text-xs text-rose-500">{errors.organization}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Facility Type */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Facility Type
                  </label>
                  <div className="relative mt-1">
                    <Layers size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={form.facilityType}
                      onChange={setField('facilityType')}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="PHC">Primary Health Centre (PHC)</option>
                      <option value="CHC">Community Health Centre (CHC)</option>
                      <option value="District Hospital">District Hospital</option>
                      <option value="Govt Office">State/District Health Dept</option>
                      <option value="Private Clinic">Private Clinic / Partner</option>
                    </select>
                  </div>
                </div>

                {/* Role */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Role
                  </label>
                  <div className="relative mt-1">
                    <Briefcase size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={form.role}
                      onChange={setField('role')}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="Medical Officer">Medical Officer</option>
                      <option value="District Administrator">District Administrator</option>
                      <option value="Nurse / Staff">Nurse / Staff</option>
                      <option value="IT Manager">IT / Operations Manager</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Message / Additional Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Message / Special Requirements <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative mt-1">
                  <MessageSquare size={16} className="absolute left-3.5 top-3 text-slate-400" />
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={setField('message')}
                    placeholder="Tell us about your facility size, beds, or specific ABDM / AI integration requirements..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 transition focus:border-primary-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-primary-700 hover:to-teal-700 disabled:opacity-50"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Submitting Request…</span>
                  </>
                ) : (
                  <>
                    <span>Reserve My Waitlist Spot</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
