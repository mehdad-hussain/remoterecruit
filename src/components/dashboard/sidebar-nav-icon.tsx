import briefcaseIcon from '../../assets/dashboard/sidebar/nav-briefcase.svg?raw'
import helpIcon from '../../assets/dashboard/sidebar/nav-help.svg?raw'
import messageIcon from '../../assets/dashboard/sidebar/nav-message.svg?raw'
import profileIcon from '../../assets/dashboard/sidebar/nav-profile.svg?raw'
import searchIcon from '../../assets/dashboard/sidebar/nav-search.svg?raw'
import settingsIcon from '../../assets/dashboard/sidebar/nav-settings.svg?raw'

type SidebarNavIconName = 'search' | 'briefcase' | 'user' | 'message' | 'settings' | 'help'

const iconMap: Record<SidebarNavIconName, string> = {
  search: searchIcon,
  briefcase: briefcaseIcon,
  user: profileIcon,
  message: messageIcon,
  settings: settingsIcon,
  help: helpIcon,
}

type SidebarNavIconProps = {
  name: SidebarNavIconName
  active?: boolean
  variant?: 'sidebar' | 'mobile'
}

export function SidebarNavIcon({
  name,
  active = false,
  variant = 'sidebar',
}: SidebarNavIconProps) {
  const svg = iconMap[name].replace('<svg ', '<svg class="size-full" ')

  const colorClass =
    variant === 'mobile'
      ? active
        ? 'text-dashboard-sidebar'
        : 'text-muted'
      : active
        ? 'text-white'
        : 'text-sidebar-text/80'

  return (
    <span
      className={`inline-flex size-5 shrink-0 items-center justify-center ${colorClass} [&_svg]:block [&_path]:fill-current`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
