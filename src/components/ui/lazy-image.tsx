import { type ImgHTMLAttributes, useState } from 'react'

type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  priority?: boolean
}

export function LazyImage({
  className = '',
  alt,
  loading,
  priority = false,
  fetchPriority,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(priority)

  return (
    <img
      {...props}
      alt={alt}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      fetchPriority={fetchPriority ?? (priority ? 'high' : undefined)}
      decoding={priority ? 'sync' : 'async'}
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
