import { useState, type ReactNode } from 'react'
import type { ApplicantFilters } from '../../data/applicants'
import { ChevronDownIcon, CloseIcon } from './icons'

export type FilterVariant = 'sidebar' | 'drawer' | 'sheet'

type FilterPanelProps = {
  variant?: FilterVariant
  open?: boolean
  onClose?: () => void
  filters: ApplicantFilters
  onChange: (patch: Partial<ApplicantFilters>) => void
  onReset: () => void
  onRemoveCountry: (country: string) => void
}

export function FilterPanel({
  variant = 'sidebar',
  open = true,
  onClose,
  filters,
  onChange,
  onReset,
  onRemoveCountry,
}: FilterPanelProps) {
  const isOverlay = variant !== 'sidebar'

  const panelClass =
    variant === 'sidebar'
      ? 'flex w-full flex-col'
      : variant === 'drawer'
        ? `fixed top-0 right-0 z-50 flex h-full w-[min(320px,92vw)] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`
        : `fixed right-0 bottom-0 left-0 z-50 flex max-h-[min(88vh,720px)] flex-col overflow-hidden rounded-t-[20px] bg-white shadow-drawer transition-transform duration-300 ease-out ${
            open ? 'translate-y-0' : 'translate-y-full'
          }`

  return (
    <>
      {isOverlay && open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/45 dashboard-modal-backdrop"
          aria-label="Close filter panel"
          onClick={onClose}
        />
      )}

      <aside className={panelClass} aria-label="Filter panel" hidden={isOverlay ? !open : false}>
        {variant === 'sheet' && (
          <div className="flex shrink-0 justify-center pt-3 pb-1">
            <span className="h-1 w-10 rounded-full bg-handle-neutral" aria-hidden="true" />
          </div>
        )}

        <div
          className={`flex shrink-0 items-center justify-between px-5 py-4 ${
            variant === 'sidebar' ? 'px-0 pt-0 pb-5' : 'border-b border-border-faint'
          }`}
        >
          <h2 className="text-xl font-bold text-ink">Filter</h2>
          {isOverlay && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-muted transition-colors hover:bg-border-faint"
              aria-label="Close filters"
            >
              <CloseIcon className="size-5" />
            </button>
          )}
        </div>

        <div
          className={`flex-1 space-y-5 overflow-y-auto px-5 py-4 ${
            variant === 'sidebar' ? 'px-0' : 'pb-8'
          }`}
        >
          <FilterFields
            filters={filters}
            onChange={onChange}
            onReset={onReset}
            onRemoveCountry={onRemoveCountry}
          />
        </div>
      </aside>
    </>
  )
}

function FilterFields({
  filters,
  onChange,
  onReset,
  onRemoveCountry,
}: {
  filters: ApplicantFilters
  onChange: (patch: Partial<ApplicantFilters>) => void
  onReset: () => void
  onRemoveCountry: (country: string) => void
}) {
  const [payOpen, setPayOpen] = useState(true)
  const [sortSalaryOpen, setSortSalaryOpen] = useState(true)

  const inputClass =
    'w-full rounded-lg border-0 bg-dashboard-input px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:ring-2 focus:ring-dashboard-sidebar/20'

  return (
    <>
      <div>
        <button
          type="button"
          onClick={() => setPayOpen((v) => !v)}
          className="mb-3 flex w-full items-center gap-1.5 text-sm font-bold text-ink"
        >
          Pay:
          <ChevronDownIcon
            className={`size-4 text-muted transition-transform ${payOpen ? '' : '-rotate-90'}`}
          />
        </button>

        {payOpen && (
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2.5 text-sm font-medium text-card-text">
                <input
                  type="checkbox"
                  className="size-4 rounded border-border-light-hover accent-dashboard-sidebar"
                  checked={filters.hourly}
                  onChange={(e) => onChange({ hourly: e.target.checked })}
                />
                Hourly
              </label>
              <input
                id="filter-hourly-amount"
                type="text"
                aria-label="Max hourly rate"
                value={filters.hourlyAmount}
                onChange={(e) => onChange({ hourlyAmount: e.target.value })}
                className={`${inputClass} mt-2`}
              />
              <p className="mt-1 text-xs text-muted">Max Hourly Rate</p>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Sort Pay By:</p>
              <div className="relative">
                <select
                  id="filter-sort-pay"
                  aria-label="Sort pay by"
                  value={filters.sortPayBy}
                  onChange={(e) =>
                    onChange({ sortPayBy: e.target.value as ApplicantFilters['sortPayBy'] })
                  }
                  className={`${inputClass} appearance-none pr-8`}
                >
                  <option value="all">All</option>
                  <option value="low-high">Low to High</option>
                  <option value="high-low">High to Low</option>
                </select>
                <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2.5 text-sm font-medium text-card-text">
                <input
                  type="checkbox"
                  className="size-4 rounded border-border-light-hover accent-dashboard-sidebar"
                  checked={filters.annualSalary}
                  onChange={(e) => onChange({ annualSalary: e.target.checked })}
                />
                Annual Salary
              </label>
              <input
                id="filter-annual-amount"
                type="text"
                aria-label="Max annual salary"
                value={filters.annualAmount}
                onChange={(e) => onChange({ annualAmount: e.target.value })}
                className={`${inputClass} mt-2`}
              />
              <p className="mt-1 text-xs text-muted">Max Annual Salary</p>
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-card-text">
              <input
                type="checkbox"
                className="size-4 rounded border-border-light-hover accent-dashboard-sidebar"
                checked={filters.bothPay}
                onChange={(e) => onChange({ bothPay: e.target.checked })}
              />
              Both Hourly &amp; Salary
            </label>

            <div>
              <button
                type="button"
                onClick={() => setSortSalaryOpen((v) => !v)}
                className="mb-2 flex w-full items-center gap-1.5 text-sm font-semibold text-ink"
              >
                Sort Salary By:
                <ChevronDownIcon
                  className={`size-4 text-muted transition-transform ${sortSalaryOpen ? '' : '-rotate-90'}`}
                />
              </button>
              {sortSalaryOpen && (
                <div className="flex gap-5">
                  <label className="flex items-center gap-2.5 text-sm font-medium text-card-text">
                    <input
                      type="checkbox"
                      className="size-4 rounded border-border-light-hover accent-dashboard-sidebar"
                      checked={filters.sortSalaryBy === 'asc'}
                      onChange={() => onChange({ sortSalaryBy: 'asc' })}
                    />
                    Ascending
                  </label>
                  <label className="flex items-center gap-2.5 text-sm font-medium text-card-text">
                    <input
                      type="checkbox"
                      className="size-4 rounded border-border-light-hover accent-dashboard-sidebar"
                      checked={filters.sortSalaryBy === 'desc'}
                      onChange={() => onChange({ sortSalaryBy: 'desc' })}
                    />
                    Descending
                  </label>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <FilterGroup label="Language">
        <div className="relative">
          <select
            id="filter-language"
            aria-label="Language"
            value={filters.language}
            onChange={(e) => onChange({ language: e.target.value })}
            className={`${inputClass} appearance-none pr-8`}
          >
            <option value="all">All Languages</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
        </div>
      </FilterGroup>

      <FilterGroup label="Countries">
        <div className={`${inputClass} flex min-h-[42px] flex-wrap items-center gap-2`}>
          {filters.countries.map((country) => (
            <span
              key={country}
              className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-ink shadow-sm"
            >
              {country}
              <button
                type="button"
                className="text-muted transition-colors hover:text-ink"
                aria-label={`Remove ${country}`}
                onClick={() => onRemoveCountry(country)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </FilterGroup>

      <div>
        <p className="text-sm font-semibold text-gold-accessible underline underline-offset-4">
          Upgrade to Premium to Access
        </p>
        <div className="mt-3 border-b border-border-light" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-ink">AI Ranking</span>
            <svg className="size-4 text-gold-accessible" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M5 16L3 7l5.5 4L12 4l3.5 7L21 7l-2 9H5zm0 2h14v2H5v-2z" />
            </svg>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={filters.aiRanking}
            aria-label="AI Ranking"
            onClick={() => onChange({ aiRanking: !filters.aiRanking })}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              filters.aiRanking ? 'bg-dashboard-sidebar' : 'bg-toggle-off'
            }`}
          >
            <span
              className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                filters.aiRanking ? 'left-[22px]' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        <div className="relative">
          <div className="select-none space-y-5" aria-hidden="true">
            <PremiumSlider label="English Proficiency" value={filters.englishProficiency} />
            <PremiumSlider label="Experience Match" value={filters.experienceMatch} />
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
            <button
              type="button"
              className="pointer-events-auto rounded-xl bg-dashboard-gold px-4 py-2.5 text-xs font-bold text-ink shadow-lg transition-opacity hover:opacity-90"
            >
              Customize Ranking Filter
            </button>
          </div>
        </div>

        <button type="button" className="flex items-center gap-1.5 text-sm font-semibold text-gold-accessible hover:underline">
          Why Ai Ranking
          <span className="flex size-4 items-center justify-center rounded-full bg-dashboard-gold text-[10px] font-bold text-ink">
            ?
          </span>
        </button>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="pt-2 text-left text-sm font-semibold text-action-danger hover:underline"
      >
        Reset all filters
      </button>
    </>
  )
}

function PremiumSlider({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold text-ink">{label}</p>
      <div className="flex items-center gap-2 blur-[3px]">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-dashboard-input">
          <div className="h-full rounded-full bg-sky" style={{ width: `${value}%` }} />
        </div>
        <span className="shrink-0 text-xs font-semibold text-sky-accessible">100%</span>
      </div>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-sm font-bold text-ink">{label}</p>
      {children}
    </div>
  )
}
