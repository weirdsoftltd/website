import { company } from "@/content/site";
import { ArrowUpRight } from "./ui/icons";

/* Closing call to action in a grey card: the email address is the giant link */
export function Cta() {
  return (
    <section aria-labelledby="cta" className="page-wrap">
      <div className="rounded-[28px] bg-subtle px-6 py-10 sm:p-16">
        <p className="font-hand text-3xl text-accent" aria-hidden>
          say hello
        </p>
        <h2 id="cta" className="mt-1 text-lg text-muted">
          Have a project in mind? Write to us:
        </h2>
        <a
          href={`mailto:${company.email}`}
          className="group mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-b-2 border-ink pb-6 text-[clamp(1.75rem,5.5vw,4.75rem)] leading-none font-semibold tracking-[-0.045em] break-all"
        >
          {company.email}
          <ArrowUpRight className="size-[0.7em] shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
        </a>
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-sm text-muted">
          <span>We reply with clear next steps.</span>
          <span>
            {company.location} · since {company.founded}
          </span>
        </div>
      </div>
    </section>
  );
}
