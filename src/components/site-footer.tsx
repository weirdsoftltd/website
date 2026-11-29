import Link from "next/link";
import { company, nav, products, socials } from "@/content/site";
import { Logo } from "./ui/logo";

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-ink">{title}</h2>
      <ul className="flex flex-col gap-2 text-sm text-muted">{children}</ul>
    </div>
  );
}

const linkCls = "transition-colors hover:text-ink";

export function SiteFooter() {
  return (
    <footer className="mt-24 overflow-hidden">
      <div className="page-wrap grid gap-10 pt-4 pb-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            aria-label={`${company.name} home`}
            className="self-start text-xl"
          >
            <Logo />
          </Link>
          <p className="max-w-56 text-sm text-muted">{company.tagline}</p>
        </div>

        <Column title="Products">
          {products.map((p) => (
            <li key={p.slug}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className={linkCls}
              >
                {p.name}
              </a>
            </li>
          ))}
        </Column>

        <Column title="Company">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkCls}>
                {item.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Get in touch">
          <li>
            <a href={`mailto:${company.email}`} className={linkCls}>
              {company.email}
            </a>
          </li>
          <li>{company.location}</li>
          <li>
            {legal.map((item, i) => (
              <span key={item.href}>
                {i > 0 && " · "}
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </span>
            ))}
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener"
                className={linkCls}
              >
                {s.label}
              </a>
            </li>
          ))}
        </Column>
      </div>

      {/* giant faint wordmark, decorative */}
      <div className="page-wrap" aria-hidden>
        <p className="-mb-[0.06em] text-[clamp(5rem,20.5vw,15.5rem)] leading-[0.8] font-extrabold tracking-[-0.07em] whitespace-nowrap text-subtle select-none">
          {company.name.toLowerCase()}
        </p>
      </div>

      <div className="page-wrap">
        <div className="flex border-t border-line flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <p>Made in {company.location}.</p>
        </div>
      </div>
    </footer>
  );
}
