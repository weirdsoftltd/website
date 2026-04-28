import { createHighlighter } from "shiki"

let highlighter: Awaited<ReturnType<typeof createHighlighter>> | null = null

async function getHighlighter() {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ["github-dark", "github-light"],
      langs: [
        "tsx",
        "typescript",
        "javascript",
        "jsx",
        "css",
        "html",
        "json",
        "bash",
        "shell",
        "sql",
        "md",
        "yaml",
      ],
    })
  }
  return highlighter
}

export async function highlightCodeBlocks(html: string): Promise<string> {
  const shiki = await getHighlighter()

  return html.replace(
    /<pre[^>]*language="(\w+)"[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/g,
    (_, lang, code) => {
      const decoded = code
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")

      try {
        return shiki.codeToHtml(decoded, {
          lang: lang,
          theme: "github-dark",
        })
      } catch {
        return `<pre><code>${code}</code></pre>`
      }
    },
  )
}
