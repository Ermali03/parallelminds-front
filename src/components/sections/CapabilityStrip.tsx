import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import { getContent } from '@/i18n/content'

export default async function CapabilityStrip() {
  const locale = await getLocale()
  const t = getContent(locale)
  /* Duplicated once so the -50% marquee keyframe loops seamlessly. */
  const track = [...t.capabilities, ...t.capabilities]

  return (
    <section aria-label="Capabilities" className="border-y border-line bg-card py-7">
      <Container size="wide">
        <div className="mono-label mb-6 text-center">{t.ui.capabilityStrip.title}</div>
      </Container>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)'
        }}
      >
        <ul className="flex w-max animate-marquee items-center gap-14 pr-14 hover:[animation-play-state:paused]">
          {track.map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= t.capabilities.length}
              className="flex shrink-0 items-center gap-3 text-[1.0625rem] tracking-[-0.03em] text-ink"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
