export function PlanStatusCard() {
  return (
    <div className="sidebar-card-bg rounded-[18px] px-[18px] py-[18px] text-white shadow-inset-light">
      <p className="text-[22px] font-bold leading-none tracking-[-0.01em]">Basic</p>

      <div className="mt-4 space-y-3">
        <div>
          <p className="mb-1.5 text-[13px] font-semibold leading-none">Free Messages</p>
          <div className="flex items-center gap-3">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-sidebar-progress-track/45">
              <div className="h-full w-1/5 rounded-full bg-white" />
            </div>
            <span className="shrink-0 text-[13px] font-medium leading-none">1/5</span>
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[13px] font-semibold leading-none">Free Invites</p>
          <div className="flex items-center gap-3">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-sidebar-progress-track/45">
              <div className="h-full w-1/5 rounded-full bg-white" />
            </div>
            <span className="shrink-0 text-[13px] font-medium leading-none">1/5</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mt-5 flex h-10 w-full items-center justify-center rounded-full bg-dashboard-gold text-[13px] font-bold leading-none text-dashboard-sidebar transition-opacity hover:opacity-90"
      >
        Upgrade
      </button>

      <button
        type="button"
        className="mt-2.5 w-full text-center text-[11px] font-semibold leading-none text-dashboard-gold underline underline-offset-2 transition-opacity hover:opacity-80"
      >
        Why you should try premium?
      </button>
    </div>
  )
}
