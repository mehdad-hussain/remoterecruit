import { useEffect, useRef } from 'react'
import type { Applicant } from '../../data/applicants'
import { CloseIcon } from './icons'

type VideoModalProps = {
  applicant: Applicant | null
  onClose: () => void
}

export function VideoModal({ applicant, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!applicant) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [applicant, onClose])

  useEffect(() => {
    if (applicant && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }, [applicant])

  if (!applicant) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Cover letter video for ${applicant.name}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm dashboard-modal-backdrop"
        aria-label="Close video"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-video-modal-bg shadow-2xl dashboard-modal-panel">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 md:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{applicant.name}</p>
            <p className="truncate text-xs text-white/60">{applicant.title} — Cover Letter</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-3 shrink-0 rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close video player"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          <video
            ref={videoRef}
            src={applicant.videoUrl}
            poster={applicant.thumbnailUrl}
            controls
            playsInline
            className="size-full object-cover"
          >
            <track kind="captions" />
          </video>
        </div>
      </div>
    </div>
  )
}
