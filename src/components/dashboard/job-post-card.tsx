import bungieLogo from '../../assets/dashboard/bungie-logo.png'
import { jobPost } from '../../data/applicants'
import { EditIcon } from './icons'

export function JobPostCard() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-job-post-border bg-job-post-bg p-4 md:gap-4 md:rounded-2xl md:p-5">
      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 md:size-14 md:rounded-xl">
        <img
          src={bungieLogo}
          alt="Bungie logo"
          className="size-full object-contain"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-none text-label md:text-[14px]">Your Job Post</p>
        <p className="mt-1.5 text-[16px] font-bold leading-snug text-ink md:mt-1 md:text-[18px] lg:text-xl">
          {jobPost.title}
        </p>
      </div>
      <button
        type="button"
        className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-sky-accessible/30 text-sky-accessible transition-colors hover:bg-sky-accessible/10 md:size-10"
        aria-label="Edit job post"
      >
        <EditIcon className="size-[18px] md:size-5" />
      </button>
    </div>
  )
}
