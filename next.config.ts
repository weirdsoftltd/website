import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // .md files are blog posts (src/content/blog) and can be imported as components
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

export default createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    // Plugin names as strings: required for Turbopack.
    // The --- header block of each post is exported as `metadata`.
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "metadata" }],
    ],
  },
})(nextConfig);
