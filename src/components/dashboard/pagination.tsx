import { ChevronLeftIcon, ChevronRightIcon } from './icons'

type PaginationProps = {
  currentPage: number
  totalPages: number
  pageNumbers: readonly (number | '...')[]
  onPageChange: (page: number) => void
}

export function Pagination({
  currentPage,
  totalPages,
  pageNumbers,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const buttonBase =
    'flex size-8 min-w-8 items-center justify-center rounded-md border text-[13px] font-medium leading-none transition-colors'

  return (
    <nav
      className="flex items-center justify-center gap-2 px-4 pt-5 pb-3 sm:px-5 md:px-6"
      aria-label="Pagination"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`${buttonBase} border-border-ui bg-white text-subtle hover:border-border-ui-hover hover:text-card-text disabled:cursor-not-allowed disabled:opacity-35`}
        aria-label="Previous page"
      >
        <ChevronLeftIcon className="size-3.5" />
      </button>

      {pageNumbers.map((page, index) => (
        <button
          key={`${page}-${index}`}
          type="button"
          disabled={page === '...'}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          className={`${buttonBase} ${
            page === currentPage
              ? 'border-dashboard-pagination-active bg-dashboard-pagination-active text-white'
              : page === '...'
                ? 'min-w-6 cursor-default border-transparent bg-transparent px-0 text-subtle'
                : 'border-border-ui bg-white text-card-text hover:border-border-ui-hover'
          }`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`${buttonBase} border-border-ui bg-white text-subtle hover:border-border-ui-hover hover:text-card-text disabled:cursor-not-allowed disabled:opacity-35`}
        aria-label="Next page"
      >
        <ChevronRightIcon className="size-3.5" />
      </button>
    </nav>
  )
}
