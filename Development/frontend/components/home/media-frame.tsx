type MediaFrameProps = {
  src?: string | null
  alt: string
  aspect: string
  className?: string
  imgClassName?: string
  emptyLabel?: string
}

export function MediaFrame({
  src,
  alt,
  aspect,
  className = '',
  imgClassName = '',
  emptyLabel = 'Image unavailable',
}: MediaFrameProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-muted ${aspect} ${className}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex size-full items-center justify-center px-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </div>
      )}
    </div>
  )
}
