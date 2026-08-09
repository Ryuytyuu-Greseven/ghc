import { useEffect } from 'react'
import { X, ExternalLink, type LucideIcon } from 'lucide-react'

interface AwardModalAward {
  icon: LucideIcon
  badge: string
  title: string
  description: string
  link?: string
  linkText?: string
}

interface AwardModalProps {
  award: AwardModalAward | null
  onClose: () => void
  link?: string
}

export default function AwardModal({ award, onClose, link }: AwardModalProps) {
  useEffect(() => {
    if (!award) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [award, onClose])

  if (!award) return null

  const targetLink = award.link || link || '#'
  const targetText = award.linkText || 'View Official Page'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="award-modal-title"
        className="relative w-full max-w-md animate-fade-up rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X size={20} />
        </button>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-teal-600 text-white shadow-lg shadow-primary-500/25 ring-4 ring-white/70 dark:ring-slate-900/70">
          <award.icon size={28} strokeWidth={2} />
        </div>

        <span className="mt-4 inline-block rounded-full bg-primary-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
          {award.badge}
        </span>

        <h3
          id="award-modal-title"
          className="mt-4 text-xl font-bold text-slate-900 dark:text-white"
        >
          {award.title}
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {award.description}
        </p>

        <a
          href={targetLink}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700 shadow-md"
        >
          {targetText}
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  )
}
