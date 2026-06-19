import playButton from '../../assets/dashboard/play-button.png'
import { LazyImage } from '../ui/lazy-image'

type VideoThumbnailProps = {
  name: string
  thumbnailUrl: string
  onPlay: () => void
  priority?: boolean
}

export function VideoThumbnail({ name, thumbnailUrl, onPlay, priority = false }: VideoThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group relative mx-5 block aspect-video w-[calc(100%-2.5rem)] overflow-hidden rounded-lg bg-video-bg focus-visible:ring-2 focus-visible:ring-dashboard-sidebar focus-visible:ring-offset-2"
      aria-label={`Play cover letter video for ${name}`}
    >
      <LazyImage
        src={thumbnailUrl}
        alt=""
        priority={priority}
        width={640}
        height={360}
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/35 via-black/10 to-black/5" />
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={playButton}
          alt=""
          className="size-11 object-contain transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
          decoding="async"
        />
      </div>
    </button>
  )
}
