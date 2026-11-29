import { Cta } from "@/components/cta";
import { LatestPosts } from "@/components/latest-posts";
import { Process } from "@/components/process";
import { ButtonLink } from "@/components/ui/button";
import { Box, Browser, Chat, Code } from "@/components/ui/icons";
import { Underline } from "@/components/ui/underline";
import { company, products, services } from "@/content/site";

/* One icon per entry in `services`, same order */
const serviceIcons = [Browser, Code, Chat];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="page-wrap flex flex-col items-center pt-20 pb-24 text-center sm:pt-32">
        <div className="relative max-w-5xl">
          {/* hand-written aside, decorative */}
          <p
            aria-hidden
            className="absolute -top-14 right-0 hidden -rotate-6 font-hand text-3xl text-accent lg:block"
          >
            yes, really
            <svg
              aria-hidden="true"
              width="60"
              height="40"
              viewBox="0 0 60 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="mt-1 ml-6"
            >
              <path d="M55 4C40 10 20 18 8 34M8 34l2-12M8 34l12-2" />
            </svg>
          </p>
          <h1 className="text-display font-semibold">
            We build websites, software and Discord tools that{" "}
            <Underline>just work.</Underline>
          </h1>
        </div>
        <p className="mt-10 max-w-xl text-lg text-muted">{company.summary}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact" size="lg">
            Start a project
          </ButtonLink>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex h-12 items-center rounded-md border border-line px-5 text-[15px] font-medium transition-colors hover:border-ink/25"
          >
            {company.email}
          </a>
        </div>
      </section>

      {/* Services + products: grey panel so it reads apart from the timeline */}
      <section
        id="services"
        aria-label="What we do"
        className="page-wrap scroll-mt-24"
      >
        <div className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <div key={s.title} className="bg-subtle p-7">
                <span className="grid size-10 place-items-center rounded-md border border-line bg-surface">
                  <Icon className="size-[18px]" />
                </span>
                <h2 className="mt-5 font-semibold">{s.title}</h2>
                <p className="mt-1.5 text-sm text-muted">{s.short}</p>
              </div>
            );
          })}
          <div className="bg-subtle p-7">
            <span className="grid size-10 place-items-center rounded-md border border-line bg-surface">
              <Box className="size-[18px]" />
            </span>
            <h2 className="mt-5 font-semibold">Our products</h2>
            <p className="mt-1.5 text-sm text-muted">
              {products.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && " and "}
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    className="whitespace-nowrap underline decoration-ink/20 underline-offset-3 hover:text-ink hover:decoration-accent"
                  >
                    {p.name} ↗
                  </a>
                </span>
              ))}
              , on 23,000+ servers.
            </p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <div className="mt-32">
        <Process />
      </div>

      {/* Latest posts */}
      <div className="mt-32">
        <LatestPosts />
      </div>

      {/* Closing call to action */}
      <div className="mt-32">
        <Cta />
      </div>
    </>
  );
}
