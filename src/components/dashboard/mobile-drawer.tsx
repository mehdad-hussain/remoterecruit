import { navItems } from '../../data/applicants'
import { DashboardLogo } from './dashboard-logo'
import { CloseIcon } from './icons'
import { PlanStatusCard } from './plan-status-card'
import { PromoCard } from './promo-card'
import { SidebarNavIcon } from './sidebar-nav-icon'
import { UserProfile } from './user-profile'

type MobileDrawerProps = {
  open: boolean
  onClose: () => void
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  if (!open) return null

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-50 bg-black/50 lg:hidden"
        aria-label="Close menu"
        onClick={onClose}
      />
      <aside className="fixed top-0 left-0 z-50 flex h-full w-[280px] flex-col bg-dashboard-sidebar lg:hidden">
        <div className="flex items-center justify-between px-5 pt-6 pb-4">
          <DashboardLogo variant="compact" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10"
            aria-label="Close menu"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav
          className="flex shrink-0 flex-col gap-0.5 overflow-y-auto px-3"
          aria-label="Mobile dashboard navigation"
        >
          {navItems.map((item) => {
            const isActive = item.active

            return (
              <button
                key={item.id}
                type="button"
                onClick={onClose}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium ${
                  isActive
                    ? 'bg-dashboard-sidebar-active text-white'
                    : 'text-sidebar-text/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <SidebarNavIcon name={item.icon} active={isActive} />
                <span className="flex-1">{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-white ${
                      isActive ? 'bg-sidebar-badge-active' : 'bg-sidebar-badge'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="mt-8 flex shrink-0 flex-col gap-5 px-3 pb-6">
          <PromoCard />
          <PlanStatusCard />
          <UserProfile />
        </div>
      </aside>
    </>
  )
}
