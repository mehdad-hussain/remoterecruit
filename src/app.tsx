import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const HomePage = lazy(() =>
  import('./pages/home-page').then((module) => ({ default: module.HomePage })),
)
const JobApplicantsPage = lazy(() =>
  import('./pages/job-applicants-page').then((module) => ({
    default: module.JobApplicantsPage,
  })),
)

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-dashboard-bg">
      <div
        className="size-8 animate-spin rounded-full border-2 border-dashboard-sidebar border-t-transparent"
        role="status"
        aria-label="Loading page"
      />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/job-applicants" element={<JobApplicantsPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
