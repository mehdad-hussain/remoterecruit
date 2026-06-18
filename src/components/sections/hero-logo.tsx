import footerLogotype from '../../assets/footer/logotype.svg'

type HeroLogoProps = {
  className?: string
}

export function HeroLogo({ className = 'h-[50px] w-auto object-contain md:h-[58px]' }: HeroLogoProps) {
  return (
    <img
      src={footerLogotype}
      alt="Remote Recruit"
      width={184}
      height={74}
      className={className}
      decoding="async"
    />
  )
}
