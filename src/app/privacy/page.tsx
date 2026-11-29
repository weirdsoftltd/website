import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "Privacy" };

/* Covers this site only. Each product has its own privacy policy. */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy" />
      <div className="page-wrap">
        <div className="prose-ws">
          <p>
            This notice covers {company.url.replace("https://", "")} only. Each
            of our products has its own privacy policy on its own site.
          </p>
          <h2>What we collect</h2>
          <p>
            This site has no accounts, no forms and no tracking cookies. If you
            email us, we keep your email so we can reply.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your email only to answer you. We do not sell it or share it
            for marketing.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask us to see or delete anything we hold about you. Email{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
          <h2>Who we are</h2>
          <p>
            {company.legalName}, {company.location}.
          </p>
        </div>
      </div>
    </>
  );
}
