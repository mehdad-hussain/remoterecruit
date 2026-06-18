import { mobileNavItems } from '../../data/applicants'
import { SidebarNavIcon } from './sidebar-nav-icon'

const iconNameMap = {
  search: 'search',
  briefcase: 'briefcase',
  settings: 'settings',
  message: 'message',
  user: 'user',
} as const

export function MobileBottomNav() {
  return (
    <nav className="border-t border-border-subtle lg:hidden" aria-label="Mobile navigation">
      <div className="flex items-center justify-around px-2 py-2.5">
        {mobileNavItems.map((item) => {
          const isActive = item.active

          return (
            <button
              key={item.id}
              type="button"
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-1 py-0.5 text-[11px] font-medium transition-colors ${
                isActive ? 'text-dashboard-sidebar' : 'text-muted'
              }`}
            >
              <SidebarNavIcon
                name={iconNameMap[item.icon]}
                active={isActive}
                variant="mobile"
              />
              <span
                className={
                  isActive
                    ? 'border-b-2 border-dashboard-sidebar pb-px font-semibold leading-none'
                    : 'leading-none'
                }
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
