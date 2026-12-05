import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

import { ImageIcon } from './Icons'

export interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  fallbackClassName?: string
}

export function SafeImage({ src, alt, className, fallbackClassName, ...rest }: SafeImageProps) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    // Cached images can finish before React attaches onLoad.
    if (imgRef.current?.complete) setLoaded(true)
  }, [src])

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full items-center justify-center bg-raised text-subtle',
          fallbackClassName,
        )}
      >
        <ImageIcon className="size-6" />
      </div>
    )
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn(className, loaded ? 'animate-image-in' : 'opacity-0')}
      {...rest}
    />
  )
}
