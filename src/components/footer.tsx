import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FaGithub } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa6"

const navLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
]

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl xl:px-0 px-5 py-20">
      <div className="flex flex-col gap-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              href={"/"}
              className="text-white font-bold text-sm tracking-widest uppercase hover:opacity-70"
            >
              WEIRDSOFT
            </Link>
          </div>
          <div className="flex items-center">
            <Button asChild size="icon-sm" variant="ghost">
              <Link href={"https://github.com/weirdsoftltd"}>
                <FaGithub />
              </Link>
            </Button>

            <Button asChild size="icon-sm" variant="ghost">
              <Link href={"https://www.linkedin.com/company/92609445/"}>
                <FaLinkedin />
              </Link>
            </Button>
          </div>
        </div>

        <nav>
          <ul className="flex flex-wrap gap-4 font-medium text-muted-foreground text-sm md:gap-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link className="hover:text-foreground" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex items-center justify-between gap-4 border-t py-4 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} WEIRDSOFT LTD</p>

        <p className="inline-flex items-center gap-1">
          <span>
            Built by{" "}
            <Link
              href="https://shahriyar.dev"
              className="text-white underline underline-offset-2"
            >
              shahriyardx
            </Link>
          </span>
        </p>
      </div>
    </footer>
  )
}
