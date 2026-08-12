import Link from "next/link";
import Container from "@/components/ui/Container";
import { company, navItems, services, socialLinks } from "@/config/site";

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="mono-label mono-label-invert">{title}</h2>
      <ul className="mt-5 space-y-2.5">
        {items.map((item) => (
          <li key={`${title}-${item.href}-${item.label}`}>
            <Link
              href={item.href}
              className="text-[0.875rem] tracking-tight text-white/55 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night text-white">
      <Container size="wide">
        <div className="grid gap-12 py-20 lg:grid-cols-[repeat(3,minmax(0,10rem))_minmax(0,1fr)]">
          <FooterColumn title="General" items={navItems} />
          <FooterColumn
            title="Services"
            items={services.map((s) => ({
              label: s.title,
              href: `/services/${s.slug}`,
            }))}
          />
          <FooterColumn title="Social Media" items={socialLinks} />

          <div className="lg:justify-self-end lg:text-right">
            <h2 className="mono-label mono-label-invert">
              Get in touch with us
            </h2>
            <a
              href={`mailto:${company.email}`}
              className="display mt-4 block text-[1.5rem] underline-offset-8 transition-colors hover:text-accent hover:underline sm:text-[2rem] lg:text-[2.5rem]"
            >
              {company.email}
            </a>
            <div className="mono-label mono-label-invert mt-8">
              {company.hours}
            </div>
            <div className="mono-label mono-label-invert mt-2">
              {company.location}
            </div>
          </div>
        </div>

        {/* Oversized masthead wordmark. Drawn as SVG with an explicit textLength
            so it always spans the container exactly — a vw-sized text node
            overflows the viewport at some widths. */}
        <div
          className="border-t border-night-line pt-10 pb-2"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 118"
            className="block w-full"
            role="presentation"
            focusable="false"
          >
            <text
              x="0"
              y="100"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "128px",
                fontWeight: 500,
              }}
            >
              <tspan fill="#ffffff" fillOpacity="0.92">
                PARALLEL
              </tspan>
              <tspan fill="var(--color-accent)">MINDS</tspan>
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-4 border-t border-night-line py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label mono-label-invert">
            © {year} {company.name} | All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex items-center gap-6">
            <Link
              href="/terms"
              className="mono-label mono-label-invert transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy"
              className="mono-label mono-label-invert transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
