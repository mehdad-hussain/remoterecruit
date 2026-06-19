import type { ApplicantTab } from '../../data/applicants'
import invitesIcon from '../../assets/dashboard/category-tabs/tab-invites.svg?raw'
import newApplicantsIcon from '../../assets/dashboard/category-tabs/tab-new.svg?raw'
import rejectedIcon from '../../assets/dashboard/category-tabs/tab-rejected.svg?raw'
import shortlistedIcon from '../../assets/dashboard/category-tabs/tab-shortlisted.svg?raw'

const iconMap: Record<ApplicantTab, string> = {
  new: newApplicantsIcon,
  invites: invitesIcon,
  shortlisted: shortlistedIcon,
  rejected: rejectedIcon,
}

type ApplicantTabIconProps = {
  name: ApplicantTab
  active?: boolean
}

export function ApplicantTabIcon({ name, active = false }: ApplicantTabIconProps) {
  const svg = iconMap[name].replace('<svg ', '<svg class="size-full" ')

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center [&_svg]:block [&_path]:fill-current ${
        active
          ? 'size-9 text-white lg:size-11'
          : 'size-9 rounded-lg bg-tab-icon-bg p-1.5 text-tab-icon lg:size-11 lg:p-2'
      }`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
