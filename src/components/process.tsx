import { process } from "@/content/site";

/* "How we work": big outlined numbers over one thin line */
export function Process() {
  return (
    <section aria-labelledby="process" className="page-wrap">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-hand text-2xl text-accent" aria-hidden>
            the process
          </p>
          <h2 id="process" className="text-title font-semibold">
            How we work
          </h2>
        </div>
        <p className="max-w-sm text-muted">
          Four simple steps, no surprises. You always know what is happening and
          what comes next.
        </p>
      </div>
      <ol className="mt-14 grid gap-10 border-line sm:grid-cols-2 lg:mt-36 lg:grid-cols-4 lg:gap-8 lg:border-t">
        {process.map((step, i) => (
          <li key={step.title} className="relative lg:pt-9">
            <span
              aria-hidden
              className={`block text-7xl leading-none font-extrabold tracking-[-0.05em] text-transparent lg:absolute lg:-top-24 lg:text-8xl ${
                i === 0
                  ? "[-webkit-text-stroke:1.5px_var(--color-ink)]"
                  : "[-webkit-text-stroke:1.5px_#d4d4d0]"
              }`}
            >
              0{i + 1}
            </span>
            <span
              aria-hidden
              className={`absolute -top-2 left-0 hidden size-4 rounded-full border-2 lg:block ${
                i === 0 ? "border-accent bg-accent" : "border-ink bg-bg"
              }`}
            />
            <h3 className="mt-4 text-lg font-semibold lg:mt-0">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
