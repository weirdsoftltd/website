import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPost, getSlugs } from "@/content/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSlugs().map((slug) => ({ slug }));
}

/* Only posts that exist as files; anything else is a 404 */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { meta } = await getPost((await params).slug);
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { type: "article", publishedTime: meta.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { Post, meta } = await getPost((await params).slug);
  return (
    <article className="page-wrap pt-16 sm:pt-24">
      <header className="mx-auto flex max-w-[40rem] flex-col gap-4">
        <Link href="/blog" className="text-sm text-muted hover:text-ink">
          ← All posts
        </Link>
        <time dateTime={meta.date} className="text-sm text-muted">
          {formatDate(meta.date)}
        </time>
        <h1 className="text-title font-semibold sm:text-5xl sm:leading-[1.05]">
          {meta.title}
        </h1>
        <p className="text-lg text-muted">{meta.description}</p>
      </header>
      <div className="prose-ws mx-auto mt-10 border-t border-line pt-10">
        <Post />
      </div>
    </article>
  );
}
