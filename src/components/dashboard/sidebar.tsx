import { navItems } from '../../data/applicants'
import { DashboardLogo } from './dashboard-logo'
import { PlanStatusCard } from './plan-status-card'
import { PromoCard } from './promo-card'
import { SidebarNavIcon } from './sidebar-nav-icon'
import { UserProfile } from './user-profile'

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 flex-col overflow-hidden bg-dashboard-sidebar lg:flex xl:w-[292px]">
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="flex justify-center px-5 pt-6 pb-4">
          <DashboardLogo variant="centered" />
        </div>

        <nav className="flex shrink-0 flex-col gap-0.5 px-3" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const isActive = item.active

            return (
              <button
                key={item.id}
                type="button"
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors duration-200 ${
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

        <div className="mt-8 flex shrink-0 flex-col gap-5 overflow-visible px-3 pt-2 pb-6">
          <PromoCard />
          <PlanStatusCard />
          <UserProfile />
        </div>
      </div>
    </aside>
  )
}
