import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from the WEIRDSOFT studio on web, software and Discord.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="page-wrap pt-16 sm:pt-24">
      <h1 className="flex flex-wrap items-start gap-x-4 text-7xl leading-[0.9] font-bold tracking-[-0.06em] sm:text-9xl">
        Blog
        <span className="mt-2 inline-block -rotate-6 font-hand text-3xl font-semibold tracking-normal text-accent sm:mt-4 sm:text-5xl">
          notes from the studio
        </span>
      </h1>
      <ul className="mt-12 border-t border-ink sm:mt-14">
        {posts.map(({ slug, meta, minutes }) => (
          <li key={slug} className="border-b border-line">
            <Link
              href={`/blog/${slug}`}
              className="group grid gap-3 py-7 sm:grid-cols-[1fr_11rem] sm:items-baseline sm:gap-10 sm:py-8"
            >
              <h2 className="text-2xl leading-[1.12] font-semibold tracking-[-0.035em] sm:text-4xl">
                {/* soft orange highlight on hover */}
                <span className="box-decoration-clone bg-[linear-gradient(transparent_80%,#ffd9c7_80%)] bg-no-repeat [background-size:0%_100%] transition-[background-size] duration-300 group-hover:[background-size:100%_100%]">
                  {meta.title}
                </span>
              </h2>
              <p className="text-sm text-muted sm:text-right">
                <span className="font-semibold text-ink">{meta.tag}</span>
                <span className="sm:block">
                  <span className="sm:hidden"> · </span>
                  <time dateTime={meta.date}>
                    {formatDate(meta.date, "short")}
                  </time>{" "}
                  · {minutes} min
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
