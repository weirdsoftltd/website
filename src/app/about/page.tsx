import type { Metadata } from "next";
import { Accordion } from "@/components/ui/accordion";
import { Underline } from "@/components/ui/underline";
import { about, faq, stats } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.intro,
};

export default function AboutPage() {
  return (
    <div className="page-wrap pt-16 sm:pt-24">
      <p className="font-hand text-2xl text-accent" aria-hidden>
        about us
      </p>
      <h1 className="max-w-4xl text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.05] font-semibold tracking-[-0.045em]">
        A small studio that builds things <Underline>properly.</Underline>
      </h1>
      <p className="mt-10 max-w-2xl text-lg text-muted sm:text-xl">
        {about.intro}
      </p>

      <dl className="mt-16 grid grid-cols-2 border-t border-ink sm:mt-20 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end pt-7 pr-6 pb-2 ${
              i % 2 ? "border-l border-line pl-6" : ""
            } ${i === 2 ? "lg:border-l lg:border-line lg:pl-6" : ""}`}
          >
            <dt className="mt-2.5 text-sm text-muted">{s.label}</dt>
            <dd className="text-5xl leading-none font-bold tracking-[-0.05em] sm:text-6xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-8 text-muted sm:mt-24 md:grid-cols-2 md:gap-14">
        {about.body.map((p) => (
          <p key={p} className="leading-relaxed sm:text-lg">
            {p}
          </p>
        ))}
      </div>

      <section
        aria-labelledby="faq"
        className="mt-24 grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-14"
      >
        <h2 id="faq" className="text-title font-semibold">
          Questions
        </h2>
        <Accordion items={faq} />
      </section>
    </div>
  );
}
