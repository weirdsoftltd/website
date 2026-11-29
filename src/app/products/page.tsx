import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Check } from "@/components/ui/icons";
import { products } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description: products.map((p) => `${p.name}: ${p.tagline}`).join(" "),
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader eyebrow="Products" title="Things we build and run.">
        Each product has its own site, its own support and its own plans.
      </PageHeader>

      <div className="page-wrap flex flex-col gap-6">
        {products.map((p) => (
          <section
            key={p.slug}
            id={p.slug}
            aria-labelledby={`${p.slug}-title`}
            className="grid scroll-mt-24 gap-8 rounded-lg border border-line bg-surface p-6 sm:p-10 md:grid-cols-[1fr_1fr]"
          >
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <h2 id={`${p.slug}-title`} className="text-title font-semibold">
                {p.name}
              </h2>
              <p className="text-lg text-ink">{p.tagline}</p>
              <p className="text-muted">{p.description}</p>
              {p.stat && <p className="text-sm text-muted">{p.stat}</p>}
              <ButtonLink href={p.url} className="mt-2">
                Visit {p.domain}
              </ButtonLink>
            </div>

            <ul className="flex flex-col gap-3 self-center md:border-l md:border-line md:pl-8">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-1 shrink-0 text-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
