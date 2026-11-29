import type { MetadataRoute } from "next";
import { getPosts } from "@/content/posts";
import { company } from "@/content/site";

const pages = [
  "",
  "/products",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...pages.map((p) => ({ url: `${company.url}${p}` })),
    ...posts.map(({ slug, meta }) => ({
      url: `${company.url}/blog/${slug}`,
      lastModified: meta.date,
    })),
  ];
}
