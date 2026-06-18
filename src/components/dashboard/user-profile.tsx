import { ChevronUpDownIcon } from './icons'

export function UserProfile() {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/10"
    >
      <img
        src="https://randomuser.me/api/portraits/men/32.jpg"
        alt="Bungie"
        className="size-11 shrink-0 rounded-full object-cover ring-2 ring-white/20"
        loading="lazy"
        decoding="async"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-bold text-white">Bungie</p>
        <p className="text-[13px] font-medium text-white/60">Premium</p>
      </div>
      <ChevronUpDownIcon className="size-5 shrink-0 text-white/60" />
    </button>
  )
}
