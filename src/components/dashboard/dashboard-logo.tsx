import footerRrMonogram from '../../assets/footer/rr-monogram.svg'

export function DashboardLogo({
  variant = 'stacked',
}: {
  variant?: 'stacked' | 'horizontal' | 'compact' | 'centered'
}) {
  if (variant === 'centered') {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <img
          src={footerRrMonogram}
          alt=""
          className="h-8 w-10 shrink-0 object-contain brightness-0 invert"
          decoding="async"
          aria-hidden="true"
        />
        <span className="text-sm font-bold tracking-tight text-white">RemoteRecruit</span>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2">
        <img
          src={footerRrMonogram}
          alt=""
          className="h-7 w-auto object-contain brightness-0 invert"
          decoding="async"
          aria-hidden="true"
        />
        <span className="text-sm font-bold tracking-tight text-white">RemoteRecruit</span>
      </div>
    )
  }

  if (variant === 'horizontal') {
    return (
      <div className="flex items-center gap-2.5">
        <img
          src={footerRrMonogram}
          alt=""
          className="h-8 w-auto object-contain brightness-0 invert"
          decoding="async"
          aria-hidden="true"
        />
        <span className="text-base font-bold tracking-tight text-white">RemoteRecruit</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <img
        src={footerRrMonogram}
        alt=""
        className="h-8 w-10 shrink-0 object-contain brightness-0 invert"
        decoding="async"
        aria-hidden="true"
      />
      <span className="text-sm font-bold tracking-tight text-white">RemoteRecruit</span>
    </div>
  )
}
