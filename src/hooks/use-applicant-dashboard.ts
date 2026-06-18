import { useMemo, useState } from 'react'
import {
  type Applicant,
  type ApplicantFilters,
  type ApplicantTab,
  applicants as allApplicants,
  defaultFilters,
  getTabCounts,
} from '../data/applicants'

export type SortOption = 'all' | 'name' | 'pay-high' | 'pay-low'

const PAGE_SIZE_OPTIONS = [6, 12, 25] as const
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number]

export function useApplicantDashboard() {
  const [records, setRecords] = useState<Applicant[]>(allApplicants)
  const [activeTab, setActiveTab] = useState<ApplicantTab>('new')
  const [filters, setFilters] = useState<ApplicantFilters>(defaultFilters)
  const [pageSize, setPageSize] = useState<PageSize>(25)
  const [sortBy, setSortBy] = useState<SortOption>('all')
  const [currentPage, setCurrentPage] = useState(1)

  const tabCounts = useMemo(() => getTabCounts(records), [records])

  const filteredApplicants = useMemo(() => {
    let list = records.filter((applicant) => applicant.status === activeTab)

    if (filters.language !== 'all') {
      list = list.filter((a) => a.language === filters.language)
    }

    if (filters.countries.length > 0) {
      list = list.filter((a) => filters.countries.includes(a.country))
    }

    if (filters.hourly && filters.hourlyAmount) {
      const min = Number(filters.hourlyAmount)
      if (!Number.isNaN(min)) {
        list = list.filter((a) => a.hourlyRate >= min)
      }
    }

    if (filters.sortPayBy === 'low-high' || sortBy === 'pay-low') {
      list = [...list].sort((a, b) => a.hourlyRate - b.hourlyRate)
    } else if (filters.sortPayBy === 'high-low' || sortBy === 'pay-high') {
      list = [...list].sort((a, b) => b.hourlyRate - a.hourlyRate)
    } else if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    } else if (filters.aiRanking) {
      list = [...list].sort((a, b) => b.hourlyRate - a.hourlyRate)
    }

    return list
  }, [records, activeTab, filters, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredApplicants.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedApplicants = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return filteredApplicants.slice(start, start + pageSize)
  }, [filteredApplicants, safePage, pageSize])

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    if (safePage <= 3) return [1, 2, 3, '...', totalPages] as const
    if (safePage >= totalPages - 2) {
      return [1, '...', totalPages - 2, totalPages - 1, totalPages] as const
    }
    return [1, '...', safePage, '...', totalPages] as const
  }, [safePage, totalPages])

  function updateFilters(patch: Partial<ApplicantFilters>) {
    setFilters((prev) => ({ ...prev, ...patch }))
    setCurrentPage(1)
  }

  function resetFilters() {
    setFilters(defaultFilters)
    setCurrentPage(1)
  }

  function changeTab(tab: ApplicantTab) {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  function changePageSize(size: PageSize) {
    setPageSize(size)
    setCurrentPage(1)
  }

  function changeSort(sort: SortOption) {
    setSortBy(sort)
    setCurrentPage(1)
  }

  function shortlistApplicant(id: string) {
    setRecords((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'shortlisted' as const } : a)),
    )
  }

  function rejectApplicant(id: string) {
    setRecords((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'rejected' as const } : a)),
    )
  }

  function removeCountry(country: string) {
    updateFilters({ countries: filters.countries.filter((c) => c !== country) })
  }

  return {
    activeTab,
    changeTab,
    tabCounts,
    filters,
    updateFilters,
    resetFilters,
    removeCountry,
    pageSize,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
    changePageSize,
    sortBy,
    changeSort,
    currentPage: safePage,
    totalPages,
    pageNumbers,
    setCurrentPage,
    paginatedApplicants,
    filteredCount: filteredApplicants.length,
    shortlistApplicant,
    rejectApplicant,
  }
}
