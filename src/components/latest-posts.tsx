import Link from "next/link";
import { formatDate, getPosts } from "@/content/posts";
import { ArrowRight } from "./ui/icons";

/* Home "From the blog": newest post as a big dark card, next two stacked */
export async function LatestPosts() {
  const [first, ...rest] = (await getPosts()).slice(0, 3);
  if (!first) return null;

  const meta = (date: string, minutes: number) =>
    `${formatDate(date)} · ${minutes} min read`;

  return (
    <section aria-labelledby="latest" className="page-wrap">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-hand text-2xl text-accent" aria-hidden>
            fresh writing
          </p>
          <h2 id="latest" className="text-title font-semibold">
            From the blog
          </h2>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
        >
          All posts <ArrowRight />
        </Link>
      </div>

      <div className="mt-9 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Link
          href={`/blog/${first.slug}`}
          className="group flex min-h-96 flex-col justify-between gap-8 rounded-lg bg-ink p-8 text-bg sm:p-10"
        >
          <div>
            <p className="text-xs font-semibold text-accent">
              Latest · {first.meta.tag}
            </p>
            <h3 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-4xl">
              {first.meta.title}
            </h3>
            <p className="mt-4 max-w-lg text-bg/65">{first.meta.description}</p>
          </div>
          <p className="flex items-center justify-between gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium">
              Read the post
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="text-bg/65">
              {meta(first.meta.date, first.minutes)}
            </span>
          </p>
        </Link>

        <div className="flex flex-col gap-5">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-1 flex-col justify-between gap-6 rounded-lg border border-line p-7 transition-colors hover:border-ink/25"
            >
              <div>
                <p className="text-xs font-semibold text-accent">
                  {post.meta.tag}
                </p>
                <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight">
                  {post.meta.title}
                </h3>
              </div>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                {meta(post.meta.date, post.minutes)}
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
