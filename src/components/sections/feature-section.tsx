import { AnimateOnScroll } from '../ui/animate-on-scroll'
import { Badge } from '../ui/badge'
import { LazyImage } from '../ui/lazy-image'

type FeatureSectionProps = {
  badge: string
  title: string
  description: string
  image: string
  imageAlt: string
  reverse?: boolean
}

export function FeatureSection({
  badge,
  title,
  description,
  image,
  imageAlt,
  reverse = false,
}: FeatureSectionProps) {
  return (
    <section className="overflow-x-clip py-16 md:py-20 lg:py-[84px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 md:px-8 lg:grid-cols-[500px_451px] lg:justify-between lg:gap-[116px] lg:px-[186px]">
        <AnimateOnScroll
          direction={reverse ? 'right' : 'left'}
          className={reverse ? 'lg:order-2' : ''}
        >
          <Badge>{badge}</Badge>
          <h2 className="mt-6 text-3xl leading-tight font-medium text-ink md:text-[40px] md:leading-[52px]">
            {title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink/65 md:text-[19px] md:leading-[35px]">
            {description}
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll
          direction={reverse ? 'left' : 'right'}
          delay={0.1}
          className={`flex justify-center lg:justify-end ${reverse ? 'lg:order-1 lg:justify-start' : ''}`}
        >
          <LazyImage
            src={image}
            alt={imageAlt}
            width={451}
            height={454}
            className="h-auto w-full max-w-[451px] lg:h-[454px] lg:w-[451px] lg:max-w-none lg:object-contain"
          />
        </AnimateOnScroll>
      </div>
    </section>
  )
}
