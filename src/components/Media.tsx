import { useState, type CSSProperties } from 'react'

type Props = {
  src: string
  alt: string
  video?: boolean
  poster?: string
  className?: string
  fit?: 'cover' | 'contain'
  style?: CSSProperties
  eager?: boolean
}

// Real image/video when the file exists in /public/media, otherwise a labelled placeholder box
// with the expected file name, so you can see which asset to drop in.
export default function Media({ src, alt, video, poster, className = '', fit = 'cover', style, eager }: Props) {
  const [missing, setMissing] = useState(false)
  const obj = fit === 'cover' ? 'object-cover' : 'object-contain'

  if (missing)
    return (
      <div
        role="img"
        aria-label={`${alt} (placeholder)`}
        style={style}
        className={`grid place-items-center border border-dashed rule bg-[color-mix(in_oklab,var(--fg)_4%,transparent)] ${className}`}
      >
        <span className="label px-3 text-center">{src.replace('/media/', '')}</span>
      </div>
    )

  if (video)
    return (
      <video
        className={`${obj} ${className}`}
        style={style}
        src={src}
        poster={poster}
        controls
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
        data-cursor="Play"
        onError={() => setMissing(true)}
      />
    )

  return (
    <img
      className={`${obj} ${className}`}
      style={style}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setMissing(true)}
    />
  )
}
