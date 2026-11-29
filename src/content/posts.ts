import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

/* Blog posts are Markdown (.md) files in src/content/blog. File name = URL slug.
   Each file starts with a --- header block holding the fields below. */
export type PostMeta = {
  title: string;
  description: string;
  date: string;
  tag: string;
};

const dir = path.join(process.cwd(), "src/content/blog");

export function getSlugs() {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export async function getPost(slug: string) {
  const mod = await import(`@/content/blog/${slug}.md`);
  const meta = mod.metadata as PostMeta;
  // An unquoted `date: 2026-11-29` may be read as a Date; keep it a string.
  const date: unknown = meta.date;
  if (date instanceof Date) meta.date = date.toISOString().slice(0, 10);
  return {
    slug,
    Post: mod.default as ComponentType,
    meta,
    minutes: readingMinutes(slug),
  };
}

/* Newest first */
export async function getPosts() {
  const posts = await Promise.all(getSlugs().map(getPost));
  return posts.sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

/* ~200 words a minute, counted from the post text (header block skipped) */
function readingMinutes(slug: string) {
  const text = fs.readFileSync(path.join(dir, `${slug}.md`), "utf8");
  const body = text.replace(/^---[\s\S]*?---/, "");
  return Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / 200));
}

export function formatDate(date: string, month: "long" | "short" = "long") {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
  });
}
