import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'

export default function NotFound() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <MonoLabel>Error 404</MonoLabel>
        <h1 className="display mt-10 max-w-[14ch] text-[2.5rem] sm:text-[4rem] lg:text-[5rem]">
          This Page Doesn&rsquo;t Exist.
        </h1>
        <p className="mt-7 max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">
          The link may be out of date, or the page may have moved. Everything else is still where you left it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="primary">
            Back to home
          </Button>
          <Button href="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </Container>
    </section>
  )
}
