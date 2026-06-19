import type { PageSize, SortOption } from '../../hooks/use-applicant-dashboard'
import { ChevronDownIcon } from './icons'

type GridControlsProps = {
  pageSize: PageSize
  pageSizeOptions: readonly PageSize[]
  sortBy: SortOption
  onPageSizeChange: (size: PageSize) => void
  onSortChange: (sort: SortOption) => void
}

export function GridControls({
  pageSize,
  pageSizeOptions,
  sortBy,
  onPageSizeChange,
  onSortChange,
}: GridControlsProps) {
  const selectClass =
    'appearance-none rounded-lg border border-border-ui bg-white py-1.5 pr-8 pl-3 text-[13px] font-semibold text-sky-accessible transition-colors hover:border-border-ui-hover focus:border-dashboard-sidebar focus:outline-none'

  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="text-[13px] font-medium text-muted">View</span>
        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value) as PageSize)}
            className={selectClass}
            aria-label="Items per page"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-subtle" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[13px] font-medium text-muted">Sort by</span>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className={selectClass}
            aria-label="Sort applicants"
          >
            <option value="all">All</option>
            <option value="name">Name</option>
            <option value="pay-high">Pay: High to Low</option>
            <option value="pay-low">Pay: Low to High</option>
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-subtle" />
        </div>
      </div>
    </div>
  )
}
