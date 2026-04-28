import Link from "next/link"
import { getAllPosts, type BlogPost } from "@/lib/blog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog — WEIRDSOFT",
  description:
    "Thoughts on web development, architecture, and building things that matter.",
}

const BlogListing = async () => {
  const posts: BlogPost[] = await getAllPosts()

  return (
    <div>
      <div className="border-b">
        <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
          <p
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            <span className="inline-block w-4 h-px bg-muted-foreground" />
            Writings
          </p>
          <h1 className="text-3xl md:text-6xl font-extrabold uppercase text-white mt-2">
            Blog
          </h1>
          <p className="max-w-[50ch] text-muted-foreground mt-5 font-light">
            Thoughts on web development, architecture, design systems, and
            building things that matter.
          </p>
        </div>
      </div>

      <div className="border-b">
        <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="border border-muted p-6 hover:border-white transition-colors group flex flex-col"
              >
                <time className="text-xs text-muted-foreground uppercase tracking-widest">
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
                <h2 className="text-lg font-bold text-white mt-3 group-hover:underline underline-offset-4">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogListing
