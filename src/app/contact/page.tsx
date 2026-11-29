import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ArrowUpRight } from "@/components/ui/icons";
import { company, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Email ${company.name} at ${company.email}.`,
};

const rows = [
  {
    label: "Projects and general",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  ...socials.map((s) => ({ label: s.label, value: s.href, href: s.href })),
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch.">
        Have a project in mind? Email us a few lines about it. We reply with
        clear next steps.
      </PageHeader>

      <div className="page-wrap">
        <ul className="divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                {...(r.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener" }
                  : {})}
                className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-muted">{r.label}</span>
                <span className="flex items-center gap-2 text-lg font-medium transition-colors group-hover:text-accent sm:text-xl">
                  {r.value}
                  <ArrowUpRight className="text-muted transition-colors group-hover:text-accent" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          {company.legalName} · {company.location}
        </p>
      </div>
    </>
  );
}
