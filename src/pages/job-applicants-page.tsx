import { useEffect, useState } from 'react'
import type { Applicant } from '../data/applicants'
import { ApplicantGrid } from '../components/dashboard/applicant-grid'
import { ApplicantTabs } from '../components/dashboard/applicant-tabs'
import { FilterPanel } from '../components/dashboard/filter-panel'
import { GridControls } from '../components/dashboard/grid-controls'
import { JobPostCard } from '../components/dashboard/job-post-card'
import { MobileBottomNav } from '../components/dashboard/mobile-bottom-nav'
import { MobileDrawer } from '../components/dashboard/mobile-drawer'
import { MobileHeader } from '../components/dashboard/mobile-header'
import { Pagination } from '../components/dashboard/pagination'
import { Sidebar } from '../components/dashboard/sidebar'
import { VideoModal } from '../components/dashboard/video-modal'
import { useApplicantDashboard } from '../hooks/use-applicant-dashboard'
import { useBreakpoint } from '../hooks/use-breakpoint'

export function JobApplicantsPage() {
  const {
    activeTab,
    changeTab,
    tabCounts,
    filters,
    updateFilters,
    resetFilters,
    removeCountry,
    pageSize,
    pageSizeOptions,
    changePageSize,
    sortBy,
    changeSort,
    currentPage,
    totalPages,
    pageNumbers,
    setCurrentPage,
    paginatedApplicants,
    filteredCount,
    shortlistApplicant,
    rejectApplicant,
  } = useApplicantDashboard()

  const breakpoint = useBreakpoint()
  const [menuOpen, setMenuOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [videoApplicant, setVideoApplicant] = useState<Applicant | null>(null)

  const isDesktop = breakpoint === 'desktop'
  const filterOverlayVariant = breakpoint === 'tablet' ? 'sheet' : 'drawer'

  useEffect(() => {
    if (isDesktop) setFilterOpen(false)
  }, [isDesktop])

  useEffect(() => {
    const locked = menuOpen || filterOpen || !!videoApplicant
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, filterOpen, videoApplicant])

  return (
    <div className="flex min-h-screen bg-dashboard-bg">
      <Sidebar />

      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MobileHeader
          onMenuOpen={() => setMenuOpen(true)}
          onFilterOpen={() => setFilterOpen(true)}
        />

        <main className="min-w-0 flex-1 overflow-x-clip overflow-y-auto pb-4 lg:pb-8">
          <div className="mx-auto px-4 pt-6 pb-4 sm:px-6 md:px-8 md:py-6 lg:px-10 lg:py-8">
            <header className="mb-6 hidden lg:mb-7 lg:block">
              <p className="text-[13px] font-medium text-muted md:text-sm">Welcome Bungie</p>
              <h1 className="mt-0.5 text-[26px] font-bold tracking-tight text-ink md:text-[30px] lg:text-[32px]">
                Job Applicants
              </h1>
            </header>

            <div className="mb-6">
              <JobPostCard />
            </div>

            <div className="mb-5 md:mb-6">
              <h2 className="mb-3 text-[15px] font-bold text-navy">Key Categories:</h2>
              <ApplicantTabs activeTab={activeTab} tabCounts={tabCounts} onTabChange={changeTab} />
            </div>

            <div className="lg:flex lg:items-start lg:gap-6">
              <section className="min-w-0 flex-1 overflow-hidden rounded-2xl bg-white shadow-dashboard-card">
                <div className="p-4 sm:p-5 md:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <GridControls
                      pageSize={pageSize}
                      pageSizeOptions={pageSizeOptions}
                      sortBy={sortBy}
                      onPageSizeChange={changePageSize}
                      onSortChange={changeSort}
                    />
                    <div className="flex items-center gap-3 lg:hidden">
                      <p className="text-xs text-muted">
                        {filteredCount} result{filteredCount === 1 ? '' : 's'}
                      </p>
                      {!isDesktop && (
                        <button
                          type="button"
                          onClick={() => setFilterOpen(true)}
                          className="rounded-[10px] border border-border-light bg-white px-3 py-1.5 text-xs font-semibold text-card-text shadow-sm transition-colors hover:border-border-light-hover md:text-sm"
                        >
                          Filters
                        </button>
                      )}
                    </div>
                  </div>

                  {paginatedApplicants.length > 0 ? (
                    <ApplicantGrid
                      applicants={paginatedApplicants}
                      activeTab={activeTab}
                      onShortlist={shortlistApplicant}
                      onReject={rejectApplicant}
                      onPlayVideo={setVideoApplicant}
                    />
                  ) : (
                    <EmptyState tab={activeTab} onReset={resetFilters} />
                  )}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageNumbers={pageNumbers}
                  onPageChange={setCurrentPage}
                />

                <MobileBottomNav />
              </section>

              {isDesktop && (
                <aside className="hidden w-[272px] shrink-0 rounded-2xl bg-white p-2 shadow-dashboard-card lg:block xl:w-[292px]">
                  <FilterPanel
                    variant="sidebar"
                    filters={filters}
                    onChange={updateFilters}
                    onReset={resetFilters}
                    onRemoveCountry={removeCountry}
                  />
                </aside>
              )}
            </div>
          </div>
        </main>

        {!isDesktop && (
          <FilterPanel
            variant={filterOverlayVariant}
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            onRemoveCountry={removeCountry}
          />
        )}

      </div>

      <VideoModal applicant={videoApplicant} onClose={() => setVideoApplicant(null)} />
    </div>
  )
}

function EmptyState({ tab, onReset }: { tab: string; onReset: () => void }) {
  return (
    <div className="dashboard-tab-panel flex flex-col items-center justify-center rounded-2xl bg-dashboard-bg px-6 py-16 text-center">
      <p className="text-lg font-semibold text-ink">No applicants found</p>
      <p className="mt-2 max-w-sm text-sm text-muted">
        There are no {tab.replace('-', ' ')} applicants matching your current filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="dashboard-action-btn mt-5 rounded-xl bg-dashboard-sidebar px-5 py-2.5 text-sm font-semibold text-white"
      >
        Reset filters
      </button>
    </div>
  )
}
