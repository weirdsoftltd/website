import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "Terms" };

/* Covers this site only. Each product has its own terms. */
export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms" />
      <div className="page-wrap">
        <div className="prose-ws">
          <p>
            These terms cover this website only. Each of our products has its
            own terms of service on its own site.
          </p>
          <h2>Using this site</h2>
          <p>
            You may read and link to this site. Do not copy our name, logo or
            content to pretend to be us.
          </p>
          <h2>No warranty</h2>
          <p>
            We try to keep this site correct, but it is given as it is. Links to
            other sites are for your use; we do not control them.
          </p>
          <h2>Contact</h2>
          <p>
            {company.legalName}, {company.location}. Email{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
