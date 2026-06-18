import { type ReactNode, useEffect, useRef, useState } from 'react'

type AnimateOnScrollProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

export function AnimateOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-80px', threshold: 0.1 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const directionClass = {
    up: 'animate-on-scroll--up',
    left: 'animate-on-scroll--left',
    right: 'animate-on-scroll--right',
    none: 'animate-on-scroll--none',
  }[direction]

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${directionClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
