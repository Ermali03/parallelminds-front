import { notFound } from 'next/navigation'

// Any path that doesn't match a defined route renders the localized not-found
// page (inside the [locale] layout) rather than an unstyled fallback.
export default function CatchAllPage() {
  notFound()
}
