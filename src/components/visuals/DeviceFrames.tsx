import Image from 'next/image'

type ShotProps = {
  src: string
  alt: string
  /** Rendered width hint for next/image, e.g. "(min-width: 1240px) 520px, 86vw". */
  sizes: string
  className?: string
}

/** A desktop screenshot in a minimal browser window, labelled with the site's host. */
export function BrowserFrame({
  src,
  alt,
  sizes,
  url,
  preload,
  className = ''
}: ShotProps & { url: string; preload?: boolean }) {
  const host = new URL(url).host.replace(/^www\./, '')

  return (
    <div
      className={`overflow-hidden rounded-xl bg-card shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 ${className}`}
    >
      <div className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-center border-b border-line bg-paper px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
        </span>
        <span className="truncate text-center font-mono text-[0.625rem] tracking-[0.04em] text-ink-faint">{host}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
      </div>
    </div>
  )
}

/** A phone-width screenshot in a slim device bezel. */
export function PhoneFrame({ src, alt, sizes, className = '' }: ShotProps) {
  return (
    <div
      className={`rounded-[1.75rem] bg-night p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15 ${className}`}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.4rem]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  )
}
