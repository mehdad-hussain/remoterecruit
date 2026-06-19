import type { Applicant, ApplicantTab } from '../../data/applicants'
import { ApplicantCard } from './applicant-card'

type ApplicantGridProps = {
  applicants: Applicant[]
  activeTab: ApplicantTab
  onShortlist: (id: string) => void
  onReject: (id: string) => void
  onPlayVideo: (applicant: Applicant) => void
}

export function ApplicantGrid({
  applicants,
  activeTab,
  onShortlist,
  onReject,
  onPlayVideo,
}: ApplicantGridProps) {
  return (
    <div
      key={activeTab}
      className="dashboard-tab-panel grid grid-cols-1 gap-5 sm:grid-cols-2"
      role="tabpanel"
      aria-label={`${activeTab} applicants`}
    >
      {applicants.map((applicant, index) => (
        <ApplicantCard
          key={applicant.id}
          applicant={applicant}
          animationDelay={index * 40}
          priority={index < 2}
          onShortlist={onShortlist}
          onReject={onReject}
          onPlayVideo={onPlayVideo}
        />
      ))}
    </div>
  )
}
