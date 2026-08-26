import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import { getContent } from '@/i18n/content'

export default async function NotFound() {
  const locale = await getLocale()
  const n = getContent(locale).ui.notFound

  return (
    <section className="py-24 sm:py-36">
      <Container>
        <MonoLabel>{n.error}</MonoLabel>
        <h1 className="display mt-10 max-w-[14ch] text-[2.5rem] sm:text-[4rem] lg:text-[5rem]">{n.title}</h1>
        <p className="mt-7 max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">{n.paragraph}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="primary">
            {n.backHome}
          </Button>
          <Button href="/contact" variant="secondary">
            {n.getInTouch}
          </Button>
        </div>
      </Container>
    </section>
  )
}
