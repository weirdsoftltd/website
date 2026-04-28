import { parse } from "comark"
import fs from "node:fs"
import path from "node:path"

const blogDir = path.join(process.cwd(), "content/blog")

export type BlogPost = {
  slug: string
  title: string
  date: string
  excerpt: string
}

export function getAllSlugs(): string[] {
  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"))
  return files.map((f) => f.replace(/\.md$/, ""))
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const slugs = getAllSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { frontmatter } = await parse(
        fs.readFileSync(path.join(blogDir, `${slug}.md`), "utf-8"),
      )
      return {
        slug,
        title: frontmatter.title as string,
        date: frontmatter.date as string,
        excerpt: frontmatter.excerpt as string,
      }
    }),
  )
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}

export async function getPost(slug: string) {
  const filePath = path.join(blogDir, `${slug}.md`)
  const markdown = fs.readFileSync(filePath, "utf-8")
  return parse(markdown)
}
