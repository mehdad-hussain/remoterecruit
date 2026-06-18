import moneyBackGuarantee from '../../assets/dashboard/sidebar/money-back-guarantee.png'
import { PlayIcon } from './icons'

export function PromoCard() {
  return (
    <div className="sidebar-card-bg relative overflow-visible rounded-[18px] px-[18px] pt-4 pb-3.5 text-white shadow-inset-light">
      <div className="pointer-events-none absolute -top-3.5 -right-2 z-10">
        <img
          src={moneyBackGuarantee}
          alt="Money back guarantee"
          className="size-[66px] object-contain drop-shadow-md mix-blend-screen"
        />
      </div>

      <p className="mx-auto max-w-[168px] text-center text-[17px] font-bold leading-[1.22] tracking-[-0.01em]">
        Why You Should
        <br />
        Try Premium
      </p>

      <button
        type="button"
        className="mx-auto mt-3.5 flex h-10 w-fit max-w-full items-center gap-2.5 rounded-full bg-dashboard-sidebar py-0 pl-1 pr-5 transition-opacity hover:opacity-90"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
          <PlayIcon className="size-5 translate-x-px text-dashboard-gold" />
        </span>
        <span className="text-[15px] font-medium leading-none text-white">Watch Video</span>
      </button>
    </div>
  )
}
