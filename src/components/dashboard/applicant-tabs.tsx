import type { ApplicantTab } from '../../data/applicants'
import { applicantTabs } from '../../data/applicants'
import { ApplicantTabIcon } from './applicant-tab-icon'

type ApplicantTabsProps = {
  activeTab: ApplicantTab
  tabCounts: Record<ApplicantTab, number>
  onTabChange: (tab: ApplicantTab) => void
}

export function ApplicantTabs({ activeTab, tabCounts, onTabChange }: ApplicantTabsProps) {
  return (
    <div className="pb-1">
      <div
        className="flex gap-3 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Applicant categories"
      >
        {applicantTabs.map((tab) => {
          const isActive = activeTab === tab.id
          const count = tabCounts[tab.id]
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex min-w-[172px] shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all duration-200 sm:min-w-[180px] lg:min-w-0 lg:px-5 lg:py-4 ${
                isActive
                  ? 'border border-dashboard-tab-accent bg-dashboard-tab-active text-white shadow-dashboard-tab-active'
                  : 'border border-border-light bg-white hover:border-border-light-hover'
              }`}
            >
              {isActive && (
                <span
                  className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-dashboard-tab-accent"
                  aria-hidden="true"
                />
              )}

              <ApplicantTabIcon name={tab.id} active={isActive} />

              <div className="min-w-0 flex flex-col">
                <span
                  className={`block truncate text-[13px] font-bold leading-tight lg:text-sm ${
                    isActive ? 'text-white' : 'text-ink'
                  }`}
                >
                  {tab.label}
                </span>
                <span
                  className={`mt-0.5 block truncate text-[11px] lg:text-xs ${
                    isActive
                      ? tab.highlight
                        ? 'font-bold text-tab-highlight'
                        : 'font-semibold text-white/75'
                      : 'font-normal text-muted'
                  }`}
                >
                  {tab.highlight && isActive ? '+' : ''}
                  {count} Individuals
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
