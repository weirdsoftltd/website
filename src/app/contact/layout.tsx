import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact — WEIRDSOFT",
  description:
    "Get in touch with WEIRDSOFT. Start a project, ask a question, or just say hello.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
