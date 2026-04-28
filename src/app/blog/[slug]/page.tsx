import { render } from "comark/render"
import { getPost, getAllSlugs } from "@/lib/blog"
import { highlightCodeBlocks } from "@/lib/highlight"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { frontmatter } = await getPost(slug)
  return {
    title: `${frontmatter.title} — WEIRDSOFT`,
    description: frontmatter.excerpt as string,
  }
}

const BlogPost = async ({ params }: Props) => {
  const { slug } = await params
  const tree = await getPost(slug)
  const html = await highlightCodeBlocks(
    await render(tree, { format: "text/html" }),
  )

  return (
    <div>
      <div className="border-b">
        <div className="max-w-3xl mx-auto px-5 xl:px-0 py-20">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground uppercase tracking-widest hover:text-white transition-colors"
          >
            <ArrowLeft className="size-3" />
            Back to blog
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-8">
            {tree.frontmatter.title as string}
          </h1>
          <time className="inline-block text-sm text-muted-foreground mt-3">
            {new Date(tree.frontmatter.date as string).toLocaleDateString(
              "en-GB",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
              },
            )}
          </time>
        </div>
      </div>

      <div className="border-b">
        <div className="max-w-3xl mx-auto px-5 xl:px-0 py-20">
          <article
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  )
}

export default BlogPost
