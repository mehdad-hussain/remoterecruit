import { useState } from 'react'
import type { Applicant, ApplicantTab } from '../../data/applicants'
import { CheckIcon, CloseIcon } from './icons'
import { VideoThumbnail } from './video-thumbnail'

type ApplicantCardProps = {
  applicant: Applicant
  animationDelay?: number
  priority?: boolean
  onShortlist: (id: string) => void
  onReject: (id: string) => void
  onPlayVideo: (applicant: Applicant) => void
}

type ExitAction = 'shortlist' | 'reject' | null

export function ApplicantCard({
  applicant,
  animationDelay = 0,
  priority = false,
  onShortlist,
  onReject,
  onPlayVideo,
}: ApplicantCardProps) {
  const [exitAction, setExitAction] = useState<ExitAction>(null)
  const showActions = applicant.status === 'new' || applicant.status === 'invites'

  function HandleShortlist() {
    if (exitAction) return
    setExitAction('shortlist')
    window.setTimeout(() => onShortlist(applicant.id), 320)
  }

  function HandleReject() {
    if (exitAction) return
    setExitAction('reject')
    window.setTimeout(() => onReject(applicant.id), 320)
  }

  return (
    <article
      style={{ animationDelay: `${animationDelay}ms` }}
      className={`dashboard-card-enter flex flex-col overflow-hidden rounded-2xl bg-dashboard-applicant-card shadow-dashboard-card transition-shadow hover:shadow-brand-card ${
        exitAction === 'shortlist' ? 'dashboard-card-exit-success' : ''
      } ${exitAction === 'reject' ? 'dashboard-card-exit-reject' : ''}`}
    >
      <div className="px-5 pt-5 pb-2">
        <button
          type="button"
          onClick={() => onPlayVideo(applicant)}
          className="text-[14px] font-bold text-navy transition-colors hover:text-navy/80"
        >
          <span className="border-b-2 border-dashboard-tab-accent pb-0.5">Cover Letter Video</span>
        </button>
      </div>

      <VideoThumbnail
        name={applicant.name}
        thumbnailUrl={applicant.thumbnailUrl}
        priority={priority}
        onPlay={() => onPlayVideo(applicant)}
      />

      <div className="flex flex-1 flex-col px-5 pt-3.5 pb-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-normal text-muted">{applicant.name}</p>
            <h3 className="mt-0.5 text-[17px] font-bold leading-tight text-ink">
              {applicant.title}
            </h3>
          </div>
          <div className="shrink-0 rounded-lg border border-border-ui bg-white px-2.5 py-1 text-center">
            <p className="text-[13px] font-bold leading-tight text-sky-accessible">
              {applicant.salaryRange.replace(' per hour', '')}
            </p>
            <p className="text-[10px] font-normal leading-tight text-muted">per hour</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {applicant.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-navy px-2.5 py-1 text-[11px] font-medium text-white"
            >
              {skill}
            </span>
          ))}
        </div>

        {showActions ? (
          <div className="mt-4 flex gap-2.5">
            <button
              type="button"
              onClick={HandleShortlist}
              disabled={!!exitAction}
              className="dashboard-action-btn flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-action-success py-2.5 text-[14px] font-bold text-white"
            >
              <CheckIcon className="size-4" />
              Shortlist
            </button>
            <button
              type="button"
              onClick={HandleReject}
              disabled={!!exitAction}
              className="dashboard-action-btn flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-action-danger py-2.5 text-[14px] font-bold text-white"
            >
              <CloseIcon className="size-4" />
              Reject
            </button>
          </div>
        ) : (
          <StatusBadge status={applicant.status} />
        )}
      </div>
    </article>
  )
}

function StatusBadge({ status }: { status: ApplicantTab }) {
  const labels: Record<ApplicantTab, string> = {
    new: 'New',
    invites: 'Invited',
    shortlisted: 'Shortlisted',
    rejected: 'Rejected',
  }

  const styles: Record<ApplicantTab, string> = {
    new: 'bg-detail text-dashboard-sidebar',
    invites: 'bg-sky-light text-navy',
    shortlisted: 'bg-dashboard-success/15 text-dashboard-success',
    rejected: 'bg-dashboard-danger/10 text-dashboard-danger',
  }

  return (
    <div className="mt-3 dashboard-badge-enter">
      <span
        className={`inline-flex rounded-lg px-3 py-1.5 text-[10px] font-semibold md:text-xs ${styles[status]}`}
      >
        {labels[status]}
      </span>
    </div>
  )
}
